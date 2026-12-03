"""Funções do painel sem Streamlit, para serem testadas."""
from __future__ import annotations

from pathlib import Path

import pandas as pd

from sharklake import gold, lake, model, pipeline
from sharklake.config import load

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
    s = clean[(clean["canonical_name"] == species)]
    s = s[(s["month"] >= months[0]) & (s["month"] <= months[1])]
    return s[["latitude", "longitude", "year", "source", "dataset_id"]].dropna(subset=["latitude", "longitude"])


def model_summary(data: dict, species: str) -> dict | None:
    try:
        return model.evaluate(model.make_table(data["cell_month"], species, data["effort"]))
    except ValueError:
        return None
