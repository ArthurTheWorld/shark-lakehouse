"""Painel do shark-lakehouse: lê o lago Iceberg e mostra o que o pipeline decidiu e por quê."""
from __future__ import annotations

import os
import sys
from pathlib import Path

import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
import streamlit as st

ROOT_DIR = Path(__file__).resolve().parent.parent
sys.path[:0] = [str(ROOT_DIR), str(ROOT_DIR / "dashboard")]
import logic  # noqa: E402

DATA_ROOT = Path(os.environ.get("SHARK_DATA", ROOT_DIR / "data"))

INK, MUTED, SEA, TEAL, SAND, WARN = "#d8e8f0", "#7f9bad", "#06141f", "#3fd0c9", "#e8c872", "#ff7a6b"
PALETTE = [TEAL, SAND, "#7aa7ff", "#c792ea", "#ff9e64", "#9ece6a", "#f7768e", "#73daca", "#e0af68", "#bb9af7"]

st.set_page_config(page_title="Shark Lakehouse", layout="wide", initial_sidebar_state="expanded")

st.markdown(f"""
<style>
  @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=IBM+Plex+Sans:wght@400;500;600&display=swap');
  html, body, [class*="css"] {{ font-family: 'IBM Plex Sans', sans-serif; }}
  .stApp {{ background: radial-gradient(1200px 600px at 85% -10%, #0e3a4f 0%, {SEA} 55%); }}
  h1, h2, h3 {{ font-family: 'Fraunces', serif !important; letter-spacing: -0.01em; }}
  .hero {{ padding: 8px 0 18px 0; border-bottom: 1px solid #16384c; margin-bottom: 18px; }}
  .hero h1 {{ font-size: 2.6rem; margin: 0; color: {INK}; }}
  .hero p {{ color: {MUTED}; margin: 6px 0 0 0; max-width: 62rem; }}
  .kpi {{ background: linear-gradient(180deg, #0f2b3e 0%, #0b2030 100%); border: 1px solid #16384c;
          border-radius: 14px; padding: 16px 18px; }}
  .kpi .v {{ font-family: 'Fraunces', serif; font-size: 2rem; color: {TEAL}; line-height: 1.1; }}
  .kpi .l {{ color: {MUTED}; font-size: 0.82rem; text-transform: uppercase; letter-spacing: .08em; margin-top: 4px; }}
  .note {{ border-left: 3px solid {SAND}; background: #0c2233; padding: 10px 14px; border-radius: 0 10px 10px 0;
           color: {INK}; font-size: 0.92rem; }}
  .stTabs [data-baseweb="tab-list"] {{ gap: 6px; }}
  .stTabs [data-baseweb="tab"] {{ background: #0c2233; border-radius: 10px 10px 0 0; padding: 8px 18px; }}
  .stTabs [aria-selected="true"] {{ background: #123a52; color: {TEAL}; }}
  section[data-testid="stSidebar"] {{ background: #081a28; border-right: 1px solid #16384c; }}
</style>
""", unsafe_allow_html=True)


def kpi(col, value, label):
    col.markdown(f'<div class="kpi"><div class="v">{value}</div><div class="l">{label}</div></div>', unsafe_allow_html=True)


def style(fig, height=380):
    fig.update_layout(height=height, paper_bgcolor="rgba(0,0,0,0)", plot_bgcolor="rgba(0,0,0,0)",
                      font=dict(color=INK, family="IBM Plex Sans, sans-serif"), margin=dict(l=10, r=10, t=40, b=10),
                      legend=dict(bgcolor="rgba(0,0,0,0)"))
    fig.update_xaxes(gridcolor="#16384c", zerolinecolor="#16384c")
    fig.update_yaxes(gridcolor="#16384c", zerolinecolor="#16384c")
    return fig


st.markdown("""
<div class="hero">
  <h1>Shark Lakehouse</h1>
  <p>Registros abertos de tubarões do OBIS e do GBIF, organizados em tabelas Apache Iceberg.
  O painel mostra o que entrou, o que foi rejeitado e por quê, e o que os dados não conseguem dizer.</p>
</div>
""", unsafe_allow_html=True)

data = logic.load_all(DATA_ROOT)
if data is None:
    st.info("O lago ainda não existe. Gere dados simulados com `python -m sharklake demo` "
            "ou colete os reais com `python -m sharklake collect && python -m sharklake build`.")
    st.stop()

cfg, clean = data["cfg"], data["clean"]
species_list = [s for s in cfg.species if s in set(clean["canonical_name"])]
if not species_list:
    st.warning("O lago existe, mas não tem nenhum registro aceito.")
    st.stop()

with st.sidebar:
    st.markdown("### Filtros")
    species = st.selectbox("Espécie", species_list,
                           format_func=lambda s: f"{s}  ({cfg.common.get(s, '')})" if cfg.common.get(s) else s)
    months = st.slider("Meses", 1, 12, (1, 12))
    st.markdown("---")
    st.caption(f"Dados em: {DATA_ROOT}")

t_over, t_map, t_quality, t_lake, t_model = st.tabs(["Visão geral", "Mapa", "Qualidade", "Lago Iceberg", "Modelo"])

