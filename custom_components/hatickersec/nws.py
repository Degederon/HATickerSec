"""National Weather Service: active alerts for one state or territory (Atom).

Panel → Weather alerts picks the states; every feed was tested before it was added (TickerSec 2.8.9).
"""
from __future__ import annotations

STATES = {
    "AL": "Alabama", "AK": "Alaska", "AZ": "Arizona", "AR": "Arkansas", "CA": "California", "CO": "Colorado", "CT": "Connecticut",
    "DE": "Delaware", "DC": "District of Columbia", "FL": "Florida", "GA": "Georgia", "HI": "Hawaii", "ID": "Idaho", "IL": "Illinois",
    "IN": "Indiana", "IA": "Iowa", "KS": "Kansas", "KY": "Kentucky", "LA": "Louisiana", "ME": "Maine", "MD": "Maryland",
    "MA": "Massachusetts", "MI": "Michigan", "MN": "Minnesota", "MS": "Mississippi", "MO": "Missouri", "MT": "Montana",
    "NE": "Nebraska", "NV": "Nevada", "NH": "New Hampshire", "NJ": "New Jersey", "NM": "New Mexico", "NY": "New York",
    "NC": "North Carolina", "ND": "North Dakota", "OH": "Ohio", "OK": "Oklahoma", "OR": "Oregon", "PA": "Pennsylvania",
    "RI": "Rhode Island", "SC": "South Carolina", "SD": "South Dakota", "TN": "Tennessee", "TX": "Texas", "UT": "Utah",
    "VT": "Vermont", "VA": "Virginia", "WA": "Washington", "WV": "West Virginia", "WI": "Wisconsin", "WY": "Wyoming",
    "PR": "Puerto Rico", "GU": "Guam", "AS": "American Samoa", "VI": "U.S. Virgin Islands", "MP": "Northern Mariana Islands",
}
# "Warnings only" keeps warnings and emergencies (danger now or imminent).
WARNINGS = ["warning", "emergency"]


def feed_url(code: str) -> str:
    return f"https://api.weather.gov/alerts/active.atom?area={code}"


def stations() -> list[dict]:
    return [{"id": f"nws-{code.lower()}", "code": code, "name": name, "url": feed_url(code)}
            for code, name in sorted(STATES.items(), key=lambda kv: kv[1])]
