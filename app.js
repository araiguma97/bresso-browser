import { readBraille } from './braille.js';

const kanaOutput = document.getElementById('kana');
const dotButtons = [...document.querySelectorAll('.dot')];
const sounds = new Map();

const isPressed = (button) => button.getAttribute('aria-pressed') === 'true';
const setPressed = (button, pressed) => button.setAttribute('aria-pressed', String(pressed));

let braille = null;

/** 音声を取得する。一度読み込んだ音声は使い回す。 */
function getSound(name) {
  if (!sounds.has(name)) {
    const audio = new Audio(`sounds/${name}.wav`);
    audio.preload = 'auto';
    sounds.set(name, audio);
  }
  return sounds.get(name);
}

/** 入力された点を点字として読み、文字の表示を更新する。 */
function update() {
  braille = readBraille(dotButtons.map(isPressed));
  const kana = braille?.kana ?? '';
  kanaOutput.textContent = kana;
  kanaOutput.classList.toggle('long', kana.length > 1);

  // Speakを押したときにすぐ鳴るよう、先に読み込んでおく
  if (braille?.sound) {
    getSound(braille.sound);
  }
}

for (const button of dotButtons) {
  button.addEventListener('click', () => {
    setPressed(button, !isPressed(button));
    update();
  });
}

document.getElementById('clear').addEventListener('click', () => {
  dotButtons.forEach((button) => setPressed(button, false));
  update();
});

document.getElementById('speak').addEventListener('click', () => {
  if (!braille?.sound) {
    return;
  }
  const name = braille.sound;
  const audio = getSound(name);
  audio.currentTime = 0;
  audio.play().catch((error) => {
    // 読み込みに失敗した音声は、次に押したときに読み込み直す
    if (error.name !== 'AbortError') {
      sounds.delete(name);
      console.error('音声を再生できませんでした', error);
    }
  });
});
