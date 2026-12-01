import { Fragment, useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { cheatSheet, cheatSheetAnchors, type CheatGroup, type CheatRow } from "../data/cheatsheet";
import { TextWithTerms, TermHighlightScope } from "../components/TextWithTerms";
import { ArticleToc } from "../components/ArticleToc";
import { Icon } from "../components/Icon";
import { useLocation } from "react-router-dom";
import { useHashTarget } from "../hooks/useHashTarget";
import { scrollBelowTopbar } from "../lib/scrollBelowTopbar";
import type { HeadingEntry } from "../lib/headings";

const anchors = cheatSheetAnchors();
const totalRows = cheatSheet.reduce(
  (sum, section) => sum + section.groups.reduce((groupSum, group) => groupSum + group.rows.length, 0),
  0,
);

/** `Linux / Windows` のように複数の環境を持つ行は、どちらで絞っても出す */
function rowEnvs(row: CheatRow): string[] {
  return row.env.split("/").map((env) => env.trim());
}

/** 絞り込みのボタンに出す環境。データに出てくる順に並べる */
const envOptions = [...new Set(cheatSheet.flatMap((section) => section.groups.flatMap((group) => group.rows.flatMap(rowEnvs))))];

function normalize(text: string): string {
  return text.normalize("NFKC").toLowerCase();
}

function rowMatches(row: CheatRow, group: CheatGroup, words: string[], env: string | null): boolean {
  if (env && !rowEnvs(row).includes(env)) return false;
  if (words.length === 0) return true;
  const haystack = normalize([row.cmd, row.env, row.desc, group.title].join("\n").replace(/`/g, ""));
  return words.every((word) => haystack.includes(word));
}

/** 表のコマンドから、コードスパンの印のバッククォートを外す */
function commandText(row: CheatRow): string {
  return row.cmd.replace(/`/g, "");
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // http で開いたときなど、Clipboard API が使えない環境向け。
    // 文字を選ぶためにフォーカスが移るので、終わったら押したボタンへ戻す
    const focused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }
    area.remove();
    focused?.focus();
    return copied;
  }
}

function CopyButton({ text }: { text: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onClick = async () => {
    const copied = await copyText(text);
    setState(copied ? "copied" : "failed");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2000);
  };

  return (
    <>
      <button
        type="button"
        className={`cheat-copy${state === "copied" ? " is-copied" : ""}`}
        aria-label="コマンドをコピー"
        title="コマンドをコピー"
        onClick={onClick}
      >
        <Icon name={state === "copied" ? "check" : "copy"} size={15} />
      </button>
      <span className="sr-only" role="status">
        {state === "copied" ? "コピーしました" : state === "failed" ? "コピーできませんでした" : ""}
      </span>
    </>
  );
}

