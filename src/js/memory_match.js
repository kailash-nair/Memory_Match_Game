// ------------------------------------------------------------
// Memory Match — 
// ------------------------------------------------------------
// Game state
let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let timeElapsed = 0;
let timerInterval = null;
let isProcessing = false;
let currentBoard = [];
let currentStreak = 0;
let bestStreak = 0;
let difficulty = 'easy'; // 'easy' (4x4) or 'hard' (6x6)

// Card faces (emojis) - expanded for harder difficulty
const cardFaces = ['🍎', '🍌', '🍇', '🍉', '🍒', '🥝', '🍍', '🍑', '🍓', '🥭', '🍊', '🍋', '🫐', '🍈', '🥥', '🍐', '🥑', '🍅'];

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
  addDifficultySelector();
  initGame();
  
  // Button event listeners
  document.getElementById('btn-new-game').addEventListener('click', newGame);
  document.getElementById('btn-reset').addEventListener('click', resetGame);
});

// Add difficulty selector to the page
function addDifficultySelector() {
  const sidebar = document.querySelector('.sidebar');
  
  // Create difficulty selector container
  const difficultyContainer = document.createElement('div');
  difficultyContainer.className = 'difficulty-selector';
  difficultyContainer.style.backgroundColor = 'white';
  difficultyContainer.style.padding = '1.5rem';
  difficultyContainer.style.borderRadius = '8px';
  difficultyContainer.style.border = '1px solid #e0e0e0';
  difficultyContainer.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
  
  const title = document.createElement('h3');
  title.textContent = 'Difficulty';
  title.style.fontSize = '1.25rem';
  title.style.fontWeight = '600';
  title.style.marginBottom = '1rem';
  title.style.color = '#333';
  difficultyContainer.appendChild(title);
  
  // Easy button
  const easyButton = document.createElement('button');
  easyButton.textContent = '4×4 Easy';
  easyButton.id = 'btn-easy';
  easyButton.className = 'difficulty-btn active';
  easyButton.style.width = '100%';
  easyButton.style.marginBottom = '0.5rem';
  easyButton.addEventListener('click', () => setDifficulty('easy'));
  difficultyContainer.appendChild(easyButton);
  
  // Hard button
  const hardButton = document.createElement('button');
  hardButton.textContent = '6×6 Hard';
  hardButton.id = 'btn-hard';
  hardButton.className = 'difficulty-btn';
  hardButton.style.width = '100%';
  hardButton.addEventListener('click', () => setDifficulty('hard'));
  difficultyContainer.appendChild(hardButton);
  
  // Insert before status panel
  const statusPanel = document.getElementById('status-panel');
  sidebar.insertBefore(difficultyContainer, statusPanel);
  
  // Add streak counter to status panel
  const statusPanel2 = document.getElementById('status-panel');
  const streakP = document.createElement('p');
  streakP.innerHTML = '<strong>Current Streak:</strong> <span id="current-streak">0</span>';
  statusPanel2.appendChild(streakP);
  
  const bestStreakP = document.createElement('p');
  bestStreakP.innerHTML = '<strong>Best Streak:</strong> <span id="best-streak">0</span>';
  bestStreakP.style.marginBottom = '0';
  statusPanel2.appendChild(bestStreakP);
}

// Set difficulty level
function setDifficulty(level) {
  difficulty = level;
  
  // Update button styles
  document.getElementById('btn-easy').classList.toggle('active', level === 'easy');
  document.getElementById('btn-hard').classList.toggle('active', level === 'hard');
  
  // Start new game with new difficulty
  newGame();
}

// Initialize a new game
function initGame() {
  createBoard();
  renderBoard();
  resetStats();
}

// Create the card array based on difficulty
function createBoard() {
  currentBoard = [];
  
  const pairsNeeded = difficulty === 'easy' ? 8 : 18; // 4x4=16 cards (8 pairs), 6x6=36 cards (18 pairs)
  const facesToUse = cardFaces.slice(0, pairsNeeded);
  
  // Create pairs
  facesToUse.forEach(face => {
    currentBoard.push({ face, matched: false });
    currentBoard.push({ face, matched: false });
  });
  
  // Shuffle the cards
  shuffleArray(currentBoard);
}

// Shuffle array using Fisher-Yates algorithm
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// Render the board to the DOM
function renderBoard() {
  const boardElement = document.getElementById('board');
  boardElement.innerHTML = '';
  
  // Set grid columns based on difficulty
  if (difficulty === 'easy') {
    boardElement.style.gridTemplateColumns = 'repeat(4, 1fr)';
  } else {
    boardElement.style.gridTemplateColumns = 'repeat(6, 1fr)';
  }
  
  currentBoard.forEach((cardData, index) => {
    const cardElement = document.createElement('div');
    cardElement.className = 'card';
    cardElement.dataset.index = index;
    
    const cardFace = document.createElement('div');
    cardFace.className = 'card-face';
    cardFace.textContent = '';
    
    cardElement.appendChild(cardFace);
    cardElement.addEventListener('click', () => handleCardClick(index));
    
    boardElement.appendChild(cardElement);
  });
  
  // Update total pairs display
  const totalPairs = difficulty === 'easy' ? 8 : 18;
  document.getElementById('total-pairs').textContent = totalPairs;
}

