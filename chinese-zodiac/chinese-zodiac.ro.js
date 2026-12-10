// The Romanian words of the Chinese zodiac, loaded only by the Romanian page (ro/chinese-zodiac/) before chinese-zodiac.js.
// The animals and elements are listed in the same order as in chinese-zodiac.js, with the same names
// as the Romanian article on the Chinese zodiac (Bivol for the Ox, Mistreț for the Pig).

window.chineseZodiacRo = {
  // Each animal with "of" (Anul Șobolanului: Year of the Rat) and "the" (Șobolanul: the Rat)
  animals: [
    { name: "Șobolan", of: "Șobolanului", the: "Șobolanul",
      text: "Isteț, iute la minte și descurcăreț, Șobolanul găsește mereu o cale. Cu farmec în companie și cu ochi ager în afaceri, observi oportunitățile cu mult înaintea celorlalți." },
    { name: "Bivol", of: "Bivolului", the: "Bivolul",
      text: "Răbdător, de nădejde și puternic, Bivolul înaintează statornic spre țelurile lui. Ai onestitate și hărnicie, iar oamenii au încredere deplină în tine." },
    { name: "Tigru", of: "Tigrului", the: "Tigrul",
      text: "Curajos, pătimaș și magnetic, Tigrul sare acolo unde alții ezită. Lupți pentru ce e drept și trăiești viața cu toată intensitatea." },
    { name: "Iepure", of: "Iepurelui", the: "Iepurele",
      text: "Blând, elegant și bun, Iepurele aduce pace oriunde merge. Ai un gust rafinat, o inimă moale și darul diplomației." },
    { name: "Dragon", of: "Dragonului", the: "Dragonul",
      text: "Puternic, încrezător și norocos, Dragonul e cel mai sărbătorit semn dintre toate. Ai un dar firesc de a conduce, plin de viziune și de foc." },
    { name: "Șarpe", of: "Șarpelui", the: "Șarpele",
      text: "Înțelept, grațios și intuitiv, Șarpele vede ce se ascunde sub suprafață. Gândești în profunzime, te miști cu calm și îți alegi cuvintele cu grijă." },
    { name: "Cal", of: "Calului", the: "Calul",
      text: "Liber, energic și cald, Calul iubește să cutreiere. Ai voie bună și spirit de aventură, iar entuziasmul tău îi inspiră pe ceilalți." },
    { name: "Capră", of: "Caprei", the: "Capra",
      text: "Creativă, blândă și miloasă, Capra vede frumusețea peste tot. Ai suflet de artist și grijă pentru ceilalți, iar într-o casă liniștită înflorești." },
    { name: "Maimuță", of: "Maimuței", the: "Maimuța",
      text: "Jucăușă, inventivă și strălucită, Maimuța poate dezlega orice ghicitoare. Ai umor și curiozitate din belșug și înveți lucruri noi cu ușurință." },
    { name: "Cocoș", of: "Cocoșului", the: "Cocoșul",
      text: "Încrezător, onest și harnic, Cocoșul întâmpină fiecare zi cu un scop. Ai spirit de observație și simțul ordinii și te mândrești cu un lucru bine făcut." },
    { name: "Câine", of: "Câinelui", the: "Câinele",
      text: "Loial, drept și ocrotitor, Câinele e cel mai adevărat prieten din zodiac. Îi aperi pe ceilalți și îți ții promisiunile." },
    { name: "Mistreț", of: "Mistrețului", the: "Mistrețul",
      text: "Generos, cald și ușor de mulțumit, Mistrețul se bucură de plăcerile vieții și le împarte fără să stea pe gânduri. Ai sinceritate și bunătate, iar compania ta e minunată." }
  ],

  elements: [
    { name: "Lemn", text: "Lemnul aduce creștere, generozitate și dragoste de învățătură. Îți îmblânzește animalul cu bunătate și cu dorința de a-i ajuta pe alții să înflorească." },
    { name: "Foc", text: "Focul aduce pasiune, curaj și carismă. Îți face animalul mai îndrăzneț, mai cald și mai iute la faptă." },
    { name: "Pământ", text: "Pământul aduce stabilitate, răbdare și bun-simț. Îți ancorează animalul și îl face înțelept și demn de încredere." },
    { name: "Metal", text: "Metalul aduce hotărâre, putere și principii limpezi. Îi ascute animalului tău concentrarea și voința de a reuși." },
    { name: "Apă", text: "Apa aduce intuiție, flexibilitate și profunzime. Îți face animalul mai pătrunzător, mai diplomat și mai atent la ceilalți." }
  ],

  title: (element, animal) => `${animal.name} de ${element.name}`,
  meta: (polarity, element, animal, year) => `${polarity} · ${element.name} · Anul ${animal.of} ${year}`,
  yearRan: (start, end) => `Anul tău chinezesc a ținut de la ${start} până la ${end}.`,
  cusp: (year, animal, birthAnimal, birthYear) => `Te-ai născut înainte de Anul Nou Chinezesc, așa că animalul tău aparține anului ${year}: ${animal.the}, nu ${birthAnimal.the} din ${birthYear}.`,
  inner: (innerAnimal, same) => `<strong>Animalul tău interior este ${innerAnimal.the}.</strong> El guvernează ora în care te-ai născut și arată sinele intim, pe care îl cunosc doar cei mai apropiați. ${same ? "Se potrivește cu animalul anului tău, așa că însușirile lui sunt de două ori mai puternice în tine." : ""}`,
  otherYears: (animal, years) => `Anii ${animal.of}: ${years}. Fiecare an începe la Anul Nou Chinezesc, la sfârșitul lui ianuarie sau în februarie.`,
  allies: "Cei mai buni aliați",
  alliesText: "Triunghiul tău de suflete înrudite. Aveți același ritm și sunteți prieteni, parteneri și coechipieri minunați.",
  friend: "Prietenul secret",
  friendText: "O legătură tăcută și adâncă. Acest animal te echilibrează perfect și îți va sta alături când contează.",
  clash: "Opusul",
  clashText: "Exact de cealaltă parte a roții. Sar scântei și e nevoie de răbdare, dar puteți învăța cel mai mult unul de la altul.",
  and: " și ",
  wheelLabel: (animal, allies, friend, clash) => `Cele douăsprezece animale, în cerc. Animalul tău, ${animal.the}, e legat de aliații lui, ${allies[0].the} și ${allies[1].the}, de prietenul secret, ${friend.the}, și de opusul lui, ${clash.the}.`,
  errorDate: "Te rugăm să introduci data nașterii.",
  dateLocale: "ro-RO"
};
