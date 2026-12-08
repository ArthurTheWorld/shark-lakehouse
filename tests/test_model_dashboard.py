import re
import sys
from pathlib import Path

import numpy as np
import pandas as pd
import pytest

from sharklake import model, pipeline, simulate
from sharklake.config import load

CFG = load()
ROOT = Path(__file__).resolve().parent.parent


def cells(seed=0, n_blocks=8, per_block=40, species_rate=0.3, planted=True):
    """Grade de células-mês com autocorrelação espacial: cada bloco 5x5 tem sua própria taxa."""
    rng = np.random.default_rng(seed)
    rows = []
    for bi in range(n_blocks):
        base_lat, base_lon = -30 + (bi // 4) * 5.0, -50 + (bi % 4) * 5.0
        rate = rng.uniform(0.02, 0.9) if planted else species_rate
        for k in range(per_block):
            rows.append({"cell_lat": base_lat + rng.integers(0, 5) + 0.5, "cell_lon": base_lon + rng.integers(0, 5) + 0.5,
                         "month": int(rng.integers(1, 13)), "effort_records": int(rng.integers(1, 30)),
                         "pos": rng.random() < rate})
    df = pd.DataFrame(rows).drop_duplicates(["cell_lat", "cell_lon", "month"]).reset_index(drop=True)
    cell_month = df[df.pos].assign(canonical_name="Galeocerdo cuvier", n_records=lambda d: d.effort_records // 2 + 1)
    effort = df[["cell_lat", "cell_lon", "month", "effort_records"]].copy()
    effort.loc[df.pos.to_numpy(), "effort_records"] += cell_month["n_records"].to_numpy()  # esforço total inclui a espécie
    return cell_month[["canonical_name", "cell_lat", "cell_lon", "month", "n_records"]], effort


def test_esforco_exclui_os_registros_da_propria_especie():
    cm, effort = cells()
    t = model.make_table(cm, "Galeocerdo cuvier", effort)
    merged = t.merge(cm[["cell_lat", "cell_lon", "month", "n_records"]], on=["cell_lat", "cell_lon", "month"], how="left").fillna({"n_records": 0})
    assert ((t["effort_others"] + merged["n_records"]) == t["effort_records"]).all()
    assert (t["effort_others"] >= 0).all()
    assert set(t["target"]) <= {0, 1} and t["target"].sum() == len(cm)


def test_features_ciclicas_do_mes():
    cm, effort = cells()
    t = model.make_table(cm, "Galeocerdo cuvier", effort)
    np.testing.assert_allclose(t["month_sin"] ** 2 + t["month_cos"] ** 2, 1.0)
    dec, jan = t[t.month == 12].iloc[0], t[t.month == 1].iloc[0]
    assert abs(dec.month_cos - jan.month_cos) < 0.2           # dezembro e janeiro ficam vizinhos no círculo


def test_blocos_espaciais_tem_5_graus():
    cm, effort = cells()
    t = model.make_table(cm, "Galeocerdo cuvier", effort)
    assert t["block"].nunique() == 8


def test_validacao_aleatoria_infla_quando_ha_autocorrelacao_espacial():
    """O motivo de existir a validação por blocos: com taxa diferente em cada bloco e
    latitude/longitude como feature, a validação aleatória vê vizinhos e vai bem demais."""
    cm, effort = cells(seed=1, n_blocks=8, per_block=120)
    res = model.evaluate(model.make_table(cm, "Galeocerdo cuvier", effort), n_splits=4)
    rnd, blk = res["gbm"]["random"]["auc"], res["gbm"]["spatial_block"]["auc"]
    assert rnd > blk + 0.05, (rnd, blk)


def test_controle_negativo_sem_sinal_fica_perto_de_0_5():
    cm, effort = cells(seed=2, n_blocks=8, per_block=150, planted=False)
    res = model.evaluate(model.make_table(cm, "Galeocerdo cuvier", effort), n_splits=4)
    assert abs(res["gbm"]["random"]["auc"] - 0.5) < 0.12


def test_poucos_positivos_levanta_erro():
    cm, effort = cells(species_rate=0.0, planted=False)
    with pytest.raises(ValueError, match="poucas"):
        model.evaluate(model.make_table(cm, "Galeocerdo cuvier", effort))


def test_avaliacao_e_deterministica():
    cm, effort = cells(seed=3, per_block=100)
    t = model.make_table(cm, "Galeocerdo cuvier", effort)
    assert model.evaluate(t, seed=5, n_splits=4) == model.evaluate(t, seed=5, n_splits=4)


# --------------------------------------------------------------------------- painel
@pytest.fixture(scope="module")
def lake_root(tmp_path_factory):
    root = tmp_path_factory.mktemp("lake")
    pipeline.run_collect(CFG, root, simulate.fake_get(simulate.make_records(CFG, n_per_species=60)), log=lambda m: None)
    pipeline.run_build(CFG, root)
    return root


def test_logica_do_painel(lake_root):
    import logic
    assert logic.load_all(lake_root / "nao_existe") is None
    d = logic.load_all(lake_root)
    assert len(d["clean"]) == 600 and d["dedupe"]["duplicates_removed"] == 200 and len(d["quarantine"]) == 70
    sp = logic.species_table(d["clean"], CFG.common)
    assert sp["registros"].sum() == 600 and sp.iloc[0]["registros"] >= sp.iloc[-1]["registros"]
    s = logic.seasonality(d["clean"], "Rhincodon typus")
    assert list(s["mes"]) == logic.MONTHS and s["registros"].sum() == (d["clean"]["canonical_name"] == "Rhincodon typus").sum()
    pts = logic.map_points(d["clean"], "Rhincodon typus", (3, 5))
    assert pts["latitude"].notna().all() and len(pts) <= s["registros"].sum()
    assert logic.model_summary(d, "Rhincodon typus") is not None


def test_painel_sobe_sem_excecao_e_sem_lago(lake_root, monkeypatch, tmp_path):
    from streamlit.testing.v1 import AppTest
    monkeypatch.setenv("SHARK_DATA", str(lake_root))
    at = AppTest.from_file(str(ROOT / "dashboard" / "app.py"), default_timeout=120).run()
    assert not at.exception and len(at.tabs) == 5
    at.selectbox[0].set_value("Galeocerdo cuvier").run()
    assert not at.exception
    monkeypatch.setenv("SHARK_DATA", str(tmp_path / "vazio"))
    at2 = AppTest.from_file(str(ROOT / "dashboard" / "app.py"), default_timeout=120).run()
    assert not at2.exception and any("ainda não existe" in i.value for i in at2.info)


RANGES = [(0x1F300, 0x1FAFF), (0x2600, 0x27BF), (0x1F000, 0x1F2FF), (0x2B50, 0x2B50), (0xFE0F, 0xFE0F)]
EMOJI = re.compile("[" + "".join(chr(lo) + "-" + chr(hi) for lo, hi in RANGES) + "]")


def test_sem_emojis_no_projeto():
    offenders = []
    for path in list(ROOT.rglob("*.py")) + list(ROOT.rglob("*.md")) + list(ROOT.rglob("*.yml")) + list(ROOT.rglob("*.toml")):
        if ".venv" in path.parts or "data" in path.parts:
            continue
        if EMOJI.search(path.read_text(encoding="utf-8")):
            offenders.append(str(path.relative_to(ROOT)))
    assert offenders == []


def test_avaliacao_nao_depende_da_ordem_das_linhas():
    # O DuckDB devolve as linhas em ordem variavel; o resultado do modelo nao pode mudar com isso.
    cm, effort = cells(seed=3, per_block=100)
    a = model.evaluate(model.make_table(cm, "Galeocerdo cuvier", effort), n_splits=4)
    b = model.evaluate(model.make_table(cm.sample(frac=1, random_state=1),
                                        "Galeocerdo cuvier", effort.sample(frac=1, random_state=2)), n_splits=4)
    assert a == b


def test_mapa_com_ano_inteiro_nao_perde_registros_sem_mes():
    import logic
    clean = pd.DataFrame({"canonical_name": ["X y"] * 4, "month": [1, 6, None, None],
                          "latitude": [-10.0, -11.0, -12.0, -13.0], "longitude": [-35.0] * 4,
                          "year": [2000] * 4, "source": ["OBIS"] * 4, "dataset_id": ["d"] * 4})
    assert len(logic.map_points(clean, "X y", (1, 12))) == 4
    assert len(logic.map_points(clean, "X y", (1, 3))) == 1
    assert logic.month_coverage(clean, "X y") == {"total": 4, "sem_mes": 2}


def test_painel_sabe_se_os_dados_sao_simulados(lake_root, tmp_path):
    import logic
    from sharklake.pipeline import SIMULATED_MARKER
    assert logic.load_all(lake_root)["simulated"] is False
    (lake_root / SIMULATED_MARKER).write_text("x", encoding="utf-8")
    try:
        assert logic.load_all(lake_root)["simulated"] is True
    finally:
        (lake_root / SIMULATED_MARKER).unlink()


def test_painel_usa_a_flag_de_data():
    sys.path.insert(0, str(ROOT / "dashboard"))
    import logic
    sp = "Carcharhinus leucas"
    clean = pd.DataFrame({
        "canonical_name": [sp] * 5, "month": [1, 1, 1, 1, 3],
        "event_date": [pd.Timestamp("1988-01-01"), pd.Timestamp("1988-01-01"), pd.Timestamp("2001-01-15"), None,
                       pd.Timestamp("2001-03-01")],
        "date_precision": ["day", "range", "day", "month", "day"],
        "date_suspect_default": [True, False, False, False, False],
    })
    assert logic.january_artifacts(clean, sp) == 2              # 1o de janeiro exato + intervalo; so-mes nao conta
    t = logic.date_precision_counts(clean)
    assert dict(zip(t["precisao"], t["registros"])) == {"Dia exato": 3, "Só mês": 1, "Intervalo de datas": 1}
    assert int(t["em_1_jan"].sum()) == 1
    assert logic.january_artifacts(clean.drop(columns=["date_precision", "date_suspect_default"]), sp) == 3
