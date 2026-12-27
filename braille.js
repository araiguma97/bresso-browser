/**
 * 点字辞書。
 * dots は1の点から6の点までを順に並べ、出ている点を1で表す。
 * sound は sounds/ にある録音の名前。今の画面では合成音声を使うため、読み込まない。
 */
export const BRAILLES = [
  { dots: '100000', kana: 'あ', sound: 'a' },
  { dots: '110000', kana: 'い', sound: 'i' },
  { dots: '100100', kana: 'う', sound: 'u' },
  { dots: '110100', kana: 'え', sound: 'e' },
  { dots: '010100', kana: 'お', sound: 'o' },
  { dots: '100001', kana: 'か', sound: 'ka' },
  { dots: '110001', kana: 'き', sound: 'ki' },
  { dots: '100101', kana: 'く', sound: 'ku' },
  { dots: '110101', kana: 'け', sound: 'ke' },
  { dots: '010101', kana: 'こ', sound: 'ko' },
  { dots: '100011', kana: 'さ', sound: 'sa' },
  { dots: '110011', kana: 'し', sound: 'si' },
  { dots: '100111', kana: 'す', sound: 'su' },
  { dots: '110111', kana: 'せ', sound: 'se' },
  { dots: '010111', kana: 'そ', sound: 'so' },
  { dots: '101010', kana: 'た', sound: 'ta' },
  { dots: '111010', kana: 'ち', sound: 'ti' },
  { dots: '101110', kana: 'つ', sound: 'tu' },
  { dots: '111110', kana: 'て', sound: 'te' },
  { dots: '011110', kana: 'と', sound: 'to' },
  { dots: '101000', kana: 'な', sound: 'na' },
  { dots: '111000', kana: 'に', sound: 'ni' },
  { dots: '101100', kana: 'ぬ', sound: 'nu' },
  { dots: '111100', kana: 'ね', sound: 'ne' },
  { dots: '011100', kana: 'の', sound: 'no' },
  { dots: '101001', kana: 'は', sound: 'ha' },
  { dots: '111001', kana: 'ひ', sound: 'hi' },
  { dots: '101101', kana: 'ふ', sound: 'hu' },
  { dots: '111101', kana: 'へ', sound: 'he' },
  { dots: '011101', kana: 'ほ', sound: 'ho' },
  { dots: '101011', kana: 'ま', sound: 'ma' },
  { dots: '111011', kana: 'み', sound: 'mi' },
  { dots: '101111', kana: 'む', sound: 'mu' },
  { dots: '111111', kana: 'め', sound: 'me' },
  { dots: '011111', kana: 'も', sound: 'mo' },
  { dots: '001100', kana: 'や', sound: 'ya' },
  { dots: '001101', kana: 'ゆ', sound: 'yu' },
  { dots: '001110', kana: 'よ', sound: 'yo' },
  { dots: '100010', kana: 'ら', sound: 'ra' },
  { dots: '110010', kana: 'り', sound: 'ri' },
  { dots: '100110', kana: 'る', sound: 'ru' },
  { dots: '110110', kana: 'れ', sound: 're' },
  { dots: '010110', kana: 'ろ', sound: 'ro' },
  { dots: '001000', kana: 'わ', sound: 'wa' },
  { dots: '001010', kana: 'を', sound: 'wo' },
  { dots: '001011', kana: 'ん', sound: 'n' },
  { dots: '010000', kana: 'っ', sound: 'tu' },
  { dots: '010010', kana: 'ー', sound: null },
  { dots: '000011', kana: '、', sound: null },
  { dots: '010011', kana: '。', sound: null },
  { dots: '010001', kana: '？', sound: null },
  { dots: '011010', kana: '！', sound: null },
  { dots: '000010', kana: '゛', sound: null },
  { dots: '000001', kana: '゜', sound: null },
  { dots: '000100', kana: '拗音符', sound: null },
];

/** 複数の役割を持つ形や、かな以外の形の読み上げ方 */
const SIGNS = {
  '010010': { text: 'ー', say: '長音符。のばす音' },
  '000011': { text: '、', say: '読点。アルファベットの前なら外字符' },
  '010011': { text: '。', say: '句点' },
  '010001': { text: '？', say: '疑問符' },
  '011010': { text: '！', say: '感嘆符' },
  '001001': { text: '-', say: 'つなぎ符。またはかぎかっこ' },
  '011011': { text: '( )', say: 'かっこ' },
  '011001': { text: '“', say: '外国語引用符の始まり' },
};

const NUMBER_SIGN = '001111';

const DIGITS = {
  '100000': '1',
  '110000': '2',
  '100100': '3',
  '100110': '4',
  '100010': '5',
  '110100': '6',
  '110110': '7',
  '110010': '8',
  '010100': '9',
  '010110': '0',
};

/** 数字の途中だけで使う符号 */
const NUMBER_MARKS = {
  '010000': { text: '.', say: '小数点' },
  '001000': { text: ',', say: '位取り点' },
};

const pairs = (from, to) => [...from].map((kana, i) => [kana, to[i]]);

