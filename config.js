// Configuration for ETS 2026 TOEIC Part 1 & Part 2 (Test 1 – Test 5: ETS Tests 3, 4, 5, 9, 10)
// Security note: Admin passcode is NEVER stored in frontend code; authentication is verified server-side via Google Apps Script.
window.APP_CONFIG = {
  APP_TITLE: "ETS 2026 TOEIC Part 1 & Part 2 (Test 1 – Test 5)",
  APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbzTyp0NFa1SbLwz_fSdT4-XnjBzO9A5npU2dApcTuYHIIpxskJ97TYLcTgFTyr2-yiC/exec",
  SHEET_NAME: "650_Mini test Part 1-2_Test 1_31Qs",
  CONFIG_KEY: "ets2026_part12_unlocked_tests",
  GRADING_CONFIG_KEY: "ets2026_part12_grading_modes",
  DEFAULT_GRADING_MODE: "show_answers",
  SYNC_URL_STORAGE_KEY: "toeic_part12_apps_script_url",
  TOTAL_QUESTIONS: 31,
  TOTAL_QUESTIONS_PER_TEST: 31,
  QUESTION_START: 1,
  QUESTION_END: 31,
  PART1_START: 1,
  PART1_END: 6,
  PART1_COUNT: 6,
  PART2_START: 7,
  PART2_END: 31,
  PART2_COUNT: 25
};
