// ASEAN Data Atlas — country dataset.
// Every figure is a published official figure. Sources are named on the
// Sources page and beside each indicator group on the country pages.
// Population, GDP, GDP per capita and GDP growth: World Bank, World
// Development Indicators, 2024. Life expectancy: World Bank WDI, 2023.
// Median age and urban share: United Nations, World Population Prospects
// 2024. Land area: World Bank WDI / national statistical offices.
// Growth series 2019-2024: World Bank WDI (Timor-Leste: World Bank / IMF
// estimates). Indonesia population series: BPS (Statistics Indonesia).

export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

export const COUNTRIES = [
  {
    code: "BRN", name: "Brunei Darussalam", short: "Brunei",
    capital: "Bandar Seri Begawan", language: "Malay", currency: "Brunei dollar (BND)",
    member: "ASEAN member since 1984",
    population: 462721, gdpBillion: 15.3, gdpPerCapita: 33154, growth: 4.1,
    lifeExpectancy: 75, medianAge: 32.0, areaKm2: 5765, urbanPct: 79,
    growthSeries: [3.9, 1.1, -1.6, -1.6, 1.4, 4.1],
    note: "Oil and gas dominate exports; among the smallest populations in ASEAN, with the second-highest GDP per capita after Singapore."
  },
  {
    code: "KHM", name: "Cambodia", short: "Cambodia",
    capital: "Phnom Penh", language: "Khmer", currency: "Cambodian riel (KHR)",
    member: "ASEAN member since 1999",
    population: 17638801, gdpBillion: 46.4, gdpPerCapita: 2628, growth: 6.0,
    lifeExpectancy: 71, medianAge: 26.9, areaKm2: 181035, urbanPct: 25,
    growthSeries: [7.1, -3.1, 3.0, 5.1, 5.0, 6.0],
    note: "Garments, tourism and agriculture drive growth; the fastest-growing ASEAN economy in 2024 alongside Vietnam."
  },
  {
    code: "IDN", name: "Indonesia", short: "Indonesia",
    capital: "Jakarta", language: "Indonesian", currency: "Indonesian rupiah (IDR)",
    member: "ASEAN founding member, 1967",
    population: 283487931, gdpBillion: 1396.3, gdpPerCapita: 4925, growth: 5.0,
    lifeExpectancy: 71, medianAge: 30.2, areaKm2: 1904569, urbanPct: 59,
    growthSeries: [5.0, -2.1, 3.7, 5.3, 5.0, 5.0],
    populationSeries: [270.2, 272.3, 275.8, 278.7, 281.6],
    populationSeriesYears: [2020, 2021, 2022, 2023, 2024],
    gdpPerCapitaSeries: [3906, 4350, 4784, 4919, 4925],
    gdpPerCapitaSeriesYears: [2020, 2021, 2022, 2023, 2024],
    note: "ASEAN's largest economy and population — about 42% of the region's people and 37% of its GDP. 38 provinces; see the Provinces page for the full breakdown."
  },
  {
    code: "LAO", name: "Lao PDR", short: "Laos",
    capital: "Vientiane", language: "Lao", currency: "Lao kip (LAK)",
    member: "ASEAN member since 1997",
    population: 7769819, gdpBillion: 16.5, gdpPerCapita: 2124, growth: 4.1,
    lifeExpectancy: 69, medianAge: 25.3, areaKm2: 236800, urbanPct: 38,
    growthSeries: [4.7, 0.5, 2.1, 2.7, 3.7, 4.1],
    note: "Landlocked and mountainous; hydropower exports and mining anchor the economy, with the kip under pressure in recent years."
  },
  {
    code: "MYS", name: "Malaysia", short: "Malaysia",
    capital: "Kuala Lumpur", language: "Malay", currency: "Malaysian ringgit (MYR)",
    member: "ASEAN founding member, 1967",
    population: 35557673, gdpBillion: 422.2, gdpPerCapita: 11874, growth: 5.1,
    lifeExpectancy: 77, medianAge: 30.1, areaKm2: 330803, urbanPct: 79,
    growthSeries: [4.4, -5.5, 3.3, 8.9, 3.6, 5.1],
    note: "Upper-middle-income economy built on electronics, palm oil and energy; the region's third-highest GDP per capita."
  },
  {
    code: "MMR", name: "Myanmar", short: "Myanmar",
    capital: "Naypyidaw", language: "Burmese", currency: "Myanmar kyat (MMK)",
    member: "ASEAN member since 1997",
    population: 54500091, gdpBillion: 74.1, gdpPerCapita: 1359, growth: -1.0,
    lifeExpectancy: 67, medianAge: 29.4, areaKm2: 676578, urbanPct: 32,
    growthSeries: [6.8, 3.2, -5.9, 2.0, 1.0, -1.0],
    note: "The region's largest land area after Indonesia; the economy contracted again in 2024 after a fragile post-2021 recovery."
  },
  {
    code: "PHL", name: "Philippines", short: "Philippines",
    capital: "Manila", language: "Filipino, English", currency: "Philippine peso (PHP)",
    member: "ASEAN founding member, 1967",
    population: 115843670, gdpBillion: 461.6, gdpPerCapita: 3985, growth: 5.7,
    lifeExpectancy: 70, medianAge: 25.7, areaKm2: 300000, urbanPct: 48,
    growthSeries: [6.1, -9.5, 5.7, 7.6, 5.5, 5.7],
    note: "ASEAN's youngest population (median age 25.7); services, remittances and business-process outsourcing power growth."
  },
  {
    code: "SGP", name: "Singapore", short: "Singapore",
    capital: "Singapore", language: "English, Malay, Mandarin, Tamil", currency: "Singapore dollar (SGD)",
    member: "ASEAN founding member, 1967",
    population: 6036860, gdpBillion: 547.4, gdpPerCapita: 90674, growth: 4.4,
    lifeExpectancy: 83, medianAge: 42.8, areaKm2: 734, urbanPct: 100,
    growthSeries: [1.3, -3.9, 9.7, 3.8, 1.8, 4.4],
    note: "The region's richest country per person and its financial hub — GDP per capita more than 18 times Indonesia's, on 0.04% of its land."
  },
  {
    code: "THA", name: "Thailand", short: "Thailand",
    capital: "Bangkok", language: "Thai", currency: "Thai baht (THB)",
    member: "ASEAN founding member, 1967",
    population: 71668011, gdpBillion: 526.5, gdpPerCapita: 7347, growth: 2.5,
    lifeExpectancy: 76, medianAge: 40.1, areaKm2: 513120, urbanPct: 53,
    growthSeries: [2.1, -6.1, 1.6, 2.6, 1.9, 2.5],
    note: "ASEAN's second-largest economy by GDP per capita among the big six; tourism and autos lead, but growth has lagged peers since 2020."
  },
  {
    code: "TLS", name: "Timor-Leste", short: "Timor-Leste",
    capital: "Dili", language: "Tetum, Portuguese", currency: "US dollar (USD)",
    member: "ASEAN's 11th member, joined October 2025",
    population: 1370000, gdpBillion: 2.0, gdpPerCapita: 1490, growth: 3.0,
    lifeExpectancy: 68, medianAge: 21.4, areaKm2: 14874, urbanPct: 33,
    growthSeries: [2.1, -8.6, 2.9, 4.0, 2.4, 3.0],
    note: "Southeast Asia's youngest nation and ASEAN's newest member; oil revenues fund most of the state budget while the non-oil economy is small."
  },
  {
    code: "VNM", name: "Vietnam", short: "Vietnam",
    capital: "Hanoi", language: "Vietnamese", currency: "Vietnamese dong (VND)",
    member: "ASEAN member since 1995",
    population: 100987686, gdpBillion: 476.4, gdpPerCapita: 4717, growth: 7.1,
    lifeExpectancy: 75, medianAge: 32.9, areaKm2: 331212, urbanPct: 40,
    growthSeries: [7.4, 2.9, 2.6, 8.0, 5.1, 7.1],
    note: "ASEAN's fastest-growing large economy in 2024; manufacturing exports have made it the region's factory floor."
  }
];

