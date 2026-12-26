// ---------- Turning the cards ----------
// Tapping a card turns it upside down, the way it would fall in a reading, and lights up its reversed meaning.
// Tapping it again turns it back upright. Without this script the cards simply stay upright, with both meanings shown.

const tcCards = document.querySelectorAll(".tc-entry .tc-card");

tcCards.forEach((card) => {
  card.addEventListener("click", () => {
    const reversed = card.closest(".tc-entry").classList.toggle("is-reversed");
    card.setAttribute("aria-pressed", String(reversed));
  });
});

// The hint only makes sense once the cards can be turned
const tcHint = document.querySelector(".tc-hint");
if (tcHint && tcCards.length) tcHint.hidden = false;
