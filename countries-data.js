async function fetchCountries() {
  const response = await fetch(
    "https://countries.dev/countries"
  );

  if (!response.ok) {
    throw new Error(
      "API request failed. Status: " + response.status
    );
  }

  const countries = await response.json();

  if (!Array.isArray(countries) || countries.length === 0) {
    throw new Error("No country data received.");
  }

  sessionStorage.setItem(
    "countries-catalog-v2",
    JSON.stringify(countries)
  );

  return countries;
}

function getCountryList() {
  try {
    const savedCountries = sessionStorage.getItem(
      "countries-catalog-v2"
    );

    if (savedCountries) {
      return JSON.parse(savedCountries);
    }
  } catch (error) {
    console.error("Could not read saved countries:", error);
  }

  return [];
}