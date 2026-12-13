# Constitution — TOEIC Listening Part 1 & Part 2 Mini Test (Questions 1–31)

## 1. Tech Stack & Deployment
- Pure static HTML5, CSS3, and Vanilla JavaScript (ES6+), hosted on GitHub Pages (`dotuannam/toeic-part1-2-test1`).
- Responsive card layout clearly divided into **Part 1 (Photographs: Questions 1–6)** and **Part 2 (Question-Response: Questions 7–31)**.
- Dual persistence: browser `localStorage` (including automatic submission session persistence across reloads) + Google Sheets sync (`650_Mini test Part 1-2_Test 1_31Qs`) via shared Google Apps Script Web App (`Code.gs` v4.1).

## 2. Exam Experience & Security Conventions
- Require student full name (`Họ và tên`) before starting, with a direct link to Admin for teachers.
- **Zero transcript spoilers**:
  - **Part 1 (Questions 1–6)**: Display ONLY the 6 high-resolution photographs with reserved intrinsic dimensions (`CLS = 0`) and 4 choices `(A)`, `(B)`, `(C)`, `(D)`.
  - **Part 2 (Questions 7–31)**: Display ONLY question numbers `7–31` and 3 choices `(A)`, `(B)`, `(C)`.
- Single combined submission (`Nộp bài` for all 31 questions): display total score `X / 31` (`%`), total right & wrong counts, Part 1 (`/ 6`) and Part 2 (`/ 25`) sub-scores, AND clearly reveal the correct answer `(A)/(B)/(C)/(D)` on every question after submitting.
- Protect Admin tab strictly via server-side passcode authentication on Google Apps Script; never store the passcode in frontend code.
