// ---------- Today's planet ----------
// Every day of the week has a ruling planet. This circles today's planet on the orrery,
// lights up today in the week strip, and writes today's day under the orrery.
// The words come from the page itself (data-day and data-name on each planet, data-template on the line
// under the orrery), so a translated page needs no changes here.

const phPlanetsByDay = ["sun", "moon", "mars", "mercury", "jupiter", "venus", "saturn"];
const phToday = phPlanetsByDay[new Date().getDay()];

document.querySelectorAll(`[data-planet="${phToday}"]`).forEach((el) => el.classList.add("is-today"));

const phReadout = document.getElementById("phToday");
const phPlanet = document.querySelector(`.ph-planet[data-planet="${phToday}"]`);

if (phReadout && phPlanet) {
  for (const part of phReadout.dataset.template.split(/(\{day\}|\{planet\})/)) {
    if (part === "{day}") {
      const day = document.createElement("strong");
      day.textContent = phPlanet.dataset.day;
      phReadout.append(day);
    } else if (part === "{planet}") {
      const link = document.createElement("a");
      link.href = phPlanet.getAttribute("href");
      link.textContent = phPlanet.dataset.name;
      phReadout.append(link);
    } else {
      phReadout.append(part);
    }
  }
  phReadout.hidden = false;
}
