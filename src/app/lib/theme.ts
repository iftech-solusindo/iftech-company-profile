export const themeScript = `try {
  if (localStorage.getItem("theme") === "dark") document.documentElement.dataset.theme = "dark";
} catch (e) {}`;

export function restoreTheme() {
  try {
    if (localStorage.getItem("theme") === "dark") {
      document.documentElement.dataset.theme = "dark";
    }
  } catch {}
}

export function toggleTheme() {
  const apply = () => {
    const root = document.documentElement;
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute(
        "content",
        getComputedStyle(document.body).backgroundColor,
      );
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  };

  if ("startViewTransition" in document) document.startViewTransition(apply);
  else apply();
}
