# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a short kids' science book written in Markdown. It covers 10 famous scientists, one per chapter, aimed at young readers (ages 7–12).

## File Structure

All book content lives in the `book/` folder:
- `book/00_introduction.md` — opening letter to the reader
- `book/01_galileo_galilei.md` through `book/10_stephen_hawking.md` — one chapter per scientist

## Chapter Format

Every chapter must follow this structure (in order):

1. `# Chapter N: Scientist Name` — H1 title
2. `*Tagline — a short punchy description of who they are*` — italic tagline
3. `## Who Were They?` — 1–2 paragraph biographical intro, simple language
4. `## What Did They Discover?` — 2–3 key achievements explained for kids
5. `> **Fun Fact!** ...` — one surprising or amusing fact as a blockquote
6. `## Think About It` — one open question to spark curiosity

Target length: 300–400 words per chapter. Tone: enthusiastic, clear, age-appropriate (7–12 year olds). Avoid jargon; when a technical word is necessary, explain it in plain language immediately after.

## Scientists Covered (in order)

| # | Scientist | Field | Era |
|---|-----------|-------|-----|
| 1 | Galileo Galilei | Astronomy / Physics | 1564–1642 |
| 2 | Isaac Newton | Physics / Mathematics | 1643–1727 |
| 3 | Charles Darwin | Biology / Evolution | 1809–1882 |
| 4 | Marie Curie | Chemistry / Physics | 1867–1934 |
| 5 | Nikola Tesla | Electrical Engineering | 1856–1943 |
| 6 | Ada Lovelace | Computing / Mathematics | 1815–1852 |
| 7 | Albert Einstein | Theoretical Physics | 1879–1955 |
| 8 | Katherine Johnson | Mathematics / Space | 1918–2020 |
| 9 | Jane Goodall | Primatology / Conservation | 1934–present |
| 10 | Stephen Hawking | Cosmology / Physics | 1942–2018 |

## Rendering

Any Markdown viewer works. To convert to PDF, tools like Pandoc or VS Code's Markdown PDF extension are recommended:

```bash
pandoc book/*.md -o scientists-book.pdf
```
