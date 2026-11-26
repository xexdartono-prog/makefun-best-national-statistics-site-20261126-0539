// All figures are published statistics, each with its source and year.
export const HEADLINE = [
  { label: 'Population', value: '283.5 million', note: '4th most populous country', source: 'World Bank', year: 2024 },
  { label: 'GDP', value: 'US$1.40 trillion', note: '16th largest economy', source: 'World Bank', year: 2024 },
  { label: 'GDP growth', value: '5.03%', note: 'annual real growth', source: 'BPS', year: 2024 },
  { label: 'GDP per capita', value: 'US$4,925', note: 'upper-middle income', source: 'World Bank', year: 2024 },
  { label: 'Inflation', value: '1.57%', note: 'December, year on year', source: 'BPS', year: 2024 },
  { label: 'Unemployment', value: '4.91%', note: 'open unemployment, August', source: 'BPS', year: 2024 },
  { label: 'Poverty rate', value: '8.57%', note: 'national poverty line, September', source: 'BPS', year: 2024 },
  { label: 'Life expectancy', value: '71.3 years', note: 'at birth', source: 'World Bank', year: 2023 },
];

export const GDP_GROWTH = [
  { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 }, { year: 2021, value: 3.69 },
  { year: 2022, value: 5.31 }, { year: 2023, value: 5.05 }, { year: 2024, value: 5.03 },
];

export const POPULATION_TREND = [
  { year: 2015, value: 258.4 }, { year: 2017, value: 264.7 }, { year: 2019, value: 270.6 },
  { year: 2021, value: 276.4 }, { year: 2023, value: 282.1 }, { year: 2024, value: 283.5 },
];

export const AGE_GROUPS = [
  { label: 'Ages 0–14', value: 24.6 }, { label: 'Ages 15–64', value: 68.1 }, { label: 'Ages 65+', value: 7.3 },
];

export const SECTORS = [
  { label: 'Manufacturing', value: 18.9 }, { label: 'Agriculture', value: 12.6 },
  { label: 'Trade & repair', value: 12.5 }, { label: 'Mining', value: 10.5 },
  { label: 'Construction', value: 9.5 }, { label: 'All other sectors', value: 36.0 },
];

export const REGIONS = [
  { name: 'Java', population: 159.2, share: 56.1, provinces: 6, note: 'Jakarta, West Java, East Java' },
  { name: 'Sumatra', population: 61.6, share: 21.7, provinces: 10, note: 'North Sumatra, Riau, South Sumatra' },
  { name: 'Sulawesi', population: 21.0, share: 7.4, provinces: 6, note: 'South Sulawesi, North Sulawesi' },
  { name: 'Kalimantan', population: 17.6, share: 6.2, provinces: 5, note: 'East Kalimantan, West Kalimantan' },
  { name: 'Bali & Nusa Tenggara', population: 15.9, share: 5.6, provinces: 3, note: 'Bali, West & East Nusa Tenggara' },
  { name: 'Maluku & Papua', population: 8.5, share: 3.0, provinces: 8, note: 'Papua, Maluku, North Maluku' },
];

export const COMPARE = {
  Indonesia: { population: 283.5, gdpPerCapita: 4925, growth: 5.03, lifeExpectancy: 71.3 },
  Malaysia: { population: 34.1, gdpPerCapita: 11871, growth: 5.1, lifeExpectancy: 76.4 },
  Vietnam: { population: 101.0, gdpPerCapita: 4724, growth: 7.09, lifeExpectancy: 74.6 },
  Philippines: { population: 114.9, gdpPerCapita: 3985, growth: 5.7, lifeExpectancy: 69.4 },
  Thailand: { population: 71.7, gdpPerCapita: 7182, growth: 2.5, lifeExpectancy: 77.0 },
};

export const SOURCES = [
  { name: 'BPS — Statistics Indonesia', detail: 'GDP growth, inflation, unemployment, poverty and regional population releases, 2024.' },
  { name: 'World Bank World Development Indicators', detail: 'Population, GDP, GDP per capita and life expectancy series, 2023–2024.' },
  { name: 'Bank Indonesia', detail: 'Inflation target band 2.5% ± 1% and monetary policy context, 2024.' },
];
