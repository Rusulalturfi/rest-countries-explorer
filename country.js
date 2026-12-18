
const params = new URLSearchParams(window.location.search);
const selectedName = params.get("name");

const heading = document.getElementById("country-name");
const capital = document.getElementById("country-capital");
const population = document.getElementById("country-population");
const region = document.getElementById("country-region");
const flagContainer = document.getElementById("country-flag");
const bordersContainer = document.getElementById("country-borders");

let countryList = sampleCountries;

try {
  const savedCountries = sessionStorage.getItem("countries-catalog");

  if (savedCountries) {
    const countries = JSON.parse(savedCountries);

    if (Array.isArray(countries) && countries.length > 0) {
      countryList = countries;
    }
  }
} catch (error) {
  console.error("Could not read saved countries:", error);
}

heading.textContent = "Country not found";

for (const country of countryList) {
  if (country.names.common === selectedName) {
    heading.textContent = country.names.common;

    capital.textContent = "Capital: Not available";

    if (country.capitals && country.capitals.length > 0) {
      capital.textContent = "Capital: " + country.capitals[0].name;
    }

    population.textContent = "Population: Not available";

    if (typeof country.population === "number") {
      population.textContent =
        "Population: " + country.population.toLocaleString("en-US");
    }

    region.textContent = "Region: " + (country.region || "Not available");

    // Display country flag
    if (country.names.common === "Abkhazia" ||
    (country.flag && country.flag.url_png)) {
      const flagImage = document.createElement("img");

      flagImage.classList.add(
        "img-fluid",
        "w-100",
        "rounded",
        "shadow-sm"
      );

      flagImage.alt = "Flag of " + country.names.common;

      flagImage.addEventListener("error", function () {
        flagContainer.textContent = "Flag unavailable";
      });

     if (country.names.common === "Abkhazia") {
  flagImage.src = "design/abkhazia.svg";
} else {
  flagImage.src = country.flag.url_png;
}
      flagContainer.appendChild(flagImage);

    } else {
      flagContainer.textContent = "Flag unavailable";
    }

    // Display border countries
    for (const borderCode of country.borders || []) {
      const neighbor = countryList.find(function (item) {
        return item.codes && item.codes.alpha_3 === borderCode;
      });

      if (neighbor) {
        const link = document.createElement("a");

        link.classList.add(
          "btn",
          "btn-outline-secondary",
          "btn-sm",
          "shadow-sm"
        );

        link.textContent = neighbor.names.common;

        link.href =
          "country.html?name=" + encodeURIComponent(neighbor.names.common);

        bordersContainer.appendChild(link);
      }
    }

    if (bordersContainer.children.length === 0) {
      bordersContainer.textContent = "No border links available.";
    }

    break;
  }
}
