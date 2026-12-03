from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path

import yaml

DEFAULT = Path(__file__).resolve().parent.parent / "config" / "species.yml"


@dataclass(frozen=True)
class Config:
    species: tuple[str, ...]
    common: dict
    bbox: dict
    max_uncertainty_m: float
    min_year: int
    excluded_basis: frozenset

    def wkt(self) -> str:
        b = self.bbox
        pts = [(b["min_lon"], b["min_lat"]), (b["max_lon"], b["min_lat"]), (b["max_lon"], b["max_lat"]),
               (b["min_lon"], b["max_lat"]), (b["min_lon"], b["min_lat"])]
        return "POLYGON((" + ",".join(f"{x:g} {y:g}" for x, y in pts) + "))"


def load(path: Path | str = DEFAULT) -> Config:
    raw = yaml.safe_load(Path(path).read_text(encoding="utf-8"))
    names = tuple(s["canonical"] for s in raw["species"])
    if len(set(names)) != len(names):
        raise ValueError("espécie repetida em species.yml")
    b = raw["region"]["bbox"]
    if not (-180 <= b["min_lon"] < b["max_lon"] <= 180 and -90 <= b["min_lat"] < b["max_lat"] <= 90):
        raise ValueError("bbox inválida")
    q = raw["quality"]
    return Config(
        species=names, common={s["canonical"]: s.get("common", "") for s in raw["species"]}, bbox=b,
        max_uncertainty_m=float(q["max_coordinate_uncertainty_m"]), min_year=int(q["min_year"]),
        excluded_basis=frozenset(x.upper().replace("_", "") for x in q["excluded_basis_of_record"]),
    )
