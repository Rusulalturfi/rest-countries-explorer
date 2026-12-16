const countriesContainer = document.getElementById("countries");
const searchInput = document.getElementById("country-search");
const regionFilter = document.getElementById("region-filter");

const sampleCountries = [
  {
    names: { common: "Canada" },
    region: "Americas",
    population: 40000000,
    flag: { url_png: "https://flagcdn.com/w320/ca.png" },
    capitals: [{ name: "Ottawa" }]
  },
  {
    names: { common: "Germany" },
    region: "Europe",
    population: 84000000,
    flag: { url_png: "https://flagcdn.com/w320/de.png" },
    capitals: [{ name: "Berlin" }]
  }
];

function displayCountry(country) {
  const card = document.createElement("article");
  card.classList.add("country-card");

  const flagContainer = document.createElement("div");

  if (country.flag && country.flag.url_png) {
    const flagImage = document.createElement("img");
    flagImage.alt = "Flag of " + country.names.common;
    flagImage.width = 120;

    flagImage.addEventListener("error", function () {
      flagContainer.textContent = "Flag unavailable";
    });

    flagImage.src = country.flag.url_png;
    flagContainer.appendChild(flagImage);
  } else {
    flagContainer.textContent = "Flag unavailable";
  }

  const countryName = document.createElement("h2");
  countryName.textContent = country.names.common;

  const capital = document.createElement("p");

  if (country.capitals && country.capitals.length > 0) {
    capital.textContent = "Capital: " + country.capitals[0].name;
  } else {
    capital.textContent = "Capital: Not available";
  }

  const population = document.createElement("p");
  population.textContent =
    "Population: " + country.population.toLocaleString("en-US");

  const region = document.createElement("p");
  region.textContent = "Region: " + country.region;

  card.appendChild(flagContainer);
  card.appendChild(countryName);
  card.appendChild(capital);
  card.appendChild(population);
  card.appendChild(region);
  countriesContainer.appendChild(card);
}

function showCountries() {
  const searchText = searchInput.value.trim().toLowerCase();
  const selectedRegion = regionFilter.value;

  countriesContainer.textContent = "";

  for (const country of sampleCountries) {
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

searchInput.addEventListener("input", showCountries);
regionFilter.addEventListener("change", showCountries);

showCountries();