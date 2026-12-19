// Innehåll från Bollnäs Judos graderingshäfte.
export interface Block {
  title: string;
  items: string[];
}

export interface Grade {
  slug: string;
  kyu: string;
  name: string;
  /** Bältesfärg, och färg på markeringen om det finns en. */
  belt: [string, string?];
  know: Block[];
  can: string[];
  ukemi: string[];
  kumi: string[];
  nage: string[];
  osae: string[];
  shime: string[];
  kansetsu: string[];
  more: Block[];
  kata?: { name: string; video: string };
}

const WHITE = '#f2f2f2';
const YELLOW = '#e8c63a';
const ORANGE = '#e8782a';
const GREEN = '#3aa655';
const BLUE = '#3a6fd0';
const BROWN = '#7a4a2a';

const base = { ukemi: [], kumi: [], nage: [], osae: [], shime: [], kansetsu: [], more: [] };

export const grades: Grade[] = [
  {
    ...base,
    slug: '6-kyu-gul-markering',
    kyu: '6:e kyu',
    name: 'Vitt bälte med gul markering',
    belt: [WHITE, YELLOW],
    know: [
      {
        title: 'Det här ska du veta',
        items: [
          'Vi hälsar alltid innan vi går på och av judomattan.',
          'Vi hälsar alltid innan vi börjar och efter att vi slutat öva med en partner.',
          'Hajime betyder börja.',
          'Mate betyder bryt.',
          'Tori är den som utför tekniken.',
          'Uke är den som tekniken utförs på.',
        ],
      },
    ],
    can: [
      'Komma in på valfri fasthållning från olika lägen.',
      'Behålla kontrollen när motståndaren försöker ta sig loss.',
      'Mairi-signalerna för att markera att du ger upp.',
      'Ta på dig judogi på ett korrekt sätt och kunna knyta bältet.',
      'En armhävning på knä, en situps samt en knäböj.',
    ],
    ukemi: ['Framåt kullerbytta', 'Bakåtfall', 'Grunden till sidofall'],
    kumi: ['Kunna standardgrepp (i slag och ärm) åt både höger och vänster.'],
    nage: ['O-soto-otoshi', 'O-uchi-gari', 'O-goshi'],
    osae: ['Mune-gatame', 'Kuzure-kesa-gatame'],
    more: [{ title: 'Randori', items: ['Ne-waza-randori'] }],
  },
  {
    ...base,
    slug: '5-kyu-gult',
    kyu: '5:e kyu',
    name: 'Gult bälte',
    belt: [YELLOW],
    know: [
      {
        title: 'Det här ska du veta',
        items: [
          'Judo betyder "den mjuka vägen".',
          'Alla kan träna judo, oavsett om man vill tävla eller inte.',
          'När man tar fasthållning i judo räknas tiden från att domaren har dömt Osaekomi. Från och med då gäller det att hålla kvar fasthållningen.',
        ],
      },
    ],
    can: [
      'Minst ett sätt att vända uke till ryggläge från försvarsposition på mage eller bänkposition.',
      'Komma in på valfri fasthållning från olika lägen.',
      'Behålla kontrollen när motståndaren försöker ta sig loss.',
      'Ett par sätt att ta sig ur olika fasthållningar.',
      'Tre armhävningar, tre situps samt tre knäböj.',
      'Genomföra samtliga kast till denna grad åt både höger och vänster.',
    ],
    ukemi: ['Bakåtfall i rörelse', 'Sidofall', 'Bakåt kullerbytta', 'Hjula'],
    kumi: ['Kunna nackgrepp (i nackslaget och ärm) åt både höger och vänster.'],
    nage: ['Ko-soto-gari', 'Ko-uchi-gari', 'Hiza-guruma', 'Eri-seoi-nage', 'Koshi-guruma'],
    osae: ['Kami-shiho-gatame', 'Tate-shiho-gatame'],
    more: [{ title: 'Randori', items: ['Tachi-waza-randori'] }],
  },
  {
    ...base,
    slug: '5-kyu-gult-orange-markering',
    kyu: '5:e kyu',
    name: 'Gult bälte med orange markering',
    belt: [YELLOW, ORANGE],
    know: [
      {
        title: 'Det här ska du veta',
        items: [
          'På tävling kan man få poängen Yuko (5 poäng), Waza-ari (7 poäng) och Ippon (10 poäng).',
          'Man får också poäng om man håller fast motståndaren i Osae-komi. Yuko får efter 10–14 sekunder, Waza-ari efter 15–19 sekunder och Ippon efter 20 sekunder.',
          'Man vinner en judomatch när man får Ippon (Ippon = full poäng).',
        ],
      },
    ],
    can: [
      'Minst två sätt att vända uke till ryggläge från försvarsposition på mage eller bänkposition.',
      'Komma in på valfri fasthållning från olika lägen.',
      'Behålla kontrollen när motståndaren försöker ta sig loss.',
      'Ett par sätt att ta sig ur olika fasthållningar.',
      'Minst ett sätt att få loss benet, som uke fångat med sina ben.',
      'Minst två sätt att vända uke när den anfaller mellan benen på tori som ligger på rygg.',
      'Två valfria kombinationer i tachi-waza.',
      'Fem armhävningar, fem situps samt fem knäböj.',
      'Genomföra samtliga kast till denna grad åt både höger och vänster.',
    ],
    ukemi: ['Rullande framåtfall', 'Grenkullerbytta bakåt'],
    kumi: ['Kunna bryta motståndarens grepp när han/hon håller i slaget.'],
    nage: [
      'De-ashi-harai',
      'Ko-soto-gake',
      'Ippon-seoi-nage',
      'Morote-seoi-nage',
      'Tsurikomi-goshi',
      'Kubi-nage',
    ],
    osae: ['Ushiro-kesa-gatame', 'Kuzure-yoko-shiho-gatame'],
    more: [{ title: 'Randori', items: ['Övergång från tachi-waza-randori till ne-waza-randori'] }],
  },
  {
    ...base,
    slug: '4-kyu-orange',
    kyu: '4:e kyu',
    name: 'Orange bälte',
    belt: [ORANGE],
    know: [
      {
        title: 'Det här ska du veta',
        items: [
          'Judo är bra för bland annat kondition, balans, styrka och rörlighet.',
          'Tachi-waza betyder stående teknik och Ne-waza betyder matteknik.',
        ],
      },
    ],
    can: [
      'Fullfölja i ne-waza efter två valfria kast.',
      'Minst tre sätt att vända uke till ryggläge från försvarsposition på mage eller bänkposition.',
      'Komma in på kontrollgrepp från olika lägen.',
      'Behålla kontrollen när motståndaren försöker ta sig loss.',
      'Ett par sätt att ta sig ur kontrollgreppen som fordrats till föregående grader.',
      'Minst två sätt att få loss ben, som uke fångat med sina ben.',
      'Minst ett sätt att passera benen på uke, som ligger på rygg.',
      'Minst två sätt att vända uke, när denne anfaller mellan benen på tori som ligger på rygg.',
      'Två valfria kombinationer i tachi-waza.',
      'Tio armhävningar, tio situps samt tio knäböj.',
      'Genomföra samtliga kast till denna grad åt både höger och vänster.',
    ],
    ukemi: [
      'Rullande framåtfall åt både höger och vänster till stående position och till liggande position',
      'Hjula åt både höger och vänster',
    ],
    kumi: [
      'Kunna höger och vänster ryggrepp.',
      'Kunna bryta motståndarens grepp när han/hon håller i ärmen.',
    ],
    nage: ['O-soto-gari', 'Tsuri-goshi', 'Tai-otoshi', 'Uchi-mata', 'Harai-goshi'],
    osae: ['Yoko-shiho-gatame', 'Kesa-gatame'],
    shime: ['Gyaku-juji-jime', 'Nami-juji-jime', 'Kata-juji-jime'],
    kansetsu: ['Ude-garami', 'Juji-gatame'],
  },
  {
    ...base,
    slug: '4-kyu-orange-gron-markering',
    kyu: '4:e kyu',
    name: 'Orange bälte med grön markering',
    belt: [ORANGE, GREEN],
    know: [
      {
        title: 'Det här ska du veta',
        items: [
          'Nage-waza är kastteknik.',
          'Katame-waza är kontrollgreppsteknik.',
          'Tokui-waza är favoritteknik.',
        ],
      },
    ],
    can: [
      'Fullfölja i ne-waza efter tre valfria kast.',
      'Minst fyra sätt att vända uke till ryggläge från försvarsposition på mage eller bänkposition.',
      'Komma in på kontrollgrepp från olika lägen.',
      'Ett par sätt att ta sig ur kontrollgreppen som fordrats till föregående grader.',
      'Minst tre sätt att få loss ben, som uke fångat med sina ben.',
      'Minst två sätt att passera benen på uke, som ligger på rygg.',
      'Minst tre sätt att vända uke, när denne anfaller mellan benen på tori som ligger på rygg.',
      'Fyra valfria kombinationer i tachi-waza.',
      'Två valfria kontringar i tachi-waza.',
      'Genomföra samtliga kast till denna grad åt både höger och vänster.',
    ],
    ukemi: ['Rullande framåtfall över hinder', 'Bakåtfall över hinder'],
    kumi: [
      'Kunna förhindra att motståndaren får grepp i slaget.',
      'Kunna förhindra att motståndaren får grepp i ärmen.',
    ],
    nage: [
      'Okuri-ashi-harai',
      'Sasae-tsurikomi-ashi',
      'Uki-goshi',
      'Sode-tsurikomi-goshi',
      'Seoi-otoshi',
    ],
    osae: ['Kuzure-kami-shiho-gatame'],
    shime: ['Hadaka-jime', 'Okuri-eri-jime'],
    kansetsu: ['Ude-gatame'],
  },
  {
    ...base,
    slug: '3-kyu-gront',
    kyu: '3:e kyu',
    name: 'Grönt bälte',
    belt: [GREEN],
    know: [
      {
        title: 'Det här ska du veta',
        items: [
          'Kuzushi är balansbrytning.',
          'Tsukuri är ingång och placering.',
          'Kake är kastet.',
        ],
      },
    ],
    can: [
      'Fullfölja i ne-waza efter fyra valfria kast.',
      'Minst fem sätt att vända uke till ryggläge från försvarsposition på mage eller bänkposition.',
      'Komma in på kontrollgrepp från olika lägen.',
      'Ett par sätt att ta sig ur kontrollgreppen som fordrats till föregående grader.',
      'Minst tre sätt att passera benen på uke, som ligger på rygg.',
      'Ett sätt att ta över, när uke attackerar tori som står på alla fyra.',
      'Två valfria kombinationer "höger ↔ vänster" i tachi-waza.',
      'Två valfria kombinationer "framåt ↔ bakåt" i tachi-waza.',
      'Fyra valfria kontringar i tachi-waza.',
      'Genomföra samtliga kast till denna grad åt både höger och vänster.',
    ],
    ukemi: ['Rullande framåtfall i olika fallriktningar'],
    kumi: [
      'Kunna korsgrepp över ryggen, "ryskt grepp", åt både höger och vänster.',
      'Kunna grepp på rygg och i ärm från samma sida, "franskt grepp", åt både höger och vänster.',
    ],
    nage: [
      'Harai-tsurikomi-ashi',
      'Tani-otoshi',
      'Yoko-sumi-gaeshi',
      'Tomoe-nage',
      'Yoko-tomoe-nage',
    ],
    osae: ['Kuzure-tate-shiho-gatame'],
    shime: ['Kata-ha-jime', 'Ryote-jime'],
    kansetsu: ['Kesa-garami', 'Ashi-gatame'],
  },
  {
    ...base,
    slug: '3-kyu-gront-bla-markering',
    kyu: '3:e kyu',
    name: 'Grönt bälte med blå markering',
    belt: [GREEN, BLUE],
    know: [
      {
        title: 'Det här ska du veta',
        items: [
          'Te-waza är hand- och skulderkastteknik.',
          'Koshi-waza är höftkastteknik.',
          'Ashi-waza är fot- och benkastteknik.',
          'Ma-sutemi-waza är offerkastteknik där tori ligger på rygg.',
          'Yoko-sutemi-waza är offerkastteknik där tori ligger på sidan.',
        ],
      },
    ],
    can: [
      'Fullfölja i ne-waza efter fem valfria kast.',
      'Minst sex sätt att vända uke till ryggläge från försvarsposition på mage eller bänkposition.',
      'Komma in på kontrollgrepp från olika lägen.',
      'Ett par sätt att ta sig ur kontrollgreppen som fordrats till föregående grader.',
      'Tre sätt att ta över, när uke attackerar tori som står på alla fyra.',
      'Tre valfria kombinationer "höger ↔ vänster" i tachi-waza.',
      'Tre valfria kombinationer "framåt ↔ bakåt" i tachi-waza.',
      'Fem valfria kontringar i tachi-waza.',
      'Genomföra samtliga kast till denna grad åt både höger och vänster.',
    ],
    ukemi: ['Högt rullande framåtfall, så kallat "fritt fall"'],
    kumi: ['Kunna få in sitt favoritgrepp när motståndaren greppar på olika sätt.'],
    nage: [
      'O-guruma',
      'Ashi-guruma',
      'Sumi-gaeshi',
      'Uki-waza',
      'Yoko-otoshi',
      'Ushiro-goshi',
      'Soto-makikomi',
    ],
    osae: ['Makura-kesa-gatame', 'Sankaku-gatame'],
    shime: ['Kata-te-jime', 'Sankaku-jime'],
    kansetsu: ['Hara-gatame', 'Waki-gatame'],
  },
  {
    ...base,
    slug: '2-kyu-blatt',
    kyu: '2:a kyu',
    name: 'Blått bälte',
    belt: [BLUE],
    know: [
      {
        title: 'Det här ska du veta',
        items: ['Renraku-waza är kombinationsteknik.', 'Kaeshi-waza är kontringsteknik.'],
      },
    ],
    can: [
      'Minst sju sätt att vända uke till ryggläge från försvarsposition på mage eller bänkposition.',
      'Komma in på kontrollgrepp från olika lägen.',
      'Ett par sätt att ta sig ur kontrollgreppen som fordrats till föregående grader.',
      'Fyra sätt att ta över, när uke attackerar tori som står på alla fyra.',
      'Fyra valfria kombinationer "höger ↔ vänster" i tachi-waza.',
      'Fyra valfria kombinationer "framåt ↔ bakåt" i tachi-waza.',
      'Sex valfria kontringar i tachi-waza.',
      'Genomföra samtliga kast till denna grad åt både höger och vänster.',
    ],
    kumi: ['Kunna förhindra franskt och ryskt grepp.'],
    nage: ['Uchi-mata', 'Hane-goshi', 'Tsubame-gaeshi', 'Ura-nage', 'Yoko-guruma', 'Yoko-gake'],
    osae: ['Kata-gatame', 'Uki-gatame'],
    shime: ['Sode-guruma-jime', 'Tsukomi-jime'],
    kansetsu: ['Kannuki-gatame', 'Hiza-gatame'],
  },
  {
    ...base,
    slug: '2-kyu-blatt-brun-markering',
    kyu: '2:a kyu',
    name: 'Blått bälte med brun markering',
    belt: [BLUE, BROWN],
    know: [
      {
        title: 'Tokui-waza (favoritteknik)',
        items: [
          'Visa ditt favoritkast och förklara hur och varför du gör det som du gör.',
          'Visa din favoritfasthållning som en uppföljning på ditt favoritkast, och förklara hur och varför du gör det som du gör.',
          'Visa ditt favorithalslås som en uppföljning på ditt favoritkast, och förklara hur och varför du gör det som du gör.',
          'Visa ditt favoritarmlås som en uppföljning på ditt favoritkast, och förklara hur och varför du gör det som du gör.',
        ],
      },
    ],
    can: [
      'Sex valfria kombinationer som utförs för att komma till tokui-waza eller fortsätta ifrån tokui-waza.',
      'Fem valfria kontringar i tachi-waza.',
      'Genomföra samtliga kast till denna grad åt både höger och vänster.',
    ],
    kumi: [
      'Presentera dina egna favoritgrepp och förklara hur och varför du gör det som du gör när motståndaren vill applicera följande grepp:',
      'Ena armen i höger/vänster slag.',
      'Ena armen i höger/vänster nacke.',
      'Höger/vänster greppning med en arm.',
    ],
    nage: [
      'Utsuri-goshi',
      'O-soto-guruma',
      'Uki-otoshi',
      'Sumi-otoshi',
      'Yoko-wakare',
      'Kata-guruma',
    ],
  },
  {
    ...base,
    slug: '1-kyu-brunt',
    kyu: '1:a kyu',
    name: 'Brunt bälte',
    belt: [BROWN],
    know: [
      {
        title: 'Det här ska du veta',
        items: ['Alla tidigare krav under rubriken "Det här ska du veta".'],
      },
    ],
    can: [],
    more: [
      {
        title: 'Krav',
        items: [
          'Ukemi/Taiso: alla tidigare krav på fallteknik och gymnastik.',
          'Kumi-kata: alla tidigare krav på greppteknik.',
          'Nage-waza: alla tidigare krav på kastteknik, åt både höger och vänster.',
          'Osae-komi-waza: alla tidigare krav på fasthållningsteknik.',
          'Shime-waza: alla tidigare krav på halslåsteknik.',
          'Kansetsu-waza: alla tidigare krav på armlåsteknik.',
          'Tokui-waza: alla tidigare krav på favoritteknik.',
        ],
      },
      { title: 'Kata', items: ['En valfri serie av de tre första serierna i Nage-no-kata.'] },
    ],
    kata: { name: 'Nage-no-kata', video: '-Qe_JKQjJTA' },
  },
];

/** Alla tekniknamn i en grad, utom ukemi och kumi-kata. */
export const techniqueNames = (g: Grade) => [...g.nage, ...g.osae, ...g.shime, ...g.kansetsu];
