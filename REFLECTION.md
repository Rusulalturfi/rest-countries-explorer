# Project Reflection

I built the REST Countries Explorer using HTML, CSS,
JavaScript, and Bootstrap. I started with a few sample
countries to test the cards, search, and region filter
before connecting the API.

One of my biggest challenges was working with the API.
My original project required the user to enter an API
key. After receiving feedback, I understood that this
was not a good experience for the user.

I worked on fixing this problem by testing countries.dev
as an alternative API that does not require an API key.
I was able to load 250 countries and territories and
display them automatically. I still need to confirm
that using this alternative API is acceptable for
the assignment.

Another challenge was that changing the API also changed
the structure of the data. I had to update the JavaScript
for the country cards and the country details page.

I added more information to the details page, including
the native name, subregion, currencies, languages,
and top level domain. I tested this by searching for Iraq
and navigating to Jordan using the border country link.

I also worked on improving accessibility based on the
feedback I received. I added ARIA attributes, skip links,
and screen reader status messages. I improved the focus
states and tested keyboard navigation using the Tab key.

For responsive design, I tested my website at 304px,
375px, 768px, and 1440px. I also tested the country details
page on mobile and desktop.

I continued using sessionStorage to save country data
and localStorage to save the theme preference.

While working on my updates, I accidentally deleted
my theme.js file. I learned how to use git restore
to recover the file from Git. This helped me understand
the importance of version control.

If I continue improving this project, I would like to
learn more about API security, accessibility testing,
and handling different types of API errors.

Overall, this project helped me understand how APIs,
JavaScript, the DOM, Bootstrap, browser storage,
and Git work together. Receiving feedback and working
on my mistakes also helped me improve my debugging
and problem-solving skills.