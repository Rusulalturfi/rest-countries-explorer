const countriesContainer = document.getElementById("countries");

const sampleCountries = [
  {
    names: { common: "Canada" },
    region: "Americas",
    capitals: [{ name: "Ottawa" }]
  },
  {
    names: { common: "Germany" },
    region: "Europe",
    capitals: [{ name: "Berlin" }]
  }
];

function displayCountry(country) {
  const countryName = document.createElement("h2");
  countryName.textContent = country.names.common;

  const capital = document.createElement("p");

  if (country.capitals && country.capitals.length > 0) {
    capital.textContent = "Capital: " + country.capitals[0].name;
  } else {
    capital.textContent = "Capital: Not available";
  }

  const card = document.createElement("article");
  card.classList.add("country-card");

  card.appendChild(countryName);
  card.appendChild(capital);
  countriesContainer.appendChild(card);
}

const searchInput = document.getElementById("country-search");
const regionFilter = document.getElementById("region-filter");

function showCountries() {
  const searchText = searchInput.value.trim().toLowerCase();
  const selectedRegion = regionFilter.value;

  countriesContainer.textContent = "";

  for (const country of sampleCountries) {
    const name = country.names.common.toLowerCase();
    const matchesSearch = name.includes(searchText);
    const matchesRegion = selectedRegion === "" || country.region === selectedRegion;

    if (matchesSearch && matchesRegion) {
      displayCountry(country);
    }
  }
}

searchInput.addEventListener("input", showCountries);
regionFilter.addEventListener("change", showCountries);

function showCountries() {
  const searchText = searchInput.value.trim().toLowerCase();
  const selectedRegion = regionFilter.value;

  countriesContainer.textContent = "";

  for (const country of sampleCountries) {
    const name = country.names.common.toLowerCase();
    const matchesSearch = name.includes(searchText);
    const matchesRegion = selectedRegion === "" || country.region === selectedRegion;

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