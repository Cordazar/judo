// Allmänna judoord (inte byggstenar i tekniknamn). Källor: häftet, Ludvika Judoklubb
// Stockholms Judoklubb och IK Västra Mölndal. Definitionerna är omskrivna.
export interface Word {
  jp: string;
  sv: string;
}
export interface WordGroup {
  title: string;
  words: Word[];
}

const w = (s: string): Word[] =>
  s
    .split('\n')
    .filter(Boolean)
    .map((l) => {
      const [jp, sv] = l.split(' = ');
      return { jp, sv };
    });

export const wordGroups: WordGroup[] = [
  {
    title: 'På mattan',
    words: w(`Judo = "den mjuka vägen" (ju = mjuk, do = väg)
Judoka = den som utövar judo
Dojo = träningslokalen
Tatami = judomattan
Judogi = judodräkten: jacka, byxor och bälte
Obi = bälte
Sensei = tränare, lärare
Rei = bugning, hälsning
Hajime = börja
Mate = bryt, stopp
Sore-made = det är över
Seiza = formell sittposition
Mosuko = meditation: slut ögonen och töm huvudet
Mosuko-yame = meditationen är slut: öppna ögonen
Mairi = jag ger upp (även Maitta). Visas genom att klappa på mattan eller motståndaren
Arigato = tack`),
  },
  {
    title: 'Roller och träning',
    words: w(`Tori = den som utför tekniken
Uke = den som tekniken utförs på
Kumi-kata = greppteknik
Randori = fri övning, träning som liknar match
Uchikomi = ingångsövning: många repetitioner i snabb takt
Ukemi = fallteknik
Taiso = gymnastik
Tokui-waza = favoritteknik`),
  },
  {
    title: 'Teknikgrupper',
    words: w(`Waza = teknik
Nage-waza = kastteknik
Katame-waza = kontrollgreppsteknik: fasthållningar, strypningar och armlås
Tachi-waza = stående teknik
Ne-waza = matteknik
Renraku-waza = kombinationsteknik
Kaeshi-waza = kontringsteknik`),
  },
  {
    title: 'Ett kast i tre steg',
    words: w(`Kuzushi = balansbrytning
Tsukuri = ingång och placering
Kake = själva kastet`),
  },
  {
    title: 'Poäng och tävling',
    words: w(`Ippon = full poäng, avgör matchen
Waza-ari = nästan full poäng. Två ger ippon
Yuko = liten poäng
Osae-komi = fasthållning. Domaren ropar när den räknas
Toketa = fasthållningen är bruten
Shido = tillsägelse, straff
Hansoku-make = diskvalificering
Hantei = domslut
Kachi = seger
Make = förlust
Dan = mästargrad
Kyu = elevgrad`),
  },
  {
    title: 'Räkna',
    words: w(`Ichi = 1
Ni = 2
San = 3
Shi = 4
Go = 5
Roku = 6
Shichi = 7
Hachi = 8
Ku = 9
Ju = 10`),
  },
];
