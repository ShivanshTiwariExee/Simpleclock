const $ = (id) => document.getElementById(id);
let is24h = false;

function pad(n) { return String(n).padStart(2, "0"); }

function tick() {
  const now = new Date();
  let h = now.getHours();
  let suffix = "";

  if (!is24h) {
    suffix = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
  }

  $("h").textContent = pad(h);
  $("m").textContent = pad(now.getMinutes());
  $("s").textContent = pad(now.getSeconds());
  $("ampm").textContent = suffix;
  $("date").textContent = now.toLocaleDateString(undefined, {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });
}

$("format").addEventListener("click", () => {
  is24h = !is24h;
  $("format").textContent = is24h ? "Switch to 12-hour" : "Switch to 24-hour";
  tick();
});

$("theme").addEventListener("click", () => {
  const light = document.body.classList.toggle("light");
  $("theme").textContent = light ? "Dark theme" : "Light theme";
});

tick();
setInterval(tick, 1000);
