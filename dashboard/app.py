"""Painel do shark-lakehouse: lê o lago Iceberg e mostra o que o pipeline decidiu e por quê."""
from __future__ import annotations

import os
import sys
from pathlib import Path

import pandas as pd
import plotly.graph_objects as go
import streamlit as st

ROOT_DIR = Path(__file__).resolve().parent.parent
sys.path[:0] = [str(ROOT_DIR), str(ROOT_DIR / "dashboard")]
import logic  # noqa: E402

DATA_ROOT = Path(os.environ.get("SHARK_DATA", ROOT_DIR / "data"))

# Uma cor de destaque, usada só no dado em foco. O resto é escala de cinza.
ACCENT, INK, MUTED, DIM, RULE = "#BF5FFF", "#EDEDED", "#8A8A8A", "#3A3A3A", "#2A2A2A"
MONO = "IBM Plex Mono, Consolas, monospace"

st.set_page_config(page_title="Shark Lakehouse", page_icon=":material/waves:", layout="wide",
                   initial_sidebar_state="collapsed")

TANK_HTML = """
<div class="band">
  <div class="tank" aria-hidden="false"></div>
  <div class="copy">
    <h1 class="tank-title"></h1>
    <p class="tank-sub"></p>
  </div>
</div>
"""

TANK_CSS = """
.band { position: relative; height: 280px; overflow: hidden; background: #000;
        border-bottom: 1px solid #2a2a2a; }
.tank { position: absolute; inset: 0; isolation: isolate; }
.copy { position: absolute; left: 0; bottom: 20px; max-width: 44rem; padding: 14px 22px 14px 0;
        background: rgba(0, 0, 0, 0.86); pointer-events: none; }
.tank-title { margin: 0; font-family: var(--st-heading-font); font-weight: 600; font-size: 2.6rem;
              letter-spacing: -0.02em; line-height: 1.05; color: var(--st-text-color); }
.tank-sub { margin: 8px 0 0 0; font-family: var(--st-font); font-size: 1rem; line-height: 1.5;
            color: #a3a3a3; max-width: 40rem; }
"""

shark_tank = st.components.v2.component(
    "shark_tank", html=TANK_HTML, css=TANK_CSS,
    js=(ROOT_DIR / "dashboard" / "components" / "shark_tank.js").read_text(encoding="utf-8"),
)


def style(fig: go.Figure, height: int = 360, title: str | None = None) -> go.Figure:
    fig.update_layout(height=height, paper_bgcolor="rgba(0,0,0,0)", plot_bgcolor="rgba(0,0,0,0)",
                      font=dict(color=INK, family="IBM Plex Sans, sans-serif", size=13),
                      margin=dict(l=8, r=8, t=44 if title else 8, b=8), showlegend=False,
                      title=dict(text=title, font=dict(size=15, color=INK), x=0, xanchor="left") if title else None,
                      hoverlabel=dict(bgcolor="#111111", bordercolor=RULE, font=dict(family=MONO, color=INK)))
    fig.update_xaxes(gridcolor="#1C1C1C", zerolinecolor=RULE, linecolor=RULE, tickfont=dict(family=MONO, color=MUTED))
    fig.update_yaxes(gridcolor="#1C1C1C", zerolinecolor=RULE, linecolor=RULE, tickfont=dict(color=MUTED))
    return fig


fmt = logic.fmt_int

shark_tank(key="tank", height=280, data={
    "title": "Shark Lakehouse",
    "subtitle": "Registros abertos de tubarões do OBIS e do GBIF em tabelas Apache Iceberg. "
                "O que entrou, o que foi barrado e por quê, e o que os dados não conseguem dizer.",
})

data = logic.load_all(DATA_ROOT)
if data is None:
    st.info("O lago ainda não existe. Gere dados simulados com `python -m sharklake demo` "
            "ou colete os reais com `python -m sharklake collect && python -m sharklake build`.",
            icon=":material/database:")
    st.stop()

cfg, clean = data["cfg"], data["clean"]
species_list = [s for s in cfg.species if s in set(clean["canonical_name"])]
if not species_list:
    st.warning("O lago existe, mas não tem nenhum registro aceito.", icon=":material/warning:")
    st.stop()

