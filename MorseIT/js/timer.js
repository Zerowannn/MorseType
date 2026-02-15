let timerInterval = null;

function startTimer(onTick, onEnd) {
  if (timerInterval) clearInterval(timerInterval);
  
  timerInterval = setInterval(() => {
    window.appState.timeLeft--;
    if (onTick) onTick(window.appState.timeLeft);
    
    if (window.appState.timeLeft <= 0) {
      stopTimer();
      if (onEnd) onEnd();
    }
  }, 1000);
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function resetTimer() {
  stopTimer();
  window.appState.timeLeft = window.appState.sessionLength;
}

window.timerFunctions = {
  start: startTimer,
  stop: stopTimer,
  reset: resetTimer
};