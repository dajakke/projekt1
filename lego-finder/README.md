# Brick Finder 🧱🔎

A dead-simple phone web app: **take a photo of a tray of LEGO, type what you want ("4x4 flat plate"), and it draws boxes around the matching pieces.**

It's a single self-contained `index.html` — no server, no build step, no install. Detection is done by Claude's vision model, called straight from the browser.

## How to use

1. Open `index.html` on your phone (see hosting options below).
2. Tap the ⚙️ (top-right) → paste your **Anthropic API key** → **Save**.
   (Get a key at https://console.anthropic.com/settings/keys — the key is stored only in your phone's browser.)
3. Tap **Take photo** and snap the tray (good, even lighting works best).
4. Pick how to search (three modes — the first two need **no LEGO vocabulary**):

   - **👆 Tap a piece** *(default)* — just tap the piece you want on the photo. The app
     names it for you and marks every other piece of the same type. Great when you have
     no idea what a piece is called.
   - **📋 What's here?** — lists every distinct piece type in the tray with a plain-English
     name and a count. Tap any type in the list to highlight those pieces on the photo.
   - **✏️ Describe** — type what you want (`4x4 flat plate`, `red 2x2 brick`, `wheel`) for
     when you already know the term. Tap an example chip to fill it in.

Matches get numbered boxes on the photo with a list underneath.

## Hosting it on your phone

Because everything is in one file, you can:

- **GitHub Pages** — enable Pages for this repo and open `…/lego-finder/`.
- **Any static host** (Netlify drop, Cloudflare Pages, etc.) — drag the folder in.
- **Locally** — from this folder run `python3 -m http.server 8000`, then open the page.
  (Camera capture needs `https://` or `localhost`; opening the file via `file://` still works for choosing a photo from your gallery.)

## How it works

- The photo is resized (long edge ≤ 1400px) and sent, with your text request, to the Claude Messages API.
- The prompt asks the model to return tight pixel bounding boxes as JSON for every piece that matches.
- The app draws those boxes on a canvas and lists each match with the model's confidence.

Your API key and photo are only ever sent to Anthropic's API (and, if enabled, Brickognize) — there's no other backend.

### Getting better identification

General vision models are weak at fine-grained LEGO taxonomy, so two things improve accuracy a lot:

- **Reference-photo matching (built in).** In *Tap a piece* mode, the "find all like it" step doesn't
  rely on the guessed name — it sends the cropped piece you tapped *and* the tray to Claude together and
  asks it to find everything that matches the reference by shape, size, and colour. Naming mistakes no
  longer break the search.
- **Brickognize for names (on by default).** [Brickognize](https://brickognize.com/) is a recognizer
  trained specifically on LEGO. When you tap a piece, its clean crop is sent to Brickognize to get a real
  part number and name; if Brickognize can't be reached, it falls back to the model. Toggle in Settings.

**If Brickognize names never appear**, your browser is probably blocking the direct call (CORS). Deploy the
tiny relay in [`relay-worker.js`](relay-worker.js) (free Cloudflare Worker, ~5 min, all from a browser), then
paste its URL into Settings → *Brickognize relay URL*.

## Settings

- **Model** — Opus 4.8 (most capable, best for naming — default), Sonnet 5 (balanced), or Haiku 4.5 (fastest/cheapest).
- **Use Brickognize for names** — LEGO-specialist naming with model fallback.
- **Brickognize relay URL** — only needed if the direct call is CORS-blocked (see above).

## Limitations & tips

**The honest truth about piles:** finding *every* copy of a piece in a jumbled, overlapping pile is not reliably solvable — the AI's box coordinates drift and it misses buried pieces, and no tool (this one or commercial ones) does it well on a pile. Results on a pile are **best-effort and partial**.

To get the best the AI can manage on a pile:
- **Scan detail** (in the card): *Max — 9 tiles* zooms in hardest and finds the most; *Two passes* scans twice and merges to catch more. Both cost more API calls (shown under the control).
- Use even lighting and hold the camera straight above the pile.

**For genuinely reliable "mark them all":** spread the pieces out so they don't overlap, on a plain background — then even *Standard* detail works far better.

**For a pile, tap-to-identify is the most dependable feature:** tap one visible piece and it tells you what it is (with a Brickognize part number). That works even when find-all can't.
