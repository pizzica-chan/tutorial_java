import { createContext, Fragment, useContext, useRef, type ReactNode } from "react";
import { splitByChapters } from "../data/chapterRefs";
import { splitByPlaceholders } from "../lib/codePlaceholders";
import { splitByTerms, type TermDef } from "../data/terms";
import { ChapterMark } from "./ChapterMark";
import { TermMark } from "./TermMark";

type ClaimFirst = (term: string) => boolean;

const TermSeenContext = createContext<ClaimFirst | undefined>(undefined);

/** 配下の用語は、その描画ごとの初出だけ Tab 止め（用語集リンク）にする */
export function TermHighlightScope({ children }: { children: ReactNode }) {
  const generation = useRef(0);
  const claimed = useRef(new Map<string, number>());
  generation.current += 1;
  const gen = generation.current;
  const isFirst: ClaimFirst = (term) => {
    if (claimed.current.get(term) === gen) return false;
    claimed.current.set(term, gen);
    return true;
  };
  return <TermSeenContext.Provider value={isFirst}>{children}</TermSeenContext.Provider>;
}

/** 配下で TermHighlightScope の初出判定を再利用したいコンポーネント（JavaCode など）向け */
export function useTermFirst(): ClaimFirst | undefined {
  return useContext(TermSeenContext);
}

function splitByCodeSpans(text: string): Array<{ type: "text" | "code"; value: string }> {
  const parts: Array<{ type: "text" | "code"; value: string }> = [];
  const pattern = /`([^`]+)`/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text))) {
    if (match.index > last) {
      parts.push({ type: "text", value: text.slice(last, match.index) });
    }
    parts.push({ type: "code", value: match[1] });
    last = match.index + match[0].length;
  }
  if (last < text.length) {
    parts.push({ type: "text", value: text.slice(last) });
  }
  return parts.length > 0 ? parts : [{ type: "text", value: text }];
}

type CodePiece =
  | { kind: "text"; value: string }
  | { kind: "placeholder"; value: string }
  | { kind: "term"; value: string; def: TermDef };

/** コードスパンの中身を、置き換える語・用語・それ以外に分け、空白で区切った単位ごとにまとめる */
function codeTokens(code: string, highlight: boolean): Array<string | CodePiece[]> {
  const pieces = splitByPlaceholders(code).flatMap((segment): CodePiece[] => {
    if (segment.placeholder) return [{ kind: "placeholder", value: segment.value }];
    if (!highlight) return [{ kind: "text", value: segment.value }];
    return splitByTerms(segment.value).map((part) =>
      part.type === "term"
        ? { kind: "term", value: part.value, def: part.def }
        : { kind: "text", value: part.value },
    );
  });

  // 空白は文字列のまま残し、空白の間にある部品を 1 つの配列にまとめる。
  // 空白を含む用語（docker compose logs など）は、途中で分けずに 1 つの単位に入れる
  const tokens: Array<string | CodePiece[]> = [];
  let current: CodePiece[] = [];
  const flush = () => {
    if (current.length > 0) tokens.push(current);
    current = [];
  };
  for (const piece of pieces) {
    if (piece.kind !== "text") {
      current.push(piece);
      continue;
    }
    for (const chunk of piece.value.split(/(\s+)/)) {
      if (chunk === "") continue;
      if (/^\s+$/.test(chunk)) {
        flush();
        tokens.push(chunk);
      } else {
        current.push({ kind: "text", value: chunk });
      }
    }
  }
  flush();
  return tokens;
}

export function TextWithTerms({
  text,
  highlight = true,
  linkTerms = true,
  linkChapters = true,
  keepCodeTokens = false,
}: {
  text: string;
  highlight?: boolean;
  linkTerms?: boolean;
  linkChapters?: boolean;
  /** コードスパンを空白の位置でだけ折り返す。`--format` の `-` のあとや、`サービス名` の字の間で改行しない */
  keepCodeTokens?: boolean;
}) {
  const isFirst = useContext(TermSeenContext);

  return (
    <>
      {splitByCodeSpans(text).map((span, spanIndex) => {
        if (span.type === "code" && keepCodeTokens) {
          return (
            <code key={`s-${spanIndex}`} className="code-span">
              {codeTokens(span.value, highlight).map((token, tokenIndex) =>
                typeof token === "string" ? (
                  <Fragment key={tokenIndex}>{token}</Fragment>
                ) : (
                  <span className="code-token" key={tokenIndex}>
                    {token.map((piece, pieceIndex) => {
                      if (piece.kind === "placeholder") {
                        return (
                          <span className="cheat-placeholder" key={pieceIndex}>
                            {piece.value}
                          </span>
                        );
                      }
                      if (piece.kind === "term") {
                        const toGlossary = linkTerms && (isFirst ? isFirst(piece.def.term) : true);
                        return (
                          <TermMark key={pieceIndex} def={piece.def} text={piece.value} toGlossary={toGlossary} />
                        );
                      }
                      return <Fragment key={pieceIndex}>{piece.value}</Fragment>;
                    })}
                  </span>
                ),
              )}
            </code>
          );
        }
        if (span.type === "code") {
          return (
            <code key={`s-${spanIndex}`} className="code-span">
              {splitByPlaceholders(span.value).map((segment, segmentIndex) =>
                segment.placeholder ? (
                  <span className="cheat-placeholder" key={segmentIndex}>
                    {segment.value}
                  </span>
                ) : highlight ? (
                  <MarkedText
                    key={segmentIndex}
                    text={segment.value}
                    isFirst={isFirst}
                    linkTerms={linkTerms}
                    linkChapters={false}
                  />
                ) : (
                  <Fragment key={segmentIndex}>{segment.value}</Fragment>
                ),
              )}
            </code>
          );
        }
        if (!highlight) return <span key={`s-${spanIndex}`}>{span.value}</span>;
        return (
          <MarkedText
            key={`s-${spanIndex}`}
            text={span.value}
            isFirst={isFirst}
            linkTerms={linkTerms}
            linkChapters={linkChapters}
          />
        );
      })}
    </>
  );
}

function MarkedText({
  text,
  isFirst,
  linkTerms,
  linkChapters,
}: {
  text: string;
  isFirst: ClaimFirst | undefined;
  linkTerms: boolean;
  linkChapters: boolean;
}) {
  const chunks = linkChapters ? splitByChapters(text) : [{ type: "text" as const, value: text }];

  return (
    <>
      {chunks.flatMap((chunk, chunkIndex) => {
        if (chunk.type === "chapter") {
          return <ChapterMark key={`c-${chunkIndex}`} hit={chunk.hit} text={chunk.value} />;
        }
        return splitByTerms(chunk.value).map((part, index) => {
          if (part.type === "text") {
            return <span key={`t-${chunkIndex}-${index}`}>{part.value}</span>;
          }
          const toGlossary = linkTerms && (isFirst ? isFirst(part.def.term) : true);
          return (
            <TermMark
              key={`t-${chunkIndex}-${index}`}
              def={part.def}
              text={part.value}
              toGlossary={toGlossary}
            />
          );
        });
      })}
    </>
  );
}
