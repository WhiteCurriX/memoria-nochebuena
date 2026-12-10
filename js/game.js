'use strict';

// Las 8 parejas del juego
const SYMBOLS = [
  { id: 'arbol', emoji: '🎄', name: 'árbol de Navidad' },
  { id: 'regalo', emoji: '🎁', name: 'regalo' },
  { id: 'muneco', emoji: '⛄', name: 'muñeco de nieve' },
  { id: 'reno', emoji: '🦌', name: 'reno' },
  { id: 'campana', emoji: '🔔', name: 'campana' },
  { id: 'estrella', emoji: '⭐', name: 'estrella' },
  { id: 'galleta', emoji: '🍪', name: 'galleta de jengibre' },
  { id: 'calcetin', emoji: '🧦', name: 'calcetín' },
];

const TOTAL_PAIRS = SYMBOLS.length;
const MISMATCH_DELAY = 1000;
const BEST_KEY = 'memoria-nochebuena-best';

const boardEl = document.getElementById('board');
const movesEl = document.getElementById('moves');
const pairsEl = document.getElementById('pairs');
const timeEl = document.getElementById('time');
const bestEl = document.getElementById('best');
const restartBtn = document.getElementById('restart');
const winDialog = document.getElementById('win');
const winText = document.getElementById('win-text');
const playAgainBtn = document.getElementById('play-again');

const state = {
  first: null,
  second: null,
  locked: false,
  moves: 0,
  pairs: 0,
  seconds: 0,
  timerId: null,
};

// Baraja de Fisher-Yates
function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

function formatTime(totalSeconds) {
  const min = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const sec = String(totalSeconds % 60).padStart(2, '0');
  return `${min}:${sec}`;
}

/* ---------- Temporizador ---------- */
function startTimer() {
  if (state.timerId) return;
  state.timerId = setInterval(() => {
    state.seconds++;
    timeEl.textContent = formatTime(state.seconds);
  }, 1000);
}

function stopTimer() {
  clearInterval(state.timerId);
  state.timerId = null;
}

/* ---------- Mejor partida (guardada en el navegador) ---------- */
function loadBest() {
  try {
    return JSON.parse(localStorage.getItem(BEST_KEY));
  } catch {
    return null;
  }
}

function saveBest(result) {
  try {
    localStorage.setItem(BEST_KEY, JSON.stringify(result));
  } catch {
    /* Si el navegador no deja guardar, simplemente no se guarda */
  }
}

function renderBest() {
  const best = loadBest();
  bestEl.textContent = best ? `${best.moves} movimientos · ${formatTime(best.seconds)}` : '—';
}

function isBetter(result, best) {
  if (!best) return true;
  if (result.moves !== best.moves) return result.moves < best.moves;
  return result.seconds < best.seconds;
}

/* ---------- Cartas ---------- */
function createCard(symbol, index) {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'card';
  card.dataset.id = symbol.id;
  card.dataset.pos = index + 1;
  card.style.setProperty('--i', index);
  card.innerHTML = `
    <span class="card__inner">
      <span class="card__face card__face--back" aria-hidden="true"></span>
      <span class="card__face card__face--front" aria-hidden="true">${symbol.emoji}</span>
    </span>`;
  card.addEventListener('click', () => flipCard(card));
  return card;
}

function updateStats() {
  movesEl.textContent = state.moves;
  pairsEl.textContent = state.pairs;
}

function resetTurn() {
  state.first = null;
  state.second = null;
  state.locked = false;
}

function newGame() {
  stopTimer();
  Object.assign(state, { first: null, second: null, locked: false, moves: 0, pairs: 0, seconds: 0 });
  updateStats();
  timeEl.textContent = '00:00';
  const deck = shuffle([...SYMBOLS, ...SYMBOLS]);
  boardEl.replaceChildren(...deck.map(createCard));
}

function flipCard(card) {
  if (state.locked || card === state.first || card.classList.contains('is-matched')) return;

  startTimer();
  card.classList.add('is-flipped');

  if (!state.first) {
    state.first = card;
    return;
  }

  state.second = card;
  state.moves++;
  updateStats();
  checkPair();
}

function checkPair() {
  const { first, second } = state;

  if (first.dataset.id === second.dataset.id) {
    first.classList.add('is-matched');
    second.classList.add('is-matched');
    state.pairs++;
    updateStats();
    resetTurn();
    if (state.pairs === TOTAL_PAIRS) endGame();
    return;
  }

  state.locked = true;
  first.classList.add('is-wrong');
  second.classList.add('is-wrong');

  setTimeout(() => {
    first.classList.remove('is-flipped', 'is-wrong');
    second.classList.remove('is-flipped', 'is-wrong');
    resetTurn();
  }, MISMATCH_DELAY);
}

/* ---------- Fin de partida ---------- */
function endGame() {
  stopTimer();
  const result = { moves: state.moves, seconds: state.seconds };
  const record = isBetter(result, loadBest());
  if (record) saveBest(result);
  renderBest();

  winText.textContent =
    `Has encontrado las ${TOTAL_PAIRS} parejas en ${result.moves} movimientos ` +
    `y ${formatTime(result.seconds)}.` + (record ? ' ¡Nuevo récord!' : '');

  // Pequeña pausa para que se vea la animación de la última pareja
  setTimeout(() => winDialog.showModal(), 900);
}

restartBtn.addEventListener('click', newGame);
playAgainBtn.addEventListener('click', () => {
  winDialog.close();
  newGame();
});

renderBest();
newGame();
