import gzip
from datetime import date, datetime, timezone

import pytest
import yaml

from sharklake import config, sources


def test_config_padrao_carrega():
    cfg = config.load()
    assert len(cfg.species) == 10 and "Carcharodon carcharias" in cfg.species
    assert cfg.wkt().startswith("POLYGON((") and cfg.wkt().count(",") == 4
    first, last = cfg.wkt()[9:-2].split(",")[0], cfg.wkt()[9:-2].split(",")[-1]
    assert first == last                                   # polígono fechado


def test_config_rejeita_especie_repetida_e_bbox_invalida(tmp_path):
    base = yaml.safe_load(config.DEFAULT.read_text(encoding="utf-8"))
    dup = {**base, "species": base["species"] + [base["species"][0]]}
    p = tmp_path / "a.yml"
    p.write_text(yaml.safe_dump(dup), encoding="utf-8")
    with pytest.raises(ValueError, match="repetida"):
        config.load(p)
    bad = {**base, "region": {"name": "x", "bbox": {"min_lon": 10, "max_lon": -10, "min_lat": 0, "max_lat": 1}}}
    p.write_text(yaml.safe_dump(bad), encoding="utf-8")
    with pytest.raises(ValueError, match="bbox"):
        config.load(p)


@pytest.mark.parametrize("raw,expected", [
    ({"eventDate": "2019-03-04T10:20:30Z"}, (2019, 3, date(2019, 3, 4))),
    ({"eventDate": "2019-03-04/2019-03-09"}, (2019, 3, date(2019, 3, 4))),   # intervalo: usa o início
    ({"eventDate": "2019-03"}, (2019, 3, None)),
    ({"eventDate": "2019"}, (2019, None, None)),
    ({"date_start": 1551657600000}, (2019, 3, date(2019, 3, 4))),             # epoch em ms (OBIS)
    ({"year": 2001, "month": 7}, (2001, 7, None)),
    ({"eventDate": "lixo"}, (None, None, None)),
    ({}, (None, None, None)),
])
def test_datas(raw, expected):
    assert sources._date_parts(raw) == expected


@pytest.mark.parametrize("raw,precision,suspect,ev", [
    ({"eventDate": "2019-03-04"}, "day", False, date(2019, 3, 4)),
    ({"eventDate": "2019-03"}, "month", False, None),
    ({"eventDate": "2019"}, "year", False, None),
    ({"eventDate": "2019-03-04/2019-03-09"}, "range", False, date(2019, 3, 4)),
    ({"eventDate": "2019-03-04/2019-03-04"}, "day", False, date(2019, 3, 4)),   # mesmo dia nas duas pontas
    ({"eventDate": "lixo"}, "none", False, None),
    ({}, "none", False, None),
    ({"date_start": 567993600000}, "day", True, date(1988, 1, 1)),                # epoch ms em 1o de janeiro
    ({"year": 2001, "month": 7, "day": 15}, "day", False, date(2001, 7, 15)),   # campos soltos viram data
    ({"year": 2001, "month": 2, "day": 30}, "month", False, None),              # dia invalido nao inventa data
    ({"year": 2001}, "year", False, None),
    # trechos reais do GBIF (tubarao-cabeca-chata, 1988)
    ({"eventDate": "1988-01-01", "year": 1988, "month": 1, "day": 1}, "day", True, date(1988, 1, 1)),
    ({"eventDate": "1988-01-01/1989-12-31", "year": 1988}, "range", False, date(1988, 1, 1)),
])
def test_precisao_da_data(raw, precision, suspect, ev):
    i = sources.date_info(raw)
    assert (i["date_precision"], i["date_suspect_default"], i["event_date"]) == (precision, suspect, ev)


def test_data_crua_fica_como_a_fonte_mandou():
    assert sources.date_info({"eventDate": "1988-01-01/1989-12-31"})["event_date_raw"] == "1988-01-01/1989-12-31"
    assert sources.date_info({"year": 2001, "month": 7})["event_date_raw"] == "2001-7"
    assert sources.date_info({})["event_date_raw"] is None
    g = sources.parse_gbif({"key": 1, "species": "Carcharhinus leucas", "eventDate": "1988-01-01"}, "x", "t")
    assert g["date_precision"] == "day" and g["date_suspect_default"] is True and g["event_date_raw"] == "1988-01-01"


@pytest.mark.parametrize("name,expected", [
    ("Carcharodon carcharias (Linnaeus, 1758)", "Carcharodon carcharias"),
    ("carcharhinus LEUCAS", "Carcharhinus leucas"),
    ("Sphyrna", None), ("", None), (None, None),
])
def test_nome_canonico(name, expected):
    assert sources.canonical_name(name) == expected


def test_parse_obis_e_gbif_mesmo_registro():
    obis = sources.parse_obis({"id": "a1", "scientificName": "Galeocerdo cuvier", "decimalLatitude": "-8.1",
                               "decimalLongitude": -34.9, "eventDate": "2020-05-06", "depth": 12}, "Galeocerdo cuvier", "t")
    gbif = sources.parse_gbif({"key": 7, "scientificName": "Galeocerdo cuvier", "decimalLatitude": -8.1,
                               "decimalLongitude": -34.9, "eventDate": "2020-05-06", "depth": 12}, "Galeocerdo cuvier", "t")
    assert obis["latitude"] == -8.1 and obis["source"] == "OBIS" and gbif["source"] == "GBIF"
    assert obis["source_record_id"] == "a1" and gbif["source_record_id"] == "7"
    assert {k: v for k, v in obis.items() if k not in ("source", "source_record_id")} == \
           {k: v for k, v in gbif.items() if k not in ("source", "source_record_id")}


