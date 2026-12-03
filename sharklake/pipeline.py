from __future__ import annotations

from collections import Counter
from pathlib import Path

from . import gold, lake, quality, sources
from .config import Config

# Arquivo criado pelo `demo` na raiz dos dados. O painel usa para avisar que os numeros nao sao reais.
SIMULATED_MARKER = "SIMULADO.txt"


def run_collect(cfg: Config, root: Path, get: sources.GetJson, which=("OBIS", "GBIF"),
                max_records: int | None = None, log=print) -> dict:
    """Coleta e grava o JSON CRU no bronze. Uma espécie com erro não derruba as demais."""
    wkt, stats, errors = cfg.wkt(), Counter(), []
    for species in cfg.species:
        for src in which:
            it = (sources.iter_obis if src == "OBIS" else sources.iter_gbif)(species, wkt, get, max_records=max_records)
            page_no = 0
            try:
                for page in it:
                    sources.write_bronze(root, src, species, page_no, page)
                    stats[src] += len(page)
                    page_no += 1
            except Exception as exc:  # noqa: BLE001 - registrar e seguir com as outras espécies
                errors.append({"source": src, "species": species, "error": str(exc)})
                log(f"[aviso] {src} / {species}: {exc}")
    return {"records": dict(stats), "errors": errors}


def run_build(cfg: Config, root: Path) -> dict:
    """bronze -> parse -> qualidade -> Iceberg (upsert) + quarentena. Reprocessa todo o bronze."""
    good, bad = [], []
    for src in ("OBIS", "GBIF"):
        parse = sources.PARSERS[src]
        batch = [parse(rec, sp, fetched) for sp, rec, fetched in sources.read_bronze(root, src)]
        g, b = quality.split(batch, cfg)
        good += g
        bad += b
    cat = lake.open_catalog(root / "lake")
    up = lake.upsert_occurrences(cat, good)
    lake.replace_quarantine(cat, bad)
    reasons = Counter(r["reject_reason"] for r in bad)
    return {"read": len(good) + len(bad), "accepted": len(good), "rejected": len(bad),
            "rejected_by_reason": dict(reasons), **up}


def summarize(root: Path) -> dict:
    cat = lake.open_catalog(root / "lake")
    occ = lake.read(cat)
    return {"silver_rows": occ.num_rows, "dedupe": gold.dedupe_report(occ), "snapshots": lake.snapshot_log(cat)}
