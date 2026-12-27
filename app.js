import { findSimilar, readCells } from './braille.js';

const EMPTY = '000000';
const VOICE_KEY = 'bresso-voice';

const kanaOutput = document.getElementById('kana');
const message = document.getElementById('message');
const voiceDialog = document.getElementById('voice');
const dotButtons = [...document.querySelectorAll('.dot')];

const isPressed = (button) => button.getAttribute('aria-pressed') === 'true';
const setPressed = (button, pressed) => button.setAttribute('aria-pressed', String(pressed));
const currentCell = () => dotButtons.map((button) => (isPressed(button) ? '1' : '0')).join('');

/** 「次へ」で確定したマス */
let cells = [];
/** 'app' は合成音声、'reader' はVoiceOverやTalkBackで伝える */
let voice = loadVoice();
let messageTimer;

function loadVoice() {
  try {
    return localStorage.getItem(VOICE_KEY);
  } catch {
    return null;
  }
}

function saveVoice(value) {
  try {
    localStorage.setItem(VOICE_KEY, value);
  } catch {
    // 保存できない環境では、開くたびに選んでもらう
  }
}

/** 結果を画面に出し、選ばれた方法の音声で伝える。 */
function announce(text) {
  clearTimeout(messageTimer);
  if (voice === 'reader') {
    // 同じ言葉が続いても読み上げられるよう、いったん空にする
    message.textContent = '';
    messageTimer = setTimeout(() => {
      message.textContent = text;
    }, 50);
    return;
  }
  message.textContent = text;
  speak(text);
}

function speak(text) {
  if (!('speechSynthesis' in window)) {
    message.textContent = `${text}(このブラウザでは音声を出せません)`;
    return;
  }
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ja-JP';
  utterance.addEventListener('error', ({ error }) => {
    // 次の音声に切り替えたときの中断は、失敗ではない
    if (error !== 'canceled' && error !== 'interrupted') {
      message.textContent = `${text}(音声を出せませんでした)`;
    }
  });
  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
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
  // 読み上げ機能はボタンの状態を自分で伝えるので、合成音声のときだけ返事をする
  if (voice === 'app') {
    speak(button.dataset.dot + (isPressed(button) ? '' : '、なし'));
  }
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

function applyVoice() {
  message.setAttribute('aria-live', voice === 'reader' ? 'assertive' : 'off');
}

for (const button of dotButtons) {
  button.addEventListener('click', () => toggleDot(button));
}
document.getElementById('next').addEventListener('click', next);
document.getElementById('erase').addEventListener('click', erase);
document.getElementById('similar').addEventListener('click', similar);
document.getElementById('restart').addEventListener('click', restart);
document.getElementById('open-voice').addEventListener('click', () => voiceDialog.showModal());

for (const button of voiceDialog.querySelectorAll('button')) {
  button.addEventListener('click', () => {
    voice = button.value;
    saveVoice(voice);
    applyVoice();
    voiceDialog.close();
    announce('点を押して、次へを押すと、読みを答えます');
  });
}
voiceDialog.addEventListener('close', () => {
  // 選ばずに閉じたら、今回だけ合成音声にする
  voice ??= 'app';
});

document.addEventListener('keydown', (event) => {
  if (voiceDialog.open || event.ctrlKey || event.metaKey || event.altKey) {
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

applyVoice();
if (!voice) {
  voiceDialog.showModal();
}