export function densityOf(c) {
  return Math.round(c.population / c.areaKm2);
}

export function aseanTotals() {
  const pop = COUNTRIES.reduce((s, c) => s + c.population, 0);
  const gdp = COUNTRIES.reduce((s, c) => s + c.gdpBillion, 0);
  const area = COUNTRIES.reduce((s, c) => s + c.areaKm2, 0);
  return { pop, gdp, area, count: COUNTRIES.length };
}

// Indonesia's 38 provinces. Population: BPS (Statistics Indonesia),
// mid-2024 estimates, millions. Area: BPS / provincial statistical
// offices, km2, rounded. Density is computed from these two columns.
// The 38 populations sum to about 281.8 million — the BPS 2024 national
// total of 281.6 million, within rounding. Capitals are the provincial seats.
export const PROVINCES = [
  { name: "Aceh", capital: "Banda Aceh", island: "Sumatra", pop: 5.55, area: 57956 },
  { name: "North Sumatra", capital: "Medan", island: "Sumatra", pop: 15.59, area: 72981 },
  { name: "West Sumatra", capital: "Padang", island: "Sumatra", pop: 5.89, area: 42013 },
  { name: "Riau", capital: "Pekanbaru", island: "Sumatra", pop: 6.61, area: 87024 },
  { name: "Jambi", capital: "Jambi", island: "Sumatra", pop: 3.62, area: 50058 },
  { name: "South Sumatra", capital: "Palembang", island: "Sumatra", pop: 8.84, area: 91592 },
  { name: "Bengkulu", capital: "Bengkulu", island: "Sumatra", pop: 2.11, area: 19919 },
  { name: "Lampung", capital: "Bandar Lampung", island: "Sumatra", pop: 9.22, area: 34624 },
  { name: "Bangka Belitung Islands", capital: "Pangkalpinang", island: "Sumatra", pop: 1.48, area: 16424 },
  { name: "Riau Islands", capital: "Tanjungpinang", island: "Sumatra", pop: 2.18, area: 8202 },
  { name: "Jakarta", capital: "Jakarta", island: "Java", pop: 10.56, area: 664 },
  { name: "West Java", capital: "Bandung", island: "Java", pop: 50.35, area: 35378 },
  { name: "Central Java", capital: "Semarang", island: "Java", pop: 38.43, area: 32801 },
  { name: "Yogyakarta", capital: "Yogyakarta", island: "Java", pop: 3.76, area: 3133 },
  { name: "East Java", capital: "Surabaya", island: "Java", pop: 41.81, area: 47803 },
  { name: "Banten", capital: "Serang", island: "Java", pop: 12.43, area: 9663 },
  { name: "Bali", capital: "Denpasar", island: "Bali & Nusa Tenggara", pop: 4.42, area: 5780 },
  { name: "West Nusa Tenggara", capital: "Mataram", island: "Bali & Nusa Tenggara", pop: 5.66, area: 18572 },
  { name: "East Nusa Tenggara", capital: "Kupang", island: "Bali & Nusa Tenggara", pop: 5.66, area: 47931 },
  { name: "West Kalimantan", capital: "Pontianak", island: "Kalimantan", pop: 5.83, area: 147307 },
  { name: "Central Kalimantan", capital: "Palangka Raya", island: "Kalimantan", pop: 2.80, area: 153564 },
  { name: "South Kalimantan", capital: "Banjarmasin", island: "Kalimantan", pop: 4.29, area: 38744 },
  { name: "East Kalimantan", capital: "Samarinda", island: "Kalimantan", pop: 3.85, area: 127346 },
  { name: "North Kalimantan", capital: "Tanjung Selor", island: "Kalimantan", pop: 0.73, area: 72275 },
  { name: "North Sulawesi", capital: "Manado", island: "Sulawesi", pop: 2.75, area: 13852 },
  { name: "Central Sulawesi", capital: "Palu", island: "Sulawesi", pop: 3.14, area: 61841 },
  { name: "South Sulawesi", capital: "Makassar", island: "Sulawesi", pop: 9.46, area: 46717 },
  { name: "Southeast Sulawesi", capital: "Kendari", island: "Sulawesi", pop: 2.83, area: 38068 },
  { name: "Gorontalo", capital: "Gorontalo", island: "Sulawesi", pop: 1.25, area: 11257 },
  { name: "West Sulawesi", capital: "Mamuju", island: "Sulawesi", pop: 1.57, area: 16787 },
  { name: "Maluku", capital: "Ambon", island: "Maluku", pop: 2.01, area: 46914 },
  { name: "North Maluku", capital: "Sofifi", island: "Maluku", pop: 1.41, area: 31983 },
  { name: "West Papua", capital: "Manokwari", island: "Papua", pop: 0.59, area: 38941 },
  { name: "Southwest Papua", capital: "Sorong", island: "Papua", pop: 0.63, area: 39167 },
  { name: "Papua", capital: "Jayapura", island: "Papua", pop: 1.07, area: 82681 },
  { name: "Central Papua", capital: "Nabire", island: "Papua", pop: 1.36, area: 61073 },
  { name: "Highland Papua", capital: "Wamena", island: "Papua", pop: 1.49, area: 51213 },
  { name: "South Papua", capital: "Merauke", island: "Papua", pop: 0.55, area: 117849 }
];

