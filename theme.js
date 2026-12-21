const themeButton = document.getElementById("theme-toggle");

let isDarkMode =
  localStorage.getItem("countries-theme") === "dark";

function applyTheme() {
  document.body.classList.toggle("dark-mode", isDarkMode);

  if (isDarkMode) {
    themeButton.textContent = "Light mode";

    themeButton.setAttribute(
      "aria-label",
      "Switch to light mode"
    );

  } else {
    themeButton.textContent = "Dark mode";

    themeButton.setAttribute(
      "aria-label",
      "Switch to dark mode"
    );
  }
}

themeButton.addEventListener("click", function () {
  isDarkMode = !isDarkMode;

  if (isDarkMode) {
    localStorage.setItem("countries-theme", "dark");
  } else {
    localStorage.setItem("countries-theme", "light");
  }

  applyTheme();
});

applyTheme();