if data["simulated"]:
    st.warning("Estes dados são simulados pelo `demo`. Nenhum número aqui descreve tubarões reais.",
               icon=":material/science:")

snap = data["snapshots"]
last_load = pd.to_datetime(snap["committed_at"]).max() if len(snap) else None
st.caption(f"Lago local · {fmt(len(snap))} snapshot(s) · última carga "
           f"{last_load.tz_convert('America/Sao_Paulo').strftime('%d/%m/%Y %H:%M') if last_load is not None else 'sem carga'}")

species = st.selectbox(
    "Espécie (vale para sazonalidade, mapa e modelo)", species_list,
    format_func=lambda s: f"{s} · {cfg.common.get(s)}" if cfg.common.get(s) else s)

t_over, t_map, t_quality, t_lake, t_model = st.tabs([
    ":material/filter_alt: Visão geral", ":material/map: Mapa", ":material/rule: Qualidade",
    ":material/database: Lago Iceberg", ":material/query_stats: Modelo"])

with t_over:
    st.header("Do que chegou ao que ficou")
    f = logic.funnel(data)
    colors = [MUTED if t == "etapa" else DIM if t == "corte" else ACCENT for t in f["tipo"]]
    labels = [("menos " if t == "corte" else "") + fmt(v) for v, t in zip(f["registros"], f["tipo"])]
    fig = go.Figure(go.Bar(x=f["registros"], y=f["etapa"], orientation="h", marker_color=colors,
                           text=labels, textposition="outside", textfont=dict(family=MONO, color=INK),
                           customdata=f["detalhe"], hovertemplate="%{y}: %{x}<br>%{customdata}<extra></extra>",
                           cliponaxis=False))
    fig.update_yaxes(autorange="reversed")
    fig.update_xaxes(showgrid=False, showticklabels=False, range=[0, f["registros"].max() * 1.15])
    st.plotly_chart(style(fig, 300), width="stretch",
                    alt="Funil: " + "; ".join(f"{e} {fmt(v)}" for e, v in zip(f["etapa"], f["registros"])))
    for _, r in f[f["detalhe"] != ""].iterrows():
        st.caption(f"**{r['etapa']}.** {r['detalhe']}")

    left, right = st.columns([3, 2], gap="large")
    sp = logic.species_table(clean, cfg.common)
    order = sp.sort_values("registros")
    fig = go.Figure(go.Bar(x=order["registros"], y=order["canonical_name"], orientation="h",
                           marker_color=[ACCENT if s == species else DIM for s in order["canonical_name"]],
                           hovertemplate="%{y}: %{x} registros<extra></extra>"))
    left.plotly_chart(style(fig, 380, "Registros únicos por espécie"), width="stretch",
                      alt=f"Registros por espécie; {species} em destaque com "
                          f"{fmt(int(sp.loc[sp.canonical_name == species, 'registros'].iloc[0]))}")
    s = logic.seasonality(clean, species)
    fig = go.Figure(go.Bar(x=s["mes"], y=s["registros"], marker_color=MUTED,
                           hovertemplate="%{x}: %{y} registros<extra></extra>"))
    right.plotly_chart(style(fig, 380, "Registros por mês"), width="stretch",
                       alt=f"Registros de {species} por mês")
    jan = logic.january_artifacts(clean, species)
    note = ("Sazonalidade de registros não é sazonalidade de tubarões: mergulho, pesquisa e pesca também "
            "variam ao longo do ano.")
    if jan:
        note += (f" {fmt(jan)} registros desta espécie estão marcados com data suspeita (1º de janeiro exato) "
                 "ou só um intervalo de datas; em geral, só o ano era conhecido, então a barra de janeiro está inflada.")
    right.caption(note)

    with st.expander("Tabela por espécie", icon=":material/table:"):
        st.dataframe(sp, hide_index=True, width="stretch", column_config={
            "canonical_name": st.column_config.TextColumn("Espécie"),
            "nome_popular": st.column_config.TextColumn("Nome popular"),
            "registros": st.column_config.NumberColumn("Registros únicos", format="localized"),
            "primeiro_ano": st.column_config.NumberColumn("Primeiro ano", format="plain"),
            "ultimo_ano": st.column_config.NumberColumn("Último ano", format="plain"),
            "fontes": st.column_config.NumberColumn("Fontes"),
        })

