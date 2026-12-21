// ---------- The constellation dictionary ----------
// Touching a constellation opens it across the whole row, with its larger drawing and its story; only one stays open at a time.
// Typing in the search bar keeps only the constellations whose name or meaning matches.
// A link ending in a constellation's id (for example #ori for Orion) opens that constellation straight away.
// Without this script every constellation is still listed, just without opening or searching.

const cdGrid = document.getElementById("cdGrid");
const cdSearch = document.getElementById("cdSearch");
const cdCount = document.getElementById("cdCount");
const cdEmpty = document.getElementById("cdEmpty");
const cdCards = [...cdGrid.querySelectorAll(".cd-card")];
const cdCalm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The Romanian page (ro/articles/constellation-dictionary) uses this same script, so the count speaks its language
const cdRomanian = document.documentElement.lang.startsWith("ro");

function countLabel(n) {
  if (!cdRomanian) return n === 1 ? "1 constellation" : `${n} constellations`;
  if (n === 1) return "1 constelație";
  // Romanian puts "de" before the noun from 20 on (20 de constelații), but not for 1 to 19 after a hundred (101 constelații)
  const rest = n % 100;
  return rest >= 20 || (rest === 0 && n > 0) ? `${n} de constelații` : `${n} constelații`;
}

// Lower case without accents, so "bootes" finds Boötes and "lebada" finds Lebăda
const plain = (text) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

const cdIndex = cdCards.map((card) => ({
  card,
  words: plain(card.querySelector(".cd-name").textContent + " " + card.querySelector(".cd-meaning").textContent),
}));

function closeCard(card) {
  card.classList.remove("is-open");
  card.querySelector(".cd-face").setAttribute("aria-expanded", "false");
  card.querySelector(".cd-about").hidden = true;
}

function openCard(card) {
  cdCards.filter((other) => other !== card && other.classList.contains("is-open")).forEach(closeCard);
  card.classList.add("is-open");
  card.querySelector(".cd-face").setAttribute("aria-expanded", "true");
  card.querySelector(".cd-about").hidden = false;
  requestAnimationFrame(() => card.scrollIntoView({ block: "nearest", behavior: cdCalm ? "auto" : "smooth" }));
}

cdCards.forEach((card) => {
  card.querySelector(".cd-face").addEventListener("click", () => {
    if (card.classList.contains("is-open")) closeCard(card);
    else openCard(card);
  });
});

// Escape closes the open constellation and puts the focus back on it
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  const open = cdCards.find((card) => card.classList.contains("is-open"));
  if (!open) return;
  closeCard(open);
  open.querySelector(".cd-face").focus();
});

cdSearch.addEventListener("input", () => {
  const query = plain(cdSearch.value);
  let shown = 0;
  cdIndex.forEach(({ card, words }) => {
    const match = !query || words.includes(query);
    card.hidden = !match;
    if (!match && card.classList.contains("is-open")) closeCard(card);
    if (match) shown++;
  });
  cdCount.textContent = countLabel(shown);
  cdEmpty.hidden = shown > 0;
});

// Open the constellation named in the address, e.g. .../constellation-dictionary/#ori
const linked = location.hash && cdCards.find((card) => `#${card.id}` === location.hash);
if (linked) openCard(linked);
