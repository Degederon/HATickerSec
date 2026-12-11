"""Categories offered when HATickerSec is first set up (the welcome step).

Each one installs a small, ready-picked set of sources.
"""
from __future__ import annotations

from .presets import PRESETS


def _all(region: str) -> list[str]:
    """Every source in a group, in catalog order."""
    return [p["id"] for p in PRESETS if p["region"] == region]


STARTER: list[dict] = [
    {"id": "cyberbreaking", "icon": "⚡", "name": "Cyber Breaking News", "desc": "One ticker, consolidated feed: zero-days, breaches, ransomware and CISA/FBI warnings from top security sources", "category": "Cyber Breaking News", "sources": _all("Cyber Breaking News")},
    {"id": "usbreaking", "icon": "🚨", "name": "Breaking Across the U.S.", "desc": "One ticker, consolidated feed: explosions, fires, evacuations and disasters from local TV stations nationwide", "category": "Breaking Across the U.S.", "sources": _all("Breaking Across the U.S.")},
    {"id": "power", "icon": "⚡", "name": "Power Related News", "desc": "One ticker, consolidated feed: power outage news, ERCOT/CenterPoint and major utilities, local restoration updates and outage counts", "category": "Power Related News", "sources": _all("Power Related News")},
    {"id": "telecom", "icon": "📶", "name": "Internet & Telecom News", "desc": "One ticker, consolidated feed: Xfinity, Spectrum, AT&T, Verizon, T-Mobile, Starlink and more, 911 outages and Downdetector user-report news", "category": "Internet & Telecom News", "sources": _all("Internet & Telecom News")},
    {"id": "outages", "icon": "⚠️", "name": "Service Outages", "desc": "One ticker, consolidated feed: outages at AWS, Azure, Microsoft 365, Google Cloud, Cloudflare, GitHub and more", "category": "Service Outages", "sources": _all("Service Outages")},
    {"id": "advisories", "icon": "🧩", "name": "Vendor Security Advisories", "desc": "One ticker, consolidated feed: Microsoft, Cisco, Fortinet, Palo Alto, Chrome and other patch-now advisories", "category": "Vendor Security Advisories", "sources": _all("Vendor Security Advisories")},
    {"id": "us", "icon": "🇺🇸", "name": "U.S. News", "desc": "All the major U.S. news agencies", "category": "United States", "sources": _all("United States")},
    {"id": "threatintel", "icon": "🔬", "name": "Threat Intelligence", "desc": "Research from Talos, Unit 42, Google/Mandiant, Check Point, SentinelLabs and more", "category": "Threat Intelligence", "sources": _all("Threat Intelligence")},
    {"id": "breaches", "icon": "🔓", "name": "Data Breaches", "desc": "New breaches from Have I Been Pwned, DataBreaches.net, Ransomware.live and the news", "category": "Data Breaches", "sources": _all("Data Breaches")},
    {"id": "world", "icon": "🌍", "name": "World News", "desc": "What is happening around the globe", "sources": ["bbcworld","aljazeera"]},
    {"id": "cyber", "icon": "🛡️", "name": "Cybersecurity", "desc": "Every cybersecurity source: hacks, breaches and research", "category": "Cybersecurity", "sources": _all("Cybersecurity")},
    {"id": "govcyber", "icon": "🏛️", "name": "Government Cyber Alerts", "desc": "Every government source: CISA, FBI & IC3, UK, Canada, Australia", "category": "Government Cyber Alerts", "sources": _all("Government Cyber Alerts")},
    {"id": "tech", "icon": "💻", "name": "Technology", "desc": "Gadgets, software and the tech industry", "category": "Technology", "sources": ["ars","verge","techcrunch"]},
    {"id": "science", "icon": "🔭", "name": "Science & Space", "desc": "Discoveries, NASA and the night sky", "category": "Science & Space", "sources": ["nasa","spacecom","bbcsci"]},
    {"id": "health", "icon": "🩺", "name": "Health", "desc": "Medicine, wellness and public health", "category": "Health", "sources": ["nprhealth","bbchealth","who"]},
    {"id": "business", "icon": "📈", "name": "Business & Markets", "desc": "Markets, money and the economy", "category": "Business & Markets", "sources": ["cnbc","marketwatch","bbcbiz"]},
    {"id": "sports", "icon": "🏈", "name": "Sports", "desc": "Scores, trades and big games", "category": "Sports", "sources": ["espn","cbssports","bbcsport"]},
    {"id": "weather", "icon": "🌪️", "name": "Weather & Disasters", "desc": "Hurricanes, earthquakes and alerts", "category": "Weather & Disasters", "sources": ["nhc","usgs","gdacs"]},
    {"id": "gaming", "icon": "🎮", "name": "Gaming", "desc": "Game news, reviews and releases", "category": "Gaming", "sources": ["pcgamer","ign","polygon"]},
]
