# Fiszki

Flashcards and short exercises from first words to C1, for Polish speakers:

- `english/`: English, over 10,000 exercises
- `ukrainian/`: Ukrainian, over 10,000 exercises, with the alphabet, transliteration and an on-screen Cyrillic keyboard
- `spanish/`: Spanish (Spain, with notes on Latin America), over 10,000 exercises; conjugation drills are generated from verb rules in `data/gen-verbs.js`, and typing has an á é ñ ¿ ¡ key row
- `italian/`: Italian, over 10,000 exercises; conjugation, noun, adjective, number and clock drills are generated in `data/gen-verbs.js` and `data/gen-more.js`, typing has an à è é ì ò ù key row, and a missing accent or article counts as a typo

For Ukrainian speakers:

- `uk/english/`: English with a Ukrainian interface, translations and lessons (see "Other interface languages" below)
- `uk/polish/`: Polish, over 10,000 exercises and 55 lessons in Ukrainian, every word and sentence recorded, with pronunciation in Cyrillic, an ą ć ę ł ń ó ś ź ż key row, and a missing Polish diacritic counted as a typo (see "Polish for Ukrainian speakers" below)

A static site with no build step. `shared/` holds the app and styles used by every language. Each language folder has `data.js`, content files in `data/`, and generators (`gen-*.js`) that load last. Progress is saved in the browser's localStorage.

Run locally: `python -m http.server` in this folder, then open http://localhost:8000/.

## Site-wide features

- `shared/prefs.js` loads in every page's `<head>`: it applies the theme and text size chosen in settings (shared by all courses, stored as `fiszki-theme` / `fiszki-size`) and registers `sw.js`.
- `sw.js` makes the site work offline: it always tries the network first and falls back to a saved copy of anything already opened (pages, data, lessons, played recordings). Bump `CACHE` in it only to drop old copies.
- Each course has a `manifest.webmanifest` and PNG icons in `icons/`, so it can be installed on a phone's home screen.
- The language picker (`index.html`) shows progress from each course's localStorage key (`data-key` on its card) and marks the course opened last (`fiszki-last`).
- Spaced repetition: every exercise answered in a quiz (or marked "Umiem" on a flashcard) gets a review date. A wrong answer makes it due today; each right answer on or after its due date moves it on to the next gap of 1, 3, 7, 16, 35 or 90 days. A review session takes up to 20 due exercises, oldest first, from any level. Once a day, when something from earlier days is due, the review becomes the home screen's next step, with a link to carry on in the course instead. Progress saved before reviews existed is converted on load: levels with stars are spread over the next four weeks, and old mistakes are due today. State is `srs` in each course's localStorage entry (`{hash of the item key: [box, day number]}`) and `revDay`, the last day a review was finished.
- The home screen greets the learner, shows the next step (today's review, a lesson or a level), the review count, today's answers against a daily goal (10/20/40, set in settings), the day streak, stars and course progress. A short "How it works" card shows for new learners until closed.
- On a course page: search finds levels and lessons by title or by any word inside (either language, accents optional); press `/` to jump to it. Settings also hold auto-advance after a correct answer and progress backup to a JSON file.

When adding a course, give its page the same `<head>` lines (manifest, apple-touch-icon, `prefs.js`) and add a card with its `data-key` to the picker.

## Recorded audio

Most browsers have no Ukrainian voice, and Polish voices differ a lot between devices, so every Ukrainian and Polish word and sentence the app reads aloud is pre-recorded (MP3, file name = hash of the text) with [Piper](https://github.com/OHF-Voice/piper1-gpl) voices:

- `ukrainian/audio/`: "tetiana" (model licence Apache 2.0)
- `uk/polish/audio/`: "gosia" (pl_PL-gosia-medium, trained on a CC0 dataset)

English, Spanish and Italian use the browser's own voices.

After adding or changing Ukrainian or Polish content, record the new texts (only missing files are recorded):

```
.tts/venv/Scripts/python tools/make_audio.py ukrainian --prune
.tts/venv/Scripts/python tools/make_audio.py uk/polish --prune
```

Setup instructions for `.tts/` (git-ignored) are at the top of `tools/make_audio.py`; the voice for each course folder is set in `VOICES` there. A text without a recording falls back to the device's voice for that language, if it has one.

## Lessons

Each language has short lessons in `lessons/*.js` that explain the rules in Polish. On the home screen a lesson sits right before the level given in `before`, and its end screen links to the levels in `practice`. Lesson text uses a simple line format:

```
## Heading                 - list item               | table | row |   (first row = header)
> foreign sentence | Polish translation   (example with audio)
! tip                      !! warning                plain lines = paragraph, **bold**
```

Check lessons with `node tools/check_lessons.js english` (or `ukrainian`, `spanish`, `italian`). Ukrainian example sentences need recordings too: run `tools/make_audio.py` after adding lessons.

## Other interface languages

The interface strings live in a dictionary in `shared/app.js` (Polish by default). A course in another interface language loads a file such as `shared/ui-uk.js`, which sets `window.UI` with the same keys.

`uk/english/` reuses the English course's data instead of copying it. Its page loads `english/data.js`, the content files and the generators, then `shared/overlay.js` and the translation files in `uk/english/tr/`:

- `TR({ id: { t, d, qp, i, full, en } })` translates a hand-written level. `i` has one line per original line, in the same order (f levels: `translation|tip`, m levels: `meaning|wrong1,wrong2|tip`). `full` replaces all lines (used for false friends, which depend on the learner's language). `en` swaps text in the English sentences, e.g. `[['from Poland', 'from Ukraine']]`.
- `TRG({ 'gv-m-#': { t, d, qp, item, map } })` translates generated levels by id pattern; `TRM({...}, 'v')` gives the word meanings they use.
- `tr/zz-apply.js` runs `APPLY_TR()` last.

Check it with `node tools/check_overlay.js uk/english` (untranslated levels, line counts, Polish left over) and `node tools/check_lessons.js uk/english`. When you add or change a level in `english/`, update its line in `uk/english/tr/` too.

## Polish for Ukrainian speakers

`uk/polish/` is a full course with its own data (Polish|Ukrainian), not a translation overlay:

- `data.js`: stages, and the alphabet and reading levels for Cyrillic readers (abc1–abc8).
- `data/a1-1.js` … `data/c1-4.js`: vocabulary and sentence levels, made from the hand-written levels of `ukrainian/` turned round (Polish word first). Polish glosses became accepted alternatives (`patrzeć/oglądać`) or were dropped, and Poland ↔ Ukraine details were swapped for Ukrainians living in Poland. These are now independent copies: a change in `ukrainian/` does not reach them.
- `data/gr-s2.js` … `data/gr-s8.js`: grammar written for Ukrainian speakers (być, pan/pani, cases, past tense with -łem/-łam, oni/one, aspect, conditional, numerals, typical mistakes) plus false friends, synonyms and antonyms. They are placed with `ADD(stage, levels, afterId)` (`'^'` = start of the stage).
- `data/gen-verbs.js`: 200 verbs written as a few key forms; present, past by gender, conditional, aspect pairs and the perfective future are derived from them. `data/gen-more.js`: numbers, dates, the clock, prices and ages in złoty, counting, noun gender and plural, adjective forms and comparatives.
- `lessons/p1.js` … `lessons/p6.js`: 55 lessons in Ukrainian.
- `lang.js`: Ukrainian interface settings, the Polish → Cyrillic pronunciation guide (`translit`), the diacritic key row and `foldAccents`.

Check it with `node tools/check_lessons.js uk/polish`, and record new texts with `tools/make_audio.py uk/polish`.
