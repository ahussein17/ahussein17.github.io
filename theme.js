// Dark mode: runs in <head> so the page never flashes the wrong theme.
(function () {
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem("theme"); } catch (e) {}
  var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (stored === "dark" || (!stored && prefersDark)) root.classList.add("dark");

  window.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    var paint = function () { btn.textContent = root.classList.contains("dark") ? "☀️" : "🌙"; };
    paint();
    btn.addEventListener("click", function () {
      root.classList.toggle("dark");
      try { localStorage.setItem("theme", root.classList.contains("dark") ? "dark" : "light"); } catch (e) {}
      paint();
    });
  });
})();
