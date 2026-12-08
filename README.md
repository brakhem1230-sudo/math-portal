# Grade 6–9 Interactive Mathematics Class Portal

A static website: plain HTML, CSS and JavaScript. No server, no login, no API keys.

## Preview locally
Double-click `index.html`. It works from `file://` because content is loaded with script tags, not `fetch()`.

## Folder map
- `index.html`: name + class entry. `portal.html`: dashboard and all modules (hash routing).
- `css/styles.css`: the only stylesheet. `js/`: shared `core.js`, `portal.js`, one small file per module.
- `data/g6.js` … `data/g9.js`: all lesson content, one file per grade. Teachers edit these.

## Edit content
Open a data file and change the text. Maths mini-format: `[3|4]` = fraction, `x^{2}` = exponent, `a_{1}` = subscript, `sqrt{25}` = square root, `**bold**`.

## Add a topic
Copy one `T(...)` block inside a grade file and edit it. Fields in order:
`T(id, title, emoji, rv, lesson, cards, quiz, spot, coach, project)`
- `rv`: `1` shows a **[Needs teacher review]** badge; set `0` once checked.
- `lesson`: `{s: summary, f: [formulas], ex: [[question, [steps]]], tr: trap alert}`
- `cards`: `[[front, back], …]` (first 8 are used).
- `quiz`: `Q(level, question, correct, explanation, [wrong, misconception, why], ×3)`. Use levels 1, 2, 3. Every wrong option needs a named misconception.
- `spot`: `[[title, [steps], indexOfWrongStep (from 0), why], …]`
- `coach`: `{k: [keywords], h: [hint1, hint2, hint3, hint4]}`. Never put a final answer in a hint.
- `project`: `{t, rv, d, ms: [[milestone, timing]], ru: [[criterion, what full marks looks like]], sp: [[practice problem, worked solution]], sa: [extra self-check lines]}`

## Source notes
- Grade 6 (Factors/Multiples/Primes, Order of Operations & Mental Maths) and Grade 7 (Algebraic Expressions, Fractions) follow the attached notes and exam/revision papers. Questions are new, not copied from the exams.
- Ratios (G6), Linear Equations (G7), and all of Grades 8 and 9 come from the curriculum list: marked **[Needs teacher review]**.
- Term projects are generated for every topic, so each is marked for review.

## Academic integrity
The Coach shows hints only (goal, leading question, method, first step) and never a final answer. Practice problems in the Project Hub are different from graded tasks.

## Timed assignment (Grade 6)
`data/assign6.js` holds the questions, answer key, solutions and revision topics. Each question has a topic key (`t`) and a solution (`s`); `top` maps topic keys to names and to Concept Hub lessons (`h`). Students get 3 attempts (`tries`), each timed (`min`). After every attempt they see their score, a marked script with solutions for wrong answers, and topics to read. The answer key and solutions are inside the site files, so a determined student could read them in the page source. Attempts are counted per device. The admin page shows every attempt.

## Student logins
Students log in with Student ID + a 6-digit PIN they set themselves. The class list is kept in a private Google Sheet, not in this repository. See `ADMIN-SETUP.md`.