with t_over:
    c = st.columns(4)
    kpi(c[0], f"{len(clean):,}".replace(",", "."), "registros únicos")
    kpi(c[1], clean["canonical_name"].nunique(), "espécies")
    kpi(c[2], f"{data['dedupe']['duplicates_removed']:,}".replace(",", "."), "duplicatas entre fontes removidas")
    kpi(c[3], f"{len(data['quarantine']):,}".replace(",", "."), "registros em quarentena")
    st.write("")
    sp = logic.species_table(clean, cfg.common)
    left, right = st.columns([3, 2])
    fig = px.bar(sp.sort_values("registros"), x="registros", y="canonical_name", orientation="h",
                 color_discrete_sequence=[TEAL], title="Registros por espécie", labels={"canonical_name": ""})
    left.plotly_chart(style(fig, 420), width="stretch")
    s = logic.seasonality(clean, species)
    fig = px.bar(s, x="mes", y="registros", color_discrete_sequence=[SAND], title=f"Sazonalidade dos registros: {species}")
    right.plotly_chart(style(fig, 420), width="stretch")
    st.markdown('<div class="note">Sazonalidade de <b>registros</b> não é sazonalidade de <b>tubarões</b>: '
                'mergulho, pesquisa e pesca também variam ao longo do ano.</div>', unsafe_allow_html=True)
    st.dataframe(sp, width="stretch", hide_index=True)

with t_map:
    pts = logic.map_points(clean, species, months)
    st.caption(f"{len(pts):,} registros de {species} entre os meses {months[0]} e {months[1]}".replace(",", "."))
    b = cfg.bbox
    fig = go.Figure()
    fig.add_trace(go.Densitymap(lat=pts["latitude"], lon=pts["longitude"], radius=18, showscale=False,
                                colorscale=[[0, "rgba(6,20,31,0)"], [0.4, "#1b6f86"], [0.75, TEAL], [1, SAND]],
                                hoverinfo="skip"))
    fig.add_trace(go.Scattermap(lat=pts["latitude"], lon=pts["longitude"], mode="markers",
                                marker=dict(size=5, color=SAND, opacity=0.7),
                                text=pts["source"] + " | " + pts["year"].astype(str), hoverinfo="text"))
    fig.update_layout(map=dict(style="carto-darkmatter", zoom=2.6,
                               center=dict(lat=(b["min_lat"] + b["max_lat"]) / 2,
                                           lon=(b["min_lon"] + b["max_lon"]) / 2)))
    st.plotly_chart(style(fig, 560), width="stretch")
    st.markdown('<div class="note">Cada ponto é um registro, não um animal. Regiões com muitos pontos são, em boa parte, '
                'regiões com muitos observadores.</div>', unsafe_allow_html=True)

with t_quality:
    q = data["quarantine"]
    d = data["dedupe"]
    c = st.columns(3)
    kpi(c[0], d["rows"], "linhas no silver (por fonte)")
    kpi(c[1], d["keys_in_both_sources"], "registros presentes em OBIS e GBIF")
    kpi(c[2], len(q), "rejeitados")
    st.write("")
    if len(q):
        r = q.groupby("reject_reason").size().reset_index(name="registros").sort_values("registros")
        fig = px.bar(r, x="registros", y="reject_reason", orientation="h", color_discrete_sequence=[WARN],
                     title="Motivos de rejeição", labels={"reject_reason": ""})
        st.plotly_chart(style(fig, 360), width="stretch")
        bys = q.groupby(["source", "reject_reason"]).size().reset_index(name="registros")
        st.dataframe(bys, width="stretch", hide_index=True)
    else:
        st.write("Nada foi rejeitado.")
    st.markdown('<div class="note">Dentes fósseis aparecem no GBIF como registros de espécies atuais. '
                'A regra de exclusão de fósseis existe por isso.</div>', unsafe_allow_html=True)

with t_lake:
    st.markdown("#### Histórico de snapshots da tabela `silver.occurrence`")
    st.dataframe(data["snapshots"], width="stretch", hide_index=True)
    st.markdown('<div class="note">Cada carga cria um snapshot. Com `python -m sharklake timetravel --snapshot ID` '
                'a tabela é lida como estava naquele momento, sem restaurar backup.</div>', unsafe_allow_html=True)

with t_model:
    res = logic.model_summary(data, species)
    if res is None:
        st.warning("Poucos registros desta espécie para avaliar o modelo.")
    else:
        rows = []
        for name in ("effort_only", "gbm"):
            for kind in ("random", "spatial_block"):
                v = res[name][kind]
                rows.append({"modelo": "só esforço" if name == "effort_only" else "gradient boosting",
                             "validação": "aleatória" if kind == "random" else "por blocos espaciais",
                             "AUC": None if v is None else round(v["auc"], 3)})
        df = pd.DataFrame(rows)
        fig = px.bar(df, x="modelo", y="AUC", color="validação", barmode="group",
                     color_discrete_sequence=[SAND, TEAL], title=f"AUC por tipo de validação: {species}")
        fig.update_yaxes(range=[0, 1])
        st.plotly_chart(style(fig, 380), width="stretch")
        st.markdown(f'<div class="note">{res["n_pos"]} células-mês com registro em {res["n_rows"]}. '
                    'O alvo é "houve registro", não "havia tubarão". Se a validação por blocos ficar bem abaixo da '
                    'aleatória, o modelo estava decorando a vizinhança. Resultados com dados simulados não dizem nada '
                    'sobre tubarões reais.</div>', unsafe_allow_html=True)
