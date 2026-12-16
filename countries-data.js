const sampleCountries = [
  {
    names: { common: "Canada" },
    region: "Americas",
    population: 40000000,
    flag: { url_png: "https://flagcdn.com/w320/ca.png" },
    capitals: [{ name: "Ottawa" }],
    borders: ["USA"]
  },
  {
    names: { common: "Germany" },
    region: "Europe",
    population: 84000000,
    flag: { url_png: "https://flagcdn.com/w320/de.png" },
    capitals: [{ name: "Berlin" }]
  },
  {
    names: { common: "United States" },
    codes: { alpha_3: "USA" },
    region: "Americas",
    population: 340000000,
    flag: { url_png: "https://flagcdn.com/w320/us.png" },
    capitals: [{ name: "Washington, D.C." }]
  }
];
async function fetchCountries(apiToken) {
  const countries = [];
  const limit = 100;
  let offset = 0;

 while (true) {
  const fields = "names.common,capitals,population,region,flag.url_png,codes.alpha_3,borders";
  const url = `https://api.restcountries.com/countries/v5?limit=${limit}&offset=${offset}&response_fields=${fields}`;

  const response = await fetch(url, {
    headers: {
      Authorization: "Bearer " + apiToken.trim()
    }
  });

    if (!response.ok) {
      throw new Error("API request failed. Status: " + response.status);
    }

    const result = await response.json();
    const page = result.data.objects;
    const meta = result.data.meta;

    countries.push(...page);
    offset += page.length;

    if (page.length === 0 || meta.more === false || offset >= meta.total) {
      return countries;
    }
  }
}
function getCountryList() {
  try {
    const savedCountries = sessionStorage.getItem("countries-catalog");

    if (savedCountries) {
      const countries = JSON.parse(savedCountries);

      if (Array.isArray(countries) && countries.length > 0) {
        return countries;
      }
    }
  } catch (error) {
    console.error("Could not read saved countries:", error);
  }

  return sampleCountries;
}