function CheatTable({ rows }: { rows: CheatRow[] }) {
  return (
    <div className="table-wrap">
      <table className="cheat-table">
        <colgroup>
          <col className="cheat-col-cmd" />
          <col className="cheat-col-env" />
          <col />
        </colgroup>
        <thead>
          <tr>
            <th>コマンド</th>
            <th className="cheat-env">環境</th>
            <th>すること</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.cmd}>
              <td data-label="コマンド">
                <div className="cheat-cmd">
                  <div className="cheat-cmd-lines">
                    {row.cmd.split("\n").map((line, lineIndex) => (
                      <div key={lineIndex}>
                        <TextWithTerms text={line} keepCodeTokens />
                      </div>
                    ))}
                  </div>
                  <CopyButton text={commandText(row)} />
                </div>
              </td>
              <td className="cheat-env" data-label="環境">
                {row.env}
              </td>
              <td data-label="すること">
                <TextWithTerms text={row.desc} keepCodeTokens />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function jumpTo(event: MouseEvent<HTMLAnchorElement>, id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  event.preventDefault();
  scrollBelowTopbar(target);
  history.replaceState(null, "", `#${id}`);
}

export function CheatSheetPage() {
  useHashTarget();
  const [query, setQuery] = useState("");
  const [env, setEnv] = useState<string | null>(null);

  const words = useMemo(() => normalize(query).split(/\s+/).filter(Boolean), [query]);

  const sections = useMemo(
    () =>
      cheatSheet
        .map((section, sectionIndex) => ({
          section,
          sectionId: anchors[sectionIndex].sectionId,
          groups: section.groups
            .map((group, groupIndex) => ({
              group,
              groupId: anchors[sectionIndex].groupIds[groupIndex],
              rows: group.rows.filter((row) => rowMatches(row, group, words, env)),
            }))
            .filter((entry) => entry.rows.length > 0),
        }))
        .filter((entry) => entry.groups.length > 0),
    [words, env],
  );

  const headings = useMemo(
    () =>
      sections.flatMap((entry): HeadingEntry[] => [
        { id: entry.sectionId, text: entry.section.title, level: 2 },
        ...entry.groups.map((groupEntry): HeadingEntry => ({ id: groupEntry.groupId, text: groupEntry.group.title, level: 3 })),
      ]),
    [sections],
  );

  const shownRows = sections.reduce(
    (sum, entry) => sum + entry.groups.reduce((groupSum, groupEntry) => groupSum + groupEntry.rows.length, 0),
    0,
  );
  const filtered = words.length > 0 || env !== null;
  const clear = () => {
    setQuery("");
    setEnv(null);
  };

  // サイト内検索から、絞り込みで隠れている見出しへ移動してきたら、絞り込みを解いて見出しを出す。
  // useHashTarget の移動より前に解くため、描画の中で判定する
  const location = useLocation();
  const [seenLocationKey, setSeenLocationKey] = useState(location.key);
  if (location.key !== seenLocationKey) {
    setSeenLocationKey(location.key);
    const hashId = decodeURIComponent(location.hash.replace(/^#/, ""));
    if (hashId && filtered && !headings.some((heading) => heading.id === hashId)) clear();
  }

  return (
    <div className="lesson-layout">
      <div className="content">
        <TermHighlightScope>
          <p className="kicker">CHEAT SHEET</p>
          <h1 className="serif page-title">チートシート</h1>
          <p className="lede">
            <TextWithTerms text="実務でよく組み合わせる、応用的なコマンドの早見表です。コマンド自体の説明はここではしません。" />
          </p>
          <p className="cheat-intro">
            <TextWithTerms
              text="色付きの斜体の語（`kill -9 PID` の PID など）は、実際の値に置き換える箇所です。コピーボタンでコピーした文字にもそのまま入るので、貼り付けたあとで書き換えましょう。"
              highlight={false}
              keepCodeTokens
            />
          </p>

          <div className="cheat-toolbar">
            {sections.length > 0 ? (
              <nav className="cheat-sections" aria-label="章へ移動">
                <span className="cheat-sections-label" aria-hidden="true">
                  章
                </span>
                {sections.map((entry) => (
                  <a key={entry.section.id} href={`#${entry.sectionId}`} onClick={(event) => jumpTo(event, entry.sectionId)}>
                    {entry.section.shortTitle}
                  </a>
                ))}
              </nav>
            ) : null}

            <div className="cheat-filter">
              <div className="cheat-filter-field">
                <label className="sr-only" htmlFor="cheat-filter-input">
                  コマンドを絞り込む
                </label>
                <Icon name="search" className="cheat-filter-icon" size={16} />
                <input
                  id="cheat-filter-input"
                  type="search"
                  placeholder="コマンドや説明で絞り込む"
                  value={query}
                  autoComplete="off"
                  onChange={(event) => setQuery(event.target.value)}
                />
              </div>
              <div className="cheat-env-filter" role="group" aria-label="環境で絞り込む">
                <button type="button" aria-pressed={env === null} onClick={() => setEnv(null)}>
                  すべて
                </button>
                {envOptions.map((option) => (
                  <button
                    type="button"
                    key={option}
                    aria-pressed={env === option}
                    onClick={() => setEnv(env === option ? null : option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
              <p className="cheat-count" aria-live="polite">
                {filtered ? `${totalRows} 件中 ${shownRows} 件` : `全 ${totalRows} 件`}
              </p>
            </div>
          </div>

          {sections.length === 0 ? (
            <div className="cheat-empty">
              <p>条件に合うコマンドがありません。</p>
              <button type="button" onClick={clear}>
                条件をクリア
              </button>
            </div>
          ) : null}

          {sections.map((entry) => (
            <Fragment key={entry.section.id}>
              <h2 className="serif" id={entry.sectionId}>
                {entry.section.title}
              </h2>
              {entry.groups.map((groupEntry) => (
                <Fragment key={groupEntry.groupId}>
                  <h3 id={groupEntry.groupId}>{groupEntry.group.title}</h3>
                  {groupEntry.group.note ? (
                    <p className="cheat-note">
                      <TextWithTerms text={groupEntry.group.note} />
                    </p>
                  ) : null}
                  <CheatTable rows={groupEntry.rows} />
                </Fragment>
              ))}
            </Fragment>
          ))}
        </TermHighlightScope>
      </div>
      <ArticleToc headings={headings} />
    </div>
  );
}
