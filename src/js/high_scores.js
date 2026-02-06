// ------------------------------------------------------------
// High Scores — 
// ------------------------------------------------------------
// Default scores (shown if no scores in localStorage)
const defaultScores = [
  { player: "Ava", moves: 22, time: 58, date: "2026-01-10" },
  { player: "Noah", moves: 24, time: 63, date: "2026-01-09" },
  { player: "Mia", moves: 26, time: 71, date: "2026-01-08" },
  { player: "Liam", moves: 27, time: 75, date: "2026-01-07" },
  { player: "Zoe", moves: 29, time: 82, date: "2026-01-06" },
  { player: "Ethan", moves: 30, time: 88, date: "2026-01-06" },
  { player: "Ivy", moves: 31, time: 90, date: "2026-01-05" },
  { player: "Sam", moves: 33, time: 95, date: "2026-01-05" },
  { player: "Kai", moves: 34, time: 101, date: "2026-01-04" },
  { player: "Emma", moves: 35, time: 104, date: "2026-01-03" }
];

// Populate the table when page loads
document.addEventListener('DOMContentLoaded', () => {
  populateScoresTable();
  
  // Add a button to clear scores (optional - for testing)
  addClearButton();
});

// Populate the scores table dynamically
function populateScoresTable() {
  const tbody = document.getElementById('scores-body');
  
  // Get scores from localStorage, or use default scores
  let scores = JSON.parse(localStorage.getItem('memoryMatchScores'));
  
  // If no scores in localStorage, use default scores
  if (!scores || scores.length === 0) {
    scores = defaultScores;
  }
  
  // Clear existing content
  tbody.innerHTML = '';
  
  // If still no scores, show a message
  if (scores.length === 0) {
    const row = document.createElement('tr');
    const cell = document.createElement('td');
    cell.colSpan = 5;
    cell.textContent = 'No scores yet. Play a game to set a high score!';
    cell.style.textAlign = 'center';
    cell.style.padding = '2rem';
    cell.style.color = '#666';
    row.appendChild(cell);
    tbody.appendChild(row);
    return;
  }
  
  // Create a row for each score
  scores.forEach((score, index) => {
    const row = document.createElement('tr');
    
    // Rank
    const rankCell = document.createElement('td');
    rankCell.textContent = index + 1;
    row.appendChild(rankCell);
    
    // Player
    const playerCell = document.createElement('td');
    // Add difficulty badge to player name if present
    if (score.difficulty) {
      const diffBadge = document.createElement('span');
      diffBadge.textContent = score.difficulty === 'hard' ? ' 🔥' : ' ⭐';
      diffBadge.title = score.difficulty === 'hard' ? 'Hard Mode (6×6)' : 'Easy Mode (4×4)';
      playerCell.textContent = score.player;
      playerCell.appendChild(diffBadge);
    } else {
      playerCell.textContent = score.player;
    }
    row.appendChild(playerCell);
    
    // Moves
    const movesCell = document.createElement('td');
    movesCell.textContent = score.moves;
    row.appendChild(movesCell);
    
    // Time
    const timeCell = document.createElement('td');
    timeCell.textContent = score.time;
    row.appendChild(timeCell);
    
    // Date
    const dateCell = document.createElement('td');
    dateCell.textContent = score.date;
    row.appendChild(dateCell);
    
    // Add row to table
    tbody.appendChild(row);
  });
}

// Add a clear scores button (for testing/resetting)
function addClearButton() {
  const container = document.querySelector('.container');
  
  const buttonContainer = document.createElement('div');
  buttonContainer.style.marginTop = '2rem';
  buttonContainer.style.textAlign = 'center';
  
  const clearButton = document.createElement('button');
  clearButton.textContent = 'Clear All Scores';
  clearButton.style.padding = '0.75rem 1.5rem';
  clearButton.style.backgroundColor = '#ff4444';
  clearButton.style.color = 'white';
  clearButton.style.border = 'none';
  clearButton.style.borderRadius = '6px';
  clearButton.style.cursor = 'pointer';
  clearButton.style.fontSize = '1rem';
  clearButton.style.fontWeight = '500';
  
  clearButton.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all high scores? This cannot be undone.')) {
      localStorage.removeItem('memoryMatchScores');
      populateScoresTable();
      alert('All scores have been cleared!');
    }
  });
  
  clearButton.addEventListener('mouseenter', () => {
    clearButton.style.backgroundColor = '#cc0000';
  });
  
  clearButton.addEventListener('mouseleave', () => {
    clearButton.style.backgroundColor = '#ff4444';
  });
  
  buttonContainer.appendChild(clearButton);
  container.appendChild(buttonContainer);
}