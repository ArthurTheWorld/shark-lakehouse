"""Gera respostas SIMULADAS no formato (documentado) do OBIS e do GBIF.

Serve para testar o pipeline e para o modo `demo`. Os números produzidos daqui NÃO são dados
de tubarões. As armadilhas plantadas são as que se espera encontrar nos dados reais:
mesmo registro nas duas fontes, dentes fósseis, ponto em (0, 0), coordenada fora da região,
incerteza enorme, ausência registrada, data no futuro e espécie fora da lista.
"""
from __future__ import annotations

import numpy as np

from .config import Config

# espécie -> (lat, lon) do centro do hotspot e mês de pico
HOTSPOTS = {
    "Carcharhinus leucas": (-8.1, -34.9, 3), "Galeocerdo cuvier": (-3.9, -32.4, 8),
    "Carcharodon carcharias": (-30.0, -50.0, 7), "Sphyrna lewini": (-23.0, -42.0, 1),
    "Sphyrna mokarran": (-12.0, -37.0, 12), "Rhincodon typus": (-20.5, -40.0, 4),
    "Carcharias taurus": (-27.0, -48.0, 6), "Prionace glauca": (-25.0, -35.0, 10),
    "Isurus oxyrinchus": (-18.0, -37.5, 9), "Ginglymostoma cirratum": (-3.8, -32.4, 2),
}


def make_records(cfg: Config, n_per_species: int = 120, seed: int = 0) -> dict[str, dict[str, list[dict]]]:
    """Devolve {fonte: {espécie: [registros no formato cru da API]}}."""
    rng = np.random.default_rng(seed)
    obis: dict[str, list[dict]] = {}
    gbif: dict[str, list[dict]] = {}
    nid = 1
    for sp in cfg.species:
        lat0, lon0, peak = HOTSPOTS[sp]
        o, g = [], []
        for i in range(n_per_species):
            month = int(((rng.normal(peak, 1.8) - 1) % 12) + 1)
            lat = float(np.clip(rng.normal(lat0, 1.5), -34.9, 5.9))
            lon = float(np.clip(rng.normal(lon0, 1.5), -54.9, -25.1))
            year = int(rng.integers(1995, 2025))
            day = int(rng.integers(1, 28))
            base = {"scientificName": f"{sp} (Autor, 1800)", "decimalLatitude": round(lat, 4),
                    "decimalLongitude": round(lon, 4), "eventDate": f"{year}-{month:02d}-{day:02d}",
                    "basisOfRecord": "HumanObservation", "coordinateUncertaintyInMeters": float(rng.choice([100, 500, 2000]))}
            o.append({**base, "id": f"obis-{nid}", "dataset_id": f"ds-{i % 5}", "date_year": year})
            if i % 3 == 0:   # um terço também aparece no GBIF (republicado), com outro id
                g.append({**base, "key": 9_000_000 + nid, "datasetKey": f"ds-{i % 5}", "year": year, "month": month,
                          "countryCode": "BR"})
            nid += 1
        # armadilhas
        o.append({"id": f"obis-{nid}", "scientificName": sp, "decimalLatitude": 0.0, "decimalLongitude": 0.0,
                  "eventDate": "2010-05-05"}); nid += 1
        o.append({"id": f"obis-{nid}", "scientificName": sp, "decimalLatitude": 40.0, "decimalLongitude": -3.0,
                  "eventDate": "2010-05-05"}); nid += 1
        o.append({"id": f"obis-{nid}", "scientificName": sp, "decimalLatitude": lat0, "decimalLongitude": lon0,
                  "eventDate": "2999-01-01"}); nid += 1
        g.append({"key": 9_900_000 + nid, "scientificName": sp, "decimalLatitude": lat0, "decimalLongitude": lon0,
                  "eventDate": "1990-01-01", "basisOfRecord": "FOSSIL_SPECIMEN"}); nid += 1
        g.append({"key": 9_900_000 + nid, "scientificName": sp, "decimalLatitude": lat0, "decimalLongitude": lon0,
                  "eventDate": "2001-01-01", "occurrenceStatus": "ABSENT"}); nid += 1
        g.append({"key": 9_900_000 + nid, "scientificName": sp, "decimalLatitude": lat0, "decimalLongitude": lon0,
                  "eventDate": "2002-01-01", "coordinateUncertaintyInMeters": 400000.0}); nid += 1
        g.append({"key": 9_900_000 + nid, "scientificName": "Squalus acanthias", "decimalLatitude": lat0,
                  "decimalLongitude": lon0, "eventDate": "2003-01-01"}); nid += 1
        obis[sp], gbif[sp] = o, g
    return {"OBIS": obis, "GBIF": gbif}


def fake_get(data: dict[str, dict[str, list[dict]]], page_size_override: int | None = None):
    """Servidor falso com a MESMA paginação que o código espera de cada API."""
    def get(url: str, params: dict) -> dict:
        if "obis" in url:
            rows = data["OBIS"].get(params["scientificname"], [])
            size = params["size"]
            start = 0
            if params.get("after"):
                ids = [r["id"] for r in rows]
                start = ids.index(params["after"]) + 1
            return {"total": len(rows), "results": rows[start:start + size]}
        rows = data["GBIF"].get(params["scientificName"], [])
        off, lim = params["offset"], params["limit"]
        return {"offset": off, "limit": lim, "count": len(rows), "endOfRecords": off + lim >= len(rows),
                "results": rows[off:off + lim]}
    return get
