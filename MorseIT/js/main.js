const modeSelect = document.getElementById("modeSelect");
const sessionSelect = document.getElementById("sessionSelect");
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const backspaceBtn = document.getElementById("backspaceBtn");
const retryBtn = document.getElementById("retryBtn");
const closeBtn = document.getElementById("closeBtn");
const keycatcher = document.getElementById("keycatcher");

window.addEventListener("load", () => {
  try {
    if (keycatcher) keycatcher.focus({ preventScroll: true });
  } catch (e) {}
  
  const state = window.appState;
  modeSelect.value = state.currentMode;
  sessionSelect.value = String(state.sessionLength);
  
  window.testFunctions.loadWord();
  window.statsFunctions.update();
});

modeSelect.addEventListener("change", () => {
  const state = window.appState;
  state.currentMode = modeSelect.value;
  state.words = window.wordLists[state.currentMode] || window.wordLists.easy;
  window.testFunctions.reset();
});

sessionSelect.addEventListener("change", () => {
  const state = window.appState;
  state.sessionLength = parseInt(sessionSelect.value, 10) || 60;
  window.testFunctions.reset();
});

startBtn.addEventListener("click", () => {
  window.testFunctions.reset();
  window.testFunctions.start();
});

resetBtn.addEventListener("click", () => {
  window.testFunctions.reset();
});

document.querySelector(".keypad").addEventListener("pointerdown", (e) => {
  const btn = e.target.closest("[data-symbol]");
  if (!btn) return;
  e.preventDefault();
  window.testFunctions.handleInput(btn.dataset.symbol);
});

backspaceBtn.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  window.testFunctions.handleBackspace();
});

window.addEventListener("keydown", (e) => {
  const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : "";
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
  
  if (e.key === "." || e.key === "-") {
    e.preventDefault();
    window.testFunctions.handleInput(e.key);
  } else if (e.code === "Space" || e.key === " ") {
    e.preventDefault();
    window.testFunctions.handleInput(" ");
  } else if (e.key === "Backspace") {
    e.preventDefault();
    window.testFunctions.handleBackspace();
  }
});

retryBtn.addEventListener("click", () => {
  window.modalFunctions.close();
  window.testFunctions.reset();
  window.testFunctions.start();
});

closeBtn.addEventListener("click", () => {
  window.modalFunctions.close();
  window.testFunctions.reset();
});

resultsModal.addEventListener("pointerdown", (e) => {
  if (e.target === resultsModal) {
    window.modalFunctions.close();
    window.testFunctions.reset();
  }
});