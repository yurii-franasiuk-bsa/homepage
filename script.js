(function () {
  function getInitialTheme() {
    try {
      var themeParam = new URLSearchParams(window.location.search).get("theme");
      var requestedTheme =
        themeParam === "dark" || themeParam === "light" ? themeParam : null;
      var savedTheme = localStorage.getItem("theme");
      var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

      return requestedTheme || savedTheme || (prefersDark ? "dark" : "light");
    } catch (error) {
      return "light";
    }
  }

  function setTheme(theme, toggle, icon) {
    var isDark = theme === "dark";

    document.documentElement.dataset.theme = theme;

    if (!toggle || !icon) {
      return;
    }

    toggle.setAttribute("aria-pressed", String(isDark));
    toggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light theme" : "Switch to dark theme"
    );
    icon.textContent = isDark ? "☀" : "☾";
  }

  function bindThemeToggle() {
    var toggle = document.querySelector(".theme-toggle");
    var icon = document.querySelector(".theme-toggle__icon");

    if (!toggle || !icon) {
      return;
    }

    toggle.addEventListener("click", function () {
      var nextTheme =
        document.documentElement.dataset.theme === "dark" ? "light" : "dark";

      try {
        localStorage.setItem("theme", nextTheme);
      } catch (error) {
        document.documentElement.dataset.theme = nextTheme;
      }

      setTheme(nextTheme, toggle, icon);
    });

    setTheme(document.documentElement.dataset.theme || "light", toggle, icon);
  }

  setTheme(getInitialTheme());

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindThemeToggle);
  } else {
    bindThemeToggle();
  }
})();
