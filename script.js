const countriesContainer = document.getElementById("countries");
const searchInput = document.getElementById("country-search");
const regionFilter = document.getElementById("region-filter");
const countryStatus = document.getElementById("country-status");

let countryList = [];

// Display a country card

function displayCountry(country) {
  const card = document.createElement("article");

  card.classList.add(
    "country-card",
    "rounded",
    "shadow-sm",
    "p-3"
  );

  // Display flag

  const flagContainer = document.createElement("div");
  const flagImage = document.createElement("img");

  flagImage.alt = "Flag of " + country.name;
  flagImage.width = 120;

  flagImage.addEventListener("error", function () {
    flagContainer.textContent = "Flag unavailable";
  });

  if (country.flags && country.flags.svg) {
    flagImage.src = country.flags.svg;
    flagContainer.appendChild(flagImage);

  } else if (country.alpha2Code) {
    flagImage.src =
      "https://countries.dev/flags/" +
      country.alpha2Code.toLowerCase() +
      ".svg";

    flagContainer.appendChild(flagImage);

  } else {
    flagContainer.textContent = "Flag unavailable";
  }

  // Display country name and details link

  const countryName = document.createElement("h2");
  const countryLink = document.createElement("a");

  countryLink.textContent = country.name;

  countryLink.href =
    "country.html?name=" + encodeURIComponent(country.name);

  countryName.appendChild(countryLink);

  // Display population

  const population = document.createElement("p");
  population.textContent = "Population: Not available";

  if (typeof country.population === "number") {
    population.textContent =
      "Population: " + country.population.toLocaleString("en-US");
  }

  // Display region

  const region = document.createElement("p");

  region.textContent =
    "Region: " + (country.region || "Not available");

  // Display capital

  const capital = document.createElement("p");
  capital.textContent = "Capital: Not available";

  if (country.capital) {
    capital.textContent = "Capital: " + country.capital;
  }

  // Add information to the country card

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

// Search and filter countries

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

  // Announce search results for screen readers

  countryStatus.textContent =
    countriesContainer.children.length + " countries found.";

  // Display message when no countries match

  if (countriesContainer.children.length === 0) {
    const message = document.createElement("p");

    message.textContent = "No countries found.";

    countriesContainer.appendChild(message);
  }
}

// Load countries from the API

async function loadCountries() {
  countriesContainer.textContent = "Loading countries...";
  countryStatus.textContent = "Loading countries...";

  countriesContainer.setAttribute("aria-busy", "true");

  searchInput.disabled = true;
  regionFilter.disabled = true;

  try {
    countryList = getCountryList();
    if (countryList.length === 0) {
      countryList = await fetchCountries();
    }

    showCountries();

    console.log("Countries received:", countryList.length);

  } catch (error) {
    console.error("Fetch failed:", error);

    countriesContainer.textContent = "";
    countryStatus.textContent = "";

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

// Event listeners

searchInput.addEventListener("input", showCountries);
regionFilter.addEventListener("change", showCountries);

// Load countries when the page opens

loadCountries();