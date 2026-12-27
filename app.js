import { findSimilar, readCells } from './braille.js';

const EMPTY = '000000';

const kanaOutput = document.getElementById('kana');
const message = document.getElementById('message');
const dotButtons = [...document.querySelectorAll('.dot')];

const isPressed = (button) => button.getAttribute('aria-pressed') === 'true';
const setPressed = (button, pressed) => button.setAttribute('aria-pressed', String(pressed));
const currentCell = () => dotButtons.map((button) => (isPressed(button) ? '1' : '0')).join('');

/** 「次へ」で確定したマス */
let cells = [];
let messageTimer;

/** 結果を画面に出す。VoiceOverやTalkBackは、この欄の変化を読み上げる。 */
function announce(text) {
  clearTimeout(messageTimer);
  // 同じ言葉が続いても読み上げられるよう、いったん空にする
  message.textContent = '';
  messageTimer = setTimeout(() => {
    message.textContent = text;
  }, 50);
}

/** 確定したマスと入力中のマスを、続けて表示する。 */
function render() {
  const cell = currentCell();
  const text = readCells(cell === EMPTY ? cells : [...cells, cell])
    .map((token) => token.text)
    .join('');
  kanaOutput.textContent = [...text].slice(-6).join('');
  kanaOutput.classList.toggle('long', text.length > 2);
}

function clearDots() {
  dotButtons.forEach((button) => setPressed(button, false));
}

function toggleDot(button) {
  setPressed(button, !isPressed(button));
  render();
}

function next() {
  const cell = currentCell();
  if (cell === EMPTY) {
    const soFar = readCells(cells).map((token) => token.say.split('。')[0]);
    announce(soFar.length ? `点が入力されていません。ここまでは、${soFar.join('、')}` : '点が入力されていません');
    return;
  }
  cells.push(cell);
  clearDots();
  render();
  announce(readCells(cells).at(-1).say);
}

function erase() {
  if (currentCell() !== EMPTY) {
    clearDots();
    render();
    announce('点を消しました');
    return;
  }
  if (!cells.length) {
    announce('消すものがありません');
    return;
  }
  cells.pop();
  render();
  announce('1マス戻しました');
}

function restart() {
  cells = [];
  clearDots();
  render();
  announce('最初から入力できます');
}

function similar() {
  const cell = currentCell() === EMPTY ? cells.at(-1) : currentCell();
  if (!cell) {
    announce('先に点を入力してください');
    return;
  }
  const guides = findSimilar(cell);
  announce(guides.length ? `似た字。${guides.join('。')}` : '似た字はありません');
}

for (const button of dotButtons) {
  button.addEventListener('click', () => toggleDot(button));
}
document.getElementById('next').addEventListener('click', next);
document.getElementById('erase').addEventListener('click', erase);
document.getElementById('similar').addEventListener('click', similar);
document.getElementById('restart').addEventListener('click', restart);

document.addEventListener('keydown', (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) {
    return;
  }
  if (/^[1-6]$/.test(event.key)) {
    toggleDot(dotButtons[event.key - 1]);
  } else if (event.key === 'Backspace') {
    event.preventDefault();
    erase();
  } else if (event.key === 'Enter' && event.target === document.body) {
    next();
  }
});
