/*
 * Sets the colour theme before the first paint, so a page never flashes in the
 * wrong one. The choice is made with the button in the header.
 */
(function () {
  var stored = null;
  try {
    stored = localStorage.getItem("fitnessgym-theme");
  } catch (error) {
    /* Without storage the system setting decides. */
  }
  var dark = stored ? stored === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
})();
