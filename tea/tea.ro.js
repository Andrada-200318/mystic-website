// The Romanian words of the tea leaf reading, loaded only by the Romanian page (ro/tea/) before tea.js.
// The symbols and the parts of the cup are listed in the same order as in tea.js.

window.teaRo = {
  symbols: [
    { name: "Pasărea", keyword: "vești bune",
      meaning: "Vin vești, și probabil îți vor înveseli sufletul. Un mesaj sau o oportunitate zboară spre tine." },
    { name: "Cheia", keyword: "o ușă deschisă",
      meaning: "O ușă care părea încuiată e pe cale să se deschidă. Răspunsul pe care îl cauți e mai aproape decât crezi." },
    { name: "Inelul", keyword: "un legământ",
      meaning: "Un cerc al împlinirii. O promisiune, o legătură sau un proiect lung își închide cercul." },
    { name: "Drumul", keyword: "o nouă direcție",
      meaning: "Apare un drum șerpuit. Te cheamă o călătorie sau o schimbare de direcție, așa că urmeaz-o cu curiozitate." },
    { name: "Inima", keyword: "iubire",
      meaning: "Iubirea te înconjoară, fie că e vorba de dragoste, de prietenie sau de un fel mai blând de a te purta cu tine." },
    { name: "Steaua", keyword: "speranță",
      meaning: "O stea norocoasă. Speranțe la care aproape renunțaseși prind din nou viață." },
    { name: "Semiluna", keyword: "intuiție",
      meaning: "Luna te roagă să ai încredere în intuiție. Acum, sentimentele te vor călăuzi mai bine decât faptele." },
    { name: "Copacul", keyword: "creștere",
      meaning: "O creștere statornică, de durată. Ceva de care ai avut grijă prinde rădăcini adânci." },
    { name: "Ancora", keyword: "stabilitate",
      meaning: "Stabilitate și un port sigur. Ești pe cale să găsești un teren solid, în dragoste sau în muncă." },
    { name: "Peștele", keyword: "belșug",
      meaning: "Un semn de belșug și noroc. Bani, daruri sau binecuvântări pot sosi dintr-un loc neașteptat." },
    { name: "Muntele", keyword: "ambiție",
      meaning: "În fața ta stă o încercare, dar și priveliștea din vârf. Ambiția ta te va purta peste ea." },
    { name: "Floarea", keyword: "bucurie",
      meaning: "Fericirea înflorește. O dorință e pe cale să se împlinească, sau începe un anotimp al bucuriei." },
    { name: "Scara", keyword: "progres",
      meaning: "Urci treaptă cu treaptă. Recunoașterea sau avansarea vor veni prin efort răbdător." },
    { name: "Soarele", keyword: "reușită",
      meaning: "Cel mai luminos dintre semne. Reușita, căldura și energia strălucesc asupra ta." },
    { name: "Ochiul", keyword: "limpezime",
      meaning: "Fii cu ochii în patru. Ceva important li se va dezvălui celor care privesc cu grijă." }
  ],

  zones: [
    { place: "Lângă buza ceștii", time: "Zilele care vin" },
    { place: "Pe peretele ceștii", time: "Săptămânile ce urmează" },
    { place: "Pe fundul ceștii", time: "Mai departe pe drum" }
  ],

  closings: [
    "Ai încredere în formele pe care le-ai văzut și ia aminte unde apar în săptămâna ta.",
    "Păstrează-ți întrebarea aproape. Frunzele abia au început să-i răspundă.",
    "Clătește-ți ceașca cu recunoștință. Ce ți-e scris e deja pe drum."
  ],

  hints: {
    sip: "Apasă și ține apăsat pe ceașcă ca să-ți sorbi ceaiul",
    sipping: "Mai sorbește, dar lasă puțin pe fund",
    swirl: "Acum rotește ceașca: trage în cerc în jurul ei de trei ori, sau apasă Enter",
    turn: "Răstoarnă ceașca pe farfurioară ca să se așeze frunzele",
    turning: "Trei bătăi ușoare în fundul ceștii…",
    read: "Frunzele s-au așezat. Privește cu atenție formele"
  },

  cupLabel: (hint) => "Ceașcă de ceai. " + hint,
  symbolTitle: (symbol) => symbol.name,
  sunwise: "Ai rotit frunzele în sensul soarelui, felul vechi de a chema lucrurile bune spre tine.",
  againstSun: "Ai rotit frunzele împotriva soarelui, felul vechi de a alunga necazurile.",
  summary: (near, middle, far) => `Ceașca ta vorbește despre ${near.keyword} în zilele care vin, despre ${middle.keyword} în săptămânile ce urmează și despre ${far.keyword} mai departe pe drum.`
};
