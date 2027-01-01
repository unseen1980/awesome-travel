"""Validate committed data offline and publish a versioned source manifest."""

import csv
import hashlib
import ipaddress
import re
import sys
from datetime import date
from pathlib import Path
from xml.etree import ElementTree as ET

from refresh import LANGS, TODAY, read, write

manifest = Path("datasets.json")
previous = read(manifest) if manifest.exists() else {}
result = {}


def dataset(key, file, minimum, source, license, **details):
    path = Path(file)
    version = hashlib.sha256(path.read_bytes()).hexdigest()
    data = read(path) if path.suffix == ".json" else None
    if key == "nonstop":
        details.update({k: v for k, v in data.items() if k != "data"})
        assert details["source"] == source and details["license"] == license
        del details["source"], details["license"]
        assert (
            details["licenseUrl"] == "https://creativecommons.org/licenses/by-nc/4.0/"
        )
        assert date.fromisoformat(details["asOf"]) <= date.today()
        data = data["data"]
    if key == "maps":
        data = data["features"]
    if key == "ip":
        end = -1
        count = 0
        with path.open() as f:
            for start, finish, code in csv.reader(f):
                assert re.fullmatch("[A-Z]{2}", code)
                assert (
                    end
                    < int(ipaddress.IPv4Address(start))
                    <= int(ipaddress.IPv4Address(finish))
                )
                end = int(ipaddress.IPv4Address(finish))
                count += 1
    else:
        count = len(data)
    old = previous.get(key, {})
    assert count >= max(minimum, old.get("count", 0) * 0.9), (key, count)
    updated = old["updated"] if old.get("sha256") == version else TODAY
    if key == "routes":
        updated = details["asOf"]
    if key == "ip":
        details["asOf"] = updated[:7]
    result[key] = dict(
        count=count,
        updated=updated,
        source=source,
        license=license,
        file=file,
        sha256=version,
        **details,
    )
    print(key, count, updated)
    return data


def coords(lat, lon):
    assert -90 <= lat <= 90 and -180 <= lon <= 180


airports = dataset(
    "airports",
    "Airports/airports_by_IATA.json",
    9000,
    "https://ourairports.com/data/",
    "Public domain with legacy records",
)
assert sum(not a.get("historical") for a in airports.values()) >= 9000
for code, a in airports.items():
    assert a["name"] and a["continent"] and a["type"], code
    coords(a["latitude_deg"], a["longitude_deg"])
assert read("Airports/airports_array.json") == [
    dict(v, iata_code=k) for k, v in airports.items()
]
assert airports["TXL"]["historical"] and "Daxing" in airports["PKX"]["name"]
airlines = dataset(
    "airlines",
    "Airlines/airlines.json",
    5900,
    "https://www.iata.org/en/about/members/airline-list/",
    "Curated corrections to legacy data",
)
alliances = dataset(
    "alliances",
    "Alliances/airlines_alliances.json",
    4,
    "https://github.com/unseen1980/awesome-travel/blob/master/DATA.md",
    "Curated membership with legacy Value Alliance",
)
members = [i for a in alliances for i in a["airlines"]]
assert len(set(members)) == len(members)
assert set(members) <= {r["iata"] for r in airlines if r["is_active"]}
planes = dataset(
    "aircraft",
    "Aircrafts/planes.json",
    360,
    "https://openflights.org/data.php",
    "ODbL 1.0",
)
assert len({a["code"] for a in planes}) == len(planes)
cities = dataset(
    "cities",
    "Cities/cities.json",
    9369,
    "https://www.geonames.org/",
    "GeoNames CC BY 4.0 with legacy records",
)
assert len({c["code"] for c in cities}) == len(cities)
for c in cities:
    if c["coordinates"]:
        coords(c["coordinates"]["lat"], c["coordinates"]["lon"])
countries = dataset(
    "countries",
    "Countries/240_countries_in_14_languages.json",
    249,
    "https://github.com/unicode-org/cldr-json",
    "Unicode-3.0 and mledoze ODbL 1.0",
)
assert all(
    all(r[lang] for lang in LANGS) and (r["tel"] is None or r["tel"] > 0)
    for r in countries
)
full = dataset(
    "countryDetails",
    "Countries/countries.json",
    249,
    "https://github.com/mledoze/countries",
    "ODbL 1.0",
)
assert len(countries) == len(full) == len({r["cca2"] for r in full})
assert (
    full
    == read("Countries/countries-unescaped.json")
    == read("Countries/countries.yml")
)
assert len(ET.parse("Countries/countries.xml").getroot()) == len(full)
with open("Countries/countries.csv") as f:
    assert len(list(csv.DictReader(f, delimiter=";"))) == len(full)
archive = dataset(
    "routes",
    "Routes/routes.json",
    64964,
    "https://api.travelpayouts.com/data/en/routes.json",
    "Legacy snapshot, redistribution terms unconfirmed",
    historical=True,
    asOf="2016-07-28",
)
assert len(archive) == 64964
assert (
    result["routes"]["sha256"]
    == "4dd5932c8f8c2b72b83fa329ac1e12c5c4805436cc9f499121e41e8840318aad"
)
missing = {
    r[k]
    for r in archive
    for k in ("departure_airport_iata", "arrival_airport_iata")
    if r[k]
} - airports.keys()
print(len(missing), "archive airport codes without a match")
assert not missing, missing
pairs = dataset(
    "nonstop",
    "Routes/nonstop.json",
    45000,
    "https://whatflieswhere.com/data/routes",
    "CC BY-NC 4.0",
)
assert len({(r["from"], r["to"]) for r in pairs}) == len(pairs)
for r in pairs:
    assert all(re.fullmatch("[A-Z]{3}", r[k]) for k in ("from", "to")), r
    assert r["from"] in airports and r["to"] in airports, r
    assert r["from"] != r["to"] and 0 < r["distance_km"] <= 20040
world = dataset(
    "maps",
    "Maps/Countries_Map.geo.json",
    235,
    "https://www.naturalearthdata.com/",
    "Public domain",
)
assert all(f["geometry"]["coordinates"] for f in world)
dataset(
    "ip",
    "Ip's per country/ip's_per_country.csv",
    300000,
    "https://db-ip.com/db/download/ip-to-country-lite",
    "CC BY 4.0",
)
if sys.argv[1:] == ["--update"]:
    write(manifest, result)
else:
    assert previous == result, (
        "Regenerate datasets.json with python3 scripts/datasets.py --update"
    )
