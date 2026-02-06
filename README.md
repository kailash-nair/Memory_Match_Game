# Memory Match Game

A two-page memory card matching game built for **CSCI3230U Web App Development** (Labs 01–03).

## Features

### Game Page (`memory_match.html`)
- **Dynamic game board** — cards are generated and shuffled via JavaScript (not hardcoded)
- **Two difficulty modes** — Easy (4x4, 8 pairs) and Hard (6x6, 18 pairs)
- **Card flip animations** — 3D CSS rotateY animation on flip, shake animation on mismatch
- **Game status panel** — live tracking of moves, matches, elapsed time, current streak, and best streak
- **Win detection** — displays a completion message with total moves and time
- **New Game** — shuffles and deals a fresh board, resets all stats
- **Reset (Same Board)** — flips all cards face-down without re-shuffling, resets stats

### High Scores Page (`high_scores.html`)
- **Dynamic scores table** — built from JavaScript on page load
- **localStorage persistence** — scores are saved across browser sessions
- **Player name entry** — prompted on game completion to record a score
- **Default sample data** — 10 pre-populated scores shown when no saved data exists
- **Clear All Scores** — button to wipe saved scores and restore defaults

### Styling
- **Bulma CSS** — used for the shared navigation bar and general layout
- **Custom CSS** (`memory_match.css`) — game-specific styling for the board, cards, and status panel
- **Responsive design** — breakpoints at 1200px, 1024px, 768px, and 480px for desktop through mobile
- **Visual card states** — distinct styles for `.card`, `.flipped`, `.matched`, and `.wrong`

---

## Directory Structure

```
Memory_Match_Game/
├─ README.md
└─ src/
   ├─ pages/
   │  ├─ memory_match.html
   │  └─ high_scores.html
   ├─ css/
   │  └─ memory_match.css
   └─ js/
      ├─ memory_match.js
      └─ high_scores.js
```

---

## How to Run

Open the game page directly in your browser:

```
src/pages/memory_match.html
```

Navigate to the high scores page via the navbar or directly:

```
src/pages/high_scores.html
```

Both pages load styles from `../css/memory_match.css` and their respective scripts from `../js/`.

---

## Technologies

- **HTML5** — semantic page structure
- **CSS3** — Grid layout, keyframe animations, responsive media queries
- **JavaScript (ES6)** — DOM manipulation, event handling, localStorage API
- **Bulma v0.9.4** — CSS framework (CDN)
