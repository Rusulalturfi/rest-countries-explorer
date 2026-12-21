const countriesContainer = document.getElementById("countries");
const searchInput = document.getElementById("country-search");
const regionFilter = document.getElementById("region-filter");

let countryList = [];

function displayCountry(country) {
  const card = document.createElement("article");

  card.classList.add(
    "country-card",
    "rounded",
    "shadow-sm",
    "p-3"
  );

  const flagContainer = document.createElement("div");

  const flagImage = document.createElement("img");

  flagImage.alt = "Flag of " + country.name;
  flagImage.width = 120;

  if (country.flags && country.flags.svg) {
    flagImage.src = country.flags.svg;
  } else {
    flagImage.src =
      "https://countries.dev/flags/" +
      country.alpha2Code.toLowerCase() +
      ".svg";
  }

  flagImage.addEventListener("error", function () {
    flagContainer.textContent = "Flag unavailable";
  });

  flagContainer.appendChild(flagImage);

  const countryName = document.createElement("h2");
  const countryLink = document.createElement("a");

  countryLink.textContent = country.name;

  countryLink.href =
    "country.html?name=" + encodeURIComponent(country.name);

  countryName.appendChild(countryLink);

  const population = document.createElement("p");
  population.textContent = "Population: Not available";

  if (typeof country.population === "number") {
    population.textContent =
      "Population: " + country.population.toLocaleString("en-US");
  }

  const region = document.createElement("p");
  region.textContent = "Region: " + country.region;

  const capital = document.createElement("p");
  capital.textContent = "Capital: Not available";

  if (country.capital) {
    capital.textContent = "Capital: " + country.capital;
  }

  card.appendChild(flagContainer);
  card.appendChild(countryName);
  card.appendChild(population);
  card.appendChild(region);
  card.appendChild(capital);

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
    const name = country.name.toLowerCase();

    const matchesSearch = name.includes(searchText);

    const matchesRegion =
      selectedRegion === "" ||
      country.region === selectedRegion ||
      (selectedRegion === "America" &&
        country.region === "Americas");

    if (matchesSearch && matchesRegion) {
      displayCountry(country);
    }
  }

  if (countriesContainer.children.length === 0) {
    const message = document.createElement("p");

    message.textContent = "No countries found.";
    message.setAttribute("role", "status");

    countriesContainer.appendChild(message);
  }
}

async function loadCountries() {
  countriesContainer.textContent = "Loading countries...";

  countriesContainer.setAttribute("aria-busy", "true");

  searchInput.disabled = true;
  regionFilter.disabled = true;

  try {
    const response = await fetch(
      "https://countries.dev/countries"
    );

    if (!response.ok) {
      throw new Error("Failed to load countries.");
    }

    const countries = await response.json();

    if (!Array.isArray(countries) || countries.length === 0) {
      throw new Error("No country data received.");
    }

    countryList = countries;

    showCountries();

    console.log("Countries received:", countryList.length);

  } catch (error) {
    console.error("Fetch failed:", error);

    countriesContainer.textContent = "";

    const message = document.createElement("p");

    message.textContent =
      "Unable to load countries. Please refresh the page.";

    message.setAttribute("role", "alert");

    countriesContainer.appendChild(message);

  } finally {
    countriesContainer.setAttribute("aria-busy", "false");

    searchInput.disabled = false;
    regionFilter.disabled = false;
  }
}

searchInput.addEventListener("input", showCountries);
regionFilter.addEventListener("change", showCountries);

loadCountries();