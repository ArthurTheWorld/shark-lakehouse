from datetime import date

import pyarrow as pa
import pytest

from sharklake import gold, lake, pipeline, quality, simulate, sources
from sharklake.config import load

CFG = load()
TODAY = date(2026, 12, 1)


def rec(**kw):
    base = {"source": "OBIS", "source_record_id": "1", "scientific_name": "Galeocerdo cuvier", "latitude": -8.0,
            "longitude": -34.0, "event_date": date(2020, 1, 2), "year": 2020, "month": 1, "depth_m": None,
            "coordinate_uncertainty_m": 100.0, "basis_of_record": "HumanObservation", "dataset_id": "d",
            "country_code": "BR", "occurrence_status": None, "species_query": "Galeocerdo cuvier",
            "fetched_at": "2026-01-01T00:00:00+00:00"}
    base.update(kw)
    return base


def test_registro_bom_passa():
    assert quality.check(rec(), CFG, TODAY) is None


@pytest.mark.parametrize("change,reason", [
    ({"source_record_id": ""}, "missing_record_id"),
    ({"scientific_name": None}, "missing_species"),
    ({"scientific_name": "Squalus acanthias"}, "species_not_monitored"),
    ({"latitude": None}, "missing_coordinates"),
    ({"latitude": 95.0}, "invalid_coordinates"),
    ({"latitude": 0.0, "longitude": 0.0}, "null_island"),
    ({"latitude": 40.0, "longitude": -3.0}, "outside_region"),
    ({"coordinate_uncertainty_m": 90000.0}, "coordinate_too_uncertain"),
    ({"basis_of_record": "FOSSIL_SPECIMEN"}, "fossil_or_excluded_basis"),
    ({"basis_of_record": "FossilSpecimen"}, "fossil_or_excluded_basis"),
    ({"occurrence_status": "absent"}, "absence_record"),
    ({"year": 1700}, "invalid_date"),
    ({"year": 2999, "event_date": None}, "invalid_date"),
    ({"event_date": date(2027, 1, 1), "year": 2026}, "invalid_date"),
])
def test_cada_regra_de_rejeicao(change, reason):
    assert quality.check(rec(**change), CFG, TODAY) == reason


def test_incerteza_ausente_nao_reprova_e_limite_exato_passa():
    assert quality.check(rec(coordinate_uncertainty_m=None), CFG, TODAY) is None
    assert quality.check(rec(coordinate_uncertainty_m=CFG.max_uncertainty_m), CFG, TODAY) is None


def test_chave_de_duplicidade_igual_entre_fontes_e_diferente_em_outro_dia():
    a = quality.normalize(rec(source="OBIS", source_record_id="x"))
    b = quality.normalize(rec(source="GBIF", source_record_id="999"))
    c = quality.normalize(rec(event_date=date(2020, 1, 3)))
    assert a["dedupe_key"] == b["dedupe_key"] != c["dedupe_key"]
    assert a["occurrence_id"] == "OBIS:x" and b["occurrence_id"] == "GBIF:999"


def test_split_mantem_motivo():
    good, bad = quality.split([rec(), rec(source_record_id="2", latitude=0.0, longitude=0.0)], CFG, TODAY)
    assert len(good) == 1 and bad[0]["reject_reason"] == "null_island"


@pytest.fixture()
def demo(tmp_path):
    data = simulate.make_records(CFG, n_per_species=30)
    pipeline.run_collect(CFG, tmp_path, simulate.fake_get(data), log=lambda m: None)
    return tmp_path, data


def test_coleta_e_build_de_ponta_a_ponta(demo):
    root, _ = demo
    stats = pipeline.run_build(CFG, root)
    # por espécie: 30 no OBIS + 10 no GBIF = 40 aceitos; 7 armadilhas plantadas
    assert stats["accepted"] == 400 and stats["rejected"] == 70
    assert stats["rejected_by_reason"] == {r: 10 for r in (
        "null_island", "outside_region", "invalid_date", "fossil_or_excluded_basis", "absence_record",
        "coordinate_too_uncertain", "species_not_monitored")}
    assert stats["inserted"] == 400 and stats["updated"] == 0


def test_build_e_idempotente(demo):
    root, _ = demo
    pipeline.run_build(CFG, root)
    cat = lake.open_catalog(root / "lake")
    before, quar = lake.read(cat).num_rows, lake.read(cat, lake.QUAR).num_rows
    again = pipeline.run_build(CFG, root)
    cat = lake.open_catalog(root / "lake")
    assert lake.read(cat).num_rows == before == 400 and lake.read(cat, lake.QUAR).num_rows == quar == 70
    assert again["inserted"] == 0


def test_dedup_entre_fontes_e_prioridade_do_obis(demo):
    root, _ = demo
    pipeline.run_build(CFG, root)
    occ = lake.read(lake.open_catalog(root / "lake"))
    rep = gold.dedupe_report(occ)
    assert rep == {"rows": 400, "unique_keys": 300, "duplicates_removed": 100, "keys_in_both_sources": 100}
    clean = gold.build(occ)["con"].execute("select source, count(*) from occurrence_clean group by 1 order by 1").fetchall()
    assert dict(clean) == {"OBIS": 300}                                     # toda duplicata fica com o OBIS