with t_map:
    months = st.slider("Meses", 1, 12, (1, 12), help="Registros sem mês informado só entram com o ano inteiro.")
    pts = logic.map_points(clean, species, months)
    cov = logic.month_coverage(clean, species)
    if tuple(months) == (1, 12):
        st.caption(f"{fmt(len(pts))} registros de {species}. Cada ponto é um registro, não um animal; "
                   "regiões com muitos pontos são, em boa parte, regiões com muitos observadores.")
    else:
        st.caption(f"{fmt(len(pts))} de {fmt(cov['total'])} registros de {species} entre os meses "
                   f"{months[0]} e {months[1]}; {fmt(cov['sem_mes'])} não informam o mês e ficam fora deste filtro.")
    b = cfg.bbox
    if len(pts):
        center = dict(lat=float(pts["latitude"].mean()), lon=float(pts["longitude"].mean()))
    else:
        center = dict(lat=(b["min_lat"] + b["max_lat"]) / 2, lon=(b["min_lon"] + b["max_lon"]) / 2)
    fig = go.Figure(go.Scattermap(
        lat=pts["latitude"], lon=pts["longitude"], mode="markers",
        marker=dict(size=6, color=ACCENT, opacity=0.75),
        customdata=pts[["source", "year", "dataset_id"]].astype(str).to_numpy(),
        hovertemplate="%{customdata[0]} · %{customdata[1]}<br>dataset %{customdata[2]}<extra></extra>"))
    fig.update_layout(map=dict(style="carto-darkmatter", zoom=3, center=center))
    st.plotly_chart(style(fig, 560), width="stretch", alt=f"Mapa com {fmt(len(pts))} registros de {species}")

with t_quality:
    q = data["quarantine"]
    d = data["dedupe"]
    c1, c2, c3 = st.columns(3)
    c1.metric("Linhas no silver (por fonte)", fmt(d["rows"]), border=True)
    c2.metric("Em OBIS e GBIF ao mesmo tempo", fmt(d["keys_in_both_sources"]), border=True)
    c3.metric("Na quarentena", fmt(len(q)), border=True)
    if len(q):
        r = q.groupby("reject_reason").size().reset_index(name="registros").sort_values("registros")
        r["motivo"] = r["reject_reason"].map(logic.REASONS_PT).fillna(r["reject_reason"])
        top = r["registros"].max()
        fig = go.Figure(go.Bar(x=r["registros"], y=r["motivo"], orientation="h",
                               marker_color=[ACCENT if v == top else DIM for v in r["registros"]],
                               text=[fmt(v) for v in r["registros"]], textposition="outside",
                               textfont=dict(family=MONO, color=INK), cliponaxis=False,
                               hovertemplate="%{y}: %{x}<extra></extra>"))
        fig.update_xaxes(showgrid=False, showticklabels=False, range=[0, top * 1.2])
        st.plotly_chart(style(fig, 80 + 48 * len(r), "Por que cada registro foi para a quarentena"),
                        width="stretch", alt="; ".join(f"{m}: {v}" for m, v in zip(r["motivo"], r["registros"])))
        bys = q.groupby(["source", "reject_reason"]).size().reset_index(name="registros")
        bys["reject_reason"] = bys["reject_reason"].map(logic.REASONS_PT).fillna(bys["reject_reason"])
        st.dataframe(bys, hide_index=True, width="stretch", column_config={
            "source": st.column_config.TextColumn("Fonte"),
            "reject_reason": st.column_config.TextColumn("Motivo"),
            "registros": st.column_config.NumberColumn("Registros", format="localized"),
        })
    else:
        st.caption("Nenhum registro foi para a quarentena nesta carga.")
    prec = logic.date_precision_counts(data["clean"])
    if len(prec):
        st.dataframe(prec, hide_index=True, width="stretch", column_config={
            "precisao": st.column_config.TextColumn("Precisão da data"),
            "registros": st.column_config.NumberColumn("Registros únicos", format="localized"),
            "em_1_jan": st.column_config.NumberColumn("Em 1º de janeiro", format="localized"),
        })
        st.caption("A data não é barrada: o registro fica, com a precisão marcada. 1º de janeiro exato "
                   "costuma ser preenchimento padrão de quem só sabia o ano.")
    fossils = int((q["reject_reason"] == "fossil_or_excluded_basis").sum()) if len(q) else 0
    st.caption(f"Fósseis barrados nesta carga: {fmt(fossils)}. A regra existe porque dentes fósseis aparecem "
               "no GBIF como registros de espécies atuais.")

