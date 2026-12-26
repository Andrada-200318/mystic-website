// ---------- Lore notes: gentle disclaimers that rise like the cookie banner ----------
// Each note waits until the cookie banner has been answered, so the two never sit on top of each other.
// Once a visitor has read a note, it stays away for that visit (refreshing won't bring it back),
// then returns the next time they come back in a new tab or browser window.
// To add one to a page, put this after the consent.js line, with the right number of ../ for the page,
// and set data-note to one of the notes below:
//   <script src="../../shared/lore-note.js" data-note="fairy" defer></script>

const loreNotes = {
  cauldron: {
    picture: "cauldron.svg",
    title: "A word from the cauldron",
    text: "The lore in these pages is gathered from folklore, tradition and moonlit wonder, not from the laboratory. It has not been evaluated by doctors or other professionals, and no crystal can take the place of their care. Keep your stones close for reflection and delight, and carry matters of body, mind, law and coin to a qualified professional.",
    ro: {
      title: "Un cuvânt din cazanul vrăjitoarei",
      text: "Credințele din aceste pagini sunt culese din folclor, din tradiție și din minunile nopților cu lună, nu din laborator. Ele nu au fost evaluate de medici sau de alți specialiști, iar niciun cristal nu le poate lua locul. Păstrează-ți pietrele aproape pentru reflecție și încântare, iar grijile legate de sănătate, minte, lege și bani du-le la un specialist calificat.",
    },
  },
  fairy: {
    picture: "fairy.svg",
    title: "A word from the fairies of the forest",
    text: "This guide is intended for cosmic inspiration and entertainment, rather than a professional or scholarly review. We have gathered information by wandering through folklore, moonlit wonder and enchanted forests. Keep the spells and potions for your own reflection and delight, and carry matters of body, mind, law and coins to a qualified professional.",
    ro: {
      title: "Un cuvânt de la zânele pădurii",
      text: "Acest ghid este menit să inspire și să încânte, nu să fie o lucrare profesională sau academică. Am adunat aceste informații rătăcind prin folclor, prin minunile nopților cu lună și prin păduri fermecate. Păstrează vrăjile și poțiunile pentru reflecție și încântare, iar grijile legate de sănătate, minte, lege și bani du-le la un specialist calificat.",
    },
  },
  banshee: {
    picture: "banshee.svg",
    title: "A word from the banshees",
    text: "This guide is intended for cosmic inspiration and entertainment, rather than a professional or scholarly review. We have gathered information by wandering through folklore, moonlit wonder and enchanted forests. Keep the spells and potions for your own reflection and delight, and carry matters of body, mind, law and coins to a qualified professional.",
    ro: {
      title: "Un cuvânt de la banshee",
      text: "Acest ghid este menit să inspire și să încânte, nu să fie o lucrare profesională sau academică. Am adunat aceste informații rătăcind prin folclor, prin minunile nopților cu lună și prin păduri fermecate. Păstrează vrăjile și poțiunile pentru reflecție și încântare, iar grijile legate de sănătate, minte, lege și bani du-le la un specialist calificat.",
    },
  },
  elf: {
    picture: "elf.svg",
    title: "A word from the elves of the woodland",
    text: "This guide is intended for cosmic inspiration and entertainment, rather than a professional or scholarly review. We have gathered its crystal lore by wandering through starlit glades, ancient woodland halls and the old ways of the stone-keepers. No stone can take the place of a healer's care, so keep your crystals close for reflection and delight, and carry matters of body, mind, law and coins to a qualified professional.",
    ro: {
      title: "Un cuvânt de la elfii pădurii",
      text: "Acest ghid este menit să inspire și să încânte, nu să fie o lucrare profesională sau academică. Am adunat aceste credințe despre cristale rătăcind prin poieni luminate de stele, prin vechile săli ale codrului și pe urmele străvechilor păzitori ai pietrelor. Nicio piatră nu poate lua locul grijii unui vindecător, așa că păstrează-ți cristalele aproape pentru reflecție și încântare, iar grijile legate de sănătate, minte, lege și bani du-le la un specialist calificat.",
    },
  },
  gnome: {
    picture: "gnome.svg",
    title: "A word from the garden gnomes",
    text: "This guide is intended for cosmic inspiration and entertainment, rather than a professional or scholarly review. We have gathered its star lore beneath the toadstools, reading the planets by lantern light among the roots of the old garden. No planet can sign your contracts or mend your heart for you, so keep these forecasts for reflection and delight, and carry matters of body, mind, law and coins to a qualified professional.",
    ro: {
      title: "Un cuvânt de la piticii din grădină",
      text: "Acest ghid este menit să inspire și să încânte, nu să fie o lucrare profesională sau academică. Am adunat aceste credințe despre stele sub pălăriile ciupercilor, citind planetele la lumina felinarului printre rădăcinile grădinii bătrâne. Nicio planetă nu-ți poate semna contractele sau vindeca inima în locul tău, așa că păstrează aceste previziuni pentru reflecție și încântare, iar grijile legate de sănătate, minte, lege și bani du-le la un specialist calificat.",
    },
  },
  iele: {
    picture: "iele.svg",
    title: "A word from the Iele",
    text: "This guide is intended for cosmic inspiration and entertainment, rather than a professional or scholarly review. We have gathered its love lore while dancing the hora in moonlit clearings, where the grass never grows back, and by listening at the windows of old village weddings. No sprig of basil can choose your sweetheart for you, so keep these beliefs for reflection and delight, and carry matters of body, mind, law and coins to a qualified professional.",
    ro: {
      title: "Un cuvânt de la Iele",
      text: "Acest ghid este menit să inspire și să încânte, nu să fie o lucrare profesională sau academică. Am adunat aceste credințe despre dragoste dansând hora în poienile luminate de lună, unde iarba nu mai crește niciodată, și ascultând la ferestrele nunților de odinioară. Niciun fir de busuioc nu-ți poate alege ursitul în locul tău, așa că păstrează aceste credințe pentru reflecție și încântare, iar grijile legate de sănătate, minte, lege și bani du-le la un specialist calificat.",
    },
  },
  sanziene: {
    picture: "sanziene.svg",
    title: "A word from the Sânziene",
    text: "This guide is intended for cosmic inspiration and entertainment, rather than a professional or scholarly review. We have gathered its household lore on Midsummer night, dancing through the fields in our crowns of yellow bedstraw and peeking through the windows of old village homes. No broom can sweep away true misfortune, so keep these beliefs for reflection and delight, and carry matters of body, mind, law and coins to a qualified professional.",
    ro: {
      title: "Un cuvânt de la Sânziene",
      text: "Acest ghid este menit să inspire și să încânte, nu să fie o lucrare profesională sau academică. Am adunat aceste credințe despre casă în noaptea de Sânziene, dansând prin câmpuri cu cununi de flori galbene și privind pe furiș prin ferestrele caselor bătrânești de la sat. Nicio mătură nu poate mătura un necaz adevărat, așa că păstrează aceste credințe pentru reflecție și încântare, iar grijile legate de sănătate, minte, lege și bani du-le la un specialist calificat.",
    },
  },
  butterfly: {
    picture: "butterfly.svg",
    title: "A word from the butterflies",
    text: "This guide is intended for cosmic inspiration and comfort, rather than a professional or scholarly review. We have gathered its lore fluttering past candlelit windows and village bell towers, listening to the stories grandmothers tell about the ones who have gone before us. No belief can take the place of real support in grief, so keep these stories for reflection and comfort, and carry matters of body, mind, law and coins to a qualified professional.",
    ro: {
      title: "Un cuvânt de la fluturi",
      text: "Acest ghid este menit să inspire și să aline, nu să fie o lucrare profesională sau academică. Am adunat aceste credințe zburând pe lângă ferestre luminate de lumânări și pe lângă clopotnițele satelor, ascultând poveștile pe care le spun bunicile despre cei care au plecat dintre noi. Nicio credință nu poate lua locul unui sprijin adevărat în vreme de doliu, așa că păstrează aceste povești pentru reflecție și alinare, iar grijile legate de sănătate, minte, lege și bani du-le la un specialist calificat.",
    },
  },
  mother: {
    picture: "mother-nature.svg",
    title: "A word from Mother Nature",
    text: "This guide is intended for cosmic inspiration and entertainment, rather than a professional or scholarly review. We have gathered its herb lore wandering through gardens and meadows, grandmothers' kitchens and the steam of simmering pots. No sprig of rosemary can take the place of a doctor's care, and not every herb agrees with every body, medicine or pregnancy, so mind your flames, keep these spells for reflection and delight, and carry matters of body, mind, law and coins to a qualified professional.",
    ro: {
      title: "Un cuvânt de la Mama Natură",
      text: "Acest ghid este menit să inspire și să încânte, nu să fie o lucrare profesională sau academică. Am adunat aceste credințe despre plante rătăcind prin grădini și pajiști, prin bucătăriile bunicilor și prin aburul oalelor care fierb încet pe foc. Niciun fir de rozmarin nu poate lua locul grijii unui medic, iar nu orice plantă se potrivește oricărui trup, oricărui tratament sau unei sarcini, așa că ai grijă la flacără, păstrează aceste vrăji pentru reflecție și încântare, iar grijile legate de sănătate, minte, lege și bani du-le la un specialist calificat.",
    },
  },
  mandrake: {
    picture: "mandrake.svg",
    title: "A word from the mandrakes",
    text: "This guide is intended for cosmic inspiration and entertainment, rather than a professional or scholarly review. We have gathered its herb lore with our roots deep in the old physic garden and our leaves turned up to the planets, listening as the herbalists named each plant after its star. Not every herb agrees with every body, medicine or pregnancy, and no cup of tea can take the place of a doctor's care, so keep these brews for reflection and delight, and carry matters of body, mind, law and coins to a qualified professional.",
    ro: {
      title: "Un cuvânt de la mătrăgune",
      text: "Acest ghid este menit să inspire și să încânte, nu să fie o lucrare profesională sau academică. Am adunat aceste credințe despre plante cu rădăcinile adânc înfipte în grădina de leacuri și cu frunzele întoarse spre planete, ascultând cum herbaliștii numeau fiecare plantă după steaua ei. Nu orice plantă se potrivește oricărui trup, oricărui tratament sau unei sarcini, iar nicio cană de ceai nu poate lua locul grijii unui medic, așa că păstrează aceste ceaiuri pentru reflecție și încântare, iar grijile legate de sănătate, minte, lege și bani du-le la un specialist calificat.",
    },
  },
  ursitoare: {
    picture: "ursitoare.svg",
    title: "A word from the Ursitoare",
    text: "This guide is intended for cosmic inspiration and entertainment, rather than a professional or scholarly review. We have gathered its lore on the third night after many a birth, spinning the thread of fate beside village cradles and listening to grandmothers whisper their descântece over glasses of unstarted water. Not even we can weave a cure into a clove of garlic, so if a sudden malaise will not pass, keep these charms for reflection and delight, and carry matters of body, mind, law and coins to a qualified professional.",
    ro: {
      title: "Un cuvânt de la Ursitoare",
      text: "Acest ghid este menit să inspire și să încânte, nu să fie o lucrare profesională sau academică. Am adunat aceste credințe în a treia noapte de după multe nașteri, torcând firul sorții lângă leagănele de la sat și ascultând bunicile cum își șoptesc descântecele deasupra paharelor cu apă neîncepută. Nici măcar noi nu putem țese un leac într-un cățel de usturoi, așa că, dacă o stare de rău nu trece, păstrează aceste descântece pentru reflecție și încântare, iar grijile legate de sănătate, minte, lege și bani du-le la un specialist calificat.",
    },
  },
  wolves: {
    picture: "wolf.svg",
    title: "A word from the wolves of St. Andrew",
    text: "This guide is intended for cosmic inspiration and entertainment, rather than a professional or scholarly review. We have gathered its lore on St. Andrew's Eve, prowling at the edge of the village while the brooms stood still and the pots slept upside down, and listening at the windows as girls nibbled their salty bread and dreamed. No twig in a jar can promise you a rich year, so keep these beliefs for reflection and delight, and carry matters of body, mind, law and coins to a qualified professional.",
    ro: {
      title: "Un cuvânt de la lupii Sfântului Andrei",
      text: "Acest ghid este menit să inspire și să încânte, nu să fie o lucrare profesională sau academică. Am adunat aceste credințe în noaptea de Sfântul Andrei, dând târcoale la marginea satului cât timp măturile stăteau neatinse și oalele dormeau cu gura în jos, și ascultând la ferestre cum fetele își mâncau turta sărată și visau. Nicio crenguță pusă într-un borcan nu-ți poate făgădui un an bogat, așa că păstrează aceste credințe pentru reflecție și încântare, iar grijile legate de sănătate, minte, lege și bani du-le la un specialist calificat.",
    },
  },
  hare: {
    picture: "moon-hare.svg",
    title: "A word from the hare in the Moon",
    text: "This guide is intended for cosmic inspiration and entertainment, rather than a professional or scholarly review. We have gathered its moon lore sailing our crescent from one New Moon to the next, peeking over the edge at a whole month of wishes being written, chased, celebrated and let go. No phase of the Moon can do the work for you or take the place of a good night's sleep, so mind your candles and flames, keep these rituals for reflection and delight, and carry matters of body, mind, law and coins to a qualified professional.",
    ro: {
      title: "Un cuvânt de la iepurele din Lună",
      text: "Acest ghid este menit să inspire și să încânte, nu să fie o lucrare profesională sau academică. Am adunat aceste credințe despre Lună navigând cu secera noastră de la o Lună nouă la alta, privind peste margine la o lună întreagă de dorințe scrise, urmărite, sărbătorite și lăsate să plece. Nicio fază a Lunii nu poate munci în locul tău și nici nu poate lua locul unui somn bun, așa că ai grijă la lumânări și la flacără, păstrează aceste ritualuri pentru reflecție și încântare, iar grijile legate de sănătate, minte, lege și bani du-le la un specialist calificat.",
    },
  },
  cuckoo: {
    picture: "cuckoo.svg",
    title: "A word from the cuckoo at the edge of the forest",
    text: "This guide is intended for cosmic inspiration and entertainment, rather than a professional or scholarly review. We have gathered its lore from the edge of the forest, calling from the left and from the right of every traveller on the village road, and listening to grandmothers count the knocks at the door and cover the mirrors after a burial. No call of mine can truly number anyone’s days, so keep these omens for reflection and delight, and if your body sends you a worrying sign, carry it, along with matters of mind, law and coins, to a qualified professional.",
    ro: {
      title: "Un cuvânt de la cucul de la marginea pădurii",
      text: "Acest ghid este menit să inspire și să încânte, nu să fie o lucrare profesională sau academică. Am adunat aceste credințe de la marginea pădurii, cântând din stânga și din dreapta fiecărui drumeț de pe ulița satului și ascultând bunicile cum numără bătăile în ușă și acoperă oglinzile după o înmormântare. Niciun cântec de-al meu nu poate număra cu adevărat zilele cuiva, așa că păstrează aceste semne pentru reflecție și încântare, iar dacă trupul îți trimite un semn care te îngrijorează, du-l, împreună cu grijile legate de minte, lege și bani, la un specialist calificat.",
    },
  },
  owl: {
    picture: "owl.svg",
    title: "A word from the owl of the observatory",
    text: "This guide is intended for cosmic inspiration and entertainment, rather than a professional or scholarly review. We have gathered its sky lore on long nights in the old observatory tower, counting the stars of every sign, from the Western zodiac to the twelve animals of the East, and watching the Moon come and go from new to full. No star can choose your path for you, so keep these readings for reflection and delight, and carry matters of body, mind, law and coins to a qualified professional.",
    ro: {
      title: "Un cuvânt de la bufnița din observator",
      text: "Acest ghid este menit să inspire și să încânte, nu să fie o lucrare profesională sau academică. Am adunat aceste credințe despre cer în nopțile lungi din turnul vechiului observator, numărând stelele fiecărei zodii, de la zodiacul occidental până la cele douăsprezece animale ale Orientului, și privind Luna cum vine și pleacă, de la nouă la plină. Nicio stea nu-ți poate alege drumul în locul tău, așa că păstrează aceste citiri pentru reflecție și încântare, iar grijile legate de sănătate, minte, lege și bani du-le la un specialist calificat.",
    },
  },
  moth: {
    picture: "moth.svg",
    title: "A word from the moths of the night",
    text: "This guide is intended for cosmic inspiration and entertainment, rather than a professional or scholarly review. We have gathered its dream lore fluttering at bedroom windows long after the candles went out, listening to sleepers murmur their secret wishes into the pillow. No reading of a dream can take the place of a therapist’s care, so keep these notes for reflection and delight, and if your dreams or your days weigh heavy on you, carry them, along with matters of body, law and coins, to a qualified professional.",
    ro: {
      title: "Un cuvânt de la fluturii de noapte",
      text: "Acest ghid este menit să inspire și să încânte, nu să fie o lucrare profesională sau academică. Am adunat aceste credințe despre vise fâlfâind la ferestrele dormitoarelor mult după ce s-au stins lumânările, ascultând cum cei care dorm își șoptesc dorințele ascunse în pernă. Nicio tâlcuire a unui vis nu poate lua locul grijii unui terapeut, așa că păstrează aceste însemnări pentru reflecție și încântare, iar dacă visele sau zilele tale îți apasă sufletul, du-le, împreună cu grijile legate de sănătate, lege și bani, la un specialist calificat.",
    },
  },
};

