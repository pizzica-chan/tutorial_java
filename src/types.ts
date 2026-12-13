export type TrackId = "intro" | "web" | "java-map" | "server-network" | "reading" | "trace" | "troubleshoot" | "scenario";

export type CalloutKind = "tip" | "note" | "warn" | "trap";

export type WidgetName = "explorer" | "flow" | "stack" | "http" | "troubleshoot-map";

export type DiagramName =
  | "http-roundtrip"
  | "url-parts"
  | "request-params"
  | "form-submission"
  | "form-handler"
  | "form-redirect"
  | "get-post"
  | "status-codes"
  | "page-assets"
  | "html-json"
  | "session"
  | "session-store"
  | "jwt-flow"
  | "jwt-parts"
  | "same-origin-none"
  | "same-origin-why"
  | "cors-flow"
  | "layers"
  | "di-flow"
  | "process-threads"
  | "thread-pool"
  | "shared-field"
  | "thread-reuse"
  | "container-network"
  | "container-isolation"
  | "container-recreate"
  | "db-transaction"
  | "filters"
  | "mapping"
  | "read-entry"
  | "call-chain"
  | "value-origin"
  | "stack-own"
  | "stack-line"
  | "thread-dump-anatomy"
  | "thread-dump-wait"
  | "not-found"
  | "env-diff"
  | "cause-sides"
  | "divide"
  | "n-plus-one"
  | "view-file"
  | "log-where"
  | "log-line"
  | "arch-roles"
  | "arch-patterns"
  | "front-back"
  | "cross-cut"
  | "debug-two"
  | "protocol-stack"
  | "template-rendered"
  | "template-fragment"
  | "model-flash"
  | "sql-to-source";

export type InvestigationFlowTrack = {
  label?: string;
  steps: string[];
};

export type InvestigationFlowItem = string | { tracks: InvestigationFlowTrack[] };

export type Block =
  | { type: "p"; text: string; link?: { label: string; to: string } }
  // aside: "hands-on" の h2 から次の h2 までは、教材の利用者が申請くんを動かす手順として枠で囲む
  | { type: "h2"; text: string; aside?: "hands-on" }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "code"; lang?: string; title?: string; code: string; codeScope?: "fragment-common" | "fragment-individual"; highlightLines?: number[]; highlightKind?: "error"; placeholders?: string[] }
  | { type: "callout"; kind: CalloutKind; title?: string; text: string }
  | { type: "quiz"; id: string }
  | { type: "widget"; name: WidgetName }
  | { type: "diagram"; name: DiagramName; caption?: string }
  | { type: "figure"; src: string; alt: string; caption?: string; kind?: "photo" | "screen"; size?: "small" }
  | { type: "table"; headers: string[]; rows: string[][]; empty?: string }
  | { type: "steps"; items: { title: string; text: string }[] }
  | { type: "investigation-flow"; items: InvestigationFlowItem[] }
  | { type: "download"; href: string; label: string; note?: string }
  | { type: "link"; href: string; label: string; note?: string };

/**
 * レッスンの内容が、どの技術に固有の話かを示すタグ。
 * 「Java 全般」は、Java には固有だがフレームワークには依らない話に付ける。
 * タグが無いレッスンは、特定の技術に依らない一般の話とする。
 */
export const LESSON_TAGS = [
  "Java 全般",
  "Spring",
  "MyBatis",
  "JPA",
  "MySQL",
  "Thymeleaf",
  "Maven",
  "Gradle",
  "JavaScript",
  "Linux",
  "Docker",
  "Kubernetes",
  "Git",
  "SVN",
] as const;

/** 画面にはこの並び順で出す（データに書いた順ではない） */
export type LessonTag = (typeof LESSON_TAGS)[number];

export type Lesson = {
  id: string;
  title: string;
  minutes: number;
  /** 大見出しの下に出すタグ。サイドバーの目次には出さない */
  tags?: LessonTag[];
  blocks: Block[];
};

export type Track = {
  id: TrackId;
  no: string;
  title: string;
  kicker: string;
  description: string;
  accent: string;
  lessons: Lesson[];
};

export type Quiz = {
  id: string;
  question: string;
  choices: string[];
  answer: number;
  explanation: string;
};
