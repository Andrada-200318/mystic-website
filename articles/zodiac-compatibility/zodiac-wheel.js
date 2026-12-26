// ---------- The compatibility wheel ----------
// Visitors pick two signs on the wheel. The script draws a gold line between them, an arc showing the angle,
// writes how many signs apart they are, and lights up the matching row of the aspect table.
// The aspect names and meanings are read from the table itself, so a translated page only needs its own words below.

const zcWheel = document.querySelector(".zc-wheel");

if (zcWheel) {
  const zcRomanian = document.documentElement.lang.startsWith("ro");
  const zcWords = zcRomanian
    ? {
        and: "și",
        apart: (n) => (n === 1 ? "1 zodie distanță" : `${n} zodii distanță`),
        same: "aceeași zodie",
        next: (sign) => `Ai ales ${sign}. Acum alege a doua zodie.`,
      }
    : {
        and: "and",
        apart: (n) => (n === 1 ? "1 sign apart" : `${n} signs apart`),
        same: "the same sign",
        next: (sign) => `You picked ${sign}. Now pick a second sign.`,
      };

  const signs = [...zcWheel.querySelectorAll(".zc-sign")];
  const link = zcWheel.querySelector(".zc-link");
  const arc = zcWheel.querySelector(".zc-arc");
  const chord = zcWheel.querySelector(".zc-chord");
  const degree = zcWheel.querySelector(".zc-degree");
  const readout = document.getElementById("zcReadout");
  const rows = [...document.querySelectorAll(".zc-table tbody tr")];

  // The same layout as the drawing: Aries starts at the left and the signs run anticlockwise, 30 degrees each
  const centre = 220;
  const point = (sign, radius, shift = 0) => {
    const angle = ((195 + 30 * sign + shift) * Math.PI) / 180;
    return [centre + radius * Math.cos(angle), centre - radius * Math.sin(angle)];
  };
  const fmt = (p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
  const nameOf = (sign) => signs[sign].getAttribute("aria-label");

  // Aries and Leo, a trine, are shown until the visitor picks their own pair
  let picked = [0, 4];

  function show() {
    signs.forEach((g, i) => {
      const on = picked.includes(i);
      g.classList.toggle("is-picked", on);
      g.setAttribute("aria-pressed", on ? "true" : "false");
    });

    if (picked.length < 2) {
      link.classList.remove("is-shown");
      rows.forEach((row) => row.classList.remove("is-lit"));
      readout.textContent = zcWords.next(nameOf(picked[0]));
      return;
    }

    const [a, b] = picked;
    const forward = (b - a + 12) % 12;
    const apart = Math.min(forward, 12 - forward);
    const step = forward <= 6 ? 1 : -1;

    // The arc runs the short way round the inner circle, and the angle is written at its middle
    const start = point(a, 122);
    const end = point(a, 122, step * apart * 30);
    arc.setAttribute("d", apart ? `M${fmt(start)}A122 122 0 0 ${step > 0 ? 0 : 1} ${fmt(end)}` : "");
    chord.setAttribute("d", apart ? `M${fmt(point(a, 134))}L${fmt(point(b, 134))}` : "");
    // The angle is written between the gold line and the lilac arc, where there is room for it
    const inside = [100, 100, 92, 108, 94, 78, 70][apart];
    const label = point(a, inside, (step * apart * 30) / 2);
    degree.setAttribute("x", label[0].toFixed(1));
    degree.setAttribute("y", label[1].toFixed(1));
    degree.textContent = `${apart * 30}°`;
    link.classList.remove("is-shown");
    void link.getBoundingClientRect();
    link.classList.add("is-shown");

    const row = rows.find((r) => Number(r.dataset.apart) === apart);
    rows.forEach((r) => r.classList.toggle("is-lit", r === row));
    const aspect = row.querySelector(".zc-aspect-name").textContent;
    const meaning = row.querySelector(".zc-meaning").textContent;
    const pair = apart ? `${nameOf(a)} ${zcWords.and} ${nameOf(b)}` : `${nameOf(a)} ${zcWords.and} ${nameOf(a)}`;
    const distance = apart ? zcWords.apart(apart) : zcWords.same;
    readout.textContent = `${pair}: ${distance}, ${apart * 30}°, ${aspect.toLowerCase()}. ${meaning}`;
  }

  function pick(sign) {
    picked = picked.length === 1 ? [picked[0], sign] : [sign];
    show();
  }

  signs.forEach((g, i) => {
    g.addEventListener("click", () => pick(i));
    g.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        pick(i);
      }
    });
  });

  show();
}
