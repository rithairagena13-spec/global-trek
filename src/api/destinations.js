
const API_URL =
  "https://restcountries.com/v3.1/all?fields=name,capital,region,flags,population,cca3,continents";

export async function fetchDestinations() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch destinations. Please try again.");
  }

  const countries = await response.json();

  return countries
    .filter((country) => country.name?.common && country.flags?.png)
    .map((country) => ({
      id: country.cca3,
      name: country.name.common,
      capital: country.capital?.[0] || "Not available",
      region: country.region || "Unknown",
      continent: country.continents?.[0] || "Unknown",
      population: country.population || 0,
      image: country.flags.png,
      flag: country.flags.svg,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}
