const themeButton = document.getElementById("theme-toggle");
let isDarkMode = localStorage.getItem("countries-theme") === "dark";

function applyTheme() {
  document.body.classList.toggle("dark-mode", isDarkMode);

  if (isDarkMode) {
    themeButton.textContent = "Light mode";
  } else {
    themeButton.textContent = "Dark mode";
  }
}

themeButton.addEventListener("click", function () {
  isDarkMode = !isDarkMode;
  localStorage.setItem("countries-theme", isDarkMode ? "dark" : "light");
  applyTheme();
});

applyTheme();