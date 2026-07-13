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

Your API key and photo are only ever sent to Anthropic's API — there's no other backend.

## Settings

- **Model** — Sonnet 5 (balanced, default), Opus 4.8 (most capable), or Haiku 4.5 (fastest/cheapest).

## Limitations & tips

- Locating an *exact* part (e.g. distinguishing a 4x4 plate from a 4x4 tile) from one photo is genuinely hard — expect the occasional miss or false positive, especially in a cluttered, overlapping pile.
- Spread pieces out, use even lighting, and hold the camera roughly straight above the tray for best results.
- Simpler descriptions ("red 2x2 brick") tend to work better than very specific part names.
