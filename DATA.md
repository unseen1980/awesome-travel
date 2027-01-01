# Travel data

The [MIT license](LICENCE) applies to the code. Each dataset keeps its own terms. See [datasets.json](datasets.json) for record counts, source links, dates and SHA-256 file versions. `updated` tracks changes to our files. Only `asOf` describes a snapshot date. The API exposes this information at `/api/datasets`.

## Route data

- [WhatFliesWhere flight routes](https://whatflieswhere.com/data/routes) supplies [nonstop.json](Routes/nonstop.json) under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). The initial release is WhatFliesWhere (2026), Flight routes, December 26, version 2026.12, [DOI 10.5281/zenodo.25666621](https://doi.org/10.5281/zenodo.25666621). See the file for the current snapshot date. We converted CSV to JSON, omitted coordinates, shortened field names and stored the date once. Each direction counts separately. The file includes upcoming service and may omit seasonal routes. It contains no airline, frequency or timetable data.
- Use this snapshot only for noncommercial purposes. Keep the credit, source, license link and changes with any copy. Commercial users should exclude the snapshot from builds and avoid using its endpoint or obtain separate rights from [WhatFliesWhere](https://whatflieswhere.com/data/routes).
- [routes.json](Routes/routes.json) is the original July 2016 repository archive. It matches the [Travelpayouts export](https://api.travelpayouts.com/data/en/routes.json). [OpenFlights](https://openflights.org/data.php) dates its route coverage to June 2014. Treat airline and equipment records as historical. The original import lacks a documented license chain. Verify rights before redistributing. Never infer current carriers from archive data.

## Sources and transformations

- **Airports** use [OurAirports](https://ourairports.com/data/) public domain coordinates, names and identifiers. We retain unmatched keys as historical for old route lookups. Codes may be reassigned. The IATA map and array cover the same records. The legacy city export keeps its narrower coverage and original offset and network fields. Its altitude is in meters. Unavailable elevations are null.
- **Airport code exceptions** include [IQR](https://centreforaviation.com/data/profiles/airports/siquijor-airport-rpvz) for Siquijor, [PXN](https://www.goindigo.in/airport-directory/india/purnea-pxn.html) for Purnea and MLH for the French side of EuroAirport (OurAirports LFSB). The archive also uses TSO for Tresco, VBM for Blue Mountain Lodge and [JJA for Jajao](https://www.travelmath.com/airport/JJA). We mark those three historical unless the primary source assigns the code. Case-insensitive lookups prefer modern ISL over the archived lowercase key.
- **Cities** retain original identifiers and translations. New airport municipality records match OurAirports to [GeoNames cities500](https://www.geonames.org/export/) by country, municipality and proximity within 60 km. GeoNames data is [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). These additions use an airport code, marked `code_type: "airport"`, and an English name. They may share a municipality. Kyiv and its time zone use the current spelling.
- **Airlines** retain historical operators. Selected corrections use the [IATA directory](https://www.iata.org/en/about/members/airline-list/), [Air India](https://www.airindia.com/in/en/newsroom/press-release/vistara-merger-completed-second-airline.html) and carrier announcements. Activity flags are incomplete. Codes can recur, so single-code lookups prefer active operators.
- **Alliances** track selected full members, excluding affiliate-only listings. See [oneworld](https://www.oneworld.com/members), [SAS joining SkyTeam](https://www.sasgroup.net/newsroom/press-releases/2024/sas-officially-joins-skyteam-global-airline-alliance/), [ITA Airways](https://www.ita-airways.com/gb/en/world-of-ita-airways/discover-ita-airways/star-alliance) and [Asiana leaving Star Alliance](https://newsroom.lufthansagroup.com/en/asiana-airlines-to-exit-star-alliance). Value Alliance remains a legacy list. The monthly job compares Travelpayouts airline and alliance lists for manual review only. Differences include affiliates and obsolete codes.
- **Aircraft** combine the legacy table with additional IATA designators from [OpenFlights](https://openflights.org/data.php) under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Missing identifiers are skipped. Shared designators use one family name.
- **Countries** use [mledoze/countries](https://github.com/mledoze/countries) under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) adapted to the repository's original field names. JSON, YAML, CSV and XML contain the same country set. The phone list keeps its legacy filename for compatibility. It now covers 250 territories, excludes satellite and service numbers and uses one representative dialing prefix or null. Names in 14 languages come from [Unicode CLDR](https://github.com/unicode-org/cldr-json), [Unicode license](Countries/UNICODE-LICENSE.txt). The separate continent lookup follows OurAirports country codes.
- **Maps** use [Natural Earth](https://www.naturalearthdata.com/) public domain 1:10m Admin 0 countries. The world export uses lowercase property keys. Individual country files use matching geometries where identifiers exist. Unmatched territory files and administrative divisions retain their original vintages. Boundaries reflect the source's conventions.
- **IP ranges** use [IP Geolocation by DB-IP](https://db-ip.com/) from [IP to Country Lite](https://db-ip.com/db/download/ip-to-country-lite), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). We filter to IPv4 and quote the three CSV columns. ZZ denotes unknown. Include a link to DB-IP on pages using these results. The legacy SQL header does not contain a database.

Original records with undocumented provenance remain subject to their original terms. No project-wide data license is implied. Preserve attribution and review share-alike requirements before publishing derived databases.

## Maintenance

From the repository root with Python 3.10+, curl and Node.js installed, run

```sh
python3 scripts/refresh.py
python3 -B scripts/datasets.py --update
python3 -B scripts/datasets.py
node scripts/generate-data.mjs
cd "Rest Api"
npm ci --ignore-scripts
npm run build
npm test -- --runInBand
```

The first command downloads sources and rewrites snapshots. Run it on a clean branch. The third command validates committed files offline. [Refresh travel datasets](.github/workflows/refresh.yml) runs monthly on the eighth. Manual dispatch defaults to a dry run. Scheduled updates propose a pull request after validation. Review new and retired codes, licensing and source changes before merging. The historical route file stays fixed.
