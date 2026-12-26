"""Constants for HATickerSec."""
from __future__ import annotations

import copy

DOMAIN = "hatickersec"
NAME = "HATickerSec"
VERSION = "1.1.3"

SIGNAL_UPDATE = f"{DOMAIN}_update"
EVENT_ALERT = f"{DOMAIN}_alert"

URL_BASE = "/hatickersec_static"
PANEL_URL = "hatickersec"
CREDIT_URL = "https://www.youtube.com/@epomd"

# Settings, kept in .storage/hatickersec.settings.
DEFAULTS: dict = {
    # Which agencies are on, in display order (top bar first).
    "enabled": ["bbc", "npr", "aljazeera"],
    # Per-agency overrides: { id: { color, label } }
    "overrides": {},
    # User-added feeds: [{ id, name, url, lang, color, region: 'Custom' }]
    "custom": [],
    # Local TV (panel → Local TV): whole states, whole TV markets and single stations.
    "localTv": {"states": [], "markets": [], "stations": [], "breakingOnly": False, "perState": False, "own": []},
    # Industry tickers (panel → Industries & Watchlist): ids from industries.json.
    "industries": {"on": []},
    # Organisations to watch for in every ticker.
    "watchlist": {"names": [], "securityOnly": True, "notify": True},
    # Weather alerts (panel → Weather alerts): National Weather Service alerts for these states.
    "weatherAlerts": {"states": [], "warningsOnly": True},
    # International (panel → International): sources go in `enabled`; this holds the World Breaking switch.
    "intl": {"worldBreaking": False},
    "display": {
        "position": "card",     # the tickers show only on dashboards, in HATickerSec cards (1.1.2)
        "maxHeightPctMobile": 10,   # phones and tablets (found by themselves): a card uses at most this much of the screen height, then scrolls
        "maxHeightPct": 50,     # computers: the same, for a computer screen
        "barHeight": 38,
        "gap": 2,
        "fontSize": 17,
        "speed": 90,            # pixels per second
        "opacity": 0.82,        # bar background opacity
        "showLabel": True,
        "showTime": True,       # "12m" after each headline
        "newMinutes": 30,       # headlines younger than this get a NEW tag
        "onlyNew": False,       # True = scroll only headlines that are NEW
        "collapsed": {},        # { 'Cybersecurity': True } = category shown as one combined bar
        "clickThrough": False,  # True = docked bars ignore the mouse
        "alwaysOnTop": False,   # True = docked bars stay above Home Assistant dialogs
        "pauseOnHover": True,
    },
    "updates": {
        "refreshMinutes": 5,
        "maxPerAgency": 15,
        "maxAgeHours": 24,      # 0 = no limit
        "autoCheck": True,      # check for app updates by itself
        "checkHours": 3,
        "manifestUrl": "",      # not used (updates come from GitHub releases)
        "channel": "stable",    # stable | beta (GitHub pre-releases too)
        "hold": "",             # after going back to an older version: don't offer this version (or older) again
    },
    "translation": {
        "enabled": False,
        "target": "en",
        "provider": "google",   # google | mymemory | libre | deepl
        "showOriginalOnHover": True,
        "mymemoryEmail": "",
        "libreUrl": "https://libretranslate.com",
        "libreKey": "",
        "deeplKey": "",
    },
    "alerts": {
        "keywords": [],         # words or phrases, e.g. "Steelers", "Oak Creek", "hurrican*"
        "highlight": True,      # gold highlight on matching headlines
        "glowPasses": 3,        # brand-new alert headlines glow on this many passes (0 = off)
        "notifyKeywords": True,  # alert pop-up for keyword headlines
        "notifyStyle": "popup",  # popup (HATickerSec pop-up) | ha (Home Assistant notification) | both
        "notifyService": "",    # optional notify service for the HA notification, e.g. notify.mobile_app_phone
        "breaking": True,       # detect BREAKING / LIVE / URGENT headlines
        "breakingWords": ["BREAKING", "LIVE", "WATCH LIVE", "URGENT", "JUST IN", "DEVELOPING"],
        "breakingFront": True,  # move breaking headlines to the front of their bar
        "notifyBreaking": False,  # pop-up for breaking headlines
        "chime": False,         # soft sound when a new alert arrives
        "chimeVolume": 0.5,
        "chimeSound": "bell",   # bell | glass | marimba | sonar | newsflash
        "quietHours": True,
        "quietFrom": "22:00",
        "quietTo": "07:00",
    },
    "active": True,             # master switch: False = no tickers, fetching or alerts
    "paused": False,            # scrolling paused on every screen
    "hidden": False,            # not used since 1.1.2 (it hid the tickers laid over every screen)
    "dashboardRev": 2,          # the layout HATickerSec last put on it (2 = tickers only, since 1.1.3)
    "dashboard": "",            # the Breaking News dashboard: "" = still to make, "claimed" = being made, else its address
    "updateNotified": "",       # the version the update pop-up was last shown for
}


# Before 1.1.2 a switch set one share of the screen for every device: 10% (phones and tablets) or 50%.
MOBILE_PCT = {True: 10, False: 50}


def default_settings() -> dict:
    return copy.deepcopy(DEFAULTS)


def merge(base, extra):
    """Deep-merge saved settings over the defaults (lists are replaced, unknown keys kept)."""
    if isinstance(base, list):
        return extra if isinstance(extra, list) else copy.deepcopy(base)
    if isinstance(base, dict):
        out = copy.deepcopy(base)
        for k, v in (extra or {}).items() if isinstance(extra, dict) else []:
            out[k] = merge(base[k], v) if k in base else v
        return out
    return base if extra is None else extra
