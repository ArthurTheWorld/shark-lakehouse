"""Coleta e normalização de OBIS e GBIF.

ATENÇÃO: os nomes de campos e parâmetros abaixo vêm da documentação pública das duas APIs e
foram escritos SEM acesso a elas (a rede do ambiente de desenvolvimento as bloqueia). Os testes
usam respostas simuladas com esse formato. Rode `python -m sharklake collect --max-records 200`
no seu computador e, se algum campo vier diferente, ajuste os `_pick(...)` de `parse_*`.
"""
from __future__ import annotations

import gzip
import json
import time
from datetime import datetime, timezone
from pathlib import Path
from typing import Callable, Iterator

OBIS_URL = "https://api.obis.org/v3/occurrence"
GBIF_URL = "https://api.gbif.org/v1/occurrence/search"
RETRY_STATUS = {429, 500, 502, 503, 504}

GetJson = Callable[[str, dict], dict]


def http_get_json(url: str, params: dict, *, retries: int = 4, backoff: float = 2.0,
                  sleep: Callable[[float], None] = time.sleep) -> dict:  # pragma: no cover - rede real
    import requests

    for attempt in range(retries + 1):
        r = requests.get(url, params=params, timeout=60, headers={"User-Agent": "shark-lakehouse/0.1 (portfolio)"})
        if r.status_code in RETRY_STATUS and attempt < retries:
            sleep(backoff * (2 ** attempt))
            continue
        r.raise_for_status()
        return r.json()
    raise RuntimeError("inalcançável")


def fetch_with_retry(get: Callable[[], tuple[int, dict]], retries: int = 4, backoff: float = 2.0,
                     sleep: Callable[[float], None] = time.sleep) -> dict:
    """Lógica de retry isolada para ser testada sem rede. `get` devolve (status, corpo)."""
    for attempt in range(retries + 1):
        status, body = get()
        if status in RETRY_STATUS:
            if attempt == retries:
                raise RuntimeError(f"HTTP {status} após {retries} novas tentativas")
            sleep(backoff * (2 ** attempt))
            continue
        if status >= 400:
            raise RuntimeError(f"HTTP {status}")
        return body
    raise RuntimeError("inalcançável")


# ----------------------------------------------------------------------------- paginação
def iter_obis(species: str, wkt: str, get: GetJson, page_size: int = 1000,
              max_records: int | None = None) -> Iterator[list[dict]]:
    """OBIS pagina por cursor: `after` = id do último registro da página anterior."""
    after, seen = None, 0
    while True:
        params = {"scientificname": species, "geometry": wkt, "size": page_size}
        if after:
            params["after"] = after
        raw = get(OBIS_URL, params).get("results") or []
        if not raw:
            return
        page = raw if max_records is None else raw[: max_records - seen]
        yield page
        seen += len(page)
        if max_records is not None and seen >= max_records:
            return
        if len(raw) < page_size:
            return
        after = raw[-1].get("id")
        if not after:
            return


def iter_gbif(species: str, wkt: str, get: GetJson, page_size: int = 300,
              max_records: int | None = None, hard_cap: int = 100_000) -> Iterator[list[dict]]:
    """GBIF pagina por offset e recusa offset+limit > 100.000 (limite da API de busca)."""
    offset, seen = 0, 0
    while offset + page_size <= hard_cap:
        body = get(GBIF_URL, {"scientificName": species, "geometry": wkt, "hasCoordinate": "true",
                              "limit": page_size, "offset": offset})
        results = body.get("results") or []
        if not results:
            return
        if max_records is not None:
            results = results[: max_records - seen]
        yield results
        seen += len(results)
        offset += page_size
        if body.get("endOfRecords") or (max_records is not None and seen >= max_records):
            return


# ----------------------------------------------------------------------------- bronze
def write_bronze(root: Path, source: str, species: str, page_no: int, records: list[dict],
                 now: datetime | None = None) -> Path:
    """Guarda a resposta CRUA (um arquivo por página) para permitir reprocessar sem chamar a API."""
    now = now or datetime.now(timezone.utc)
    safe = species.lower().replace(" ", "_")
    path = root / "bronze" / source / f"ingest_date={now:%Y-%m-%d}" / f"{safe}_{page_no:05d}.jsonl.gz"
    path.parent.mkdir(parents=True, exist_ok=True)
    with gzip.open(path, "wt", encoding="utf-8") as fh:
        for rec in records:
            fh.write(json.dumps({"_fetched_at": now.isoformat(), "_species_query": species, "record": rec},
                                ensure_ascii=False) + "\n")
    return path