// Handle card click
function handleCardClick(index) {
  // Ignore clicks if processing or card already flipped/matched
  if (isProcessing) return;
  if (currentBoard[index].matched) return;
  if (flippedCards.includes(index)) return;
  
  // Start timer on first click
  if (moves === 0 && timeElapsed === 0) {
    startTimer();
  }
  
  // Flip the card
  flipCard(index);
  flippedCards.push(index);
  
  // Check if two cards are flipped
  if (flippedCards.length === 2) {
    isProcessing = true;
    moves++;
    updateMoves();
    
    setTimeout(() => {
      checkMatch();
    }, 600);
  }
}

// Flip a card visually with animation
function flipCard(index) {
  const cardElements = document.querySelectorAll('.card');
  const cardElement = cardElements[index];
  const cardFace = cardElement.querySelector('.card-face');
  
  cardElement.classList.add('flipped');
  
  // Delay showing the emoji for flip animation effect
  setTimeout(() => {
    cardFace.textContent = currentBoard[index].face;
  }, 150);
}

// Check if two flipped cards match
function checkMatch() {
  const [index1, index2] = flippedCards;
  const card1 = currentBoard[index1];
  const card2 = currentBoard[index2];
  
  const cardElements = document.querySelectorAll('.card');
  
  if (card1.face === card2.face) {
    // Match!
    card1.matched = true;
    card2.matched = true;
    
    cardElements[index1].classList.add('matched');
    cardElements[index2].classList.add('matched');
    
    matchedPairs++;
    currentStreak++;
    
    // Update best streak
    if (currentStreak > bestStreak) {
      bestStreak = currentStreak;
      updateBestStreak();
    }
    
    updateMatches();
    updateCurrentStreak();
    
    flippedCards = [];
    isProcessing = false;
    
    // Check for win
    const totalPairs = difficulty === 'easy' ? 8 : 18;
    if (matchedPairs === totalPairs) {
      endGame();
    }
  } else {
    // No match - reset streak
    currentStreak = 0;
    updateCurrentStreak();
    
    // Show wrong state briefly
    cardElements[index1].classList.add('wrong');
    cardElements[index2].classList.add('wrong');
    
    setTimeout(() => {
      // Flip cards back
      cardElements[index1].classList.remove('flipped', 'wrong');
      cardElements[index2].classList.remove('flipped', 'wrong');
      cardElements[index1].querySelector('.card-face').textContent = '';
      cardElements[index2].querySelector('.card-face').textContent = '';
      
      flippedCards = [];
      isProcessing = false;
    }, 1000);
  }
}

// Start the timer
function startTimer() {
  timerInterval = setInterval(() => {
    timeElapsed++;
    updateTime();
  }, 1000);
}

// Stop the timer
function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

// Update moves display
function updateMoves() {
  document.getElementById('moves').textContent = moves;
}

// Update matches display
function updateMatches() {
  document.getElementById('matches').textContent = matchedPairs;
}

// Update time display
function updateTime() {
  document.getElementById('time').textContent = timeElapsed;
}

// Update current streak display
function updateCurrentStreak() {
  document.getElementById('current-streak').textContent = currentStreak;
}

// Update best streak display
function updateBestStreak() {
  document.getElementById('best-streak').textContent = bestStreak;
}

// Reset statistics
function resetStats() {
  moves = 0;
  matchedPairs = 0;
  timeElapsed = 0;
  flippedCards = [];
  isProcessing = false;
  currentStreak = 0;
  // Don't reset bestStreak - it persists across games
  
  updateMoves();
  updateMatches();
  updateTime();
  updateCurrentStreak();
  updateBestStreak();
  
  document.getElementById('message').textContent = '';
  stopTimer();
}

// End the game
function endGame() {
  stopTimer();
  
  const difficultyText = difficulty === 'easy' ? 'Easy (4×4)' : 'Hard (6×6)';
  const message = `You won! ${moves} moves, ${timeElapsed} seconds. Best streak: ${bestStreak}`;
  document.getElementById('message').textContent = message;
  
  // Prompt for player name and save score
  setTimeout(() => {
    saveScore();
  }, 500);
}

// Save score to localStorage
function saveScore() {
  const playerName = prompt('Congratulations! Enter your name for the high scores:');
  
  if (playerName && playerName.trim() !== '') {
    // Get existing scores from localStorage
    let scores = JSON.parse(localStorage.getItem('memoryMatchScores')) || [];
    
    // Create new score entry
    const newScore = {
      player: playerName.trim(),
      moves: moves,
      time: timeElapsed,
      difficulty: difficulty,
      bestStreak: bestStreak,
      date: new Date().toISOString().split('T')[0] // YYYY-MM-DD format
    };
    
    // Add new score
    scores.push(newScore);
    
    // Sort scores by difficulty first, then by moves, then by time
    scores.sort((a, b) => {
      // Separate by difficulty
      if (a.difficulty !== b.difficulty) {
        return a.difficulty === 'easy' ? -1 : 1;
      }
      // Within same difficulty, sort by moves
      if (a.moves !== b.moves) {
        return a.moves - b.moves;
      }
      // If moves are equal, sort by time
      return a.time - b.time;
    });
    
    // Keep only top 20 scores (10 per difficulty)
    scores = scores.slice(0, 20);
    
    // Save back to localStorage
    localStorage.setItem('memoryMatchScores', JSON.stringify(scores));
    
    alert('Score saved! Check the High Scores page to see the leaderboard.');
  }
}

// New Game button - creates a new shuffled board
function newGame() {
  stopTimer();
  createBoard();
  renderBoard();
  resetStats();
}

// Reset button - keeps same board, resets state
function resetGame() {
  stopTimer();
  
  // Reset matched status
  currentBoard.forEach(card => {
    card.matched = false;
  });
  
  // Re-render the board
  renderBoard();
  resetStats();
}