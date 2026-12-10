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

const boardEl = document.getElementById('board');
const movesEl = document.getElementById('moves');
const pairsEl = document.getElementById('pairs');
const restartBtn = document.getElementById('restart');

const state = {
  first: null,
  second: null,
  locked: false,
  moves: 0,
  pairs: 0,
};

// Baraja de Fisher-Yates
function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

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
  Object.assign(state, { first: null, second: null, locked: false, moves: 0, pairs: 0 });
  updateStats();
  const deck = shuffle([...SYMBOLS, ...SYMBOLS]);
  boardEl.replaceChildren(...deck.map(createCard));
}

function flipCard(card) {
  if (state.locked || card === state.first || card.classList.contains('is-matched')) return;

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
    return;
  }

  state.locked = true;
  setTimeout(() => {
    first.classList.remove('is-flipped');
    second.classList.remove('is-flipped');
    resetTurn();
  }, MISMATCH_DELAY);
}

restartBtn.addEventListener('click', newGame);
newGame();
