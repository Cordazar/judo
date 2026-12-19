// Byggstenar i teknikernas namn. `core` = den engelska källlistan (Major/Minor, Reap, Hook …)
// översatt till svenska judotermer och kontrollerad mot ordlistor från Ludvika Judoklubb och IK Västra Mölndal;
// övriga är tillagda och bör granskas.
export interface Term {
  jp: string;
  sv: string;
  core: boolean;
}

const words = (s: string, core: boolean): Term[] =>
  s.split(' ').map((p) => {
    const [jp, sv] = p.split('=');
    return { jp, sv: sv.replaceAll('_', ' '), core };
  });
const core = (s: string) => words(s, true);
const extra = (s: string) => words(s, false);

export const terms: Term[] = [
  ...core(
    'O=Stor Ko=Liten Ashi=Fot Hiza=Knä Goshi=Höft Guruma=Hjul Uchi=Inre Soto=Yttre Yoko=Sida Otoshi=Fall Gari=Skärning Gake=Hake Harai=Svep Makikomi=Inrullning Gaeshi=Vändning',
  ),
  ...extra(
    'Nage=Kast Seoi=Bära_på_ryggen Eri=Slag Ippon=En Morote=Båda_händerna Sode=Ärm Tsurikomi=Lyftdrag Tsuri=Lyft Tai=Kropp Uki=Flytande De=Framåtgående Okuri=Följande Sasae=Stödjande Hane=Uppflygande Utsuri=Växlande Tsubame=Svala Ura=Bakre Ushiro=Bakre Sumi=Hörn Tomoe=Cirkel Tani=Dal Kata=Skuldra Wakare=Skiljas Waza=Teknik Gatame=Hållning_eller_lås Jime=Strypning Kesa=Munkkåpa Shiho=Fyra_riktningar Kami=Övre Tate=Lodrät Kuzure=Variant Mune=Bröst Makura=Kudde Sankaku=Triangel Ude=Arm Garami=Intrassling Juji=Kors Hishigi=Krossa Waki=Armhåla Hara=Mage Kannuki=Regel Hadaka=Naken Ryote=Båda_händerna Nami=Vanlig Gyaku=Omvänd Kubi=Nacke Komi=In Te=Hand Ha=Vinge Sukui=Skyffla Obi=Bälte Yama=Berg Arashi=Storm Tori=Ta Kuchiki=Murket_träd Taoshi=Fällning Kibisu=Häl Sukashi=Undvika Hikikomi=Dra_in Tawara=Riskärve Daki=Omfamning Kani=Krabba Basami=Sax Kawazu=Groda Do=Bål',
  ),
];

const byJp = new Map(terms.map((t) => [t.jp.toLowerCase(), t]));
export const termFor = (jp: string) => byJp.get(jp.toLowerCase());

export interface Category {
  id: string;
  jp: string;
  sv: string;
  video?: string;
}

export const categories: Record<string, Category> = {
  te: { id: 'te', jp: 'Te-waza', sv: 'Handteknik', video: 'z5qYfCEcZOU' },
  koshi: { id: 'koshi', jp: 'Koshi-waza', sv: 'Höftteknik', video: 'cgIby7HnKzA' },
  ashi: { id: 'ashi', jp: 'Ashi-waza', sv: 'Fotteknik', video: '-Xpmgtaypmg' },
  'ma-sutemi': {
    id: 'ma-sutemi',
    jp: 'Ma-sutemi-waza',
    sv: 'Offerkast, ryggen i marken',
    video: 'LnjW67efl00',
  },
  'yoko-sutemi': {
    id: 'yoko-sutemi',
    jp: 'Yoko-sutemi-waza',
    sv: 'Offerkast, på sidan',
    video: 'ml_eSxz8OMo',
  },
  osae: { id: 'osae', jp: 'Osae-komi-waza', sv: 'Fasthållningar' },
  shime: { id: 'shime', jp: 'Shime-waza', sv: 'Strypningar' },
  kansetsu: { id: 'kansetsu', jp: 'Kansetsu-waza', sv: 'Armlås' },
};
