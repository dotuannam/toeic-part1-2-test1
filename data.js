// TOEIC Listening Part 1 (Questions 1–6) & Part 2 (Questions 7–31) — Strictly NO transcript
window.PHOTO_DIMS = {
  "images/photo-1.jpg": { w: 286, h: 404 },
  "images/photo-2.jpg": { w: 437, h: 315 },
  "images/photo-3.jpg": { w: 327, h: 402 },
  "images/photo-4.jpg": { w: 437, h: 315 },
  "images/photo-5.jpg": { w: 286, h: 404 },
  "images/photo-6.jpg": { w: 436, h: 308 }
};

window.TEST_PARTS = [
  {
    id: "part1",
    title: "PART 1",
    subtitle: "Photographs",
    badge: "Questions 1–6 • 6 câu (A/B/C/D)",
    start: 1,
    end: 6,
    choices: ["A", "B", "C", "D"],
    directions: "Directions: For each question in this part, you will hear four statements about a picture in your test book. When you hear the statements, you must select the one statement that best describes what you see in the picture and mark your answer (A), (B), (C), or (D). The statements will not be printed and will be spoken only one time.",
    questions: [
      { number: 1, image: "images/photo-1.jpg" },
      { number: 2, image: "images/photo-2.jpg" },
      { number: 3, image: "images/photo-3.jpg" },
      { number: 4, image: "images/photo-4.jpg" },
      { number: 5, image: "images/photo-5.jpg" },
      { number: 6, image: "images/photo-6.jpg" }
    ]
  },
  {
    id: "part2",
    title: "PART 2",
    subtitle: "Question-Response",
    badge: "Questions 7–31 • 25 câu (A/B/C)",
    start: 7,
    end: 31,
    choices: ["A", "B", "C"],
    directions: "Directions: You will hear a question or statement and three responses spoken in English. They will not be printed and will be spoken only one time. Select the best response to the question or statement and mark the letter (A), (B), or (C).",
    questions: Array.from({ length: 25 }, (_, i) => ({ number: 7 + i }))
  }
];

window.ANSWER_KEY = {
  "1": "D",  "2": "A",  "3": "D",  "4": "B",  "5": "C",
  "6": "A",  "7": "A",  "8": "B",  "9": "B",  "10": "B",
  "11": "A", "12": "A", "13": "C", "14": "C", "15": "C",
  "16": "B", "17": "C", "18": "B", "19": "C", "20": "C",
  "21": "C", "22": "B", "23": "C", "24": "A", "25": "B",
  "26": "B", "27": "A", "28": "A", "29": "C", "30": "C",
  "31": "C"
};
