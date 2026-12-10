// The Romanian words of the Star Weaver, loaded only by the Romanian page (ro/stars/) before stars.js.
// Every list is as long as the English one, so the same shape gets the same name in both languages.

// In Romanian, 20 and up (and round hundreds) take "de": 2 stele, 19 stele, 20 de stele
function starsRoCount(count, word) {
  const lastTwo = count % 100;
  return `${count}${lastTwo === 0 || lastTwo >= 20 ? " de " : " "}${word}`;
}

window.starsRo = {
  // Each adjective as [masculine and neuter, feminine], to agree with the figure it follows
  adjectives: {
    small: [["Mic", "Mică"], ["Tăcut", "Tăcută"], ["Ascuns", "Ascunsă"]],
    medium: [["Argintiu", "Argintie"], ["Rătăcitor", "Rătăcitoare"], ["Visător", "Visătoare"]],
    large: [["Mare", "Mare"], ["Străvechi", "Străveche"], ["Veșnic", "Veșnică"]]
  },

  // Each figure as [name, true if it is feminine]
  figures: {
    loop: {
      names: [["Felinarul", false], ["Oglinda", true], ["Potirul", false], ["Cununa", true], ["Poarta", true]],
      story: "Demult, stelele s-au prins de mâini într-un cerc, ca nimic din ce e prețios să nu se piardă în întuneric. Cercul acela a devenit {name} și veghează și azi asupra a tot ce iubim."
    },
    hub: {
      names: [["Coroana", true], ["Lotusul", false], ["Busola", true], ["Roata", true], ["Păianjenul", false]],
      story: "În prima eră, o singură stea și-a chemat surorile aproape, iar împreună au devenit {name}. Fiecare fir al ei duce și azi înapoi la acea inimă strălucitoare."
    },
    tall: {
      names: [["Turnul", false], ["Șarpele", false], ["Scara", true], ["Turla", true], ["Salcia", true]],
      story: "Se spune că un visător care voia să urce până la Lună, stea cu stea, a înălțat pe cer {name}. Visătorul n-a încetat niciodată să urce, iar cerul i-a păstrat drumul."
    },
    wide: {
      names: [["Râul", false], ["Podul", false], ["Lebăda", true], ["Săgeata", true], ["Aripa", true]],
      story: "Odinioară, marinarii urmau {name} peste marea întunecată, căci arăta mereu drumul spre casă."
    },
    wander: {
      names: [["Drumețul", false], ["Călăuza", true], ["Dansatoarea", true], ["Țesătorul", false], ["Vulpea", true]],
      story: "Se spune că {name} cutreieră cerul în căutarea a ceva pierdut înainte de începutul timpului. Pe unde trece, lucrurile pierdute sunt găsite din nou."
    }
  },

  makeName: (adjective, figure) => `${figure[0]} ${adjective[figure[1] ? 1 : 0]}`,

  traits: [
    "blânzi, dar imposibil de frânt",
    "mereu primii care găsesc drumul",
    "păstrători de taine și de cântece vechi",
    "curajoși în întuneric și blânzi în lumină",
    "norocoși în dragoste și greu de mâniat",
    "visători care își fac visele realitate",
    "vindecători fără să știe",
    "neliniștiți, curioși și buni"
  ],

  blessings: [
    "Când răsare, pune o dorință și las-o să zboare.",
    "Caut-o în nopțile în care ai nevoie de curaj.",
    "Se spune că strălucește cel mai tare pentru cei care o iau de la capăt.",
    "Dacă o găsești din nou, înseamnă că cineva se gândește la tine.",
    "Șoptește-i o întrebare și ascultă răspunsul în vise."
  ],

  wovenFrom: (count, starName) => `Constelația e țesută din ${starsRoCount(count, "stele")}, iar cea mai strălucitoare dintre ele se numește ${starName}.`,
  bornBeneath: (trait) => `Se spune că cei născuți sub ea sunt ${trait}.`,
  starLabel: (number) => `Steaua ${number}`,
  hintNamed: "Constelația ta și-a primit numele",
  hintStart: "Atinge orice stea ca să începi",
  hintJoin: "Acum atinge altă stea ca să le unești",
  hintKeep: "Țese mai departe. Atinge din nou steaua care strălucește ca să ridici firul",
  hintAsk: "Când forma ți se pare încheiată, cere-i cerului numele ei",
  save: "Adaug-o pe cerul meu",
  saved: "Adăugată pe cerul tău ✦",
  saveFailed: "Browserul tău n-a putut s-o păstreze",
  skyNone: "Constelațiile pe care le păstrezi se vor aduna aici timp de șapte nopți.",
  skyOne: "O constelație strălucește pe cerul tău săptămâna aceasta.",
  skyMany: (count) => `${starsRoCount(count, "constelații")} strălucesc pe cerul tău săptămâna aceasta.`,
  dateLocale: "ro-RO"
};