def read_bronze(root: Path, source: str) -> Iterator[tuple[str, dict, str]]:
    for path in sorted((root / "bronze" / source).glob("ingest_date=*/*.jsonl.gz")):
        with gzip.open(path, "rt", encoding="utf-8") as fh:
            for line in fh:
                row = json.loads(line)
                yield row["_species_query"], row["record"], row["_fetched_at"]


# ----------------------------------------------------------------------------- parsing
def _pick(rec: dict, *keys):
    for k in keys:
        v = rec.get(k)
        if v not in (None, ""):
            return v
    return None


def _num(v):
    try:
        f = float(v)
    except (TypeError, ValueError):
        return None
    return f if f == f and f not in (float("inf"), float("-inf")) else None


def _date_parts(rec: dict):
    """Aceita eventDate ISO (inclusive intervalo 'a/b', usa o início) ou year/month/day soltos."""
    raw = _pick(rec, "eventDate", "date_start")
    if isinstance(raw, (int, float)):  # OBIS devolve date_start em milissegundos epoch
        try:
            d = datetime.fromtimestamp(raw / 1000, tz=timezone.utc).date()
            return d.year, d.month, d
        except (OverflowError, OSError, ValueError):
            raw = None
    if isinstance(raw, str):
        head = raw.split("/")[0].strip()
        for fmt in ("%Y-%m-%dT%H:%M:%S%z", "%Y-%m-%dT%H:%M:%SZ", "%Y-%m-%dT%H:%M:%S", "%Y-%m-%d"):
            try:
                d = datetime.strptime(head, fmt).date()
                return d.year, d.month, d
            except ValueError:
                continue
        try:
            y = int(head[:4])
            m = int(head[5:7]) if len(head) >= 7 and head[4] == "-" else None
            return y, m, None
        except ValueError:
            pass
    y = _pick(rec, "year", "date_year")
    m = _pick(rec, "month")
    try:
        return (int(y) if y is not None else None, int(m) if m is not None else None, None)
    except (TypeError, ValueError):
        return None, None, None


def canonical_name(name: str | None) -> str | None:
    """'Carcharodon carcharias (Linnaeus, 1758)' -> 'Carcharodon carcharias' (gênero + espécie)."""
    if not name:
        return None
    parts = str(name).replace("×", " ").split()
    if len(parts) < 2:
        return None
    return f"{parts[0].capitalize()} {parts[1].lower()}"


def parse_obis(rec: dict, species_query: str, fetched_at: str) -> dict:
    y, m, d = _date_parts(rec)
    return {
        "source": "OBIS", "source_record_id": str(_pick(rec, "id", "occurrenceID") or ""),
        "scientific_name": _pick(rec, "scientificName", "species"),
        "latitude": _num(_pick(rec, "decimalLatitude")), "longitude": _num(_pick(rec, "decimalLongitude")),
        "event_date": d, "year": y, "month": m,
        "depth_m": _num(_pick(rec, "depth", "minimumDepthInMeters")),
        "coordinate_uncertainty_m": _num(_pick(rec, "coordinateUncertaintyInMeters")),
        "basis_of_record": _pick(rec, "basisOfRecord"), "dataset_id": _pick(rec, "dataset_id", "datasetID"),
        "country_code": _pick(rec, "countryCode", "country"),
        "occurrence_status": _pick(rec, "occurrenceStatus"), "species_query": species_query,
        "fetched_at": fetched_at,
    }


def parse_gbif(rec: dict, species_query: str, fetched_at: str) -> dict:
    y, m, d = _date_parts(rec)
    return {
        "source": "GBIF", "source_record_id": str(_pick(rec, "key", "gbifID") or ""),
        # "species" e o nome aceito ja interpretado pelo GBIF. "scientificName" pode vir como
        # codigo BOLD (registro de DNA) ou com grafia errada da fonte original.
        "scientific_name": _pick(rec, "species", "scientificName"),
        "latitude": _num(_pick(rec, "decimalLatitude")), "longitude": _num(_pick(rec, "decimalLongitude")),
        "event_date": d, "year": y, "month": m,
        "depth_m": _num(_pick(rec, "depth")),
        "coordinate_uncertainty_m": _num(_pick(rec, "coordinateUncertaintyInMeters")),
        "basis_of_record": _pick(rec, "basisOfRecord"), "dataset_id": _pick(rec, "datasetKey"),
        "country_code": _pick(rec, "countryCode"),
        "occurrence_status": _pick(rec, "occurrenceStatus"), "species_query": species_query,
        "fetched_at": fetched_at,
    }


PARSERS = {"OBIS": parse_obis, "GBIF": parse_gbif}
