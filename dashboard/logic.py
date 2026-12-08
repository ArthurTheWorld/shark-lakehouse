"""Funções do painel sem Streamlit, para serem testadas."""
from __future__ import annotations

from pathlib import Path

import pandas as pd

from sharklake import gold, lake, model, pipeline
from sharklake.config import load

REASONS_PT = {
    "missing_species": "sem nome de espécie", "species_not_monitored": "espécie fora da lista",
    "missing_coordinates": "sem coordenadas", "invalid_coordinates": "coordenadas inválidas",
    "null_island": "ponto em (0, 0)", "outside_region": "fora da área de estudo",
    "coordinate_too_uncertain": "incerteza de coordenada acima de 50 km",
    "fossil_or_excluded_basis": "fóssil ou tipo de registro excluído", "absence_record": "registro de ausência",
    "invalid_date": "data inválida", "missing_record_id": "sem identificador",
}

MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"]


def load_all(root: Path) -> dict | None:
    """Lê o lago Iceberg e monta as tabelas do painel. None se o lago ainda não existe."""
    root = Path(root)
    if not (root / "lake" / "catalog.db").exists():
        return None
    cfg = load()
    cat = lake.open_catalog(root / "lake")
    try:
        occ = lake.read(cat)
    except Exception:
        return None
    g = gold.build(occ)
    con = g["con"]
    quarantine = lake.read(cat, lake.QUAR).to_pandas() if cat.table_exists(lake.QUAR) else pd.DataFrame()
    return {
        "cfg": cfg,
        "clean": con.execute("select * from occurrence_clean").df(),
        "cell_month": con.execute("select * from cell_month").df(),
        "effort": con.execute("select * from cell_effort").df(),
        "quarantine": quarantine,
        "dedupe": gold.dedupe_report(occ),
        "snapshots": pd.DataFrame(lake.snapshot_log(cat)),
        "raw_rows": occ.num_rows,
        "simulated": (root / pipeline.SIMULATED_MARKER).exists(),
        "silver_by_source": pd.Series(occ.column("source").to_pylist()).value_counts().to_dict(),
    }


def species_table(clean: pd.DataFrame, common: dict) -> pd.DataFrame:
    t = clean.groupby("canonical_name").agg(
        registros=("occurrence_id", "count"), primeiro_ano=("year", "min"), ultimo_ano=("year", "max"),
        fontes=("source", "nunique")).reset_index()
    t.insert(1, "nome_popular", t["canonical_name"].map(common).fillna(""))
    return t.sort_values("registros", ascending=False).reset_index(drop=True)


def seasonality(clean: pd.DataFrame, species: str) -> pd.DataFrame:
    s = clean[(clean["canonical_name"] == species) & clean["month"].notna()]
    counts = s.groupby("month").size().reindex(range(1, 13), fill_value=0)
    return pd.DataFrame({"mes": MONTHS, "registros": counts.to_numpy()})


def map_points(clean: pd.DataFrame, species: str, months: tuple[int, int]) -> pd.DataFrame:
    """Com o ano inteiro (1 a 12) nao filtra por mes, para nao perder registros sem mes informado."""
    s = clean[(clean["canonical_name"] == species)]
    if tuple(months) != (1, 12):
        s = s[(s["month"] >= months[0]) & (s["month"] <= months[1])]
    return s[["latitude", "longitude", "year", "source", "dataset_id"]].dropna(subset=["latitude", "longitude"])


def month_coverage(clean: pd.DataFrame, species: str) -> dict:
    """Quantos registros a especie tem e quantos vieram sem mes (esses saem quando se filtra por mes)."""
    s = clean[clean["canonical_name"] == species]
    return {"total": int(len(s)), "sem_mes": int(s["month"].isna().sum())}


def model_summary(data: dict, species: str) -> dict | None:
    try:
        return model.evaluate(model.make_table(data["cell_month"], species, data["effort"]))
    except ValueError:
        return None


def fmt_int(n) -> str:
    """1838 -> '1.838', o formato usado em todo o painel."""
    return f"{int(n):,}".replace(",", ".")


def funnel(data: dict) -> pd.DataFrame:
    """Do que chegou das APIs ate os registros unicos, com cada corte e o motivo."""
    q = data["quarantine"]
    silver = int(sum(data["silver_by_source"].values()))
    received_by_source = dict(data["silver_by_source"])
    if len(q):
        for src, n in q["source"].value_counts().items():
            received_by_source[src] = received_by_source.get(src, 0) + int(n)
    received = silver + len(q)
    reasons = "" if not len(q) else "; ".join(
        f"{REASONS_PT.get(r, r)}: {fmt_int(n)}" for r, n in q["reject_reason"].value_counts().items())
    d = data["dedupe"]
    rows = [
        ("Recebidos das APIs", received, "etapa",
         " · ".join(f"{s} {fmt_int(received_by_source[s])}" for s in sorted(received_by_source))),
        ("Quarentena", len(q), "corte", reasons),
        ("Aceitos no silver", silver, "etapa", ""),
        ("Duplicatas removidas", d["duplicates_removed"], "corte",
         f"{fmt_int(d['keys_in_both_sources'])} registros aparecem no OBIS e no GBIF"),
        ("Registros únicos", len(data["clean"]), "final", ""),
    ]
    return pd.DataFrame(rows, columns=["etapa", "registros", "tipo", "detalhe"])


def january_artifacts(clean: pd.DataFrame, species: str) -> int:
    """Registros que caem em janeiro sem ser janeiro de verdade: data exata em 1o de janeiro
    (padrao de quem so sabia o ano) ou intervalo que comeca em janeiro."""
    s = clean[(clean["canonical_name"] == species) & (clean["month"] == 1)]
    if "date_precision" not in s.columns:   # lago antigo, sem a flag: cai na heuristica
        d = pd.to_datetime(s["event_date"], errors="coerce")
        return int((d.isna() | (d.dt.day == 1)).sum())
    return int((s["date_suspect_default"].fillna(False).astype(bool) | (s["date_precision"] == "range")).sum())


PRECISION_PT = {"day": "Dia exato", "month": "Só mês", "year": "Só ano", "range": "Intervalo de datas",
                "none": "Sem data"}


def date_precision_counts(clean: pd.DataFrame) -> pd.DataFrame:
    """Quantos registros unicos tem cada precisao de data, e quantos dias exatos caem em 1o de janeiro."""
    if "date_precision" not in clean.columns:
        return pd.DataFrame(columns=["precisao", "registros", "em_1_jan"])
    t = clean.assign(p=clean["date_precision"].fillna("none"),
                     j=clean["date_suspect_default"].fillna(False).astype(bool))
    out = t.groupby("p").agg(registros=("p", "size"), em_1_jan=("j", "sum")).reset_index()
    out["ordem"] = out["p"].map({k: i for i, k in enumerate(PRECISION_PT)})
    out["precisao"] = out["p"].map(PRECISION_PT).fillna(out["p"])
    return out.sort_values("ordem")[["precisao", "registros", "em_1_jan"]].reset_index(drop=True)
