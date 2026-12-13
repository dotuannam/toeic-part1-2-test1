# Specification: TOEIC Listening Part 1 & Part 2 Mini Test (Questions 1–31)

## 1. Overview
Build and deploy a standalone GitHub Pages web application (`dotuannam/toeic-part1-2-test1`) for a 31-question TOEIC Listening Part 1 & Part 2 Mini Test (Questions 1–31), syncing student scores to tab `650_Mini test Part 1-2_Test 1_31Qs` on shared Google Sheet `1XXzjtG_wcGkewVJnswNJz_WLQqipMdx0dIQKAyr1S1c`.

## 2. Functional Requirements
1. **Student Name Gate & Auto-Saved Session**:
   - Require full name (`Họ và tên`) before starting, with a direct Admin link for teachers and a `Đổi tên` button in the header.
   - Auto-save submitted attempts (`selectedAnswers`, score, sub-scores) in `localStorage` so refreshing (`F5`) preserves the student's completed review.
2. **Part 1 (Questions 1–6) & Part 2 (Questions 7–31) Structure (Strict No-Transcript Rule)**:
   - Quick section filter bar (`Tất cả (31 câu)`, `Part 1 (1–6 • 6 câu)`, `Part 2 (7–31 • 25 câu)`) synchronized with quick-jump navigation pills (`1–31`).
   - **PART 1 (Questions 1–6)**: Official Part 1 Directions + 6 photograph cards (`images/photo-1.jpg` through `images/photo-6.jpg`) + 4 choices `(A)`, `(B)`, `(C)`, `(D)` per question (no transcript).
   - **PART 2 (Questions 7–31)**: Official Part 2 Directions + compact responsive 25-question answer grid (`7.` through `31.`) with 3 large touch-friendly choices `(A)`, `(B)`, `(C)` per question (absolutely no transcript).
3. **Combined Submission & Answer Key Reveal**:
   - Single **Nộp bài** flow grading all 31 questions (`1–31`) against the official answer key.
   - Displays total score `X / 31` (`%`), `✓ Đúng: X / 31`, `✗ Sai: Y / 31`, `Part 1: A / 6`, and `Part 2: B / 25`.
   - Locks inputs, marks every question and jump pill green/red, and reveals the exact correct answer `(A)/(B)/(C)/(D)`.
4. **Server-Verified Admin Tab**:
   - Server-side passcode verification via Google Apps Script (`Code.gs` v4.1; zero passcode in frontend), summary metrics, search by student name, formula-safe CSV export, and merged Cloud + Local scoreboard.