/** 「か」から「きゃ」のように、拗音になる組を作る */
const contracted = (rows) =>
  rows.flatMap(([from, head]) => [...from].map((kana, i) => [kana, head + 'ゃゅょ'[i]]));

/** 次のマスと合わせて1文字になる符号 */
const PREFIXES = {
  '000010': {
    text: '゛',
    name: '濁音符',
    table: new Map(pairs('かきくけこさしすせそたちつてとはひふへほう', 'がぎぐげござじずぜぞだぢづでどばびぶべぼゔ')),
  },
  '000001': { text: '゜', name: '半濁音符', table: new Map(pairs('はひふへほ', 'ぱぴぷぺぽ')) },
  '000100': {
    text: '拗',
    name: '拗音符',
    table: new Map(
      contracted([
        ['かくこ', 'き'],
        ['さすそ', 'し'],
        ['たつと', 'ち'],
        ['なぬの', 'に'],
        ['はふほ', 'ひ'],
        ['まむも', 'み'],
        ['らるろ', 'り'],
      ]),
    ),
  },
  '000110': {
    text: '拗゛',
    name: '拗濁音符',
    table: new Map(
      contracted([
        ['かくこ', 'ぎ'],
        ['さすそ', 'じ'],
        ['たつと', 'ぢ'],
        ['はふほ', 'び'],
      ]),
    ),
  },
  '000101': { text: '拗゜', name: '拗半濁音符', table: new Map(contracted([['はふほ', 'ぴ']])) },
};

const KANA = new Map(BRAILLES.filter((b) => b.sound).map((b) => [b.dots, b.kana]));

/** 同じ音の字と聞き分けられる、かなの読み上げ方 */
function sayKana(kana) {
  if (kana === 'っ') return '小さい、ツ';
  if (kana === 'を') return 'わ行の、オ';
  // 「は」が「わ」と読まれないよう、カタカナにする
  const katakana = kana.replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));
  return /^[ぢづ]/.test(kana) ? `た行の、${katakana}` : katakana;
}

/** 1マスだけで見たときの名前。登録がなければ null */
function nameOf(cell) {
  if (KANA.has(cell)) return sayKana(KANA.get(cell));
  if (SIGNS[cell]) return SIGNS[cell].say;
  if (PREFIXES[cell]) return PREFIXES[cell].name;
  return cell === NUMBER_SIGN ? '数符' : null;
}

function readSingle(cell) {
  if (KANA.has(cell)) {
    const kana = KANA.get(cell);
    const digit = DIGITS[cell];
    return { text: kana, say: sayKana(kana) + (digit ? `。数符の後なら${digit}` : '') };
  }
  return SIGNS[cell] ?? { text: '□', say: '登録のない形です' };
}

/**
 * 点字の並びを読む。
 * @param {string[]} cells 1マスを '100001' のように表した文字列の並び
 * @return {{text: string, say: string}[]} 表示する文字と読み上げる言葉。2マスで1文字の字は1つにまとめる
 */
export function readCells(cells) {
  const tokens = [];
  let inNumber = false;

  for (let i = 0; i < cells.length; i++) {
    const cell = cells[i];

    if (inNumber) {
      if (DIGITS[cell]) {
        tokens.push({ text: DIGITS[cell], say: DIGITS[cell] });
        continue;
      }
      if (NUMBER_MARKS[cell]) {
        tokens.push(NUMBER_MARKS[cell]);
        continue;
      }
      inNumber = false;
    }

    if (cell === NUMBER_SIGN) {
      inNumber = true;
      tokens.push({ text: '#', say: '数符。次のマスから数字で読みます' });
      continue;
    }

    const prefix = PREFIXES[cell];
    if (!prefix) {
      tokens.push(readSingle(cell));
      continue;
    }
    if (i + 1 === cells.length) {
      tokens.push({ text: prefix.text, say: `${prefix.name}。次のマスと合わせて読みます` });
      continue;
    }
    const next = cells[++i];
    const kana = prefix.table.get(KANA.get(next));
    tokens.push(
      kana
        ? { text: kana, say: sayKana(kana) }
        : { text: '□', say: `${prefix.name}と、${nameOf(next) ?? '登録のない形'}の組み合わせは、登録がありません` },
    );
  }
  return tokens;
}

/**
 * 触り間違えやすい字を探す。左右が逆の字を先に、続けて1点だけ違う字を返す。
 * @param {string} cell
 * @return {string[]} 「1の点がなければ、ア」のような案内
 */
export function findSimilar(cell) {
  const guides = [];
  const mirrored = cell.slice(3) + cell.slice(0, 3);
  if (mirrored !== cell && nameOf(mirrored)) {
    guides.push(`左右が逆なら、${nameOf(mirrored)}`);
  }
  for (let i = 0; i < 6; i++) {
    const raised = cell[i] === '1';
    const name = nameOf(cell.slice(0, i) + (raised ? '0' : '1') + cell.slice(i + 1));
    if (name) {
      guides.push(`${i + 1}の点が${raised ? 'なければ' : 'あれば'}、${name}`);
    }
  }
  return guides;
}
