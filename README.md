# judo

Graderingstekniker för Bollnäs Judo, på svenska, med videor från Kodokan.
Live på https://judo.fredin.co.

- Alla tio grader enligt Bollnäs Judos graderingshäfte, med kast, hållningar och övrigt.
- Varje teknik visas med sina byggstenar (till exempel O · Stor, soto · Yttre, gari · Skärning), vad namnet betyder och kastets kategori.
- Kodokans klassificering av 100 tekniker, och en ordlista med byggstenar och allmänna judoord.
- Videorna laddas först när man klickar. De bäddas in via `youtube-nocookie.com`.

## Kommandon

```bash
pnpm dev            # utvecklingsserver på localhost:4321
pnpm build          # bygger till ./dist
pnpm check          # typkontroll
pnpm format         # formatera med oxfmt
pnpm videos         # kontrollera alla videolänkar mot YouTube och uppdatera video-meta.json
pnpm run deploy     # bygg och publicera på Cloudflare Pages
```

Kräver Node 22.12 eller senare.

## Innehåll

| Fil                        | Vad                                                         |
| :------------------------- | :---------------------------------------------------------- |
| `src/data/grades.ts`       | Graderna: krav och vilka tekniker som ingår                 |
| `src/data/techniques.ts`   | Alla tekniker: namn, byggstenar, betydelse, kategori, video |
| `src/data/glossary.ts`     | Byggstenarna och kastens kategorier                         |
| `src/data/kodokan.ts`      | Kodokans grupper                                            |
| `src/data/judoord.ts`      | Allmänna judoord                                            |
| `src/data/video-meta.json` | Genererad av `pnpm videos`, redigera inte för hand          |

Byggstenar märkta `core: false` är egna översättningar som saknar källa och bör granskas.
