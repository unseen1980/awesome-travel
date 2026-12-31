"""Refresh snapshots using Python 3.10+ and curl. Run from repository root."""

import csv
import gzip
import json
import math
import re
import subprocess
import sys
import tempfile
import zipfile
from concurrent.futures import ThreadPoolExecutor
from datetime import date
from pathlib import Path
from xml.etree import ElementTree as ET

LANGS = "en ca da de es fr hu it lt nb nl pl pt sv".split()
TODAY = date.today().isoformat()
MONTH = TODAY[:7]
OA = "https://davidmegginson.github.io/ourairports-data/"
URLS = {
    "airports.csv": OA + "airports.csv",
    "regions.csv": OA + "countries.csv",
    "planes.dat": "https://raw.githubusercontent.com/jpatokal/openflights/master/data/planes.dat",
    "routes.csv": "https://whatflieswhere.com/data/routes.csv",
    "countries.json": "https://raw.githubusercontent.com/mledoze/countries/master/countries.json",
    "cities.zip": "https://download.geonames.org/export/dump/cities500.zip",
    "ip.gz": f"https://download.db-ip.com/free/dbip-country-lite-{MONTH}.csv.gz",
    "map.json": "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_0_countries.geojson",
    **{
        f"{lang}.json": f"https://raw.githubusercontent.com/unicode-org/cldr-json/main/cldr-json/cldr-localenames-full/main/{lang}/territories.json"
        for lang in LANGS
    },
}


def download(folder, name):
    subprocess.run(
        [
            "curl",
            "-fsSL",
            "--retry",
            "2",
            "--max-time",
            "150",
            URLS[name],
            "-o",
            folder / name,
        ],
        check=True,
    )


def read(path):
    return json.loads(Path(path).read_text(encoding="utf8"))


def write(path, data, indent=2, ascii_only=False):
    Path(path).write_text(
        json.dumps(data, ensure_ascii=ascii_only, indent=indent, allow_nan=False)
        + "\n",
        encoding="utf8",
    )


def rows(path):
    with path.open(encoding="utf-8-sig", newline="") as f:
        yield from csv.DictReader(f)


def airports(folder):
    path = "Airports/airports_by_IATA.json"
    records = {k: dict(v, historical=True) for k, v in read(path).items()}
    live = {}
    # Reviewed exceptions documented in DATA.md. Prefer a future primary assignment.
    aliases = {
        "RPVZ": "IQR",
        "VEPU": "PXN",
        "LFSB": "MLH",
        "EGHT": "TSO",
        "US-3342": "VBM",
    }
    exceptions = {}
    for r in rows(folder / "airports.csv"):
        if r["ident"] in aliases:
            exceptions[aliases[r["ident"]]] = r
        code = r["iata_code"]
        if not re.fullmatch("[A-Z]{3}", code) or r["type"] == "closed":
            continue
        assert code not in live, code
        live[code] = r
    assert len(live) >= 9000
    for code, r in exceptions.items():
        if code not in live:
            live[code] = r
    for code, r in live.items():
        records[code] = dict(
            type=r["type"],
            name=r["name"],
            latitude_deg=float(r["latitude_deg"]),
            longitude_deg=float(r["longitude_deg"]),
            elevation_ft=int(r["elevation_ft"]) if r["elevation_ft"] else None,
            continent=r["continent"],
            municipality=r["municipality"],
        )
        if code in ("TSO", "VBM") and r["iata_code"] != code:
            records[code]["historical"] = True
    if "JJA" not in live:
        records["JJA"] = dict(
            type="small_airport",
            name="Jajao Airport",
            latitude_deg=-8.205855,
            longitude_deg=159.281763,
            elevation_ft=None,
            continent="OC",
            municipality="Jajao",
            historical=True,
        )
    live = {k: v for k, v in live.items() if not records[k].get("historical")}
    records = dict(sorted(records.items()))
    write(path, records)
    write(
        "Airports/airports_array.json",
        [dict(v, iata_code=k) for k, v in records.items()],
    )
    # Legacy city export carries extra fields such as UTC offset and network flag.
    countries = {r["code"]: r["name"] for r in rows(folder / "regions.csv")}
    legacy = read("Airports/airports_with_city.json")
    for item in legacy:
        code = item["code"]
        if code not in live:
            item["historical"] = True
            continue
        item.pop("historical", None)
        airport = records[code]
        item.update(
            value=airport["name"],
            city=airport["municipality"] or item.get("city"),
            icao=live[code]["icao_code"] or item.get("icao"),
        )
        item["ctry"] = countries.get(live[code]["iso_country"], item["ctry"])
        ft = airport["elevation_ft"]
        item["coords"].update(
            lat=airport["latitude_deg"],
            lng=airport["longitude_deg"],
            alt=round(ft * 0.3048, 4) if ft is not None else None,
        )
    write("Airports/airports_with_city.json", legacy)
    return live


