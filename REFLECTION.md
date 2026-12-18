# Project Reflection

I built the REST Countries Explorer using HTML, CSS, JavaScript, and Bootstrap. I started with a few sample countries so I could test the cards, search, and region filter before connecting the API. This helped me check the page one feature at a time.

One challenge was that the console showed 254 countries from the API, but the page still displayed the sample cards. I learned that fetching the data and displaying it are two separate steps. I fixed this by assigning the API results to the same country list that the search and filter use, then calling the function that redraws the cards. I also learned how pagination works because the API returned the countries in batches.

For the detail page, I saved the loaded country list in session storage so the page could find the selected country and create links to its neighbors. I tested this by searching for Iraq, opening its details, and following the link to Jordan. I used local storage for the theme preference and checked that dark mode stayed active when I moved between the two pages.

Another challenge was that the flag for Abkhazia was not displaying. I solved this by downloading an SVG image from Wikimedia Commons and adding it to my project. I used a conditional statement in JavaScript to display the local image on both the homepage and the detail page. This helped me learn how to handle missing images from an API.

I also used Bootstrap to improve the responsive layout and styling. I checked the layout at mobile, tablet, and desktop widths in Chrome. On mobile, I stacked the search and filter controls so each had enough room.

When I deployed my updates to GitHub Pages, the website initially showed the old design. I checked my Git commits and deployment status, refreshed the browser, and confirmed that the updated detail page and Abkhazia flag were displaying correctly.

If I continue improving the project, I would add a visible loading message and clearer feedback when an API request fails.

Overall, this project helped me understand how APIs, JavaScript, Bootstrap, browser storage, and page rendering work together. It also helped me improve my debugging and problem-solving skills.