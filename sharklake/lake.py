"""Camada Silver em Apache Iceberg (pyiceberg + catálogo SQLite local).

Mostra o que o formato dá de graça: upsert por chave, histórico de snapshots, time travel
e evolução de schema sem reescrever os dados.
"""
from __future__ import annotations

from datetime import datetime, timezone
from pathlib import Path

import pyarrow as pa
from pyiceberg.catalog.sql import SqlCatalog
from pyiceberg.exceptions import NoSuchTableError
from pyiceberg.schema import Schema
from pyiceberg.types import BooleanType, DateType, DoubleType, IntegerType, NestedField, StringType, TimestamptzType

OCC = "silver.occurrence"
QUAR = "silver.quarantine"

OCC_FIELDS = [
    ("occurrence_id", StringType(), True), ("source", StringType(), True),
    ("source_record_id", StringType(), True), ("scientific_name", StringType(), False),
    ("canonical_name", StringType(), True), ("latitude", DoubleType(), True), ("longitude", DoubleType(), True),
    ("event_date", DateType(), False), ("year", IntegerType(), False), ("month", IntegerType(), False),
    ("depth_m", DoubleType(), False), ("coordinate_uncertainty_m", DoubleType(), False),
    ("basis_of_record", StringType(), False), ("dataset_id", StringType(), False),
    ("country_code", StringType(), False), ("dedupe_key", StringType(), True),
    ("fetched_at", TimestamptzType(), False),
    # Precisao da data: a fonte pode mandar so o ano, um intervalo ou 1o de janeiro como padrao.
    ("event_date_raw", StringType(), False), ("date_precision", StringType(), False),
    ("date_suspect_default", BooleanType(), False),
]
QUAR_FIELDS = [
    ("source", StringType(), True), ("source_record_id", StringType(), False),
    ("scientific_name", StringType(), False), ("reject_reason", StringType(), True),
    ("fetched_at", TimestamptzType(), False),
]


def _schema(fields) -> Schema:
    return Schema(*[NestedField(i + 1, n, t, required=req) for i, (n, t, req) in enumerate(fields)])


def _arrow_schema(fields) -> pa.Schema:
    conv = {"string": pa.string(), "double": pa.float64(), "date": pa.date32(), "int": pa.int32(),
            "timestamptz": pa.timestamp("us", tz="UTC"), "boolean": pa.bool_()}
    return pa.schema([pa.field(n, conv[str(t)], nullable=not req) for n, t, req in fields])


def open_catalog(root: Path) -> SqlCatalog:
    root.mkdir(parents=True, exist_ok=True)
    cat = SqlCatalog("shark", uri=f"sqlite:///{root / 'catalog.db'}", warehouse=f"file://{root.resolve() / 'warehouse'}")
    cat.create_namespace_if_not_exists("silver")
    return cat


def ensure_tables(cat):
    """Cria as tabelas que faltam e, num lago antigo, adiciona as colunas novas (evolucao de schema)."""
    for name, fields in ((OCC, OCC_FIELDS), (QUAR, QUAR_FIELDS)):
        try:
            cat.load_table(name)
        except NoSuchTableError:
            cat.create_table(name, schema=_schema(fields))
            continue
        added = [col for col, ftype, _ in fields if add_column_if_missing(cat, col, ftype, name)]
        t = cat.load_table(name)
        if added and t.current_snapshot() is not None:
            # Adicionar a coluna e so metadado, mas o upsert da pyiceberg 0.12 compara com os arquivos
            # antigos sem a coluna e falha. Regravar uma vez (com a coluna nula) resolve; o snapshot
            # anterior continua consultavel por time travel.
            t.overwrite(t.scan().to_arrow())


def _to_arrow(rows: list[dict], fields) -> pa.Table:
    schema = _arrow_schema(fields)
    cols = {}
    for f in schema:
        vals = [r.get(f.name) for r in rows]
        if f.name == "fetched_at":
            vals = [datetime.fromisoformat(v) if isinstance(v, str) else v for v in vals]
            vals = [v.astimezone(timezone.utc) if v and v.tzinfo else (v.replace(tzinfo=timezone.utc) if v else None) for v in vals]
        cols[f.name] = pa.array(vals, type=f.type)
    return pa.table(cols, schema=schema)


def upsert_occurrences(cat, rows: list[dict]) -> dict:
    """Upsert por occurrence_id: rodar de novo a mesma coleta NÃO duplica; uma versão nova
    do mesmo registro substitui a antiga (e o snapshot anterior continua consultável)."""
    ensure_tables(cat)
    if not rows:
        return {"inserted": 0, "updated": 0}
    unique = list({r["occurrence_id"]: r for r in rows}.values())   # última ocorrência vence dentro do lote
    res = cat.load_table(OCC).upsert(_to_arrow(unique, OCC_FIELDS), join_cols=["occurrence_id"])
    return {"inserted": res.rows_inserted, "updated": res.rows_updated}


def replace_quarantine(cat, rows: list[dict]) -> int:
    """A quarentena é reconstruída a cada build (o build reprocessa todo o bronze), então
    rodar duas vezes não duplica linhas."""
    ensure_tables(cat)
    t = cat.load_table(QUAR)
    data = _to_arrow(rows, QUAR_FIELDS)
    if t.current_snapshot() is None:
        if rows:
            t.append(data)
    else:
        t.overwrite(data)
    return len(rows)


def read(cat, name: str = OCC, snapshot_id: int | None = None) -> pa.Table:
    t = cat.load_table(name)
    return t.scan(snapshot_id=snapshot_id).to_arrow() if snapshot_id else t.scan().to_arrow()


def snapshot_log(cat, name: str = OCC) -> list[dict]:
    t = cat.load_table(name)
    return [{"snapshot_id": s.snapshot_id, "operation": str(s.summary.operation).split(".")[-1] if s.summary else None,
             "committed_at": datetime.fromtimestamp(s.timestamp_ms / 1000, tz=timezone.utc).isoformat()}
            for s in t.snapshots()]


def add_column_if_missing(cat, column: str, field_type=StringType(), name: str = OCC) -> bool:
    """Evolução de schema: adicionar coluna é só metadado, sem reescrever os arquivos de dados."""
    t = cat.load_table(name)
    if column in [f.name for f in t.schema().fields]:
        return False
    with t.update_schema() as upd:
        upd.add_column(column, field_type)
    return True
