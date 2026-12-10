// The Romanian words of the Tide Pool, loaded only by the Romanian page (ro/tide/) before tide.js.
// The treasures are listed in the same order as in tide.js.

// In Romanian, 20 and up take "de": 2 zile, 19 zile, 20 de zile
function tideRoDays(count) {
  return `${count}${count % 100 === 0 || count % 100 >= 20 ? " de " : " "}zile`;
}

window.tideRo = {
  phases: ["Lună nouă", "Semilună în creștere", "Primul pătrar", "Lună gibboasă în creștere", "Lună plină", "Lună gibboasă în descreștere", "Ultimul pătrar", "Semilună în descreștere"],
  // How each phase reads after "În noaptea asta, Luna e" (Tonight the moon is)
  phaseStates: ["nouă", "o semilună în creștere", "în primul pătrar", "gibboasă, în creștere", "plină", "gibboasă, în descreștere", "în ultimul pătrar", "o semilună în descreștere"],

  // A spring tide is a "maree vie"; the neap and steady tides are named for how they feel
  tides: {
    spring: { name: "Maree vie", story: "o maree vie, puternică, a adus la mal mai multe comori ca de obicei, așa că marea are multe de spus." },
    neap: { name: "Maree blândă", story: "o maree blândă a lăsat doar câteva comori, așa că fiecare contează." },
    steady: { name: "Maree statornică", story: "o maree statornică a adus la mal o mână bună de comori." }
  },

  treasures: [
    { name: "Sticlă de mare verde", keyword: "creștere",
      brings: "Ceva mic începe să crească. Dă-i lumină și te va surprinde.",
      asks: "Ai răbdare cu propria creștere. Sticlei de mare îi trebuie ani ca să-și rotunjească marginile.",
      away: "O veche teamă de a o lua de la capăt e șlefuită de valuri." },
    { name: "Sticlă de mare albastră", keyword: "liniște",
      brings: "Vin ape mai liniștite. Lasă-te să plutești o vreme.",
      asks: "Încetinește și respiră. Nu orice val cere un răspuns.",
      away: "O grijă pe care ai purtat-o pleacă odată cu refluxul." },
    { name: "Sticlă de mare chihlimbarie", keyword: "căldură",
      brings: "Vine căldură de la cineva apropiat: o vorbă bună, o mână de ținut, un loc care se simte ca acasă.",
      asks: "Dăruiește și tu puțină căldură. Cineva de lângă tine are mai multă nevoie de ea decât spune.",
      away: "Singurătatea își slăbește strânsoarea. Anotimpul rece se încheie." },
    { name: "Sticlă de mare violet", keyword: "intuiție",
      brings: "Intuiția ți se ascute. Ai încredere în vocea tăcută care știe deja.",
      asks: "Ascultă-ți visele și primele impresii săptămâna aceasta, înainte ca rațiunea să te convingă de altceva.",
      away: "Îndoiala de sine se spală. Ai avut dreptate mai des decât credeai." },
    { name: "Scoică în spirală", keyword: "o călătorie",
      brings: "Te cheamă o călătorie, în lume sau adânc în tine.",
      asks: "Alege drumul șerpuit. Spirala își atinge centrul ocolind.",
      away: "Neliniștea se stinge pe măsură ce îți alegi, în sfârșit, o direcție." },
    { name: "Scoică cauri", keyword: "belșug",
      brings: "Belșugul curge spre tine. Ține-ți mâinile deschise ca să-l primești.",
      asks: "Împarte ce ai. Ce dăruiești se întoarce odată cu fluxul.",
      away: "Teama că nu va fi de ajuns se retrage. Ai mai mult decât crezi." },
    { name: "Scoică pieptene", keyword: "un nou început",
      brings: "Un nou început e aproape. De secole, scoica pieptene marchează drumul pelerinilor.",
      asks: "Fă primul pas, chiar și unul mic. Drumul apare pe măsură ce mergi.",
      away: "Un capitol vechi se închide blând și face loc celui următor." },
    { name: "Scoică spartă", keyword: "eliberare",
      brings: "Ceva ce părea stricat e pe cale să-și arate frumusețea.",
      asks: "Renunță la perfecțiune. Chiar și scoicile sparte sunt prețuite de mare.",
      away: "O rană veche e purtată în larg. Nu mai trebuie s-o ții." },
    { name: "Stea de mare", keyword: "vindecare",
      brings: "Vindecarea e pe drum. Ca steaua de mare, poți crește la loc ce ai pierdut.",
      asks: "Ai grijă de tine cât timp te refaci. Odihna face parte din vindecare.",
      away: "Rănile vechi se închid. Ce te-a rănit nu te mai definește." },
    { name: "Lemn adus de ape", keyword: "lăsarea în voia valurilor",
      brings: "Lucrurile bune vor sosi la vremea lor, purtate de curenți pe care nu-i vezi.",
      asks: "Nu mai înota împotriva curentului. Lasă-l să te poarte o vreme.",
      away: "Nevoia de a controla totul plutește departe." },
    { name: "Cheie veche", keyword: "o deschidere",
      brings: "O ușă e pe cale să se deschidă: o șansă, un răspuns sau o taină dezvăluită.",
      asks: "Caută oportunitatea ascunsă la vedere. Ții deja cheia în mână.",
      away: "O situație care părea încuiată se dezleagă. Ce era blocat se va deschide curând." },
    { name: "Monedă tocită", keyword: "noroc",
      brings: "Norocul ajunge la mal, poate dintr-o direcție neașteptată.",
      asks: "Prețuiește ce ai deja, chiar dacă pare puțin tocit.",
      away: "Grijile legate de bani se domolesc. Mareea se întoarce în favoarea ta." },
    { name: "Dolar de nisip", keyword: "pace",
      brings: "Vine pacea, cea tăcută, care se așază după furtună.",
      asks: "Fă pace cu cineva, sau cu tine.",
      away: "Conflictul se stinge. Apele dintre tine și altcineva se liniștesc." }
  ],

  mermaidTear: {
    name: "Lacrima sirenei",
    keyword: "binecuvântarea sirenei",
    brings: "Sirena a plâns o perlă pentru tine. O dorință adâncă e mai aproape ca niciodată.",
    asks: "Cântă-ți dorința cu voce tare în seara asta. Marea ascultă.",
    away: "Durerea se preface în perlă. Ce te-a făcut cândva să plângi va deveni ceva prețios."
  },

  positions: ["Ce îți aduce marea", "Ce îți cere", "Ce ia cu ea"],
  closings: [
    "Păstrează săptămâna aceasta o mică amintire din noaptea asta, o scoică, o pietricică sau o fâșie albastră, ca să-ți aducă aminte.",
    "Ascultă valurile înainte să adormi. Restul răspunsului poate veni în vis.",
    "Marea se întoarce mereu. La fel și tot ce ți-e scris."
  ],
  tonight: (phaseIndex, tide) => `Luna în noaptea asta: <strong>${window.tideRo.phases[phaseIndex]}</strong> · <strong>${tide.name}</strong>`,
  moonTitle: (phaseIndex) => `Luna în noaptea asta: ${window.tideRo.phases[phaseIndex]}`,
  mermaidTitle: "Sirena pe stânca ei",
  mermaidFull: "Luna e plină și sirena cântă. Lacrimile ei ar putea ajunge la mal în noaptea asta.",
  mermaidWaiting: (days) => `Sirena își plânge lacrimile de perlă doar la Lună plină. Următoarea Lună plină: ${days <= 1 ? "mâine" : `peste ${tideRoDays(days)}`}.`,
  hintStart: "Păstrează-ți întrebarea în minte, apoi cheamă mareea.",
  hintComing: "Vine marea…",
  hintSweep: "Mătură nisipul ud cu degetul sau cu mouse-ul ca să descoperi ce a lăsat mareea în urmă. Poți și să atingi o movilă ca să sapi.",
  hintTear: "O lacrimă de sirenă! Acolo, pe stânca ei, sirena cântă pentru tine.",
  hintGather: (left) => `Atinge o comoară ca s-o ridici. Mai ai de ales ${["", "una", "două", "trei"][left]}.`,
  hintDone: "Marea a vorbit.",
  moundLabel: "O movilă de nisip ud. Sapă aici",
  pickLabel: (treasure) => `Ridică de pe nisip: ${treasure.name}`,
  treasureTitle: (treasure) => treasure.name,
  summary: (phaseIndex, tide, brings, asks, away) => `În noaptea asta, Luna e ${window.tideRo.phaseStates[phaseIndex]}, iar ${tide.story} Marea îți aduce ${brings.keyword}, îți cere să faci loc pentru ${asks.keyword} și îți deschide drumul spre ${away.keyword}.`
};
