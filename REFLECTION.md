# Project Reflection

I built the REST Countries Explorer using HTML, CSS, and JavaScript. I started with a few sample countries so I could test the cards, search, and region filter before connecting the API. This helped me check the page one feature at a time.

One challenge was that the console showed 254 countries from the API, but the page still displayed the sample cards. I learned that fetching the data and displaying it are two separate steps. I fixed this by assigning the API results to the same country list that the search and filter use, then calling the function that redraws the cards. I also learned how pagination works because the API returned the countries in batches.

For the detail page, I saved the loaded country list in session storage so the page could find the selected country and create links to its neighbors. I tested this by searching for Iraq, opening its details, and following the link to Jordan. I used local storage for the theme preference and checked that dark mode stayed active when I moved between the two pages.

I checked the layout at mobile, tablet, and desktop widths in Chrome. On mobile, I stacked the search and filter controls so each had enough room. If I continue improving the project, I would add a visible loading message and clearer feedback when an API request fails. This project helped me understand how the API, page rendering, and browser storage work together.