<div align="center">
	<div>
		<img width="240" src="Assets/airplane_logo.svg" alt="Awesome Travel">
	</div>
</div>

# Awesome-Travel

A curated list of awesome travel resources to help you build the next travel app.

🌐 **Interactive explorer:** [unseen1980.github.io/awesome-travel](https://unseen1980.github.io/awesome-travel/) — search, filter and try the data in the browser.

[Dataset versions and licenses](DATA.md) · [REST API](Rest%20Api/README.md) · [Machine-readable metadata](datasets.json)

The [nonstop route snapshot](Routes/nonstop.json) comes from [WhatFliesWhere](https://whatflieswhere.com/data/routes) under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). It covers airport pairs and distances for noncommercial use. The [2016 archive](Routes/routes.json) contains historical airline records. The MIT license covers the code. Data licenses vary by source.

**Star [the repository](https://github.com/unseen1980/awesome-travel) before submitting a pull request.** Stars do not guarantee acceptance, but helps!

### Flights

| API            | Description                      | Link                                                                                            |
| -------------- | -------------------------------- | ----------------------------------------------------------------------------------------------- |
| Skyscanner     | Skyscanner for Business          | [Go!](https://developers.skyscanner.net/docs/intro)                                             |
| Sabre          | Sabre® Dev Studio                | [Go!](https://developer.sabre.com/product-catalog)                                              |
| Galileo        | Travelopro Galileo GDS API       | [Go!](https://www.travelopro.com/galileo-gds-api-integration.php)                               |
| Amadeus        | Amadeus Travel APIs              | [Go!](https://developers.amadeus.com)                                                           |
| Rome2rio       | Rome2rio API partner program     | [Go!](https://www.rome2rio.com/)                                                  |
| Travelfusion   | Travelfusion search and book api | [Go!](https://xmldocs.travelfusion.com/travelfusion-direct-connect-xml-api/search-and-book-api) |
| Ebookers       | Ebookers API                     | [Go!](https://www.ebookers.com/p/network-affiliate)                                             |
| Allmyles       | Allmyles Flights API             | [Go!](https://docs.allmyles.com/)                                                               |
| Trawex         | Trawex Universal Flight API      | [Go!](https://www.trawex.com/flight-api.php)                                                    |
| ADS-B Exchange | ADS-B Exchange API               | [Go!](https://www.adsbexchange.com/data/)                                                       |
| Aviation Edge  | Global Database and API          | [Go!](https://aviation-edge.com/)                                                               |
| Ignav          | Live flight prices and booking links for AI agents and travel apps | [Go!](https://ignav.com)                                                                        |
| Stopover Planner | Live Google Flights prices (GBP) with booking links: stopover itineraries, country-wide and explore-everywhere search | [Go!](https://rapidapi.com/stopover-labs-stopover-labs-default/api/stopover-planner) |
| APIbase | Unified flight API for AI agents: Amadeus + Sabre GDS wrapped in MCP. Search, price, status, routes. | [Go!](https://apibase.pro) |
| AlphaOSINT Google Flights | Unofficial Google Flights scraper returning one-way, round-trip and multi-city prices, airlines, stops and durations as JSON (REST + MCP, paid) | [Go!](https://alphaosint.com/sources/google-flights-api/) |
| Whentofly | Cheapest flight fares by month, weekend or trip length, with booking links, no key (REST + MCP) | [Go!](https://whentofly.io/free-flight-api) |
| ScrapingRabbit Google Flights | Unofficial Google Flights API returning one-way and round-trip fares, airlines, times, stops and CO2 estimates as JSON (REST, 1,000 free credits, then paid) | [Go!](https://scrapingrabbit.com/apis/google-flights-search) |
| Ktemia | Live flight, hotel and car rental prices from 100+ airlines and booking sites, with each seller's booking link. Free tier | [Go!](https://www.ktemia.com/docs/api/) |
| Bowmark | Live flight fares from travel sites for AI agents over MCP or REST. Search only, no ticketing. First 300 runs free, then pay per run | [Go!](https://bowmark.ai) |

### Flight data

| API         | Description              | Link                                                          |
| ----------- | ------------------------ | ------------------------------------------------------------- |
| Flightstats | Flight Data Services API | [Go!](https://developer.flightstats.com/api-docs/airports/v1) |
| SkyLink API | ADS-B positions, flight status, METAR/TAF weather, NOTAMs and airport data in one versioned API | [Go!](https://skylinkapi.com/docs/) |
| Flare fare snapshot | Open CSV/JSON of observed low fares with route reference prices (CC BY 4.0 for the compilation) | [Go!](https://flareflights.com/fare-snapshot.html) |
| FlightTracker.dev | Free real-time flight status tracker, airport codes, and airline route lookup tool | [Go!](https://flighttracker.dev/) |
| MileArc Flight Distance API | Free, no-key CORS JSON API and remote MCP server for WGS-84 Vincenty great-circle distance (mi/km/nm), initial bearing, block time, and EU261/UK261 distance bands across 4,080 OurAirports scheduled airports (MIT geodesic lib & 72-route CSV benchmark) | [Go!](https://flightmilecalculator.com/api/) |
| DepartGuru deal feeds | RSS of checked travel deals, mostly flights below the usual price, from Helsinki, Tallinn, Riga, Vilnius, Kaunas, Stockholm, Oslo and Copenhagen, one feed per city in up to 7 languages. Free, no key | [Go!](https://departguru.com/en/feeds/) |
| UK Airline Cabin Bag Dimensions (2026) | Open JSON/CSV dataset & Python CLI checker (MIT) covering free underseat & overhead dimensions for 9 UK carriers (Ryanair 40x30x20, Wizz Air, easyJet 45x36x20, BA, Jet2, TUI, Virgin, Aer Lingus, Loganair) with official policy links | [Go!](https://github.com/saerda8/uk-airline-cabin-bag-dimensions-2026) |
| LYVOTRA Flight Price Index | Open CSV of the cheapest cached round-trip fares per month for 62 routes from TLV, LHR, CDG and JFK, 12 months ahead, refreshed monthly (CC BY 4.0) | [Go!](https://github.com/nivk55/lyvotra-flight-price-index) |
| Google Flights (unofficial, Apify) | Prices and itineraries scraped from Google Flights; paid per result | [Go!](https://apify.com/cprussin/google-flights-prices) |
### Airport services

| API    | Description    | Link                                       |
| ------ | -------------- | ------------------------------------------ |
| FlySFO | FlySFO.com API | [Go!](https://developers.flysfo.com/index) |
| AirportArc | Global airport directory, great-circle distance and flight time calculator | [Go!](https://airportarc.com/) |
| Transferise | Private airport-to-hotel transfers: location search, live vehicle quotes and booking (REST API + remote Streamable HTTP MCP). REST API key required; free sandbox, no setup or monthly fees. AI assistant access is free; booked transfers are paid. | [Developer API](https://transferise.com/developers) - [MCP Setup](https://github.com/airportransferise/transferise-mcp) || WhatFliesWhere | Free embeddable map and list of an airport's nonstop routes, with airlines and days flown | [Go!](https://whatflieswhere.com/embed/jfk) |
| Mubboo Airport-to-City-Centre Access Index | Open CSV dataset (CC BY 4.0) for 60 cities: official published public-transport times/fares and taxi figures, with a source register. September 2026 snapshot; 46 verified journey times, not live estimates. | [Go!](https://mubboo.flights/research/airport-city-access-index) |
| Airport to City Fares | Open CSV dataset (CC BY 4.0): 86 official fares from 41 airports to the city centre in 23 countries, each with the operator's source link and check date. December 2026 snapshot; free, no key. | [Go!](https://github.com/mimzyflow/airport-city-fares) |
| Türkiye Vibe Antalya Facts | Open JSON dataset & documented factual register (CC BY 4.0): primary-sourced Antalya Airport (AYT) transit, Antalyakart, taxi, museum & entry-rule facts ([llms-full.txt](https://turkiyevibe.com/llms-full.txt)) | [Go!](https://turkiyevibe.com/antalya-facts.json) |

| AirHub Open Data | Open JSON dataset (CC BY 4.0) for 30 airports: 347 ground-transfer options with fares, journey times, first/last departures, official free Wi-Fi SSIDs and 377 official source links; plus a zero-dependency embeddable transfer-cost widget (MIT). Checked 2026-12-22 and 2026-12-25; free, no key. | [Go!](https://github.com/hmmh180909-netizen/airhub-open-data) |

| LocalExchangeRates Airport FX & Cash Rates API | Open CSV/JSON dataset (CC BY 4.0) ranking airport currency kiosk markups across 30 major international hubs plus a free, keyless CORS JSON API for live street-level cash exchange rates in 322 cities and 34 airport guides ([llms.txt](https://localexchangerates.com/llms.txt)) | [Go!](https://localexchangerates.com/developers/) |
| Roboride Airport Transfer & Robotaxi Open Data | Open CC BY 4.0 CSV/JSON dataset and free remote MCP server (`https://roboride.cc/api/mcp`) covering US robotaxi service areas & airport pickup rules (Waymo, Zoox, Tesla), cross-timezone airport transfer booking deadlines across 26 airports, and 70-airport luggage storage coverage | [Go!](https://roboride.cc/airport-transfer-deadline) |

### Hotels / Rentals

| API         | Description                    | Link                                                  |
| ----------- | ------------------------------ | ----------------------------------------------------- |
| EAN         | Expedia Affiliate Network      | [Go!](https://developer.expediapartnersolutions.com/) |
| Hotels.com  | Hotels.com API                 | [Go!](https://rapidapi.com/apidojo/api/hotels4)       |
| Tripadvisor | Tripadvisor Content API        | [Go!](https://developer-tripadvisor.com/content-api/) |
| Stay22      | Hotels Close to Events API     | [Go!](https://www.stay22.com/docs)                    |
| Allmyles    | Allmyles Hotels API            | [Go!](https://docs.allmyles.com/)                     |
| Airbnb      | Airbnb API                     | [Go!](https://www.airbnb.co.uk/partner)               |
| Booking.com | Booking.com API                | [Go!](https://developers.booking.com/api)             |
| StayingAPI | Airbnb, Booking.com, Vrbo & Google Hotels listing, pricing & availability data (REST + MCP) | [Go!](https://stayingapi.com) |
| Kurtaxe | German tourist tax (Kurtaxe) rates by municipality, each quoted from the municipal statute, with a stay calculator. Keyless JSON, CC BY 4.0 | [Go!](https://keyset.cloud/kurtaxe/api/) |
| Perceptlayer | Search and listing data from Airbnb, Booking.com, Vrbo, Expedia, Agoda, Hostelworld, Google Hotels and 19 more travel sites as JSON, one API key (REST + MCP) | [Go!](https://perceptlayer.com/verticals/travel) |
| Irmu | Booking.com search: properties from the first results page as JSON rows, plus general web scraping, screenshots and ChatGPT answers (REST + MCP, free tier) | [Go!](https://irmu.com) |
| Tapline | Airbnb and Expedia hotel and flight data as structured JSON over REST, plus remote MCP server, 100 free credits | [Go!](https://tapline.sh/docs) |
| October listing photo data | Vacation rental photography prices (63 photographers in 24 US markets) and the photo rules of Airbnb, Vrbo, Booking.com and 8 more platforms, each row with its source. Keyless CSV and JSON, CC BY 4.0 | [Go!](https://www.october-ai.com/data) |
| iQuota | Live availability, rates and direct booking at independent hotels and holiday rentals that contract with their owners; pay at the property (REST + MCP) | [Go!](https://iquota.io/developers) |
| LuxAtolls | Every Maldives resort on LuxAtolls with its starting price, transfer and its cost, meal plans, house-reef rating and who it suits, plus resort menus, atoll guides and flights to Malé. Remote MCP server, free, no key. | [Go!](https://luxatolls.com/mcp/) |
| Scrapia | Airbnb and Google Maps data as JSON: up to 18 Airbnb listings per request (title, type, total and nightly price, rating, reviews, bedrooms, coordinates, URL) and 20 Google Maps places per request. REST, API key, free tier 100 requests/month | [Go!](https://scrapia.tech/airbnb-api) |
| Boutiqo open hotel data | What 2,036 small hotels in 60 European cities say on their own websites: parking, breakfast and dog fees, lifts, wheelchair rooms, pools. CSV files (CC BY 4.0, December 2026 snapshot, source page and read date per answer), plus a free remote MCP server for the live version, no key. | [Go!](https://github.com/founden-bot/small-hotels-europe-open-data) |
| Points & Stays | Verified travel fine-print CC BY 4.0 datasets (Q1 2027 resort rates, award resort-fee waivers, Mexico/Caribbean mandatory tourist taxes, airline bag/delay rules & live points transfer bonuses) with OpenAPI 3.1 and a keyless read-only remote MCP server (`https://pointsandstays-mcp.team-f86.workers.dev/mcp`) | [Go!](https://pointsandstays.com/data/) |
| ClearCaption Google Hotels | Google Hotels prices for your dates: nightly and total price, rating, the price on each booking site, price calendar and reviews as JSON (REST + MCP, paid per hotel) | [Go!](https://apify.com/clearcaption/google-hotels-scraper) |
| Hotels and Pets | Pet friendly US hotels with each pet policy read into fee, weight limit, pets per room and cat rule (about 2,200 hotels, 120 towns). Remote MCP server, free, no key. | [Go!](https://www.hotelsandpets.com/mcp/) |
| Vacation Rental Protocol | Open CC0 standard by Rouiada Abbas: verify a vacation rental stay offer signed by the host's own domain (Ed25519 keys at /.well-known); open test vectors and a zero-dependency verifier on npm. No API key, no registration | [Go!](https://vacationrentalprotocol.com) |
| Soho Houses Map Dataset | Open dataset of all 58 Soho House locations (WGS84 GeoJSON & CSV), 2026 membership prices, 28 bedroom rules, 49 private clubs, and nearest non-member hotels. Keyless GeoJSON/CSV, CC BY 4.0 | [Go!](https://github.com/founden-bot/soho-houses-locations) |
| Points or Cash | 12 hotel price indexes (Las Vegas, Miami, New York and its airports, New Orleans, London, Paris and more): a typical room on each sampled night against a quiet night, with sold-out counts and the event behind it, each night dated. Plus credit card points transfer ratios and current transfer bonuses. Keyless JSON and CSV per city, CC BY 4.0, and a remote MCP server (free, no key). Disclosure: I run it. | [Go!](https://pointsorcash.app/facts) |
| StayAPI | Real-time hotel data, rates, and guest reviews API for Booking.com, Expedia, Agoda, Tripadvisor, Google Hotels, and Airbnb. REST, API key; 50 free requests on signup; paid plans from $49/month. Disclosure: I built StayAPI. | [Go!](https://stayapi.com/docs) |
| FullyBookable | Reads one hotel website and returns five answers and a score as JSON: hotel details, named rooms, published rates and booking path that software can read, each with what was seen. Read-only, no key (REST with OpenAPI + remote MCP server). Made by us | [Go!](https://fullybookable.com/for-agents) |
### Car rentals

| API        | Description                                          | Link                                              |
| ---------- | ---------------------------------------------------- | ------------------------------------------------- |
| Skyscanner | Skyscanner Car Hire Live                             | [Go!](https://developers.skyscanner.net/docs/carhire-live-prices/overview) |
| Cartrawler | Car Booking Engine (signup for partnership required) | [Go!](https://www.cartrawler.com/ct/)             |
| Allmyles   | Allmyles Car Rental API                              | [Go!](https://docs.allmyles.com/)                 |
| CheapCarRent | Car rental search MCP: 15,000 pickup points in 46 countries, 19 languages. Streamable HTTP, no auth, read-only. | [Go!](https://cheapcarent.com/developers) |

### Yacht rentals

| API         | Description                                 | Link                                                                |
| ----------- | ------------------------------------------- | ------------------------------------------------------------------- |
| MMK Systems | Booking Manager API                         | [Go!](https://app.swaggerhub.com/apis-docs/mmksystems/bm-api/2.0.0) |
| Sedna       | Sedna API. Сan give a description for free  | [Go!](https://www.sednasystem.io/)           |
| NauSYS      | NauSYS API. Сan give a description for free | [Go!](https://www.nausys.com/)                                      |

### Cruises

| API        | Description                                                                                | Link                         |
| ---------- | ------------------------------------------------------------------------------------------ | ---------------------------- |
| CruiseFeed | Structured cruise itinerary, pricing and ship data across cruise lines, ports and regions  | [Go!](https://cruisefeed.io) |
| CruiseBarMath Open Cruise Index | Open CC0-1.0 JSON/CSV dataset of 2026 cruise beverage package break-even tariffs (10 major fleets) and DIY shore port vs. ship excursion costs (10 ports) | [Go!](https://github.com/DONJELESEIN/cruise-drink-and-port-diy-index-2026) |

### Events

| API         | Description                             | Link                                                      |
| ----------- | --------------------------------------- | --------------------------------------------------------- |
| Active      | Search for Events, Classes, Campgrounds | [Go!](http://developer.active.com/)                       |
| Gadventures | Adventure Activities                    | [Go!](https://developers.gadventures.com/docs/index.html) |
| PredictHQ   | Events API for Travel                   | [Go!](https://www.predicthq.com/events/travel)            |
| Latino Events | Latin American concert and festival listings: city iCal feeds and a remote MCP server | [Go!](https://events.lat/llms.txt) |
| Japan Concert Ticketing Dataset | Open MIT JSON/CSV dataset of Japan's 7 live-event ticketing platforms (+81 SMS/card/transfer rules), 2027 festivals & 8 major stadiums/domes (capacities, gate-to-station exit routing; free, no key) | [Go!](https://github.com/sparrowwwwwww/japan-concert-ticketing-guide) |

### Destinations/Cities/Countries Content

| API           | Description                                                    | Link                                                               |
| ------------- | -------------------------------------------------------------- | ------------------------------------------------------------------ |
| Bucketlist.nl | One published travel or life experience idea per day, with image, theme & destination | [Go!](https://bucketlist.nl/samenwerken?lang=en#droom-van-de-dag) |
| Firecrawl | API for AI agents to search, scrape and interact with the web. Research destinations and get travel pages as Markdown or JSON. Firecrawl Alexandria adds travel sources such as Agoda, Amtrak and U.S. State Department advisories. REST + MCP. | [Go!](https://www.firecrawl.dev/alexandria/categories/travel) |
| UnveilMap capital streets | Street length of the urban areas of 11 European capitals: km of public streets, OSM street ways, urban area km², street density and walking-time estimates, measured from OpenStreetMap (Dec 2026) inside Natural Earth urban areas. Method documented, CSV, ODbL (© OpenStreetMap contributors), free, no key. | [Go!](https://unveilmap.com/research/walk-every-street-european-capitals/) |
| cv.cm | Country reference data for travel apps: plug types with mains voltage and frequency (240 countries and territories), driving side (242) and emergency numbers (225), from Wikidata and checked by hand. REST (OpenAPI 3.1) and a remote MCP server, JSON or CSV, free, no key, CORS open. Data CC0. | [Go!](https://cv.cm/en/api/) |
| Modalità Aereo Europe Travel Open Data | Free CC BY 4.0 CSV & JSON datasets (no key, no auth): 58 European airport-to-city public transit fares/times, 7-airline carry-on baggage rules, 25-city European weekend budget index, and 10 secondary low-cost airport comparisons (December 2026 snapshot), paired with 213 curated city guides and web calculators | [Go!](https://github.com/Giovanui323/europe-travel-open-data) |
| Shenzhen Decoded | Free no-auth remote MCP server for China/Shenzhen travel: passport entry/visa-free rule checks, live Hong Kong–Shenzhen border queue times (HK Immigration open data), and dated payment/eSIM/transit guides. | [Go!](https://www.shenzhendecoded.com/en/tools/china-travel-guide) |
| Prefectures Japan Trip API | Free, no-key JSON API (OpenAPI 3.1) and remote MCP server for Japan travel rules, tax-free & customs duty calculators (18 home countries), Shinkansen luggage rules, cherry blossom dates, and prefecture geographic datasets (CC BY 4.0) | [Go!](https://www.prefecturestea.com/japan-trip-connector) |
| StayAndLift Scorecard | 25 global remote-work cities scored on gym quality (powerlifting, CrossFit, Muay Thai, 24/7, bouldering, Hyrox), estimated monthly training cost, day-pass pricing, fiber speed, monthly budget, and OSM/Mapbox POI verification status. Keyless JSON and CSV, CC BY 4.0, audit date included. | [Go!](https://stayandlift.com/scorecard) |
| ChinaTravelEasy | Free practical China travel guide for international visitors and digital nomads: 240-hour (10-day) visa-free transit eligibility checker and port/province rules, Alipay and WeChat Pay setup with international cards, high-speed rail (12306) booking walkthroughs, eSIM comparisons and city itineraries (Beijing, Shanghai, Chengdu, Shenzhen, Xi'an). No login required. | [Go!](https://www.chinatraveleasy.com/) |

### Travel Safety / Country Risk

| API     | Description                                                                                                                            | Link                                  |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| Diplomatica Factbook | Travel advisories from 8 governments (US, UK, Canada, Japan, Netherlands, New Zealand, France, Taiwan) for each destination on one 1-4 scale, with change history and RSS alerts. JSON API with OpenAPI spec, no key, CORS open; also a no-auth MCP server. Each entry names its source and license. | [Go!](https://diplomatica.io/travel-advisories/) |

### Visa / Entry requirements

| API        | Description                                                                                                                                       | Link                                    |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| NomadPoint | Entry type and allowed stay for any passport and destination (39,601 pairs, with source and date checked), plus a Schengen 90/180 day calculator. No key, CORS open, OpenAPI spec. Also a no-auth MCP server. | [Go!](https://github.com/eladkishon/nomadpoint-skills#travel-api-no-key) |
| Orizn Visa | Visa requirements for 199 passports across 232 destinations, in 15 languages. Each response carries the date the pair was last verified. Free tier. | [Go!](https://visa.orizn.app/visa-api)  |
| entrycardguide | Official government URLs, fees and field notes for digital arrival cards and declarations, with 53 country guide hubs and versioned public data. Preserve each record's verification status, date and incomplete coverage; code MIT, data CC BY-SA 4.0. | [Go!](https://github.com/onlyoasis/entrycardguide) |
| Passport Visa Photo Studio | Passport, visa and ID photo size, background and head-height rules for 20 countries or regions (24 records), each with its official source and review date. Static JSON and CSV, no key, CORS open, OpenAPI spec. Data CC BY 4.0. | [Go!](https://passportvisaphotostudio.com/api-docs) |
| Thailand Visa Calendar | Zero-dependency Thailand visa-free stay calculator (inclusive civil dates & rolling 90/180-day window) and 78-passport open JSON dataset in ES modules & TypeScript. No key required, client-side/Node 18+, MIT license. | [Go!](https://github.com/ThaiVisa/thailand-visa-calendar) |
| VisaPhotos Photo Requirements | Open dataset (CC BY 4.0) of photo rules for 152 passports, visas, e-visas and ID documents in 90 countries: print and pixel size, head height, eye line, background, glasses and file-size limits. Every record links its official source and last-checked date. Free JSON with an OpenAPI spec, no key; CSV on GitHub and Kaggle. | [Go!](https://github.com/developeron29/passport-visa-photo-requirements) |
| PasosHoy border crossings | The 34 vehicle border crossings between Argentina and Chile, north to south, with the Argentine province, the PasosHoy page for 24 of them (status and hours on both sides), and the official sources that publish status (Argentine Ministry of Security, Vialidad Nacional, Chile's Unidad de Pasos Fronterizos). Keyless CSV, CC BY 4.0, list reviewed 11 Dec 2026; live status is not in the CSV | [Go!](https://github.com/pasoshoy/pasos-fronterizos-argentina-chile) |
| Border Index | Open CC BY 4.0 dataset (CSV/JSONL) of 444 passport × destination visa rules (12 passports × 37 destinations), with official source URLs and check dates for every row, stay limits, and verbatim government quotes where published (325 rows). | [Go!](https://borderindex.com/dataset/) |
| PandaWander China Entry Data | CC BY 4.0 open CSV datasets & deterministic checker for China's 50-country 30-day visa-free list and 57-country / 65-port 240-hour transit rules (MFA/NIA sourced, Zenodo DOI 10.5281/zenodo.24612164). | [Go!](https://pandawander.com/data/) |
| Declaroad | Visa status and entry rules (customs, cash, medicines, drones, registration) by passport and destination, each with its official source. Free JSON API and [CC BY 4.0 dataset](https://github.com/kalimit/travel-entry-rules), no key; also a remote MCP server. | [Go!](https://declaroad.com/llms.txt) |
| NuboTrip | Free zero-auth remote MCP server (`https://nubotrip.com/mcp`), [CC BY 4.0 dataset](https://github.com/YANW-RGB/nubotrip-global-visa-arrival-mcp), and offline PWA for bilateral visa rules, official digital arrival cards, 5G eSIM vs roaming benchmarks, and EU261/UK261 flight delay rights across 14 destinations × 11 passports. | [Go!](https://nubotrip.com/) |

### Points of Interest (POIs) Content

| API           | Description             | Link                                                                                                       |
| ------------- | ----------------------- | ---------------------------------------------------------------------------------------------------------- |
| Tripadvisor   | Tripadvisor Content API | [Go!](https://www.tripadvisor.com/developers)                                                              |
| Citygridmedia | Customer Reviews API    | [Go!](https://citygridmedia.atlassian.net/wiki/spaces/citygridv2/overview)                                 |
| Olery         | Olery Review Data API   | [Go!](http://www.olery.com/api/)                                                                           |
| Yelp          | Yelp Fusion API         | [Go!](https://docs.developer.yelp.com/docs/fusion-intro)                                                   |
| Amadeus       | Points of Interest API  | [Go!](https://developers.amadeus.com/self-service/category/destination-content/api-doc/points-of-interest) |
| Foursquare    | Foursquare Places API   | [Go!](https://docs.foursquare.com/fsq-developers-places/reference/places-api-overview)                     |
| Famxplor      | Family Travel API       | [Go!](https://www.famxplor.com/api)                                                                        |
| TableJourney  | Verified restaurants, markets and street food in 206 cities with provenance (source URL, date checked, open status) and opening hours, plus food festival dates. REST with OpenAPI and a remote MCP server, free, no key. | [Go!](https://tablejourney.com/agents/) |
| Cork & Curve  | Verified vineyards, tasting rooms, wine bars and cellars across 37 European wine regions with provenance and hours, plus wine festival dates. REST with OpenAPI and a remote MCP server, free, no key. | [Go!](https://corkandcurve.com/agents/) |
| China Footnotes | Opening hours, tickets, booking and passport notes for sights across China, each with its source and check date. Read-only remote MCP server and JSON API (OpenAPI), free, no key. | [Go!](https://chinafootnotes.com/connect) |
| Tales of Museums | Official audio-guide languages of major museums in 15 cities, with partial languages, price, device or own-phone format, the museum page each row was read from and the date checked. CSV, CC BY 4.0, no key. | [Go!](https://talesof.app/museums/guides/audio-guide-languages) |
| Overture Places API | Nearby points of interest from Overture Maps (70M+ places), searched by name, brand or category around a lat/lon, closest first | [Go!](https://api.market/store/ayatskov/apihub) |
| Turkey Travel Places | 145 places in Turkey with coordinates; opening hours for 50 museums and ancient sites, with ticket prices where listed, source page and check date. CSV and JSON, CC BY 4.0, no key. | [Go!](https://github.com/Small-Voyage/turkey-travel-places) |
| My Dream Peaks | Mountains, passes, huts, via ferratas, treks and canyons with routes, access, seasons and sources. REST with OpenAPI and a remote MCP server; free account and key, non-commercial. | [Go!](https://mydreampeaks.com/docs/api/) |
| Audiala MCP | Narrated audio-guide previews, city overviews, and trip-planner links for 44,000+ places across 1,900+ cities in 11 languages. Read-only remote Streamable HTTP MCP server (`https://mcp.audiala.com/mcp`), free, no API key. | [Go!](https://mcp.audiala.com) |
| Audiala Places | 33,289 curated cultural and travel POIs across 93 countries and 11 languages with Wikidata QIDs, WGS84 coordinates, 50-class taxonomy, and PageRank/sitelink fame signals. GeoJSON & CSV, CC BY 4.0 (Zenodo DOI `10.5281/zenodo.24847659`), no key. | [Go!](https://github.com/audiala/open-data) |
### Itinerary

| API    | Description            | Link                                    |
| ------ | ---------------------- | --------------------------------------- |
| SeamTrip | Door-to-door trip planning for 17 Asian countries (Thailand to Japan): places and nights, stays by area, every bus, train and ferry between stops with typical times and prices, a connection check after landing, and booking links. Remote MCP server (Streamable HTTP), read-only, free, no key. | [Go!](https://seamtrip.com/mcp) |
| AlgoTrips | Builds priced multi-city trips: flights, hotels, activities, transfers and a day-by-day plan, with live prices checked again before payment. Remote MCP server (Streamable HTTP); destination facts without sign-in; flight search and trip builds after OAuth sign-in. Booking happens on algotrips.com. | [Go!](https://algotrips.com/ai-assistants) |
| Stopover (flystopover.com) | Multi-city trip planner: finds the cheapest order and dates for your cities, with flights, trains and buses and a booking link for each leg. Free, no account. Also a ChatGPT app and a remote MCP server. | [Go!](https://flystopover.com) |
| RouteMarket | Trip notebook with a map for AI assistants: save places from a chat to a board, sort them into Definitely, Maybe or No, set the hotel and dates; the traveller then builds a day-by-day plan with opening hours and walking times. Remote MCP server (Streamable HTTP, OAuth 2.1 with dynamic client registration), free account. | [Go!](https://routemarket.io/en/polaczenia) |
| TripIt | Travel Information API | [Go!](https://www.tripit.com/developer) |
| TravelRuter | Free web trip planner with a shared live map, day-by-day itinerary builder, multi-stop route planner, and remote OAuth 2.1 MCP server for Claude and ChatGPT (`/.well-known/mcp.json`). | [Go!](https://travelruter.com) |
| where-to-stay | Open-source agent skill (Claude Code / Claude.ai) that compares shortlisted hotels by public-transit minutes to each stop on an itinerary, reviews and price; builds one HTML report from a documented trip.json. Free, no key, MIT | [Go!](https://github.com/Cupid0320/where-to-stay) |
| TripShelf | Day-by-day trip planner for 21 countries and 73 cities: 695 ready-made itineraries or your own stops, with visit times, travel times between stops, lodging, estimated costs for 2 travellers (no flights) and booking links. Includes customs and duty-free rules for 17 countries. Remote MCP server (Streamable HTTP, 7 tools, read-only, free, no key, no account: `https://tripshelf.pages.dev/mcp/all`). Some booking links are affiliate links, flagged in the tool output. Built and maintained by the project. | [Go!](https://tripshelf.pages.dev/connect/) |
### Tours

| API          | Description     | Link                                                           |
| ------------ | --------------- | -------------------------------------------------------------- |
| Getyourguide | City Guides API | [Go!](https://api.getyourguide.com/)                           |
| TicketLens   | Destination experiences API for tours, attraction tickets, sports tickets, and activities | [Go!](https://api.ticketlens.com/v1/docs) |
| TourScanner  | Tours and Activities API | [Go!](https://tourscanner.ai/docs) |
| Viator       | Tours API       | [Go!](https://docs.viator.com/partner-api/merchant/technical/) |
| Mappu | Free audio guides to 1,000+ landmarks and self-guided walks in 8 languages, plus a day-by-day trip planner. Remote MCP server, free, no key. | [Go!](https://www.mappu.ai/assistants) |
| Far Out | Open 2027 expedition, guided trek, polar cruise, dive liveaboard, permit, and WGS84 GPX REST API (OpenAPI 3.1) & zero-auth MCP server | [Go!](https://farout.now/openapi.json) |

### Currencies

| API                     | Description                                                                | Link                                                  |
| ----------------------- | -------------------------------------------------------------------------- | ----------------------------------------------------- |
| Skyscanner              | Skyscanner Currencies Service                                              | [Go!](https://developers.skyscanner.net/docs/culture/overview) |
| Fixer.io                | JSON API for Foreign Exchange Rates                                        | [Go!](http://fixer.io/)                               |
| Exchange Rates API      | API for current and historical foreign exchange rates published by the ECB | [Go!](https://exchangeratesapi.io/)                   |
| Open Exchange Rates API | Renowned Exchange Rates and Currency Conversion API                        | [Go!](https://openexchangerates.org/)                 |
| AllRatesToday           | Exchange rate API for 160+ currencies, keyless ECB rates, converter widget | [Go!](https://allratestoday.com/docs/)                |

### Map services

| API           | Description                                  | Link                                                                  |
| ------------- | -------------------------------------------- | --------------------------------------------------------------------- |
| Google        | Google Maps Services API                     | [Go!](https://cloud.google.com/maps-platform/)                        |
| Microsoft     | Bing Maps API                                | [Go!](https://www.microsoft.com/en-us/maps/choose-your-bing-maps-api) |
| Mapbox        | Mapbox Web Services                          | [Go!](https://docs.mapbox.com/api/)                                   |
| Here          | Interactive Maps                             | [Go!](https://developer.here.com/develop/javascript-api)              |
| Factual       | Location Data                                | [Go!](https://developer.factual.com/docs/places-overview)             |
| OpenStreetMap | Multiple OSM APIs for Geodata, Mapping, etc. | [Go!](https://wiki.openstreetmap.org/wiki/API)                        |
| Arcgis        | ArcGIS REST API                              | [Go!](https://developers.arcgis.com/)                                 |
| RecapMyTrips | Turns a list of trips into an animated travel map video, opened by a link. Remote MCP server, free, no key. | [Go!](https://recapmytrips.com/mcp) |
| Biking Network | Bike route planner: point-to-point routes, loops by distance, climbs, road surface, water and food on the way, GPX/TCX/FIT export. Remote MCP server, free, no key. | [Go!](https://github.com/bikingnetwork/biking-network-mcp) |
| Google Timeline JSON Inspector | Open-source (MIT) JS parser/CLI and synthetic 4-schema dataset ([CC BY 4.0, Zenodo DOI 10.5281/zenodo.25856425](https://doi.org/10.5281/zenodo.25856425)) for post-2025 on-device Google Maps Timeline exports (Android `semanticSegments`, iOS `geo:` URIs, Takeout `timelineObjects` E7, raw `Records.json`), with [schema & export docs](https://maptimelinevisualizer.com/how-to-export-google-timeline). Free, no key. Disclosure: maintained by Timeline Visualizer. | [Go!](https://github.com/liuyan-wjy/google-timeline-json-inspector) |

### Free stock photos

| URL        | Description                 | Link                                              |
| ---------- | --------------------------- | ------------------------------------------------- |
| Affect     | Free Stock photos, cc lic   | [Go!](https://affecttheverb.com/disabledandhere/) |
| Flickr     | Photos Service              | [Go!](https://www.flickr.com/services/api/)       |
| Freepik    | Free Vectors, Stock Photos  | [Go!](https://www.freepik.com/)                   |
| Magdeleine | Free Stock Photos           | [Go!](https://magdeleine.co/)                     |
| Pexels     | Free Stock Photos           | [Go!](https://www.pexels.com/)                    |
| Pixabay    | Free Images and Videos      | [Go!](https://pixabay.com/)                       |
| Picjumbo   | Free Stock Photos           | [Go!](https://picjumbo.com/)                      |
| StockSnap  | Beautiful free stock photos | [Go!](https://stocksnap.io/)                      |
| Unsplash   | Free Stock Photos           | [Go!](https://unsplash.com/)                      |

### Geolocation

| API           | Description                                        | Link                             |
| ------------- | -------------------------------------------------- | -------------------------------- |
| IPQuery       | Free IP Geolocation API                            | [Go!](https://ipquery.io)        |
| Ip-api        | IP Geolocation API                                 | [Go!](http://ip-api.com/docs/)   |
| ipgeolocation | Free IP Geolocation API                            | [Go!](https://ipgeolocation.io/) |
| ipstack       | Locate and identify website visitors by IP address | [Go!](https://ipstack.com/)      |

### Connectivity / eSIM

| API     | Description                                    | Link                                              |
| ------- | ---------------------------------------------- | ------------------------------------------------- |
| PikaSim | eSIM API for 190+ countries, no KYC required   | [Go!](https://pikasim.com/reseller/api-docs)      |
| Airalo  | eSIM API for travel connectivity               | [Go!](https://www.airalo.com/partner-with-us)     |
| SimBank | Public eSIM plan catalog JSON (190+ destinations), crypto + card checkout | [Go!](https://www.simbank.com/.well-known/esim-catalog.json)     |
| Inbox eSIM | Public eSIM plan catalog JSON with prices in USD, no key required | [Go!](https://inboxesim.com/feeds/plans.json) |
| Sim Compared | Travel eSIM, carrier roaming and pocket Wi-Fi prices, checked daily. Remote MCP server (Streamable HTTP), free, no key | [Go!](https://simcompared.com/mcp) |
| IMBA Wallet | Travel eSIMs for 150+ countries + prepaid virtual Visa/Mastercard cards funded with USDT/TON/BTC via Ed25519 API, OpenAPI 3.0.3 (`agent.json`), and keyless docs MCP (`https://imbawallet.com/mcp/docs`) | [Go!](https://api-docs.imbawallet.com/agent) |
| goAFK | Travel eSIM plans for 148 countries (no KYC, card/Apple Pay/crypto checkout). Remote MCP server (Streamable HTTP, no key) + Partner API | [Go!](https://goafk.io/docs/mcp) |
| 100 SIM Price Index | Travel eSIM price per GB for 199 countries and territories, regional medians, one CSV row per country with update date; no key, CC BY 4.0 | [Go!](https://100sim.app/esim-price-index/prices.csv) |
| Feivora eSIM Travel Tools | Open-source (MIT) JS library + CLI, no key: does a phone model support eSIM (Apple, Google, Samsung rules with source links, region-aware) and how much data a trip needs | [Go!](https://github.com/feivora/esim-travel-tools) |
| SimOwl | Travel eSIM plans and prices for 200+ countries and 10 regions: public REST API (OpenAPI 3.1, no key, CORS) and remote MCP server (Streamable HTTP, no auth) | [Go!](https://simowl.com/ai-assistants) |
| NXTL eSIM MCP | NXTL travel eSIM data rates per network, trip data estimates and eSIM device checks for 180+ countries. Remote MCP server (Streamable HTTP); public lookup tools need no key, account tools use OAuth sign-in | [Go!](https://nxtlsim.com/mcp/) |
| GlobalPass eSIM | Travel eSIM plans for 193 countries and 15 regional passes: live prices in PLN, EUR or USD, multi-country trip planning, phone compatibility check. Remote MCP server (Streamable HTTP), read-only, free, no key; in the official MCP Registry as `pl.globalpass/esim` | [Go!](https://globalpass.pl/en/assistants) |
| eSIM SOS | Public travel eSIM price feed (JSON and CSV, USD and RUB, 198+ countries and regions, no key, CC BY 4.0) and MCP server | [Go!](https://esimsos.net/feeds/esim-prices.json) |
| InternationalCall.co | Public dialing-rules API, live per-minute international calling rates (200+ destinations), and verified overseas bank/airline/agency hotlines; free no-key Remote MCP server (Streamable HTTP) | [Go!](https://internationalcall.co/docs/api) |
| UYO eSIM | Public travel eSIM plan feed (JSON, 2,388 plans across 136 countries and territories, no key, CORS) with data-exit region per plan, OpenAPI 3.0 spec and remote MCP server (Streamable HTTP) | [Go!](https://www.uyosim.com/en/developers) |
| Mobile travel data (SMS Pulse) | Open CSV tables from official carrier and maker pages, each row with a check date: carrier roaming day passes (US, UK, CA, AU, DE, IN), 2G/3G shutdown dates for 32 countries, eSIM support by phone model, APN settings. Snapshot, no key, CC BY-SA 4.0. | [Go!](https://github.com/dynamicflower/mobile-travel-data) |
### Other services

| API                    | Description                    | Link                                                  |
| ---------------------- | ------------------------------ | ----------------------------------------------------- |
| Arrive                 | Airport Parking API            | [Go!](http://developer.parkwhiz.com/)                 |
| OAG                    | Airline Schedules              | [Go!](http://www.oag.com/schedules/schedulesondemand) |
| Uber                   | Uber API                       | [Go!](https://developer.uber.com/)                    |
| Timezonedb             | Time Zones API                 | [Go!](https://timezonedb.com/api)                     |
| Windy API              | Weather forecast API           | [Go!](https://api.windy.com/)                         |
| Sunset and sunrise API | Sunset and Sunrise Times API   | [Go!](http://sunrise-sunset.org/api)                  |
| Weather & Forecast API | OpenWeather API                | [Go!](https://openweathermap.org/api)                 |
| Beach Day              | Beach and beach-condition data for planning beach days | [Go!](https://beachdayapi.com) |
| TransportAPI           | Transport data and development | [Go!](https://developer.transportapi.com/)            |
| YouChina               | Free China entry-readiness guides and visa-free transit eligibility checker | [Go!](https://you-china.com/en/transit) |
| CoworkingView          | Coworking and private office search API (420+ spaces in Europe and the UAE, no key) | [Go!](https://api.coworkingview.com/v1) |
| Rush Hour Planner | Free no-auth API for hourly drive-time forecasts and the best departure, for road routes in the US, UK and Canada | [Go!](https://rushhourplanner.com/openapi.json) |
| Tip Split MCP | Keyless read-only MCP tool `tip_split` on `https://mcp.coldwa.st/mcp`: restaurant tip, total and per-person share when travelers split a bill, tip on the pre-tax amount, round-up per person, reverse tip percent from a paid total | [Go!](https://z-ax.com/tipsplit/#ai-agent) |
| TravelKit.dev | Open-source travel developer hub: 9 keyless stateful travel API mock sandboxes (Expedia Rapid, Duffel, Hotelbeds, Booking.com, GetYourGuide, Apaleo, Airwallex, Rail Europe, Avis Budget — independent synthetic test doubles), remote/stdio MCP servers (18 read-only tools: airports, ACRISS/IATA codes, EU261/UK261/US DOT/SHY-YOLCU passenger rights, .ics export, 545-record travel API/MCP catalog), 50 MIT agent skills, and 24 CC BY 4.0 reference datasets. Free, no API key required | [Go!](https://travelkit.dev) |
| pickthetrain | Free JSON API and remote MCP server, no key: direct cross-border train routes in Europe with times, days of running and operators, from official GTFS timetables refreshed every Monday; every source file and licence listed. Made by us (Goldcote Ltd). | [Go!](https://pickthetrain.com/intents.md) |
| pickthebus | Free JSON API and remote MCP server, no key: direct cross-border bus routes with times and companies, from operators' open GTFS and national timetables refreshed every Monday; every source file and licence listed. Made by us (Goldcote Ltd). | [Go!](https://pickthebus.com/intents.md) |
| WoW Train timetable summaries | Open dataset (CSV, CC BY 4.0) summarising the official rail GTFS timetables of Switzerland, Austria, Norway, Sweden, Finland and Spain: first/last train, direct trains per day, fastest and median journey time per station pair, for a weekday, Saturday and Sunday. ~6,200 rows, archived on Zenodo with a DOI, free download, no key | [Go!](https://doi.org/10.5281/zenodo.23827430) |
| AwardClaw | Free no-key API and MCP server for credit card offer history, transfer bonuses since 2016 and points transfer partners | [Go!](https://www.awardclaw.com/mcp) |
| Holiday house cost split | Free embeddable widget (one iframe) and MIT JavaScript function for groups sharing a holiday house: splits food by adults and children and alcohol by drinkers, then lists who pays whom. No key, no account, English only | [Go!](https://capmasa.github.io/holiday-cost-split/) |

## Contributing
With submission volume increasing, we prioritize resources that help developers build travel apps:
- Submit a working, documented API, SDK, MCP integration, embeddable widget, or reusable dataset—not just a consumer travel website.
- Explain the developer use case and include documentation, a working example, access requirements, pricing or free-tier limits, and maintenance or data-freshness information.
- For datasets, document provenance, licensing, attribution and reuse restrictions. Source-check dates are not guarantees of current availability or legal eligibility.
- Disclose your affiliation and any commercial or affiliate interests. Use canonical links without referral or tracking parameters.
- Check for existing entries and open pull requests, use the appropriate section, and preserve the three-column table format.
Submissions are reviewed for relevance, accuracy, usability and maintenance. AI assistance or low popularity alone is not a reason for rejection. We may request improvements or close unsuitable or duplicate submissions; improved resubmissions are welcome.
| Atlassio | Free embeddable Schengen 90/180-day calculator for travel sites. One-line HTML widget with visible attribution; usage terms (https://atlassio.co.uk/terms). | Go! (https://atlassio.co.uk/embed) |

## Star History

[![Star History Chart](https://star-history.dera.page/svg?repos=unseen1980/awesome-travel&type=Date)](https://star-history.dera.page/#unseen1980/awesome-travel&type=Date)

## License

The content of this project is licensed under the [MIT license](http://opensource.org/licenses/mit-license.php).
