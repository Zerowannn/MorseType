const resultsModal = document.getElementById("resultsModal");
const resTime = document.getElementById("resTime");
const resSolved = document.getElementById("resSolved");
const resMistakes = document.getElementById("resMistakes");
const resAccuracy = document.getElementById("resAccuracy");
const resCpm = document.getElementById("resCpm");

function showResultsModal() {
  const stats = window.statsFunctions.getFinal();
  
  resTime.textContent = `${stats.time}s`;
  resSolved.textContent = String(stats.solved);
  resMistakes.textContent = String(stats.mistakes);
  resAccuracy.textContent = `${stats.accuracy}%`;
  resCpm.textContent = stats.cpm;
  
  resultsModal.classList.remove("hidden");
}

function closeResultsModal() {
  resultsModal.classList.add("hidden");
}

window.modalFunctions = {
  show: showResultsModal,
  close: closeResultsModal
};