def test_num_rejeita_nan_inf_e_texto():
    assert sources._num("abc") is None and sources._num(float("nan")) is None and sources._num(float("inf")) is None
    assert sources._num("3.5") == 3.5


def _pages(rows, size):
    return [rows[i:i + size] for i in range(0, len(rows), size)]


def test_paginacao_obis_por_cursor():
    rows = [{"id": f"r{i}"} for i in range(25)]
    calls = []

    def get(url, params):
        calls.append(dict(params))
        start = 0 if "after" not in params else [r["id"] for r in rows].index(params["after"]) + 1
        return {"results": rows[start:start + params["size"]]}

    got = list(sources.iter_obis("X y", "W", get, page_size=10))
    assert [len(p) for p in got] == [10, 10, 5]
    assert "after" not in calls[0] and calls[1]["after"] == "r9" and calls[2]["after"] == "r19"


def test_paginacao_obis_respeita_max_records_e_pagina_vazia():
    rows = [{"id": f"r{i}"} for i in range(50)]
    get = lambda url, p: {"results": rows[:p["size"]]}  # noqa: E731
    assert sum(len(p) for p in sources.iter_obis("X y", "W", get, page_size=10, max_records=7)) == 7
    assert list(sources.iter_obis("X y", "W", lambda u, p: {"results": []})) == []


def test_paginacao_gbif_end_of_records_e_limite_da_api():
    rows = [{"key": i} for i in range(7)]

    def get(url, p):
        return {"results": rows[p["offset"]:p["offset"] + p["limit"]], "endOfRecords": p["offset"] + p["limit"] >= len(rows)}

    assert [len(p) for p in sources.iter_gbif("X y", "W", get, page_size=3)] == [3, 3, 1]
    endless = lambda u, p: {"results": [{"key": 1}], "endOfRecords": False}  # noqa: E731
    assert len(list(sources.iter_gbif("X y", "W", endless, page_size=300, hard_cap=1000))) == 3   # offset 0, 300, 600


def test_retry_com_backoff_exponencial():
    seq = iter([(429, {}), (503, {}), (200, {"ok": 1})])
    waits = []
    assert sources.fetch_with_retry(lambda: next(seq), sleep=waits.append, backoff=1.0) == {"ok": 1}
    assert waits == [1.0, 2.0]


def test_retry_esgota_e_erro_4xx_nao_repete():
    with pytest.raises(RuntimeError, match="após 2"):
        sources.fetch_with_retry(lambda: (500, {}), retries=2, sleep=lambda s: None)
    calls = []
    with pytest.raises(RuntimeError, match="404"):
        sources.fetch_with_retry(lambda: calls.append(1) or (404, {}), sleep=lambda s: None)
    assert len(calls) == 1


def test_bronze_guarda_cru_e_le_de_volta(tmp_path):
    recs = [{"id": "a", "extra": {"x": [1, 2]}, "nome": "tubarão"}]
    now = datetime(2026, 1, 2, tzinfo=timezone.utc)
    path = sources.write_bronze(tmp_path, "OBIS", "Carcharias taurus", 3, recs, now=now)
    assert path.name == "carcharias_taurus_00003.jsonl.gz" and "ingest_date=2026-01-02" in str(path)
    with gzip.open(path, "rt", encoding="utf-8") as fh:
        assert "tubarão" in fh.read()                      # sem escapar unicode
    out = list(sources.read_bronze(tmp_path, "OBIS"))
    assert out == [("Carcharias taurus", recs[0], now.isoformat())]
    assert list(sources.read_bronze(tmp_path, "GBIF")) == []


def test_parse_gbif_usa_species_quando_scientificname_e_bold_ou_tem_erro():
    # Trechos reais da API do GBIF (coleta de 2026-12-03), so com os campos usados.
    bold = {"key": 2248596728, "scientificName": "BOLD:AAA6060", "species": "Carcharhinus leucas",
            "taxonRank": "UNRANKED", "decimalLatitude": 0.9, "decimalLongitude": -52.0,
            "eventDate": "2007-11-16", "basisOfRecord": "MATERIAL_SAMPLE", "occurrenceStatus": "DETECTED",
            "countryCode": "BR", "datasetKey": "040c5662-da76-4782-a48e-cdea1892d14c"}
    grafia = {"key": 6510563098, "scientificName": "Sphyrna leweni (Griffith & Smith, 1834)",
              "species": "Sphyrna lewini", "taxonRank": "SPECIES", "decimalLatitude": -2.816667,
              "decimalLongitude": -41.728333, "eventDate": "2016-01-21T00:00", "year": 2016, "month": 1,
              "basisOfRecord": "HUMAN_OBSERVATION", "occurrenceStatus": "DETECTED", "countryCode": "BR",
              "datasetKey": "ffe38a37-d659-4b1a-a935-5a5264e3cc0a"}
    a = sources.parse_gbif(bold, "Carcharhinus leucas", "t")
    b = sources.parse_gbif(grafia, "Sphyrna lewini", "t")
    assert sources.canonical_name(a["scientific_name"]) == "Carcharhinus leucas"
    assert sources.canonical_name(b["scientific_name"]) == "Sphyrna lewini"
