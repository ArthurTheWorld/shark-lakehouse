"""Modelo de "onde existem registros" por célula e mês, com avaliação que respeita a geografia.

O que isto NÃO é: um modelo de onde os tubarões estão. Os dados são só de presença e refletem
onde há observadores, pesquisas e pesca. Por isso:
  * o alvo é "a célula tem ao menos um registro daquela espécie neste mês" (observação, não presença real);
  * o esforço amostral entra como feature e como baseline;
  * a validação cruzada é por BLOCOS espaciais (5 x 5 graus), porque a validação aleatória
    deixa células vizinhas, quase iguais, caírem em treino e teste e infla a métrica.
"""
from __future__ import annotations

import numpy as np
import pandas as pd
from sklearn.ensemble import GradientBoostingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import roc_auc_score
from sklearn.model_selection import GroupKFold, StratifiedKFold
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

BLOCK_DEG = 5.0
FEATURES = ["cell_lat", "cell_lon", "month_sin", "month_cos", "log_effort"]


def make_table(cell_month: pd.DataFrame, species: str, effort: pd.DataFrame) -> pd.DataFrame:
    """Linhas = células/meses com algum esforço; alvo = a espécie foi registrada ali."""
    pos = (cell_month[cell_month["canonical_name"] == species]
           [["cell_lat", "cell_lon", "month", "n_records"]].rename(columns={"n_records": "own_records"}))
    df = effort.merge(pos, on=["cell_lat", "cell_lon", "month"], how="left")
    df["own_records"] = df["own_records"].fillna(0)
    df["target"] = (df["own_records"] > 0).astype(int)
    # Esforço = registros das OUTRAS espécies naquela célula e mês. Incluir os da própria espécie
    # vazaria o alvo para dentro da feature.
    df["effort_others"] = df["effort_records"] - df["own_records"]
    df["month_sin"] = np.sin(2 * np.pi * df["month"] / 12)
    df["month_cos"] = np.cos(2 * np.pi * df["month"] / 12)
    df["log_effort"] = np.log1p(df["effort_others"])
    df["block"] = (np.floor(df["cell_lat"] / BLOCK_DEG).astype(int).astype(str) + "_"
                   + np.floor(df["cell_lon"] / BLOCK_DEG).astype(int).astype(str))
    # O DuckDB nao garante a ordem das linhas. O sorteio dos folds e o subsample do boosting
    # dependem da ordem, entao sem ordenar o mesmo lago dava AUCs diferentes a cada execucao.
    return df.sort_values(["cell_lat", "cell_lon", "month"], kind="mergesort").reset_index(drop=True)


def _models(seed: int):
    return {
        "effort_only": make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000, random_state=seed)),
        "gbm": GradientBoostingClassifier(n_estimators=120, max_depth=3, learning_rate=0.08, subsample=0.8,
                                          random_state=seed),
    }


def _cols(name: str):
    return ["log_effort"] if name == "effort_only" else FEATURES


def evaluate(df: pd.DataFrame, seed: int = 0, n_splits: int = 5) -> dict:
    y = df["target"].to_numpy()
    if y.min() == y.max() or y.sum() < n_splits or (1 - y).sum() < n_splits:
        raise ValueError("poucas células positivas/negativas para validar")
    out = {"n_rows": int(len(df)), "n_pos": int(y.sum()), "n_blocks": int(df["block"].nunique())}
    groups = df["block"].to_numpy()
    n_groups = len(set(groups))
    for name in ("effort_only", "gbm"):
        X = df[_cols(name)]
        res = {}
        for kind in ("random", "spatial_block"):
            if kind == "random":
                splits = StratifiedKFold(n_splits, shuffle=True, random_state=seed).split(X, y)
            else:
                if n_groups < n_splits:
                    res[kind] = None
                    continue
                splits = GroupKFold(n_splits).split(X, y, groups)
            aucs = []
            for tr, te in splits:
                if y[tr].min() == y[tr].max() or y[te].min() == y[te].max():
                    continue
                m = _models(seed)[name].fit(X.iloc[tr], y[tr])
                aucs.append(roc_auc_score(y[te], m.predict_proba(X.iloc[te])[:, 1]))
            res[kind] = {"auc": float(np.mean(aucs)), "std": float(np.std(aucs)), "folds": len(aucs)} if aucs else None
        out[name] = res
    return out
