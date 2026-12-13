# Technical Plan: TOEIC Listening Part 1 & Part 2 Mini Test (Questions 1–31)

- `config.js`: `TOTAL_QUESTIONS: 31`, `QUESTION_START: 1`, `QUESTION_END: 31`, `PART1_COUNT: 6`, `PART2_COUNT: 25`, `SHEET_NAME: "650_Mini test Part 1-2_Test 1_31Qs"`, shared `APPS_SCRIPT_URL` (no frontend passcode).
- `images/photo-1.jpg` .. `images/photo-6.jpg`: 6 cleanly cropped Part 1 photographs with intrinsic dimensions mapped in `data.js` to prevent layout shift (`CLS = 0`).
- `data.js`: `PHOTO_DIMS`, `TEST_PARTS` (`part1` Q1–6 with `["A","B","C","D"]` and photo paths; `part2` Q7–31 with `["A","B","C"]` only and zero transcript text), and `ANSWER_KEY` (`1`–`31`).
- `index.html`, `styles.css`, `app.js`: Student name modal with Admin shortcut, Part 1 / Part 2 filter & jump pills, 2-column Part 1 photo cards, touch-friendly compact Part 2 `(A)/(B)/(C)` bubble grid, combined 31-question grading with green/red answer-key reveal, `localStorage` auto-save on submit, verified CORS Google Sheets sync, and server-authenticated Admin dashboard.
- `google-apps-script/Code.gs`: Shared `Code.gs` v4.1 identical to the other 4 TOEIC apps.
