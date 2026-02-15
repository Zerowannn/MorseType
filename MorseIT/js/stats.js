const timeStat = document.getElementById("timeStat");
const accuracyStat = document.getElementById("accuracyStat");
const cpmStat = document.getElementById("cpmStat");

function calculateAccuracy() {
  const state = window.appState;
  const attempts = state.lettersSolved + state.mistakes;
  return attempts > 0 ? Math.round((state.lettersSolved / attempts) * 100) : 100;
}

function calculateCPM() {
  const state = window.appState;
  const elapsed = Math.max(state.sessionLength - state.timeLeft, 0);
  const minutes = Math.max(elapsed / 60, 0.0001);
  return Math.round(state.lettersSolved / minutes) || 0;
}

function updateStatsDisplay() {
  const state = window.appState;
  timeStat.textContent = `${state.timeLeft}s`;
  accuracyStat.textContent = `${calculateAccuracy()}%`;
  cpmStat.textContent = calculateCPM();
}

function getFinalStats() {
  const state = window.appState;
  const accuracy = calculateAccuracy();
  const minutes = Math.max(state.sessionLength / 60, 0.0001);
  const finalCPM = Math.round(state.lettersSolved / minutes);
  
  return {
    time: state.sessionLength,
    solved: state.lettersSolved,
    mistakes: state.mistakes,
    accuracy: accuracy,
    cpm: finalCPM
  };
}

window.statsFunctions = {
  update: updateStatsDisplay,
  getAccuracy: calculateAccuracy,
  getCPM: calculateCPM,
  getFinal: getFinalStats
};