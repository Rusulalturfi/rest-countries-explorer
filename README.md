# REST Countries Explorer

A responsive web app built with HTML, CSS, JavaScript, and Bootstrap for the Frontend Mentor REST Countries API with Color Theme Switcher challenge.

## Features

- Search for countries by name and filter them by region.
- View each country's flag, capital, population, and region.
- Open a country's detail page and follow links to neighboring countries.
- Switch between light and dark mode. The browser remembers the preference.
- Use labeled controls and keyboard-accessible links and buttons.
- Responsive layout using Bootstrap for mobile, tablet, and desktop screens.
- Display a local SVG image for Abkhazia because its API flag is unavailable.

## Run locally

1. Open the project folder in VS Code.
2. Right-click `index.html` and select **Open with Live Server**.
3. To load live data, enter your own REST Countries API key in the local browser prompt. If you cancel, the app displays sample countries.

Keep your API key out of the source code and the public repository.

## How it works

The app fetches country data from the REST Countries API v5 in pages. Search and region filters use the loaded list. The app stores country data in `sessionStorage` so the detail page can look up countries and their neighbors. The theme preference is stored separately in `localStorage`.

I also used a conditional statement to display a local SVG flag for Abkhazia on both the homepage and the country details page.

## Browser checks

I checked the layout in Chrome at 375px on mobile and 768px on tablet, and in a desktop window. I also opened Iraq's detail page, followed the Jordan border link, and confirmed that dark mode stayed active.

I tested the search and region filters together, switched between light and dark mode, and verified that the Abkhazia flag displayed correctly on the local website and the published details page.

## Image credit

Abkhazia flag: Wikimedia Commons, public domain.

## Live demo

[Open the live demo](https://rusulalturfi.github.io/rest-countries-explorer/)

Select Cancel at the API key prompt to explore the sample countries. To load the full country list, use your own REST Countries API key configured to allow requests from rusulalturfi.github.io.


