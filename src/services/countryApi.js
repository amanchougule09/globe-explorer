const BASE_URL = "https://raw.githubusercontent.com/mledoze/countries/master/countries.json";

function normalizeCountry(country) {
  return {
    ...country,
    flags: {
      png: `https://flagcdn.com/w320/${country.cca2.toLowerCase()}.png`,
    },
    population: country.population ?? null,
  };
}

export async function getAllCountries() {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch countries");
  }

  const data = await response.json();

  return data.map(normalizeCountry);
}

export async function getCountryByCode(code) {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch country");
  }

  const data = await response.json();
  const country = data.find(
    (item) => item.cca3.toLowerCase() === code.toLowerCase()
  );

  if (!country) {
    throw new Error("Country not found");
  }

  return normalizeCountry(country);
}