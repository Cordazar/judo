import { termFor } from './glossary';

export type Kind = 'nage' | 'osae' | 'shime' | 'kansetsu';

export interface Part {
  jp: string;
  sv: string;
}

export interface Technique {
  id: string;
  name: string;
  kind: Kind;
  /** Kast: id i `categories`. */
  category?: string;
  parts: Part[];
  /** Fri översättning när byggstenarna inte räcker. */
  meaning: string;
  video: string;
  note?: string;
}

interface Opts {
  category?: string;
  /** "jp=sv" för byggstenar som inte finns i ordlistan. */
  parts?: string;
  meaning?: string;
  note?: string;
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function make(kind: Kind, name: string, video: string, o: Opts = {}): Technique {
  const own = new Map(
    (o.parts ?? '')
      .split(' ')
      .filter(Boolean)
      .map((p) => {
        const [jp, sv] = p.split('=');
        return [jp.toLowerCase(), sv.replaceAll('_', ' ')] as const;
      }),
  );
  const parts: Part[] = name.split('-').map((jp) => {
    const sv = own.get(jp.toLowerCase()) ?? termFor(jp)?.sv;
    if (!sv) throw new Error(`Saknar översättning av "${jp}" i ${name}`);
    return { jp, sv };
  });
  const meaning = o.meaning ?? cap(parts.map((p) => p.sv.toLowerCase()).join(' '));
  return {
    id: name.toLowerCase(),
    name,
    kind,
    category: o.category,
    parts,
    meaning,
    video,
    note: o.note,
  };
}

const n = (name: string, video: string, category: string, o: Opts = {}) =>
  make('nage', name, video, { ...o, category });
const osae = (name: string, video: string, o: Opts = {}) => make('osae', name, video, o);
const shime = (name: string, video: string, o: Opts = {}) => make('shime', name, video, o);
const kans = (name: string, video: string, o: Opts = {}) => make('kansetsu', name, video, o);

const list: Technique[] = [
  // Kast – Ashi-waza
  n('O-soto-otoshi', '2DsVvDw7b8g', 'ashi', { meaning: 'Stort yttre fall' }),
  n('O-uchi-gari', '0itJFhV9pDQ', 'ashi'),
  n('Ko-soto-gari', 'jeQ541ScLB4', 'ashi'),
  n('Ko-uchi-gari', '3Jb3tZvr9Ng', 'ashi'),
  n('Hiza-guruma', 'JPJx9-oAVns', 'ashi', { meaning: 'Knähjul' }),
  n('De-ashi-harai', '4BUUvqxi_Kk', 'ashi', { meaning: 'Svep mot framåtgående fot' }),
  n('Ko-soto-gake', '8b6kY4s4zH4', 'ashi'),
  n('O-soto-gari', 'c-A_nP7mKAc', 'ashi'),
  n('Okuri-ashi-harai', 'nw1ZdRjrdRI', 'ashi', { meaning: 'Svep av följande fot' }),
  n('Sasae-tsurikomi-ashi', '699i--pvYmE', 'ashi', { meaning: 'Stödjande fot, lyftdrag' }),
  n('Harai-tsurikomi-ashi', 'gGPXvWL8VbE', 'ashi', { meaning: 'Svepande fot, lyftdrag' }),
  n('O-guruma', 'SnZciTAY9vc', 'ashi', { meaning: 'Stort hjul' }),
  n('Ashi-guruma', 'ROeayhvom9U', 'ashi', { meaning: 'Fothjul' }),
  n('Uchi-mata', 'iUpSu5J-bgw', 'ashi', { parts: 'Mata=Lår', meaning: 'Inre lår' }),
  n('Tsubame-gaeshi', 'GwweWqqFB5g', 'ashi', { meaning: 'Svalans vändning' }),
  n('O-soto-guruma', '92KbCm6pQeI', 'ashi', { meaning: 'Stort yttre hjul' }),
  // Kast – Koshi-waza
  n('O-goshi', 'yhu1mfy2vJ4', 'koshi'),
  n('Koshi-guruma', 'SU7Id6uVJ44', 'koshi', {
    parts: 'Koshi=Höft',
    note: 'Rekommenderas från 12 år',
    meaning: 'Höfthjul',
  }),
  n('Tsuri-goshi', '51Htlp7xEvE', 'koshi', { meaning: 'Lyfthöft' }),
  n('Tsurikomi-goshi', 'McfzA0yRVt4', 'koshi', { meaning: 'Lyftdragshöft' }),
  n('Uki-goshi', 'bPKwtB4lyOQ', 'koshi', { meaning: 'Flytande höft' }),
  n('Sode-tsurikomi-goshi', 'QsmAxpmYLOI', 'koshi', { meaning: 'Ärmlyftdragshöft' }),
  n('Harai-goshi', 'qTo8HlAAkOo', 'koshi', { meaning: 'Svepande höft' }),
  n('Ushiro-goshi', 'ORIYstuxYT8', 'koshi', { meaning: 'Bakre höft' }),
  n('Hane-goshi', 'M9_7De6A1kk', 'koshi', { meaning: 'Uppflygande höft' }),
  n('Utsuri-goshi', '4pQd_bEnlf0', 'koshi', { meaning: 'Växlande höft' }),
  // Kast – Te-waza
  n('Eri-seoi-nage', 'Uu5tW20Yy3I', 'te', { meaning: 'Ryggbärande kast med slaggrepp' }),
  n('Ippon-seoi-nage', 'FQnOlCxo4oI', 'te', { meaning: 'Ryggbärande kast med en arm' }),
  n('Morote-seoi-nage', 'zIq0xI0ogxk', 'te', {
    meaning: 'Ryggbärande kast med båda händerna',
    note: 'Kodokans video heter Seoi-nage, samma kast',
  }),
  n('Tai-otoshi', '4x6S3Q-Ktv8', 'te', { meaning: 'Kroppsfall' }),
  n('Seoi-otoshi', 'vu1TMVNnq34', 'te', { meaning: 'Ryggbärande fall' }),
  n('Kubi-nage', 'F-4fyNwx52w', 'te', {
    meaning: 'Nackkast',
    note: 'Rekommenderas från 12 år. Kodokan har ingen egen video',
  }),
  n('Uki-otoshi', '6H5tmncOY4Q', 'te', { meaning: 'Flytande fall' }),
  n('Sumi-otoshi', 'lLU9wv52ni0', 'te', { meaning: 'Hörnfall' }),
  n('Kata-guruma', 'cnHRhSy8yi4', 'te', { meaning: 'Skuldrahjul' }),
  // Kast – Ma-sutemi-waza
  n('Sumi-gaeshi', '5VhduA5xkbA', 'ma-sutemi', { meaning: 'Hörnvändning' }),
  n('Tomoe-nage', '880WbHvHv6A', 'ma-sutemi', { meaning: 'Cirkelkast' }),
  n('Ura-nage', 'Fgi9b8DJ5sQ', 'ma-sutemi', { meaning: 'Bakåtkast' }),
  // Kast – Yoko-sutemi-waza
  n('Yoko-otoshi', 'MnNG67pF_a0', 'yoko-sutemi', { meaning: 'Fall i sidled' }),
  n('Yoko-guruma', 'MehP6I5cY2c', 'yoko-sutemi', { meaning: 'Sidohjul' }),
  n('Yoko-gake', 'tP1Sj1uDfSo', 'yoko-sutemi', { meaning: 'Sidohake' }),
  n('Yoko-wakare', 'bp1tscHlePI', 'yoko-sutemi', { meaning: 'Sidoseparation' }),
  n('Uki-waza', 'weVOpJ63gII', 'yoko-sutemi', { meaning: 'Flytande teknik' }),
  n('Tani-otoshi', '3b9Me3Fohpk', 'yoko-sutemi', { meaning: 'Dalfall' }),
  n('Soto-makikomi', 'bWG9O1BVKtQ', 'yoko-sutemi', { meaning: 'Yttre inrullning' }),
  n('Yoko-sumi-gaeshi', 'ym-7zrwEvo4', 'yoko-sutemi', {
    meaning: 'Sidohörnsvändning',
    note: 'Ingår inte bland Kodokans grundkast',
  }),
  n('Yoko-tomoe-nage', '9-byceOifXo', 'yoko-sutemi', {
    meaning: 'Cirkelkast åt sidan',
    note: 'Ingår inte bland Kodokans grundkast. Kategorin är min gissning',
  }),

  // Fasthållningar
  osae('Mune-gatame', 'sHszeDpg20Y', { meaning: 'Bröstfasthållning' }),
  osae('Kuzure-kesa-gatame', 'Q2fb9jaoUFQ', { meaning: 'Variant av munkkåpshållning' }),
  osae('Kesa-gatame', 'NDaQuJOFBYk', {
    meaning: 'Munkkåpshållning',
    note: 'Rekommenderas från 12 år',
  }),
  osae('Ushiro-kesa-gatame', 'SBapox2M2dE', { meaning: 'Bakre munkkåpshållning' }),
  osae('Kami-shiho-gatame', 'HFuMjOv0WN8', { meaning: 'Övre hållning i fyra riktningar' }),
  osae('Kuzure-kami-shiho-gatame', 'YUrogQWdwiY', {
    meaning: 'Variant av övre hållning i fyra riktningar',
  }),
  osae('Tate-shiho-gatame', '55-rFmBx53g', { meaning: 'Lodrät hållning i fyra riktningar' }),
  osae('Kuzure-tate-shiho-gatame', 'i9VUQhqxYJU', {
    meaning: 'Variant av lodrät hållning i fyra riktningar',
  }),
  osae('Yoko-shiho-gatame', 'TT7XJVSEQxA', {
    meaning: 'Sidohållning i fyra riktningar',
    note: 'Rekommenderas från 12 år',
  }),
  osae('Kuzure-yoko-shiho-gatame', '54fQM7dYz0M', {
    meaning: 'Variant av sidohållning i fyra riktningar',
    note: 'Kodokan har ingen egen video',
  }),
  osae('Makura-kesa-gatame', '2z_vnz6W-mo', { meaning: 'Kuddmunkkåpshållning' }),
  osae('Sankaku-gatame', 'JIulw4NgRvo', { meaning: 'Triangelhållning' }),
  osae('Kata-gatame', 'zQR3IOXxO_Q', { meaning: 'Skuldrahållning' }),
  osae('Uki-gatame', 'e_lAjik1SUM', { meaning: 'Flytande hållning' }),

  // Strypningar
  shime('Gyaku-juji-jime', 't3tQriIPdlI', { meaning: 'Omvänd korsstrypning' }),
  shime('Nami-juji-jime', 'k2cHry9HByQ', { meaning: 'Vanlig korsstrypning' }),
  shime('Kata-juji-jime', '3VZVUAmiMD8', { meaning: 'Halv korsstrypning', parts: 'Kata=Halv' }),
  shime('Hadaka-jime', '9f0n8jez7iA', { meaning: 'Naken strypning' }),
  shime('Okuri-eri-jime', 'EiqyoVcIAi8', { meaning: 'Glidande slagstrypning' }),
  shime('Kata-ha-jime', 'yaTGgRjnwB8', { meaning: 'Enkelvingestrypning', parts: 'Kata=En' }),
  shime('Ryote-jime', '-RHC4V7TQiY', { meaning: 'Tvåhandsstrypning' }),
  shime('Kata-te-jime', 'cHeIs-fSqwE', { meaning: 'Enhandsstrypning', parts: 'Kata=En' }),
  shime('Sankaku-jime', 'lq1CUBRAm7s', { meaning: 'Triangelstrypning' }),
  shime('Sode-guruma-jime', 'E3nvQzClcAU', { meaning: 'Ärmhjulsstrypning' }),
  shime('Tsukomi-jime', 'dKKpnD3eLcY', {
    parts: 'Tsukomi=Stötande',
    meaning: 'Stötande strypning',
  }),

  // Armlås
  kans('Ude-garami', 'AIlTvZb4RlE', { meaning: 'Armintrassling' }),
  kans('Juji-gatame', 'OWgSOlCuMXw', {
    meaning: 'Korslås',
    note: 'Heter Ude-hishigi-juji-gatame i häftet',
  }),
  kans('Ude-gatame', 'SBf0aTma1VI', { meaning: 'Armlås', note: 'Kodokan: Ude-hishigi-ude-gatame' }),
  kans('Ashi-gatame', 'ClY7g_pX-4s', {
    meaning: 'Fotlås',
    note: 'Kodokan: Ude-hishigi-ashi-gatame',
  }),
  kans('Kesa-garami', 'jFuOz4ey050', { meaning: 'Munkkåpsintrassling' }),
  kans('Hara-gatame', 'ZzEycg8R_9M', {
    meaning: 'Magslås',
    note: 'Kodokan: Ude-hishigi-hara-gatame',
  }),
  kans('Waki-gatame', '8F5p1zuJRG0', {
    meaning: 'Armhålelås',
    note: 'Kodokan: Ude-hishigi-waki-gatame',
  }),
  kans('Kannuki-gatame', 'lE_09VbsWLw', { meaning: 'Reglelås' }),
  kans('Hiza-gatame', 'H2HtAJdiJcE', {
    meaning: 'Knälås',
    note: 'Kodokan: Ude-hishigi-hiza-gatame',
  }),
  // Från Kodokans klassificering, ingår inte i häftet
  n('Seoi-nage', 'zIq0xI0ogxk', 'te', { meaning: 'Ryggbärande kast' }),
  n('Sukui-nage', 'vU6aJ2kFxoI', 'te', { meaning: 'Skyfflingskast' }),
  n('Obi-otoshi', 'ff8U2TVZIYI', 'te', { meaning: 'Bältesfall' }),
  n('Yama-arashi', 'MGlyKmSuzdc', 'te', { meaning: 'Bergsstorm' }),
  n('Obi-tori-gaeshi', 'bpc82SrunUU', 'te', { meaning: 'Bältesgreppsvändning' }),
  n('Morote-gari', 'BHLQS4K85bs', 'te', { meaning: 'Tvåhandsskärning' }),
  n('Kuchiki-taoshi', 'ZNL47q1aJNY', 'te', { meaning: 'Fällning av murket träd' }),
  n('Kibisu-gaeshi', 'tJylJYfBliA', 'te', { meaning: 'Hälvändning' }),
  n('Uchi-mata-sukashi', 'V-RS3uhtVWM', 'te', {
    parts: 'Mata=Lår',
    meaning: 'Undvikande av inre lår',
  }),
  n('Ko-uchi-gaeshi', '_MWAdYi_LC4', 'te', { meaning: 'Liten inre vändning' }),
  n('O-soto-gaeshi', '8ZjM3X_EANo', 'ashi'),
  n('O-uchi-gaeshi', 'dCyZTXyjIXE', 'ashi'),
  n('Hane-goshi-gaeshi', '9bZAZSBtnGs', 'ashi', { meaning: 'Uppflygande höfts vändning' }),
  n('Harai-goshi-gaeshi', '4U3It-7PPsc', 'ashi', { meaning: 'Svephöftens vändning' }),
  n('Uchi-mata-gaeshi', 'Sy6sLWxkWYw', 'ashi', {
    parts: 'Mata=Lår',
    meaning: 'Inre lårs vändning',
  }),
  n('Hikikomi-gaeshi', '92zUYWBp5N8', 'ma-sutemi', { meaning: 'Indragsvändning' }),
  n('Tawara-gaeshi', 'TmTWgrmViZc', 'ma-sutemi', { meaning: 'Riskärvsvändning' }),
  n('Hane-makikomi', '6CRBGLGz9j8', 'yoko-sutemi', { meaning: 'Uppflygande inrullning' }),
  n('Uchi-makikomi', '5BowcjduxVc', 'yoko-sutemi', { meaning: 'Inre inrullning' }),
  n('Daki-wakare', 'Hr0cOMGBDYo', 'yoko-sutemi', { meaning: 'Omfamningsseparation' }),
  n('O-soto-makikomi', 'DGDv2oMwmas', 'yoko-sutemi', { meaning: 'Stor yttre inrullning' }),
  n('Uchi-mata-makikomi', 'jZXENTLpJCI', 'yoko-sutemi', {
    parts: 'Mata=Lår',
    meaning: 'Inre lårs inrullning',
  }),
  n('Harai-makikomi', 'VBaHzKaCXss', 'yoko-sutemi', { meaning: 'Svepinrullning' }),
  n('Ko-uchi-makikomi', '_1eygIXLD_w', 'yoko-sutemi', { meaning: 'Liten inre inrullning' }),
  n('Kani-basami', 'OR-HGHnarYc', 'yoko-sutemi', {
    meaning: 'Krabbsax',
    note: 'Förbjuden i tävling',
  }),
  n('Kawazu-gake', 'w6G57bWACi0', 'yoko-sutemi', {
    meaning: 'Grodhake',
    note: 'Förbjuden i tävling',
  }),
  osae('Ura-gatame', 'eeAHZB0v3XY', { meaning: 'Bakre hållning' }),
  shime('Do-jime', 'D_0fFcoIbvY', { meaning: 'Bålstrypning' }),
  kans('Ude-hishigi-te-gatame', '6DnvhY0tQVM', { meaning: 'Armkrossning, handlås' }),
  kans('Ude-hishigi-sankaku-gatame', 'WefAmW4azhk', { meaning: 'Armkrossning, triangellås' }),
  kans('Ashi-garami', 'BWWb0GoAtZw', { meaning: 'Intrasslade ben' }),
];

export const techniques: Record<string, Technique> = Object.fromEntries(list.map((t) => [t.id, t]));
export const tech = (name: string): Technique => {
  const t = techniques[name.toLowerCase()];
  if (!t) throw new Error(`Okänd teknik: ${name}`);
  return t;
};
