const targetText = document.getElementById("targetText");
const morsePreview = document.getElementById("morsePreview");
const inputDisplay = document.getElementById("inputDisplay");

function loadWord() {
  const state = window.appState;
  const word = state.words[state.currentIndex];
  
  targetText.textContent = word;
  state.targetMorse = window.targetToMorse(word);
  morsePreview.textContent = state.currentMode === "pro" ? "" : state.targetMorse;
  
  state.userInput = "";
  inputDisplay.textContent = "";
  inputDisplay.classList.remove("input-good", "input-warn");
}

function handleMorseInput(symbol) {
  if (![".", "-", " "].includes(symbol)) return;
  
  const state = window.appState;
  if (!state.started) startTest();
  
  if (symbol === " ") {
    if (state.userInput.endsWith(" ")) return;
    state.userInput += " ";
  } else {
    state.userInput += symbol;
  }
  
  inputDisplay.textContent = state.userInput;
  
  const trimmed = state.userInput.trim();
  if (!state.targetMorse.startsWith(trimmed)) {
    inputDisplay.classList.remove("input-good");
    inputDisplay.classList.add("input-warn");
    state.mistakes++;
  } else {
    inputDisplay.classList.remove("input-warn");
    inputDisplay.classList.add("input-good");
  }
  
  if (trimmed === state.targetMorse) {
    const letters = targetText.textContent.length;
    state.lettersSolved += letters;
    
    setTimeout(() => {
      state.currentIndex = (state.currentIndex + 1) % state.words.length;
      loadWord();
      window.statsFunctions.update();
    }, 220);
    
    state.userInput = "";
  }
  
  window.statsFunctions.update();
}

function handleBackspace() {
  const state = window.appState;
  if (!state.userInput) return;
  
  state.userInput = state.userInput.slice(0, -1);
  inputDisplay.textContent = state.userInput;
  inputDisplay.classList.remove("input-good", "input-warn");
}

function startTest() {
  const state = window.appState;
  if (state.started) return;
  
  state.started = true;
  document.getElementById("startBtn").disabled = true;
  document.getElementById("startBtn").textContent = "Running...";
  
  window.modalFunctions.close();
  window.timerFunctions.start(() => window.statsFunctions.update(), () => endTest());
  window.statsFunctions.update();
}

function endTest() {
  const state = window.appState;
  window.timerFunctions.stop();
  state.started = false;
  
  document.getElementById("startBtn").disabled = false;
  document.getElementById("startBtn").textContent = "Start";
  
  window.modalFunctions.show();
}

function resetTest() {
  const state = window.appState;
  window.timerFunctions.reset();
  state.started = false;
  
  document.getElementById("startBtn").disabled = false;
  document.getElementById("startBtn").textContent = "Start";
  
  state.currentIndex = 0;
  state.lettersSolved = 0;
  state.mistakes = 0;
  state.words = window.wordLists[state.currentMode];
  
  loadWord();
  window.statsFunctions.update();
  window.modalFunctions.close();
}

window.testFunctions = {
  loadWord,
  handleInput: handleMorseInput,
  handleBackspace,
  start: startTest,
  end: endTest,
  reset: resetTest
};