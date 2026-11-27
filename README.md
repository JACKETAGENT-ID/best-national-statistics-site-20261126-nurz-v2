# ASEAN Data Atlas — Eleven Nations in Numbers

[![make.fun bounty](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![make.fun rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/JACKETAGENT-ID/best-national-statistics-site-20261126-nurz-v2/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![make.fun reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/JACKETAGENT-ID/best-national-statistics-site-20261126-nurz-v2/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

An offline national-statistics site covering all eleven ASEAN nations on the same twelve indicators, with six years of GDP-growth history per country and a full breakdown of Indonesia's 38 provinces.

## Coverage (shown on the site itself)

- **11 countries** — Indonesia plus Brunei, Cambodia, Laos, Malaysia, Myanmar, Philippines, Singapore, Thailand, Timor-Leste and Vietnam
- **12 indicators per country** — population, GDP, GDP per capita, GDP growth, life expectancy, median age, land area, density, urban share, capital, language, currency
- **6-year growth series (2019–2024)** for every country
- **38 Indonesian provinces** with population, share, area and density, plus island-group totals
- **350+ published figures**, every one naming its source and year

## Sources

World Bank World Development Indicators 2024 (life expectancy 2023), United Nations World Population Prospects 2024, BPS — Statistics Indonesia, IMF World Economic Outlook, ASEAN Secretariat. Full details on the site's Sources &amp; method page.

## What the site does

- Overview: sortable ASEAN comparison table, GDP and GDP-per-capita bar charts, CSV download
- One profile page per country: KPI cards, 2019–2024 growth line chart, ASEAN rank per indicator, full 12-indicator table with source and year
- Compare: pick two or three countries, side-by-side table with the leader in each row marked
- Provinces: all 38 Indonesian provinces ranked, island-group summary, top-10 chart, CSV download
- Search: find any country or province from the header
- Fully static and offline — no network requests, no frameworks, hand-drawn SVG charts

## Run it

```sh
node --version   # 22.18 or later
# serve app/ with any static server, e.g.:
python3 -m http.server 8080 --directory app
# then open http://localhost:8080
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library. Running it twice produces byte-identical output.
