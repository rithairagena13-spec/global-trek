function getText(value, fallback = "Not available") {
  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }

  if (Array.isArray(value)) {
    return getText(value[0], fallback);
  }

  if (value && typeof value === "object") {
    return (
      getText(value.name, "") ||
      getText(value.common, "") ||
      getText(value.official, "") ||
      getText(value.attributes?.name, "") ||
      fallback
    );
  }

  return fallback;
}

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

  const destinations = allCountries
    .filter((country) => country.names?.common)
    .map((country) => {
      const name = getText(country.names.common);

      return {
        id: getText(country.codes?.alpha_3, name),
        name,
        capital: getText(country.capitals),
        region: getText(country.region, "Unknown"),
        continent: getText(country.continents, "Unknown"),
        population: Number(country.population) || 0,
        image: country.flag?.url_png || country.flag?.url_svg || null,
        flag: getText(country.flag?.emoji, ""),
      };
    });

  return destinations
    .filter((destination) => destination.name)
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((destination, index) => ({
      ...destination,
      id: `${destination.id}-${index}`,
    }));
}