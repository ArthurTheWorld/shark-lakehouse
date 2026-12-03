"""Regras de qualidade. Cada registro rejeitado vai para a quarentena COM o motivo,
em vez de sumir: dá para auditar o que foi descartado e por quê."""
from __future__ import annotations

from datetime import date

from .config import Config
from .sources import canonical_name

REASONS = (
    "missing_species", "species_not_monitored", "missing_coordinates", "invalid_coordinates",
    "null_island", "outside_region", "coordinate_too_uncertain", "fossil_or_excluded_basis",
    "absence_record", "invalid_date", "missing_record_id",
)


def check(rec: dict, cfg: Config, today: date | None = None) -> str | None:
    """Devolve o PRIMEIRO motivo de rejeição ou None se o registro é aceitável."""
    today = today or date.today()
    if not rec.get("source_record_id"):
        return "missing_record_id"
    name = canonical_name(rec.get("scientific_name"))
    if not name:
        return "missing_species"
    if name not in cfg.species:
        return "species_not_monitored"
    lat, lon = rec.get("latitude"), rec.get("longitude")
    if lat is None or lon is None:
        return "missing_coordinates"
    if not (-90 <= lat <= 90 and -180 <= lon <= 180):
        return "invalid_coordinates"
    if lat == 0 and lon == 0:
        return "null_island"
    b = cfg.bbox
    if not (b["min_lon"] <= lon <= b["max_lon"] and b["min_lat"] <= lat <= b["max_lat"]):
        return "outside_region"
    unc = rec.get("coordinate_uncertainty_m")
    if unc is not None and unc > cfg.max_uncertainty_m:
        return "coordinate_too_uncertain"
    basis = (rec.get("basis_of_record") or "").upper().replace("_", "")
    if basis in cfg.excluded_basis:
        return "fossil_or_excluded_basis"
    if str(rec.get("occurrence_status") or "").upper() == "ABSENT":
        return "absence_record"
    y, d = rec.get("year"), rec.get("event_date")
    if y is not None and (y < cfg.min_year or y > today.year):
        return "invalid_date"
    if d is not None and d > today:
        return "invalid_date"
    return None


def normalize(rec: dict) -> dict:
    out = dict(rec)
    out["canonical_name"] = canonical_name(rec.get("scientific_name"))
    out["occurrence_id"] = f"{rec['source']}:{rec['source_record_id']}"
    lat, lon = rec.get("latitude"), rec.get("longitude")
    out["dedupe_key"] = None if lat is None or lon is None else "|".join([
        out["canonical_name"] or "", f"{lat:.4f}", f"{lon:.4f}",
        str(rec.get("event_date") or (f"{rec['year']}-{rec['month']}" if rec.get("year") else "")),
    ])
    return out


def split(records: list[dict], cfg: Config, today: date | None = None) -> tuple[list[dict], list[dict]]:
    good, bad = [], []
    for rec in records:
        reason = check(rec, cfg, today)
        if reason is None:
            good.append(normalize(rec))
        else:
            base = normalize(rec) if rec.get("source_record_id") else dict(rec)
            bad.append({**base, "reject_reason": reason})
    return good, bad
