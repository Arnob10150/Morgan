# Morgan Design BD — AI edition

The Morgan Design site with an in-browser AI assistant. This is a separate copy
of `Website improved`; that project is unchanged.

## The AI assistant

The previous "Morgan AI Guide" was not AI — it matched 14 hardcoded keyword
rules with `String.includes`, so anything phrased differently fell through to a
generic "contact us". It now retrieves answers by meaning.

| Buyer asks | Before | Now |
|---|---|---|
| "do you do organic cotton?" | "contact us" | GOTS / OEKO-TEX certification content |
| "how fast can you ship?" | "contact us" | Lead-time guidance |
| "what GSM cotton do you have?" | "contact us" | Single Jersey 120–350 GSM, Pique 170–300 GSM … |

### How it works

1. `scripts/ai/extract-pdf.mjs` pulls text from the company profile PDF —
   including fabric constructions, GSM ranges and compositions that appear
   nowhere on the website. Bank and account details are redacted.
2. `scripts/ai/build-index.mjs` derives ~28 knowledge chunks from
   `app/content.ts` (so they can never drift from the site), embeds them with
   `Xenova/all-MiniLM-L6-v2`, and writes `public/ai/content-index.json` (~48 KB).
3. In the browser, the question is embedded and compared to those chunks by
   cosine similarity. The best match is returned **verbatim from Morgan's own
   copy** — nothing is generated, so the assistant cannot invent an MOQ, a price
   or a lead time.

### Guarantees

- **Nothing loads on first paint.** The model is fetched only when a visitor
  opens the chat, and is cached afterwards.
- **It never breaks.** If the model is blocked, fails, or the device is
  unsuitable, the original keyword answers still serve. Covered by tests.
- **Off-topic questions are declined** rather than answered with a poor match.

### Measured

| | |
|---|---|
| Download | ~22 MB model + ~4.5 MB WASM runtime, once, then cached |
| First answer | ~18 s (with a visible progress bar) |
| Later answers | ~3.5 s |
| First paint cost | 0 bytes |

### Commands

```bash
npm run ai:build   # extract the PDF, then rebuild the index
npm run ai:eval    # 21 retrieval assertions (16 answered, 5 correctly declined)
```

Run `npm run ai:build` after editing `app/content.ts` so the index stays in step.

Models used: `Xenova/all-MiniLM-L6-v2` (Apache-2.0). Only permissively licensed
models are used — see the notes in the plan before substituting another.

## Experience enhancements

- Cinematic hero depth, scroll progress, responsive capability marquee, and animated statistics
- Premium service-card lighting and micro-interactions
- Keyboard-accessible product and gallery lightboxes
- Web Audio interaction feedback on navigation and calls to action
- Original atelier and woven-denim campaign imagery
- Local copies of the original photographs for reliable loading
- Reduced-motion support and responsive overflow protection

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

If `npm` is not recognized on Windows, run the PATH-independent launcher:

```powershell
.\start-dev.cmd
```

## Production

```bash
npm run typecheck
npm run build
npm run test:e2e
npm start
```

`npm run test:e2e` skips the tests that download the model so CI never pulls
~26 MB. To include them:

```bash
RUN_MODEL_TESTS=1 npm run test:e2e
```

Node.js 20.9 or newer is required. The build scripts import TypeScript directly
and rely on Node's native type stripping (Node 22.6+).