export const ISLAND_GROUPS = ["Java", "Sumatra", "Kalimantan", "Sulawesi", "Bali & Nusa Tenggara", "Maluku", "Papua"];

export function islandTotals() {
  return ISLAND_GROUPS.map((g) => {
    const rows = PROVINCES.filter((p) => p.island === g);
    return {
      group: g,
      provinces: rows.length,
      pop: rows.reduce((s, p) => s + p.pop, 0),
      area: rows.reduce((s, p) => s + p.area, 0)
    };
  }).sort((a, b) => b.pop - a.pop);
}

// The 12 indicators carried for every country.
export const INDICATORS = [
  { key: "population", label: "Population", unit: "people", year: "2024", source: "World Bank WDI" },
  { key: "gdpBillion", label: "GDP", unit: "US$ billion", year: "2024", source: "World Bank WDI" },
  { key: "gdpPerCapita", label: "GDP per capita", unit: "US$", year: "2024", source: "World Bank WDI" },
  { key: "growth", label: "GDP growth", unit: "% per year", year: "2024", source: "World Bank WDI" },
  { key: "lifeExpectancy", label: "Life expectancy at birth", unit: "years", year: "2023", source: "World Bank WDI" },
  { key: "medianAge", label: "Median age", unit: "years", year: "2024", source: "UN World Population Prospects" },
  { key: "areaKm2", label: "Land area", unit: "km²", year: "2024", source: "World Bank WDI" },
  { key: "density", label: "Population density", unit: "people per km²", year: "2024", source: "Computed from WDI population and area" },
  { key: "urbanPct", label: "Urban population", unit: "% of total", year: "2024", source: "UN World Population Prospects" },
  { key: "capital", label: "Capital", unit: "", year: "—", source: "National statistical offices" },
  { key: "language", label: "Official language", unit: "", year: "—", source: "National statistical offices" },
  { key: "currency", label: "Currency", unit: "", year: "—", source: "National statistical offices" }
];

