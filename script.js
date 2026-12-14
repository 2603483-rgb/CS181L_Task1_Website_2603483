const tips = [
  "Use a different password for every important account.",
  "Do not open links in unexpected messages.",
  "Turn on two-factor authentication when available."
];
let tipIndex = 0;
document.getElementById("tipButton").addEventListener("click", function () {
  document.getElementById("tip").textContent = tips[tipIndex];
  tipIndex = (tipIndex + 1) % tips.length;
});
document.getElementById("themeButton").addEventListener("click", function () {
  document.body.classList.toggle("dark");
});
