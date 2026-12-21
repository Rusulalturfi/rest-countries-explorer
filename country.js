const params = new URLSearchParams(window.location.search);
const selectedName = params.get("name");

const heading = document.getElementById("country-name");
const capital = document.getElementById("country-capital");
const population = document.getElementById("country-population");
const region = document.getElementById("country-region");
const nativeName = document.getElementById("country-native-name");
const subregion = document.getElementById("country-subregion");
const domain = document.getElementById("country-domain");
const currencies = document.getElementById("country-currencies");
const languages = document.getElementById("country-languages");
const flagContainer = document.getElementById("country-flag");
const bordersContainer = document.getElementById("country-borders");

async function loadCountryDetails() {
  heading.textContent = "Loading country details...";

  try {
    let countryList = getCountryList();

    if (countryList.length === 0) {
      countryList = await fetchCountries();
    }

    heading.textContent = "Country not found";

    for (const country of countryList) {
      if (country.name === selectedName) {

        heading.textContent = country.name;
        document.title = country.name + " - Country Details";

        // Display country information

        capital.textContent =
          "Capital: " + (country.capital || "Not available");

        population.textContent = "Population: Not available";

        if (typeof country.population === "number") {
          population.textContent =
            "Population: " +
            country.population.toLocaleString("en-US");
        }

        region.textContent =
          "Region: " + (country.region || "Not available");

        nativeName.textContent =
          "Native Name: " + (country.nativeName || "Not available");

        subregion.textContent =
          "Subregion: " + (country.subregion || "Not available");

        // Display top level domain

        domain.textContent = "Top Level Domain: Not available";

        if (country.topLevelDomain && country.topLevelDomain.length > 0) {
          domain.textContent =
            "Top Level Domain: " + country.topLevelDomain.join(", ");
        }

        // Display currencies

        currencies.textContent = "Currencies: Not available";

        if (country.currencies && country.currencies.length > 0) {
          const currencyNames = country.currencies.map(function (currency) {
            return currency.name;
          });

          currencies.textContent =
            "Currencies: " + currencyNames.join(", ");
        }

        // Display languages

        languages.textContent = "Languages: Not available";

        if (country.languages && country.languages.length > 0) {
          const languageNames = country.languages.map(function (language) {
            return language.name;
          });

          languages.textContent =
            "Languages: " + languageNames.join(", ");
        }

        // Display country flag

        const flagImage = document.createElement("img");

        flagImage.classList.add(
          "img-fluid",
          "w-100",
          "rounded",
          "shadow-sm"
        );

        flagImage.alt = "Flag of " + country.name;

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

        // Display border countries

        for (const borderCode of country.borders || []) {

          const neighbor = countryList.find(function (item) {
            return item.alpha3Code === borderCode;
          });

          if (neighbor) {
            const link = document.createElement("a");

            link.classList.add(
              "btn",
              "btn-outline-secondary",
              "btn-sm",
              "shadow-sm"
            );

            link.textContent = neighbor.name;

            link.href =
              "country.html?name=" +
              encodeURIComponent(neighbor.name);

            bordersContainer.appendChild(link);
          }
        }

        if (bordersContainer.children.length === 0) {
          bordersContainer.textContent =
            "No border links available.";
        }

        break;
      }
    }

  } catch (error) {
    console.error("Failed to load country details:", error);

    heading.textContent = "Unable to load country details.";
  }
}

loadCountryDetails();