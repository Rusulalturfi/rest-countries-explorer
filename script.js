
const countriesContainer = document.getElementById("countries");
const searchInput = document.getElementById("country-search");
const regionFilter = document.getElementById("region-filter");

let countryList = sampleCountries;

function displayCountry(country) {
  const card = document.createElement("article");
  card.classList.add(
  "country-card",
  "rounded",
  "shadow-sm",
  "p-3"
);

  const flagContainer = document.createElement("div");

  const flagUrl = country.names.common === "Abkhazia"
  ? "design/abkhazia.svg"
  : country.flag?.url_png;

if (flagUrl) {
    const flagImage = document.createElement("img");
    flagImage.alt = "Flag of " + country.names.common;
    flagImage.width = 120;

    flagImage.addEventListener("error", function () {
      flagContainer.textContent = "Flag unavailable";
    });

    flagImage.src = flagUrl;
    flagContainer.appendChild(flagImage);
  } else {
    flagContainer.textContent = "Flag unavailable";
  }

  const countryName = document.createElement("h2");
  const countryLink = document.createElement("a");

  countryLink.textContent = country.names.common;
  countryLink.href =
    "country.html?name=" + encodeURIComponent(country.names.common);

  countryName.appendChild(countryLink);

  const capital = document.createElement("p");
  capital.textContent = "Capital: Not available";

  if (country.capitals && country.capitals.length > 0) {
    capital.textContent = "Capital: " + country.capitals[0].name;
  }

  const population = document.createElement("p");
  population.textContent = "Population: Not available";

  if (typeof country.population === "number") {
    population.textContent =
      "Population: " + country.population.toLocaleString("en-US");
  }

  const region = document.createElement("p");
  region.textContent = "Region: " + country.region;

  card.appendChild(flagContainer);
  card.appendChild(countryName);
  card.appendChild(capital);
  card.appendChild(population);
  card.appendChild(region);

 const column = document.createElement("div");
column.classList.add("col");
column.appendChild(card);
countriesContainer.appendChild(column);
}

function showCountries() {
  const searchText = searchInput.value.trim().toLowerCase();
  const selectedRegion = regionFilter.value;

  countriesContainer.textContent = "";

  for (const country of countryList) {
    const name = country.names.common.toLowerCase();

    const matchesSearch = name.includes(searchText);

    const matchesRegion =
      selectedRegion === "" || country.region === selectedRegion;

    if (matchesSearch && matchesRegion) {
      displayCountry(country);
    }
  }

  if (countriesContainer.children.length === 0) {
    const message = document.createElement("p");
    message.textContent = "No countries found.";
    countriesContainer.appendChild(message);
  }
}

async function testCountriesRequest() {
  // Check for previously saved countries
  try {
    const cachedCountries = sessionStorage.getItem("countries-catalog");

    if (cachedCountries) {
      const countries = JSON.parse(cachedCountries);

      if (Array.isArray(countries) && countries.length > 0) {
        countryList = countries;
        showCountries();
        return;
      }
    }
  } catch (error) {
    console.error("Could not read saved countries:", error);
  }

  // Request the API key only if countries are not saved
  const apiToken = window.prompt(
    "Please enter your API token for the countries API:"
  );

  if (!apiToken || !apiToken.trim()) {
    return;
  }

  try {
    const countries = await fetchCountries(apiToken);

    sessionStorage.setItem(
      "countries-catalog",
      JSON.stringify(countries)
    );

    countryList = countries;
    showCountries();

    console.log("Countries received:", countryList.length);
  } catch (error) {
    console.error("Fetch failed:", error);
  }
}

searchInput.addEventListener("input", showCountries);
regionFilter.addEventListener("change", showCountries);

showCountries();
testCountriesRequest();