with t_lake:
    st.header("Snapshots da tabela silver.occurrence")
    view = snap.copy()
    if len(view):
        view["committed_at"] = pd.to_datetime(view["committed_at"]).dt.tz_convert("America/Sao_Paulo")
        view["snapshot_id"] = view["snapshot_id"].astype(str)
    st.dataframe(view, hide_index=True, width="stretch", column_config={
        "snapshot_id": st.column_config.TextColumn("Snapshot"),
        "operation": st.column_config.TextColumn("Operação"),
        "committed_at": st.column_config.DatetimeColumn("Gravado em", format="DD/MM/YYYY HH:mm:ss"),
    })
    st.caption("Cada carga cria um snapshot. `python -m sharklake timetravel --snapshot ID` lê a tabela como estava "
               "naquele momento, sem restaurar backup.")

with t_model:
    res = logic.model_summary(data, species)
    if res is None:
        st.warning(f"{species} tem poucas células-mês com e sem registro para separar em 5 grupos de validação. "
                   "Colete mais registros (`collect` sem `--max-records`) para avaliar.", icon=":material/info:")
    else:
        rows = []
        for name in ("effort_only", "gbm"):
            for kind in ("random", "spatial_block"):
                v = res[name][kind]
                rows.append({"modelo": "Só esforço" if name == "effort_only" else "Gradient boosting",
                             "validação": "aleatória" if kind == "random" else "por blocos espaciais",
                             "AUC": None if v is None else v["auc"], "folds": None if v is None else v["folds"]})
        df = pd.DataFrame(rows)
        fig = go.Figure()
        for kind, color in (("aleatória", MUTED), ("por blocos espaciais", ACCENT)):
            sub = df[df["validação"] == kind]
            fig.add_trace(go.Bar(name=f"Validação {kind}", x=sub["modelo"], y=sub["AUC"], marker_color=color,
                                 text=[("" if a is None else f"{a:.3f}".replace(".", ",")) for a in sub["AUC"]],
                                 textposition="outside", textfont=dict(family=MONO, color=INK), cliponaxis=False,
                                 hovertemplate=f"{kind}: %{{y:.3f}}<extra></extra>"))
        fig.add_hline(y=0.5, line=dict(color=MUTED, width=1, dash="dot"),
                      annotation_text="0,5 = acaso", annotation_position="top left",
                      annotation_font=dict(family=MONO, color=MUTED, size=12))
        fig.update_layout(barmode="group", bargap=0.4)
        fig.update_yaxes(range=[0, 1.08], title=None)
        style(fig, 400, f"AUC por tipo de validação: {species}")
        # legenda no canto direito, na linha do titulo, para nao cobrir o texto
        fig.update_layout(showlegend=True, margin=dict(t=56),
                          legend=dict(orientation="h", x=1, xanchor="right", y=1.0, yanchor="bottom",
                                      font=dict(color=INK), bgcolor="rgba(0,0,0,0)"))
        st.plotly_chart(fig,
                        width="stretch",
                        alt="; ".join(f"{m}, validação {v}: {'sem valor' if a is None else round(a, 3)}"
                                      for m, v, a in zip(df["modelo"], df["validação"], df["AUC"])))
        g = df[df["modelo"] == "Gradient boosting"].set_index("validação")["AUC"]
        if g.notna().all():
            gap = g["aleatória"] - g["por blocos espaciais"]
            st.metric("Quanto a validação aleatória infla o gradient boosting",
                      f"{gap:+.3f}".replace(".", ","), border=True,
                      help="AUC com validação aleatória menos AUC com validação por blocos espaciais de 5 graus.")
        st.caption(f"{fmt(res['n_pos'])} células-mês com registro, em {fmt(res['n_rows'])}. O alvo é \"houve registro\", "
                   "não \"havia tubarão\". AUC mede quanto o modelo ordena bem as células com e sem registro: 0,5 é "
                   "acaso, 1 é perfeito. Se a validação por blocos fica bem abaixo da aleatória, o modelo estava "
                   "decorando a vizinhança.")
