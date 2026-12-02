async function fetchCountryPage(offset = 0) {
  const response = await fetch(
    `/api/countries?limit=100&offset=${offset}`,
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.errors?.[0]?.message || "Failed to fetch destinations.",
    );
  }

  return result.data;
}

export async function fetchDestinations() {
  const firstPage = await fetchCountryPage();
  const countries = firstPage.objects || [];

  const total = firstPage.meta?.total || countries.length;
  const offsets = [];

  for (let offset = 100; offset < total; offset += 100) {
    offsets.push(offset);
  }

  const remainingPages = await Promise.all(
    offsets.map((offset) => fetchCountryPage(offset)),
  );

  const allCountries = [
    ...countries,
    ...remainingPages.flatMap((page) => page.objects || []),
  ];

  return allCountries
    .filter((country) => country.names?.common)
    .map((country) => ({
      id: country.codes?.alpha_3 || country.names.common,
      name: country.names.common,
      capital: country.capitals?.[0] || "Not available",
      region: country.region || "Unknown",
      continent: country.continents?.[0] || "Unknown",
      population: country.population || 0,
      image: country.flag?.url_png || country.flag?.url_svg || "",
      flag: country.flag?.emoji || "",
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}