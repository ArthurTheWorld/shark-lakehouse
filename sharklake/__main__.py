from __future__ import annotations

import argparse
import json
from pathlib import Path

from . import gold, lake, model, pipeline, simulate, sources
from .config import load
from .pipeline import SIMULATED_MARKER


def main(argv=None) -> None:
    ap = argparse.ArgumentParser(prog="sharklake", description="Lakehouse de ocorrências de tubarões")
    ap.add_argument("--root", default="data", help="onde ficam bronze, lago Iceberg e relatórios")
    sub = ap.add_subparsers(dest="cmd", required=True)
    c = sub.add_parser("collect", help="baixa OBIS + GBIF para o bronze (precisa de internet)")
    c.add_argument("--max-records", type=int, default=None, help="limite por espécie e fonte (teste)")
    sub.add_parser("build", help="bronze -> Iceberg (silver) com qualidade e quarentena")
    sub.add_parser("report", help="resumo: deduplicação, snapshots, qualidade")
    sub.add_parser("model", help="treina e avalia o modelo de registros por célula e mês")
    d = sub.add_parser("demo", help="roda tudo com dados SIMULADOS, sem internet")
    d.add_argument("--n", type=int, default=120)
    t = sub.add_parser("timetravel", help="lê a tabela num snapshot antigo")
    t.add_argument("--snapshot", type=int)
    args = ap.parse_args(argv)
    root, cfg = Path(args.root), load()

    if args.cmd == "collect":
        if (root / SIMULATED_MARKER).exists():
            print(f"AVISO: {root} tem dados simulados do demo. Use outra pasta (--root) para dados reais.")
        print(json.dumps(pipeline.run_collect(cfg, root, sources.http_get_json, max_records=args.max_records), indent=2))
    elif args.cmd == "build":
        print(json.dumps(pipeline.run_build(cfg, root), indent=2, default=str))
    elif args.cmd == "report":
        print(json.dumps(pipeline.summarize(root), indent=2, default=str))
    elif args.cmd == "model":
        print(json.dumps(run_model(cfg, root), indent=2))
    elif args.cmd == "demo":
        data = simulate.make_records(cfg, n_per_species=args.n)
        print("AVISO: dados SIMULADOS, não são registros de tubarões.")
        root.mkdir(parents=True, exist_ok=True)
        (root / SIMULATED_MARKER).write_text("dados gerados por `python -m sharklake demo`" + chr(10), encoding="utf-8")
        pipeline.run_collect(cfg, root, simulate.fake_get(data), log=print)
        print(json.dumps(pipeline.run_build(cfg, root), indent=2, default=str))
        print(json.dumps(pipeline.summarize(root)["dedupe"], indent=2))
    elif args.cmd == "timetravel":
        cat = lake.open_catalog(root / "lake")
        snaps = lake.snapshot_log(cat)
        sid = args.snapshot or snaps[0]["snapshot_id"]
        print(f"snapshots: {len(snaps)}; linhas no snapshot {sid}: {lake.read(cat, snapshot_id=sid).num_rows}; "
              f"atual: {lake.read(cat).num_rows}")


def run_model(cfg, root: Path) -> dict:
    cat = lake.open_catalog(root / "lake")
    g = gold.build(lake.read(cat))
    con = g["con"]
    cell = con.execute("select * from cell_month").df()
    effort = con.execute("select * from cell_effort").df()
    out = {}
    for sp in cfg.species:
        try:
            out[sp] = model.evaluate(model.make_table(cell, sp, effort))
        except ValueError as exc:
            out[sp] = {"skipped": str(exc)}
    return out


if __name__ == "__main__":
    main()
