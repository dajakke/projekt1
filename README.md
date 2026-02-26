# 10 Amazing Scientists: A Kids' Book

A short illustrated-ready book for young readers (ages 7–12) about ten scientists who changed the world.

## Scientists

1. Galileo Galilei
2. Isaac Newton
3. Charles Darwin
4. Marie Curie
5. Nikola Tesla
6. Ada Lovelace
7. Albert Einstein
8. Katherine Johnson
9. Jane Goodall
10. Stephen Hawking

## How to Read

Open any `.md` file in the `book/` folder in a Markdown viewer, or read them in order starting with `book/00_introduction.md`.

## How to Export to PDF

With [Pandoc](https://pandoc.org/) installed:

```bash
pandoc book/00_introduction.md book/01_galileo_galilei.md book/02_isaac_newton.md \
  book/03_charles_darwin.md book/04_marie_curie.md book/05_nikola_tesla.md \
  book/06_ada_lovelace.md book/07_albert_einstein.md book/08_katherine_johnson.md \
  book/09_jane_goodall.md book/10_stephen_hawking.md \
  -o scientists-book.pdf
```