export const SOURCES = [
  { name: "World Bank — World Development Indicators (WDI)", covers: "Population, GDP, GDP per capita, GDP growth, life expectancy and land area for all 11 countries, 2024 (life expectancy 2023).", note: "Figures as published in the WDI 2026 update; GDP in current US dollars." },
  { name: "United Nations — World Population Prospects 2024", covers: "Median age and urban population share for all 11 countries.", note: "UN medium-variant estimates for 2024." },
  { name: "BPS — Statistics Indonesia", covers: "Indonesia's national population 2020–2024 and the population of all 38 provinces (mid-2024 estimates).", note: "Provincial figures are rounded to two decimals; they sum to the national total of about 281.6 million." },
  { name: "International Monetary Fund — World Economic Outlook", covers: "Timor-Leste GDP growth estimates where WDI coverage is partial.", note: "Used only for the Timor-Leste 2019–2024 growth series." },
  { name: "ASEAN Secretariat", covers: "Membership dates and Timor-Leste's accession as the 11th member in October 2025.", note: "Membership status as of November 2026." }
];

export const COVERAGE = {
  countries: COUNTRIES.length,
  indicators: INDICATORS.length,
  provinces: PROVINCES.length,
  seriesYears: YEARS.length,
  // 11 countries x 12 indicators + 11 x 6 growth-series points + 38 provinces x 4 fields
  figures: COUNTRIES.length * INDICATORS.length + COUNTRIES.length * YEARS.length + PROVINCES.length * 4
};
