"""Gold: deduplicação entre fontes, grade espacial e esforço amostral (DuckDB sobre o Arrow do Iceberg)."""
from __future__ import annotations

import duckdb
import pyarrow as pa

SOURCE_PRIORITY = {"OBIS": 1, "GBIF": 2}   # OBIS republica dados no GBIF: em duplicata, fica o do OBIS
CELL_DEG = 1.0


def connect(occ: pa.Table) -> duckdb.DuckDBPyConnection:
    con = duckdb.connect()
    con.register("occ_raw", occ)
    return con


def build(occ: pa.Table, cell_deg: float = CELL_DEG) -> dict[str, "duckdb.DuckDBPyRelation"]:
    """Cria occurrence_clean (deduplicada) e cell_month (espécie x célula x mês)."""
    con = connect(occ)
    con.execute("create table prio(source varchar, p int)")
    con.executemany("insert into prio values (?, ?)", list(SOURCE_PRIORITY.items()))
    con.execute("""
        create table occurrence_clean as
        select * exclude (rn) from (
            select o.*, row_number() over (
                partition by o.dedupe_key order by p.p, o.occurrence_id) as rn
            from occ_raw o join prio p using (source)
        ) where rn = 1
    """)
    con.execute(f"""
        create table cell_month as
        select
            canonical_name,
            floor(latitude / {cell_deg}) * {cell_deg} + {cell_deg} / 2   as cell_lat,
            floor(longitude / {cell_deg}) * {cell_deg} + {cell_deg} / 2  as cell_lon,
            month,
            count(*)                                                     as n_records,
            count(distinct dataset_id)                                   as n_datasets
        from occurrence_clean
        where month is not null
        group by all
    """)
    # Esforço: quantos registros de QUALQUER espécie monitorada existem na célula e mês.
    # Onde há mais gente observando há mais registro; sem isso o mapa só mostra onde se olha.
    con.execute("""
        create table cell_effort as
        select cell_lat, cell_lon, month, sum(n_records) as effort_records
        from cell_month group by all
    """)
    return {"con": con}


def dedupe_report(occ: pa.Table) -> dict:
    con = connect(occ)
    total = con.execute("select count(*) from occ_raw").fetchone()[0]
    keys = con.execute("select count(distinct dedupe_key) from occ_raw").fetchone()[0]
    cross = con.execute("""
        select count(*) from (
            select dedupe_key from occ_raw group by dedupe_key
            having count(distinct source) > 1)
    """).fetchone()[0]
    return {"rows": total, "unique_keys": keys, "duplicates_removed": total - keys, "keys_in_both_sources": cross}
