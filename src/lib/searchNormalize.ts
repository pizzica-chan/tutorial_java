// サイト内検索と「症状から探す」（TroubleshootMap）の絞り込みで共通に使う正規化

export function stripCodeMarks(value: string): string {
  return value.replaceAll("`", "");
}

/**
 * 和文の文字（漢字、ひらがな、カタカナ、長音符、和文の句読点とかっこ）。
 * 本文は「CPU 使用率」のように和文と英数字の間を空けて書くが、検索語は「CPU使用率」と続けて打つこともある。
 * そのため、和文の隣の空白は詰めて比べる。英単語どうしの間の空白は残す。
 */
const JA_CLASS = String.raw`[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\u{3000}-\u{303f}\u{30fc}]`;
const JA_CHAR = new RegExp(JA_CLASS, "u");
// 後読み (?<=...) は Safari 16.3 以前で構文エラーになる。そのため前の和文も一致に含め、置換で $1 として残す
const SPACE_NEXT_TO_JA = new RegExp(String.raw`(${JA_CLASS})[ \t]+|[ \t]+(?=${JA_CLASS})`, "gu");
const INLINE_SPACE = /[ \t]/;

/** 検索用に正規化する。全角・半角と大文字・小文字をそろえ、コードスパンの ` と和文の隣の空白を外す */
export function normalizeForSearch(value: string): string {
  return stripCodeMarks(value).normalize("NFKC").toLowerCase().replace(SPACE_NEXT_TO_JA, "$1");
}

export type Normalized = {
  text: string;
  /** text の各文字が、元の文字列の何文字目から来たか */
  origin: number[];
};

/**
 * normalizeForSearch と同じ正規化を 1 文字ずつ行い、元の位置も返す。
 * 抜粋を切り出すときだけ使う。索引に使うと遅いので使わない。
 */
export function normalizeWithOrigin(value: string): Normalized {
  const chars: { ch: string; at: number }[] = [];
  let at = 0;
  for (const codePoint of value) {
    if (codePoint !== "`") {
      const normalized = codePoint.charCodeAt(0) < 0x80 ? codePoint.toLowerCase() : codePoint.normalize("NFKC").toLowerCase();
      for (const ch of normalized) chars.push({ ch, at });
    }
    at += codePoint.length;
  }

  let text = "";
  const origin: number[] = [];
  for (let i = 0; i < chars.length; ) {
    if (!INLINE_SPACE.test(chars[i].ch)) {
      text += chars[i].ch;
      origin.push(chars[i].at);
      i += 1;
      continue;
    }
    let j = i;
    while (j < chars.length && INLINE_SPACE.test(chars[j].ch)) j += 1;
    const touchesJa = (i > 0 && JA_CHAR.test(chars[i - 1].ch)) || (j < chars.length && JA_CHAR.test(chars[j].ch));
    if (!touchesJa) {
      for (let k = i; k < j; k += 1) {
        text += chars[k].ch;
        origin.push(chars[k].at);
      }
    }
    i = j;
  }
  return { text, origin };
}
