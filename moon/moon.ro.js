// The Romanian words of the Moon Altar, loaded only by the Romanian page (ro/moon/) before moon.js.
// The phases are listed in the same order as in moon.js; the offerings by their id.

// In Romanian, 20 and up (and round hundreds) take "de": 2 zile, 19 zile, 20 de zile
function moonRoCount(count, one, many) {
  if (count === 1) return `1 ${one}`;
  const lastTwo = count % 100;
  return `${count}${lastTwo === 0 || lastTwo >= 20 ? " de " : " "}${many}`;
}

window.moonRo = {
  // "under" is the phase's name after "Sub" (Under); "theme" follows "Vreme de" (A time of)
  phases: [
    {
      name: "Lună nouă", under: "Luna nouă", theme: "noi începuturi",
      text: "Cerul e întunecat și plin de posibilități. Acum e momentul să sădești o sămânță: numește ce vrei să începi.",
      closing: "Scrie-ți intenția în seara asta și păstreaz-o undeva unde o vei vedea în fiecare zi."
    },
    {
      name: "Semilună în creștere", under: "semiluna în creștere", theme: "intenție",
      text: "Apare prima seceră de argint. Intenția ta își trage prima suflare, așa că hrănește-o cu pași mici și siguri.",
      closing: "Fă un pas mic spre intenția ta înainte să se încheie săptămâna."
    },
    {
      name: "Primul pătrar", under: "primul pătrar", theme: "curaj",
      text: "Jumătate în lumină, jumătate în umbră. Pot apărea încercări care să-ți pună voința la probă, așa că acționează cu curaj și mergi mai departe.",
      closing: "Când îți iese un obstacol în cale, privește-l ca pe o dovadă că dorința ta e deja în mișcare."
    },
    {
      name: "Lună gibboasă în creștere", under: "Luna gibboasă în creștere", theme: "șlefuire",
      text: "Luna e aproape plină. Șlefuiește, ajustează și ai încredere că ce ai sădit se coace.",
      closing: "Privește-ți planurile cu ochi proaspeți și lustruiește detaliile. Recolta e aproape."
    },
    {
      name: "Lună plină", under: "Luna plină", theme: "iluminare",
      text: "Luna e la cea mai mare strălucire, iar ce era ascuns iese la lumină. Sărbătorește drumul pe care l-ai parcurs și încarcă-ți intențiile în lumina ei.",
      closing: "Lasă în seara asta pe pervaz un pahar cu apă sau cristalul tău preferat, ca să-i soarbă lumina."
    },
    {
      name: "Lună gibboasă în descreștere", under: "Luna gibboasă în descreștere", theme: "recunoștință",
      text: "Lumina începe să se îmblânzească. Mulțumește, împarte ce ai învățat și lasă înțelepciunea să se așeze.",
      closing: "Înainte să adormi, numește trei lucruri pentru care mulțumești luna aceasta."
    },
    {
      name: "Ultimul pătrar", under: "ultimul pătrar", theme: "eliberare",
      text: "Din nou jumătate de lumină, dar de data asta privind înăuntru. Curăță ce nu te mai ajută: iartă, fă ordine și lasă să plece.",
      closing: "Scrie un lucru de care ești gata să te desparți, apoi rupe hârtia și arunc-o."
    },
    {
      name: "Semilună în descreștere", under: "semiluna în descreștere", theme: "odihnă",
      text: "Ultima seceră subțire dinaintea întunericului. Odihnește-te, reflectează și fă loc ciclului care vine.",
      closing: "Culcă-te puțin mai devreme în seara asta. Visele tale au ceva să-ți spună."
    }
  ],

  // "the" is the candle's name as it reads after "Aprinde" (Light the …)
  offerings: {
    white: { name: "Lumânare albă", the: "lumânarea albă", short: "Albă", keyword: "claritate",
      draw: "Lumina albă limpezește aerul și te lasă să începi cu o pagină curată.",
      release: "Lumina albă spală confuzia și lasă în urmă doar ce e adevărat." },
    violet: { name: "Lumânare violet", the: "lumânarea violet", short: "Violet", keyword: "intuiție",
      draw: "Flacăra violet îți deschide vederea lăuntrică. Ai încredere în imboldurile tăcute pe care le simți.",
      release: "Flacăra violet topește vechile îndoieli, ca vocea ta interioară să se audă din nou." },
    gold: { name: "Lumânare aurie", the: "lumânarea aurie", short: "Aurie", keyword: "belșug",
      draw: "Lumina aurie cheamă reușita, căldura și belșugul.",
      release: "Lumina aurie topește teama că nu va fi niciodată de ajuns." },
    black: { name: "Lumânare neagră", the: "lumânarea neagră", short: "Neagră", keyword: "protecție",
      draw: "Lumânarea neagră trasează un cerc de protecție în jurul intențiilor tale.",
      release: "Lumânarea neagră absoarbe energia grea și o poartă departe de tine." },

    amethyst: { name: "Ametist", short: "Ametist", keyword: "liniște",
      draw: "Ametistul îți așază mintea și cheamă vise liniștite, profetice.",
      release: "Ametistul alină grijile și te ajută să lași să plece gândurile neliniștite." },
    rose: { name: "Cuarț roz", short: "Cuarț roz", keyword: "iubire",
      draw: "Cuarțul roz deschide inima spre iubire, începând cu iubirea de sine.",
      release: "Cuarțul roz vindecă blând rănile vechi, ca inima ta să se poată înmuia." },
    citrine: { name: "Citrin", short: "Citrin", keyword: "încredere",
      draw: "Citrinul aduce soare, curaj și încrederea de a te arăta lumii.",
      release: "Citrinul arde îndoiala de sine și îți scoate la lumină propria valoare." },
    obsidian: { name: "Obsidian", short: "Obsidian", keyword: "echilibru",
      draw: "Obsidianul te înrădăcinează bine, ca planurile tale să crească pe teren solid.",
      release: "Obsidianul e o oglindă care îți arată ce ești gata să lași în urmă." },

    lavender: { name: "Lavandă", short: "Lavandă", keyword: "pace",
      draw: "Lavanda îți învăluie ritualul în pace și cheamă un somn odihnitor.",
      release: "Lavanda alungă încordarea și lasă neliniștea să plutească departe." },
    rosemary: { name: "Rozmarin", short: "Rozmarin", keyword: "reînnoire",
      draw: "Rozmarinul îți ascute memoria și îți întărește hotărârea.",
      release: "Rozmarinul mătură energia stătută și îți purifică spațiul." },
    bay: { name: "Frunză de dafin", short: "Dafin", keyword: "dorințe",
      draw: "Frunza de dafin poartă dorințele în sus. Se spune că tot ce scrii pe ea se împlinește.",
      release: "Frunza de dafin transformă ce lași să plece în loc pentru izbândă." },
    chamomile: { name: "Mușețel", short: "Mușețel", keyword: "noroc blând",
      draw: "Mușețelul cheamă norocul blând și odihna dulce.",
      release: "Mușețelul liniștește nervii întinși și lasă încordarea să se risipească." }
  },

  kinds: { candle: "Lumânare", crystal: "Cristal", herb: "Plantă" },
  moonLabel: (phase, illumination) => `Luna în noaptea asta: ${phase.name}, luminată ${illumination}%`,
  fullTonight: "În noaptea asta",
  nextFull: (when, days) => `${when} · peste ${moonRoCount(days, "zi", "zile")}`,
  themeLine: (phase) => `Vreme de ${phase.theme}`,
  moonAge: (day) => `Ziua ${day} din 29,5`,
  favouredTitle: "Pe placul Lunii în noaptea asta",
  favouredHidden: ", pe placul Lunii în noaptea asta",
  hintLit: "Flacăra arde. Ritualul tău a început",
  labelLit: "Lumânarea e aprinsă",
  hintEmpty: "Alege o lumânare, un cristal și o plantă dintre ofrandele de mai jos",
  labelEmpty: "Locul lumânării, gol",
  hintMissing: (kinds) => {
    const names = { candle: "o lumânare", crystal: "un cristal", herb: "o plantă" };
    return "Altarului tău îi mai trebuie " + kinds.map((kind) => names[kind]).join(" și ");
  },
  labelNotReady: (candle) => `${candle.name}, încă nu poate fi aprinsă`,
  hintReady: "Altarul tău e gata. Atinge lumânarea ca s-o aprinzi",
  labelLight: (candle) => `Aprinde ${candle.the}`,
  keywordList: (a, b, c) => `${a}, ${b} și ${c}`,
  callsIn: (list) => `altarul tău cheamă ${list}`,
  clearsWay: (list) => `altarul tău face loc pentru ${list}`,
  harmonyAll: "Fiecare ofrandă e în armonie cu Luna din noaptea asta, așa că ritualul tău poartă o putere în plus.",
  harmonySome: "Luna zâmbește unei părți din altarul tău, iar restul l-a ales propriul tău instinct.",
  harmonyNone: "În noaptea asta ți-ai urmat instinctul în locul sugestiilor Lunii, și asta e tot un fel de magie.",
  summary: (phase, action, harmony) => `Sub ${phase.under}, vreme de ${phase.theme}, ${action}. ${harmony} ${phase.closing}`,
  favouredChoice: " În noaptea asta, Luna îți favorizează alegerea.",
  logToday: (phase) => `Ai ținut deja un ritual sub ${phase.under} din noaptea asta. Poți ține oricând încă unul.`,
  logBefore: (phase, when) => `Ultimul tău ritual a fost sub ${phase.under}, ${when}.`,
  dateLocale: "ro-RO"
};
