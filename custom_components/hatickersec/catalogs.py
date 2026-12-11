"""The lists TickerSec keeps up to date between versions (shared with the TickerSec PC app):

  local-tv.json   — Local TV stations                 (latest.json: stationsRev / stationsSha256)
  industries.json — industry tickers + watchlist lists (industriesRev / industriesSha256)
  intl.json       — International sources by region   (intlRev / intlSha256)

A copy of each ships with HATickerSec (data/). When TickerSec's latest.json on GitHub names a
newer revision, the new file is downloaded, checked against its published SHA-256 and kept in
Home Assistant's .storage. The newest valid copy wins.
"""
from __future__ import annotations

import hashlib
import json
import logging
from pathlib import Path
import re

from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.storage import Store

from .const import DOMAIN

_LOGGER = logging.getLogger(__name__)

DATA = Path(__file__).parent / "data"
REPO_RAW = "https://raw.githubusercontent.com/Degederon/TickerSec/main"
_HTTP = re.compile(r"^https?://", re.IGNORECASE)


def _valid_stations(d) -> bool:
    return (isinstance(d, dict) and isinstance(d.get("rev"), int) and isinstance(d.get("stations"), list) and d["stations"]
            and isinstance(d.get("states"), dict) and isinstance(d.get("markets"), list)
            and all(isinstance(s, dict) and isinstance(s.get("id"), str) and _HTTP.match(s.get("url") or "") and isinstance(s.get("st"), str)
                    for s in d["stations"]))


def _valid_industries(d) -> bool:
    return (isinstance(d, dict) and isinstance(d.get("rev"), int) and isinstance(d.get("industries"), list) and d["industries"]
            and isinstance(d.get("sources"), list) and isinstance(d.get("watchlists"), list)
            and all(isinstance(i, dict) and isinstance(i.get("id"), str) and isinstance(i.get("name"), str) and isinstance(i.get("terms"), list)
                    for i in d["industries"])
            and all(isinstance(x, dict) and isinstance(x.get("id"), str) and _HTTP.match(x.get("url") or "") for x in d["sources"]))


def _valid_intl(d) -> bool:
    return (isinstance(d, dict) and isinstance(d.get("rev"), int) and isinstance(d.get("regions"), list) and isinstance(d.get("sources"), list)
            and d["sources"] and isinstance(d.get("worldBreaking"), list)
            and all(isinstance(x, dict) and isinstance(x.get("id"), str) and isinstance(x.get("region"), str) and _HTTP.match(x.get("url") or "")
                    for x in d["sources"]))


FILES = {
    # name: (file, latest.json rev key, sha key, validator)
    "localTv": ("local-tv.json", "stationsRev", "stationsSha256", _valid_stations),
    "industries": ("industries.json", "industriesRev", "industriesSha256", _valid_industries),
    "intl": ("intl.json", "intlRev", "intlSha256", _valid_intl),
}


class Catalogs:
    """Local TV, Industries and International lists."""

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self.data: dict[str, dict] = {}
        self._stores = {k: Store(hass, 1, f"{DOMAIN}.catalog_{k}") for k in FILES}

    @property
    def local_tv(self) -> dict:
        return self.data["localTv"]

    @property
    def industries(self) -> dict:
        return self.data["industries"]

    @property
    def intl(self) -> dict:
        return self.data["intl"]

    async def async_load(self) -> None:
        def read_bundled() -> dict:
            return {k: json.loads((DATA / f).read_text(encoding="utf-8")) for k, (f, *_r) in FILES.items()}
        self.data = await self.hass.async_add_executor_job(read_bundled)
        for k, (_f, _r, _s, valid) in FILES.items():
            try:
                saved = await self._stores[k].async_load()
            except Exception:  # noqa: BLE001 - a broken copy is ignored
                saved = None
            if saved and valid(saved) and saved["rev"] > self.data[k]["rev"]:
                self.data[k] = saved

    async def async_refresh(self) -> list[str]:
        """Download newer lists named by TickerSec's latest.json. Returns the names that changed."""
        session = async_get_clientsession(self.hass)
        try:
            async with session.get(f"{REPO_RAW}/latest.json", headers={"Cache-Control": "no-cache"}, timeout=20) as res:
                if res.status != 200:
                    return []
                m = json.loads(await res.text())
        except Exception as err:  # noqa: BLE001 - try again at the next check
            _LOGGER.debug("HATickerSec: couldn't read TickerSec's latest.json: %s", err)
            return []
        changed = []
        for k, (fname, rev_key, sha_key, valid) in FILES.items():
            try:
                rev = int(m.get(rev_key))
            except (TypeError, ValueError):
                continue
            if rev <= self.data[k]["rev"]:
                continue
            try:
                async with session.get(f"{REPO_RAW}/{fname}", headers={"Cache-Control": "no-cache"}, timeout=30) as res:
                    if res.status != 200:
                        continue
                    raw = await res.read()
                if m.get(sha_key) and hashlib.sha256(raw).hexdigest() != m[sha_key]:
                    _LOGGER.warning("HATickerSec: %s didn't match its published checksum — kept the current list", fname)
                    continue
                d = json.loads(raw.decode("utf-8"))
                if not valid(d) or d["rev"] <= self.data[k]["rev"]:
                    continue
                await self._stores[k].async_save(d)
                self.data[k] = d
                changed.append(k)
                _LOGGER.info("HATickerSec: %s updated to list #%s", fname, d["rev"])
            except Exception as err:  # noqa: BLE001 - keep the current list
                _LOGGER.debug("HATickerSec: couldn't update %s: %s", fname, err)
        return changed