def cities(folder, live):
    path = "Cities/cities.json"
    records = {r["code"]: r for r in read(path)}
    candidates = {}
    for code, a in live.items():
        if (
            code not in records
            and a["scheduled_service"] == "yes"
            and a["municipality"]
        ):
            candidates.setdefault(
                (a["iso_country"], a["municipality"].casefold()), []
            ).append(code)
    # Only add a city where the airport and GeoNames agree to within 60 km.
    matches = {}
    with (
        zipfile.ZipFile(folder / "cities.zip") as archive,
        archive.open("cities500.txt") as f,
    ):
        for line in f:
            fields = line.decode().strip().split("\t")
            name, country, zone = fields[1], fields[8], fields[17]
            for code in candidates.get((country, name.casefold()), []):
                a = live[code]
                lat, lon = map(float, fields[4:6])
                km = 111 * math.hypot(
                    lat - float(a["latitude_deg"]),
                    (lon - float(a["longitude_deg"])) * math.cos(math.radians(lat)),
                )
                if not zone or km > 60 or km >= matches.get(code, math.inf):
                    continue
                matches[code] = km
                records[code] = dict(
                    code=code,
                    name=name,
                    country_code=country,
                    time_zone=zone,
                    code_type="airport",
                    coordinates=dict(lat=lat, lon=lon),
                    name_translations={"en": name},
                )
    for city in records.values():
        if city["name"] == "Kiev" and city["country_code"] == "UA":
            city["name"] = city["name_translations"]["en"] = "Kyiv"
        if city["time_zone"] == "Europe/Kiev":
            city["time_zone"] = "Europe/Kyiv"
    write(path, list(records.values()))


def routes(folder):
    records, dates = {}, set()
    for r in rows(folder / "routes.csv"):
        pair = r["from_iata"], r["to_iata"]
        assert pair not in records and pair[0] != pair[1]
        dates.add(date.fromisoformat(r["as_of"]).isoformat())
        records[pair] = dict(
            zip(("from", "to"), pair), distance_km=int(r["distance_km"])
        )
    (as_of,) = dates
    path = Path("Routes/nonstop.json")
    if path.exists():
        assert as_of >= read(path)["asOf"], "Older route snapshot"
    write(
        path,
        {
            "publisher": "WhatFliesWhere",
            "source": "https://whatflieswhere.com/data/routes",
            "license": "CC BY-NC 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-nc/4.0/",
            "changes": "Converted to JSON, omitted coordinates and shortened field names.",
            "asOf": as_of,
            "data": [records[k] for k in sorted(records)],
        },
        None,
    )


def aircraft(folder):
    path = "Aircrafts/planes.json"
    names = {r["code"]: r["name"] for r in read(path)}
    with (folder / "planes.dat").open() as f:
        for name, code, _ in csv.reader(f):
            if re.fullmatch("[A-Z0-9]{3}", code):
                names.setdefault(code, name)
    names.update(H25="British Aerospace 125 / Hawker series", E7W="Embraer 175")
    write(path, [dict(code=k, name=v) for k, v in sorted(names.items())])


