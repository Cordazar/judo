// Kodokans klassificering: 100 tekniker i åtta grupper (ordning och namn enligt
// vastbojudo.se). `Namn=id` när vår teknik har ett annat namn, till exempel häftets.
export interface Group {
  category: string;
  parent: 'nage' | 'katame';
  note?: string;
  items: string[];
}

const L = (s: string) => s.split(' ');

export const groups: Group[] = [
  {
    category: 'te',
    parent: 'nage',
    note: 'Grepp under bältet är inte tillåtet vid tävling.',
    items: L(
      'Seoi-nage Ippon-seoi-nage Seoi-otoshi Tai-otoshi Kata-guruma Sukui-nage Obi-otoshi Uki-otoshi Sumi-otoshi Yama-arashi Obi-tori-gaeshi Morote-gari Kuchiki-taoshi Kibisu-gaeshi Uchi-mata-sukashi Ko-uchi-gaeshi',
    ),
  },
  {
    category: 'koshi',
    parent: 'nage',
    items: L(
      'Uki-goshi O-goshi Koshi-guruma Tsurikomi-goshi Sode-tsurikomi-goshi Harai-goshi Tsuri-goshi Hane-goshi Utsuri-goshi Ushiro-goshi',
    ),
  },
  {
    category: 'ashi',
    parent: 'nage',
    items: L(
      'De-ashi-harai Hiza-guruma Sasae-tsurikomi-ashi O-soto-gari O-uchi-gari Ko-soto-gari Ko-uchi-gari Okuri-ashi-harai Uchi-mata Ko-soto-gake Ashi-guruma Harai-tsurikomi-ashi O-guruma O-soto-guruma O-soto-otoshi Tsubame-gaeshi O-soto-gaeshi O-uchi-gaeshi Hane-goshi-gaeshi Harai-goshi-gaeshi Uchi-mata-gaeshi',
    ),
  },
  {
    category: 'ma-sutemi',
    parent: 'nage',
    items: L('Tomoe-nage Sumi-gaeshi Hikikomi-gaeshi Tawara-gaeshi Ura-nage'),
  },
  {
    category: 'yoko-sutemi',
    parent: 'nage',
    items: L(
      'Yoko-otoshi Tani-otoshi Hane-makikomi Soto-makikomi Uchi-makikomi Uki-waza Yoko-wakare Yoko-guruma Yoko-gake Daki-wakare O-soto-makikomi Uchi-mata-makikomi Harai-makikomi Ko-uchi-makikomi Kani-basami Kawazu-gake',
    ),
  },
  {
    category: 'osae',
    parent: 'katame',
    items: L(
      'Kesa-gatame Kuzure-kesa-gatame Ushiro-kesa-gatame Kata-gatame Kami-shiho-gatame Kuzure-kami-shiho-gatame Yoko-shiho-gatame Tate-shiho-gatame Uki-gatame Ura-gatame',
    ),
  },
  {
    category: 'shime',
    parent: 'katame',
    items: L(
      'Nami-juji-jime Gyaku-juji-jime Kata-juji-jime Hadaka-jime Okuri-eri-jime Kataha-jime=kata-ha-jime Katate-jime=kata-te-jime Ryote-jime Sode-guruma-jime Tsukkomi-jime=tsukomi-jime Sankaku-jime Do-jime',
    ),
  },
  {
    category: 'kansetsu',
    parent: 'katame',
    items: L(
      'Ude-garami Ude-hishigi-juji-gatame=juji-gatame Ude-hishigi-ude-gatame=ude-gatame Ude-hishigi-hiza-gatame=hiza-gatame Ude-hishigi-waki-gatame=waki-gatame Ude-hishigi-hara-gatame=hara-gatame Ude-hishigi-ashi-gatame=ashi-gatame Ude-hishigi-te-gatame Ude-hishigi-sankaku-gatame Ashi-garami',
    ),
  },
];

export const parents = {
  nage: { jp: 'Nage-waza', sv: 'Kast' },
  katame: { jp: 'Katame-waza', sv: 'Markteknik (kontrollgreppsteknik)' },
} as const;