// Pages under /ro/ have <html lang="ro">: their notes speak Romanian where a translation exists
const loreInRomanian = document.documentElement.lang.startsWith("ro");

const loreChoice = document.currentScript.dataset.note;
const loreKey = `${loreChoice}Note`;

// Pages sit at different folder depths, so find the drawing from this script's own address
const loreBase = document.currentScript.src;

function loreNoteRead() {
  try {
    return sessionStorage.getItem(loreKey) === "read";
  } catch {
    return false;
  }
}

function rememberLoreNote() {
  try {
    sessionStorage.setItem(loreKey, "read");
  } catch {
    // Storage is blocked, so the note will simply appear again on the next page
  }
}

function showLoreNote() {
  const lore = loreNotes[loreChoice];
  const romanian = loreInRomanian && lore.ro;
  const { title, text } = romanian ? lore.ro : lore;
  const { picture } = lore;
  const note = document.createElement("section");
  note.className = "cookie-banner lore-banner";
  note.setAttribute("aria-label", romanian ? "O notă despre credințele din această pagină" : "A note about the lore on this page");
  note.innerHTML = `
    <img src="${new URL(picture, loreBase).href}" alt="" width="200" height="200">
    <div>
      <p class="cookie-title">✦ ${title} ✦</p>
      <p class="cookie-text">${text}</p>
      <div class="cookie-buttons">
        <button class="ghost-button" type="button">${romanian ? "Așa să fie" : "So mote it be"}</button>
      </div>
    </div>`;
  note.querySelector("button").addEventListener("click", () => {
    rememberLoreNote();
    note.classList.add("is-leaving");
    setTimeout(() => note.remove(), 400);
  });
  document.body.appendChild(note);
}

function afterCookieBanner(next) {
  if (!document.getElementById("cookieBanner")) {
    next();
    return;
  }
  const watcher = new MutationObserver(() => {
    if (document.getElementById("cookieBanner")) return;
    watcher.disconnect();
    next();
  });
  watcher.observe(document.body, { childList: true });
}

if (!loreNoteRead()) afterCookieBanner(showLoreNote);