def countries(folder):
    labels = {
        lang: read(folder / f"{lang}.json")["main"][lang]["localeDisplayNames"][
            "territories"
        ]
        for lang in LANGS
    }
    translated, full = [], []
    for r in read(folder / "countries.json"):
        code = r["cca2"]
        root = r["idd"]["root"].lstrip("+")
        numbers = [root + s for s in r["idd"]["suffixes"]]
        tel = {"SH": "290", "EH": "212", "VA": "39"}.get(
            code, numbers[0] if len(numbers) == 1 else root
        )
        translated.append(
            dict(
                {lang: labels[lang][code] for lang in LANGS},
                tel=int(tel) if tel else None,
            )
        )
        # Keep the original export schema across JSON, CSV, YAML and XML.
        full.append(
            dict(
                name=r["name"],
                tld=r["tld"],
                cca2=code,
                ccn3=r["ccn3"],
                cca3=r["cca3"],
                cioc=r["cioc"],
                currency=list(r["currencies"]),
                callingCode=numbers,
                capital=next(iter(r["capital"]), ""),
                altSpellings=r["altSpellings"],
                region=r["region"],
                subregion=r["subregion"],
                languages=r["languages"],
                translations=r["translations"],
                latlng=r["latlng"],
                demonym=r["demonyms"].get("eng", {}).get("m", ""),
                landlocked=r["landlocked"],
                borders=r["borders"],
                area=r["area"],
            )
        )
    write(
        "Countries/240_countries_in_14_languages.json",
        sorted(translated, key=lambda x: x["en"]),
    )
    write("Countries/countries.json", full, ascii_only=True)
    write("Countries/countries-unescaped.json", full)
    write("Countries/countries.yml", full)  # JSON is a subset of YAML 1.2.

    def flatten(v):
        if isinstance(v, (list, dict)):
            return ",".join(map(flatten, v.values() if isinstance(v, dict) else v))
        return str(v).lower() if isinstance(v, bool) else str(v)

    root = ET.Element("countries")
    with open("Countries/countries.csv", "w", newline="") as f:
        writer = csv.DictWriter(
            f,
            fieldnames=full[0].keys(),
            delimiter=";",
            quoting=csv.QUOTE_ALL,
            lineterminator="\n",
        )
        writer.writeheader()
        for row in full:
            attrs = {k: flatten(v) for k, v in row.items()}
            writer.writerow(attrs)
            ET.SubElement(root, "country", attrs)
    ET.indent(root)
    ET.ElementTree(root).write(
        "Countries/countries.xml", encoding="utf-8", xml_declaration=True
    )
    regions = {
        r["code"]: {k: r[k] for k in ["name", "continent", "wikipedia_link"]}
        for r in rows(folder / "regions.csv")
    }
    write("Countries/countries_by_code.json", regions)
    write(
        "Countries/countries_array.json",
        [dict(code=k, **v) for k, v in regions.items()],
    )


def maps(folder):
    world = read(folder / "map.json")
    for f in world["features"]:
        p = f["properties"] = {k.lower(): v for k, v in f["properties"].items()}
        alpha3, alpha2 = p["iso_a3"], p["iso_a2"]
        if p["adm0_a3"] in ("FRA", "NOR", "KOS"):
            alpha3 = "UNK" if p["adm0_a3"] == "KOS" else p["adm0_a3"]
            alpha2 = p["iso_a2_eh"]
        if re.fullmatch("[A-Z]{3}", alpha3) and re.fullmatch("[A-Z]{2}", alpha2):
            feature = dict(
                type="Feature",
                properties={"cca2": alpha2.lower()},
                geometry=f["geometry"],
            )
            write(
                f"Maps/Countries_GeoJSON/{alpha3.lower()}.geo.json",
                dict(type="FeatureCollection", features=[feature]),
                None,
            )
    write("Maps/Countries_Map.geo.json", world, None)


def ip_ranges(folder):
    with (
        gzip.open(folder / "ip.gz", "rt") as src,
        open("Ip's per country/ip's_per_country.csv", "w", newline="") as dest,
    ):
        writer = csv.writer(dest, quoting=csv.QUOTE_ALL, lineterminator="\n")
        for row in csv.reader(src):
            if ":" not in row[0]:
                writer.writerow(row)


def review_carriers(folder):
    """Report differences, without redistributing the comparison feeds."""
    for name in ("airlines", "alliances"):
        target = folder / f"{name}.json"
        subprocess.run(
            [
                "curl",
                "-fsSL",
                "--retry",
                "2",
                "--max-time",
                "45",
                f"https://api.travelpayouts.com/data/en/{name}.json",
                "-o",
                target,
            ],
            check=True,
        )
    known = {a["iata"] for a in read("Airlines/airlines.json")}
    missing = {a["code"] for a in read(folder / "airlines.json")} - known
    print(f"{len(missing)} potential new airline codes for manual review")
    feeds = {
        a["name"].lower(): set(a["airlines"]) for a in read(folder / "alliances.json")
    }
    for a in read("Alliances/airlines_alliances.json"):
        differences = set(a["airlines"]) ^ feeds.get(a["name"].lower(), set())
        print(
            a["name"], len(differences), "membership differences including affiliates"
        )


def refresh(folder):
    live = airports(folder)
    cities(folder, live)
    routes(folder)
    aircraft(folder)
    countries(folder)
    maps(folder)
    ip_ranges(folder)


if __name__ == "__main__":
    if len(sys.argv) > 1:
        refresh(Path(sys.argv[1]))
    else:
        with tempfile.TemporaryDirectory() as tmp:
            with ThreadPoolExecutor(5) as pool:
                list(pool.map(lambda name: download(Path(tmp), name), URLS))
            review_carriers(Path(tmp))
            refresh(Path(tmp))
