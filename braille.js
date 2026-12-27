/**
 * 点字辞書。
 * dots は1の点から6の点までを順に並べ、出ている点を1で表す。
 * sound は sounds/ にある音声ファイルの名前。記号類には音声がない。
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

/**
 * 点字を読む。
 * @param {boolean[]} dots 1の点から6の点まで
 * @return 一致した点字。なければ null
 */
export function readBraille(dots) {
  const key = dots.map((dot) => (dot ? '1' : '0')).join('');
  return BRAILLES.find((braille) => braille.dots === key) ?? null;
}
