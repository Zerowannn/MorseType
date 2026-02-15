const morseMap = {
  A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".",
  F: "..-.", G: "--.", H: "....", I: "..", J: ".---",
  K: "-.-", L: ".-..", M: "--", N: "-.", O: "---",
  P: ".--.", Q: "--.-", R: ".-.", S: "...", T: "-",
  U: "..-", V: "...-", W: ".--", X: "-..-", Y: "-.--",
  Z: "--..",
  0: "-----", 1: ".----", 2: "..---", 3: "...--",
  4: "....-", 5: ".....", 6: "-....", 7: "--...",
  8: "---..", 9: "----."
};

const wordLists = {
  easy: ["CAT", "DOG", "SUN", "MAP", "PEN", "KEY", "BOX", "CAR", "MOON"],
  hard: ["WORLD", "CODES", "HELLO", "MORSE", "LIGHT", "SOUND", "TRAIN"],
  pro: ["ELEPHANT", "TELEGRAPH", "DEVELOPER", "KNOWLEDGE", "COMMUNITY"]
};

const state = {
  currentMode: "easy",
  words: wordLists.easy,
  currentIndex: 0,
  userInput: "",
  targetMorse: "",
  started: false,
  sessionLength: 60,
  timeLeft: 60,
  lettersSolved: 0,
  mistakes: 0
};

function targetToMorse(word) {
  return word.split("").map(ch => morseMap[ch] || "").join(" ");
}

window.appState = state;
window.morseMap = morseMap;
window.wordLists = wordLists;
window.targetToMorse = targetToMorse;