def test_uma_especie_com_erro_nao_derruba_a_coleta(tmp_path):
    data = simulate.make_records(CFG, n_per_species=5)
    ok = simulate.fake_get(data)

    def flaky(url, params):
        if params.get("scientificname") == "Rhincodon typus":
            raise RuntimeError("HTTP 500")
        return ok(url, params)

    out = pipeline.run_collect(CFG, tmp_path, flaky, which=("OBIS",), log=lambda m: None)
    assert [e["species"] for e in out["errors"]] == ["Rhincodon typus"]
    assert out["records"]["OBIS"] == 9 * (5 + 3)                   # 9 espécies x (5 normais + 3 armadilhas OBIS)


def test_time_travel_upsert_e_evolucao_de_schema(tmp_path):
    cat = lake.open_catalog(tmp_path)
    row = quality.normalize(rec())
    row["depth_m"] = 10.0
    lake.upsert_occurrences(cat, [row])
    first = lake.snapshot_log(cat)[-1]["snapshot_id"]
    row2 = dict(row, depth_m=99.0)
    res = lake.upsert_occurrences(cat, [row2])
    assert res == {"inserted": 0, "updated": 1}
    assert lake.read(cat).to_pydict()["depth_m"] == [99.0]
    assert lake.read(cat, snapshot_id=first).to_pydict()["depth_m"] == [10.0]       # time travel
    assert lake.add_column_if_missing(cat, "habitat") is True
    assert lake.add_column_if_missing(cat, "habitat") is False
    assert "habitat" in lake.read(cat).column_names
    assert lake.read(cat, snapshot_id=first).num_rows == 1                           # snapshot antigo intacto


def test_lote_com_id_repetido_fica_com_a_ultima_versao(tmp_path):
    cat = lake.open_catalog(tmp_path)
    a = quality.normalize(rec())
    b = dict(a, depth_m=5.0)
    lake.upsert_occurrences(cat, [a, b])
    assert lake.read(cat).num_rows == 1 and lake.read(cat).to_pydict()["depth_m"] == [5.0]


def test_grade_e_esforco(tmp_path):
    cat = lake.open_catalog(tmp_path)
    rows = [quality.normalize(rec(source_record_id=str(i), latitude=-8.2 + i * 0.01, longitude=-34.3, event_date=date(2020, 1, 1 + i)))
            for i in range(3)]
    rows.append(quality.normalize(rec(source_record_id="9", scientific_name="Carcharodon carcharias",
                                      latitude=-8.3, longitude=-34.4, event_date=date(2020, 1, 20))))
    lake.upsert_occurrences(cat, rows)
    con = gold.build(lake.read(cat))["con"]
    cell = con.execute("select canonical_name, cell_lat, cell_lon, n_records from cell_month order by 1").fetchall()
    assert cell == [("Carcharodon carcharias", -8.5, -34.5, 1), ("Galeocerdo cuvier", -8.5, -34.5, 3)]
    assert con.execute("select effort_records from cell_effort").fetchone()[0] == 4


def test_cli_importa_e_mostra_ajuda():
    import subprocess
    import sys
    r = subprocess.run([sys.executable, "-m", "sharklake", "--help"], capture_output=True, text=True,
                       cwd=__import__("pathlib").Path(__file__).resolve().parent.parent)
    assert r.returncode == 0, r.stderr


def test_lago_antigo_ganha_as_colunas_de_precisao_sem_perder_dados(tmp_path):
    cat = lake.open_catalog(tmp_path)
    old = [f for f in lake.OCC_FIELDS if f[0] not in ("event_date_raw", "date_precision", "date_suspect_default")]
    cat.create_table(lake.OCC, schema=lake._schema(old))                    # lago criado antes da flag
    t = cat.load_table(lake.OCC)
    t.append(lake._to_arrow([quality.normalize(rec())], old))
    first = t.current_snapshot().snapshot_id
    lake.ensure_tables(cat)
    cols = lake.read(cat).column_names
    assert {"event_date_raw", "date_precision", "date_suspect_default"} <= set(cols)
    assert lake.read(cat).to_pydict()["date_precision"] == [None]           # linha antiga: coluna nula
    new = quality.normalize(rec(source_record_id="2", event_date_raw="1988-01-01", date_precision="day",
                                date_suspect_default=True))
    assert lake.upsert_occurrences(cat, [new]) == {"inserted": 1, "updated": 0}
    d = lake.read(cat).to_pydict()
    assert sorted(zip(d["source_record_id"], d["date_suspect_default"]), key=lambda x: x[0]) == [("1", None), ("2", True)]
    assert lake.read(cat, snapshot_id=first).num_rows == 1                 # snapshot antigo continua legivel
    again = dict(quality.normalize(rec()), date_precision="day")            # atualizar linha ANTIGA tambem funciona
    assert lake.upsert_occurrences(cat, [again]) == {"inserted": 0, "updated": 1}
