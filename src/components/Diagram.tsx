import type { ReactElement, ReactNode } from "react";
import { DiFlow, PageAssets, Layers, Filters, ArchRoles, NPlusOne, ProcessThreads, ThreadPool, SharedField, ThreadReuse, DbTransaction, ContainerNetwork, ContainerIsolation, ContainerRecreate } from "./TeachingDiagrams";
import type { DiagramName } from "../types";
import { TextWithTerms } from "./TextWithTerms";
import { Icon, type IconName } from "./Icon";
import { ThreadDumpAnatomy, ThreadDumpWait } from "./ThreadDumpDiagrams";
import { FormSubmission, FormHandler, FormRedirect, ModelFlash } from "./FormDiagrams";

export function Diagram({ name, caption, anchorId }: { name: DiagramName; caption?: string; anchorId?: string }) {
  return (
    <figure id={anchorId} className="diagram">
      <figcaption className="kicker">FIGURE</figcaption>
      <div className="diagram-scroll">{diagrams[name]()}</div>
      {caption ? (
        <p className="diagram-cap">
          <TextWithTerms text={caption} />
        </p>
      ) : null}
    </figure>
  );
}

const diagrams: Record<DiagramName, () => ReactElement> = {
  "http-roundtrip": HttpRoundtrip,
  "url-parts": UrlParts,
  "request-params": RequestParams,
  "form-submission": FormSubmission,
  "form-handler": FormHandler,
  "form-redirect": FormRedirect,
  "get-post": GetPost,
  "status-codes": StatusCodes,
  "page-assets": PageAssets,
  "html-json": HtmlJson,
  session: SessionCookie,
  "session-store": SessionStore,
  "jwt-flow": JwtFlow,
  "jwt-parts": JwtParts,
  "same-origin-none": SameOriginNone,
  "same-origin-why": SameOriginWhy,
  "cors-flow": CorsFlow,
  layers: Layers,
  "di-flow": DiFlow,
  "process-threads": ProcessThreads,
  "thread-pool": ThreadPool,
  "shared-field": SharedField,
  "thread-reuse": ThreadReuse,
  "container-network": ContainerNetwork,
  "container-isolation": ContainerIsolation,
  "container-recreate": ContainerRecreate,
  "db-transaction": DbTransaction,
  filters: Filters,
  mapping: Mapping,
  "read-entry": ReadEntry,
  "call-chain": CallChain,
  "value-origin": ValueOrigin,
  "stack-own": StackOwn,
  "stack-line": StackLine,
  "thread-dump-anatomy": ThreadDumpAnatomy,
  "thread-dump-wait": ThreadDumpWait,
  "not-found": NotFound,
  "env-diff": EnvDiff,
  "cause-sides": CauseSides,
  divide: Divide,
  "n-plus-one": NPlusOne,
  "view-file": ViewFile,
  "log-where": LogWhere,
  "log-line": LogLine,
  "arch-roles": ArchRoles,
  "arch-patterns": ArchPatterns,
  "front-back": FrontBack,
  "cross-cut": CrossCut,
  "debug-two": DebugTwo,
  "protocol-stack": ProtocolStack,
  "template-rendered": TemplateRendered,
  "template-fragment": TemplateFragment,
  "model-flash": ModelFlash,
  "sql-to-source": SqlToSource,
};

function IconNode({
  icon,
  kicker,
  title,
  sub,
  size = 20,
}: {
  icon: IconName;
  kicker: string;
  title: string;
  sub?: string;
  size?: number;
}) {
  return (
    <div className="d-node has-icon">
      <Icon name={icon} size={size} className="d-node-icon" />
      <span>{kicker}</span>
      <strong>{title}</strong>
      {sub ? <small>{sub}</small> : null}
    </div>
  );
}

function ColCard({ icon, title, children }: { icon: IconName; title: string; children: string }) {
  return (
    <div className="d-col">
      <h4>
        <Icon name={icon} size={16} />
        {title}
      </h4>
      <p>{children}</p>
    </div>
  );
}

function Chip({ icon, children, accent }: { icon: IconName; children: string; accent?: boolean }) {
  return (
    <span className={`d-chip ${accent ? "accent" : ""}`}>
      <Icon name={icon} size={14} />
      {children}
    </span>
  );
}

function Arrow({ label, down, reverse }: { label: string; down?: boolean; reverse?: boolean }) {
  return (
    <div className={`d-arrow ${down ? "down" : ""} ${reverse ? "reverse" : ""}`} aria-hidden="true">
      <span>{label}</span>
      <i />
    </div>
  );
}

function FrontBack() {
  return (
    <div className="d-row wrap">
      <IconNode icon="browser" kicker="FRONT" title="フロントエンド" sub="ブラウザ・画面" />
      <Arrow label="HTTP" />
      <IconNode icon="code" kicker="BACK" title="バックエンド" sub="Java・SQL を投げる" />
      <Arrow label="SQL" />
      <IconNode icon="database" kicker="DATA" title="DB" sub="データを保存する" />
    </div>
  );
}

function DebugTwo() {
  return (
    <div className="d-cols">
      <ColCard icon="browser" title="フロントエンド">
        ブラウザの開発者ツール。JS のブレークポイント、Console、いまの HTML
      </ColCard>
      <ColCard icon="code" title="バックエンド">
        IDE のデバッガ。Java のブレークポイントと変数
      </ColCard>
    </div>
  );
}

function HttpRoundtrip() {
  return (
    <div className="d-split">
      <IconNode icon="browser" kicker="CLIENT" title="ブラウザ" sub="画面・Network タブ" size={28} />
      <div className="d-arrows">
        <Arrow label="リクエスト" />
        <Arrow reverse label="レスポンス" />
      </div>
      <IconNode icon="server" kicker="SERVER" title="サーバ" sub="リクエストを受け、応答を返す" size={28} />
    </div>
  );
}

function UrlParts() {
  return (
    <div className="url-anatomy">
      <div className="url-bar">
        <span className="url-part scheme">
          http://
          <em>スキーム</em>
        </span>
        <span className="url-part host">
          intranet.example.co.jp
          <em>ホスト</em>
        </span>
        <span className="url-part port">
          :8080
          <em>ポート</em>
        </span>
        <span className="url-part ctx">
          /shinsei
          <em>コンテキストパス</em>
        </span>
        <span className="url-part res">
          /requests/history
          <em>アプリ内のパス</em>
        </span>
        <span className="url-part query">
          ?status=PENDING
          <em>クエリ</em>
        </span>
      </div>
    </div>
  );
}

function RequestParamUrl({ children }: { children: ReactNode }) {
  return (
    <div className="request-param-zone request-param-zone-url">
      <span className="request-param-zone-label">URL</span>
      <code className="request-param-line">{children}</code>
    </div>
  );
}

function RequestParamPayload({ children }: { children: ReactNode }) {
  return (
    <div className="request-param-zone request-param-zone-payload">
      <div className="request-param-zone-head">
        <span className="request-param-zone-label">本文</span>
        <span className="request-param-zone-note">URL に含まれない</span>
      </div>
      <code className="request-param-line">{children}</code>
    </div>
  );
}

function RequestParams() {
  return (
    <div className="request-params">
      <div className="request-param-row">
        <span className="request-param-label">パス</span>
        <div className="request-param-body">
          <RequestParamUrl>
            GET /shinsei/requests/<mark className="url-hit">12</mark>
          </RequestParamUrl>
        </div>
      </div>
      <div className="request-param-row">
        <span className="request-param-label">クエリ</span>
        <div className="request-param-body">
          <RequestParamUrl>
            GET /shinsei/requests/history<mark className="url-hit">?status=PENDING</mark>
          </RequestParamUrl>
        </div>
      </div>
      <div className="request-param-row">
        <span className="request-param-label">フォーム</span>
        <div className="request-param-body">
          <RequestParamUrl>POST /shinsei/requests</RequestParamUrl>
          <RequestParamPayload>
            {"title="}<mark className="url-hit">休暇申請</mark>{"&approverId="}<mark className="url-hit">3</mark>{"&_csrf=8f3a2b1c"}
          </RequestParamPayload>
        </div>
      </div>
      <div className="request-param-row">
        <span className="request-param-label">JSON</span>
        <div className="request-param-body">
          <RequestParamUrl>POST /shinsei/api/requests</RequestParamUrl>
          <RequestParamPayload>
            {'{"title":"'}<mark className="url-hit">休暇申請</mark>{'","approverId":'}<mark className="url-hit">3</mark>{'}'}
          </RequestParamPayload>
        </div>
      </div>
    </div>
  );
}

const sessionLoginUser = [
  ["id", "7"],
  ["username", "yamada"],
  ["displayName", "山田太郎"],
  ["role", "USER"],
];

function SessionLoginUser() {
  return (
    <dl className="session-flow-values">
      {sessionLoginUser.map(([key, value]) => (
        <div key={key}>
          <dt>{key}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function SessionCookie() {
  return (
    <div className="session-flow">
      <p className="session-flow-intro">セッションでログイン状態を保つ例</p>
      <div className="session-flow-head" aria-hidden="true">
        <span><Icon name="browser" size={24} />ブラウザ</span>
        <span><Icon name="server" size={24} />サーバ</span>
      </div>
      <ol className="session-flow-steps">
        <li>
          <div className="session-flow-step"><b>1</b><strong>ログイン成功後、ID を渡す</strong></div>
          <div className="session-flow-row">
            <div className="session-flow-card">
              <span className="session-flow-label">ブラウザに保存</span>
              <strong><Icon name="key" size={18} />Cookie</strong>
              <code>JSESSIONID=AB12CD34</code>
            </div>
            <div className="session-flow-transfer is-response">
              <span>サーバ → ブラウザ</span>
              <strong>レスポンス</strong>
              <code>Set-Cookie</code>
              <i aria-hidden="true" />
            </div>
            <div className="session-flow-card is-server">
              <span className="session-flow-label">サーバに保存</span>
              <strong><Icon name="box" size={18} />セッション</strong>
              <code>AB12CD34</code>
              <span className="session-flow-user"><Icon name="user" size={16} />山田太郎のログイン情報</span>
              <SessionLoginUser />
            </div>
          </div>
        </li>
        <li>
          <div className="session-flow-step"><b>2</b><strong>次のリクエストで、同じ ID を送る</strong></div>
          <div className="session-flow-row">
            <div className="session-flow-card">
              <span className="session-flow-label">ブラウザから送信</span>
              <strong><Icon name="key" size={18} />保存した ID</strong>
              <code>JSESSIONID=AB12CD34</code>
            </div>
            <div className="session-flow-transfer">
              <span>ブラウザ → サーバ</span>
              <strong>リクエスト</strong>
              <code>Cookie</code>
              <i aria-hidden="true" />
            </div>
            <div className="session-flow-card is-server">
              <span className="session-flow-label">サーバで照合</span>
              <strong><Icon name="search" size={18} />ID で取り出す</strong>
              <code>AB12CD34</code>
              <span className="session-flow-user"><Icon name="user" size={16} />山田太郎のログイン情報</span>
              <SessionLoginUser />
            </div>
          </div>
        </li>
      </ol>
    </div>
  );
}

function SessionStore() {
  return (
    <div className="d-n1">
      <Layer icon="server" accent>
        サーバが持つセッション
      </Layer>
      <Arrow down label="ログイン中の利用者ごとに 1 件" />
      <div className="d-n1-rows">
        <Chip icon="key" accent>
          AB12CD34 → 山田太郎
        </Chip>
        <Chip icon="key">9F2E1C77 → 佐藤花子</Chip>
        <Chip icon="key">5D3A80B1 → 鈴木一郎</Chip>
        <Chip icon="key">…</Chip>
      </div>
    </div>
  );
}

const jwtClaims = [
  ["sub", "7"],
  ["role", "USER"],
  ["exp", "1791856800"],
];

function JwtClaims() {
  return (
    <dl className="session-flow-values">
      {jwtClaims.map(([key, value]) => (
        <div key={key}>
          <dt>{key}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function JwtFlow() {
  return (
    <div className="session-flow">
      <p className="session-flow-intro">JWT でログイン状態を伝える例</p>
      <div className="session-flow-head" aria-hidden="true">
        <span><Icon name="browser" size={24} />ブラウザ</span>
        <span><Icon name="server" size={24} />サーバ</span>
      </div>
      <ol className="session-flow-steps">
        <li>
          <div className="session-flow-step"><b>1</b><strong>ログイン成功後、トークンを渡す</strong></div>
          <div className="session-flow-row">
            <div className="session-flow-card">
              <span className="session-flow-label">JavaScript が保存</span>
              <strong><Icon name="key" size={18} />トークン</strong>
              <code>eyJhbGciOi…</code>
              <span className="session-flow-user"><Icon name="user" size={16} />ログイン情報もトークンの中</span>
              <JwtClaims />
            </div>
            <div className="session-flow-transfer is-response">
              <span>サーバ → ブラウザ</span>
              <strong>レスポンス</strong>
              <code>accessToken</code>
              <i aria-hidden="true" />
            </div>
            <div className="session-flow-card is-server">
              <span className="session-flow-label">サーバに保存</span>
              <strong><Icon name="lock" size={18} />署名に使う鍵だけ</strong>
              <span className="session-flow-user">ログイン情報は保存しない</span>
            </div>
          </div>
        </li>
        <li>
          <div className="session-flow-step"><b>2</b><strong>次のリクエストで、トークンを付けて送る</strong></div>
          <div className="session-flow-row">
            <div className="session-flow-card">
              <span className="session-flow-label">JavaScript が付けて送信</span>
              <strong><Icon name="key" size={18} />保存したトークン</strong>
              <code>eyJhbGciOi…</code>
            </div>
            <div className="session-flow-transfer">
              <span>ブラウザ → サーバ</span>
              <strong>リクエスト</strong>
              <code>Authorization: Bearer</code>
              <i aria-hidden="true" />
            </div>
            <div className="session-flow-card is-server">
              <span className="session-flow-label">サーバで検証</span>
              <strong><Icon name="shield" size={18} />署名と期限を確かめる</strong>
              <span className="session-flow-user"><Icon name="user" size={16} />トークンから読んだログイン情報</span>
              <JwtClaims />
            </div>
          </div>
        </li>
      </ol>
    </div>
  );
}

function SameOriginNone() {
  return <SameOriginMap blocked={false} />;
}

function SameOriginWhy() {
  return <SameOriginMap blocked />;
}

function SameOriginMap({ blocked }: { blocked: boolean }) {
  return (
    <div className="sop-map">
      <div className="sop-site is-evil">
        <Icon name="globe" size={22} />
        <strong>悪意のあるサイトの<wbr />サーバ</strong>
      </div>
      <div className={`sop-wire is-leak ${blocked ? "" : "is-sent"}`}>
        <span>{blocked ? "③ 残高を送れない" : "③ 残高を送る"}</span>
        <i aria-hidden="true" />
      </div>
      <div className="sop-browser">
        <span className="sop-browser-label"><Icon name="browser" size={16} />利用者のブラウザ</span>
        <div className="sop-row">
          <div className="sop-page"><Icon name="code" size={16} /><strong>悪意のある<wbr />{"ページの JS"}</strong></div>
          <div className="sop-cookie">
            <strong><Icon name="key" size={14} />Cookie</strong>
            <small>ネットバンキング</small>
          </div>
        </div>
        {blocked ? (
          <div className="sop-stop"><Icon name="close" size={16} /><strong>応答を JS に渡さない</strong></div>
        ) : (
          <div className="sop-page"><Icon name="eye" size={16} /><strong>JS が残高を読む</strong></div>
        )}
      </div>
      <div className="sop-wires">
        <div className="sop-wire">
          <span>① リクエスト</span>
          <i aria-hidden="true" />
          <small>Cookie 付き</small>
        </div>
        <div className="sop-wire is-response">
          <span>② レスポンス</span>
          <i aria-hidden="true" />
          <small>残高</small>
        </div>
      </div>
      <div className="sop-site is-bank">
        <Icon name="server" size={22} />
        <strong>ネットバンキングの<wbr />サーバ</strong>
        <small>Cookie で<wbr />ログインを<wbr />確かめる</small>
      </div>
    </div>
  );
}

function CorsHeader({ value }: { value: string }) {
  return (
    <dl className="session-flow-values is-stacked">
      <div>
        <dt>Access-Control-Allow-Origin</dt>
        <dd>{value}</dd>
      </div>
    </dl>
  );
}

function CorsFlow() {
  return (
    <div className="session-flow">
      <p className="session-flow-intro">画面と API を別のサーバに置いた例</p>
      <div className="session-flow-head" aria-hidden="true">
        <span><Icon name="browser" size={24} />ブラウザ</span>
        <span><Icon name="server" size={24} />API のサーバ</span>
      </div>
      <ol className="session-flow-steps">
        <li>
          <div className="session-flow-step"><b>1</b><strong>画面の JavaScript が、別のオリジンの API を呼ぶ</strong></div>
          <div className="session-flow-row">
            <div className="session-flow-card">
              <span className="session-flow-label">画面のオリジン</span>
              <strong><Icon name="browser" size={18} />画面</strong>
              <code>https://app.example.com</code>
            </div>
            <div className="session-flow-transfer">
              <span>ブラウザ → サーバ</span>
              <strong>リクエスト</strong>
              <code>Origin</code>
              <i aria-hidden="true" />
            </div>
            <div className="session-flow-card is-server">
              <span className="session-flow-label">API のオリジン</span>
              <strong><Icon name="server" size={18} />API</strong>
              <code>https://api.example.com</code>
            </div>
          </div>
        </li>
        <li>
          <div className="session-flow-step"><b>2</b><strong>API が応答を返す</strong></div>
          <p className="session-flow-branch is-ok"><Icon name="check" size={14} />許可のヘッダがある場合</p>
          <div className="session-flow-row">
            <div className="session-flow-card">
              <span className="session-flow-label">ブラウザが確かめる</span>
              <strong><Icon name="check" size={18} />JavaScript に渡す</strong>
              <span className="session-flow-user">fetch が成功する</span>
            </div>
            <div className="session-flow-transfer is-response">
              <span>サーバ → ブラウザ</span>
              <strong>レスポンス</strong>
              <i aria-hidden="true" />
            </div>
            <div className="session-flow-card is-server">
              <span className="session-flow-label">API の応答ヘッダ</span>
              <CorsHeader value="https://app.example.com" />
            </div>
          </div>
          <p className="session-flow-branch is-ng"><Icon name="close" size={14} />許可のヘッダが無い場合</p>
          <div className="session-flow-row">
            <div className="session-flow-card is-blocked">
              <span className="session-flow-label">ブラウザが確かめる</span>
              <strong><Icon name="close" size={18} />JavaScript に渡さない</strong>
              <span className="session-flow-user">Console に blocked by CORS policy</span>
            </div>
            <div className="session-flow-transfer is-response">
              <span>サーバ → ブラウザ</span>
              <strong>レスポンス</strong>
              <i aria-hidden="true" />
            </div>
            <div className="session-flow-card is-server">
              <span className="session-flow-label">API の応答ヘッダ</span>
              <CorsHeader value="（無し）" />
            </div>
          </div>
        </li>
      </ol>
    </div>
  );
}

function JwtParts() {
  return (
    <div className="jwt-parts">
      <p className="jwt-parts-token">
        <code>
          <span className="is-header">eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9</span>.
          <span className="is-payload">eyJzdWIiOiI3Iiwicm9sZSI6…</span>.
          <span className="is-signature">pzp9uFZZNZsp…</span>
        </code>
      </p>
      <ol className="jwt-parts-list">
        <li className="is-header">
          <span className="jwt-parts-label">1 つ目</span>
          <strong>ヘッダ</strong>
          <span>署名の方式など</span>
          <span className="jwt-parts-decoded">戻すと</span>
          <code>{`{"alg":"HS256","typ":"JWT"}`}</code>
        </li>
        <li className="is-payload">
          <span className="jwt-parts-label">2 つ目</span>
          <strong>ペイロード</strong>
          <span>ログイン情報や有効期限（クレーム）</span>
          <span className="jwt-parts-decoded">戻すと</span>
          <dl className="session-flow-values">
            {[["sub", "7"], ["role", "USER"], ["iat", "1791853200"], ["exp", "1791856800"]].map(([key, value]) => (
              <div key={key}>
                <dt>{key}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </li>
        <li className="is-signature">
          <span className="jwt-parts-label">3 つ目</span>
          <strong>署名</strong>
          <span>改ざんを見分ける値</span>
          <span className="jwt-parts-decoded">1 つ目と 2 つ目から、サーバの鍵で計算する。戻しても JSON にはならない</span>
        </li>
      </ol>
      <div className="jwt-parts-notes">
        <span><Icon name="eye" size={16} />1 つ目と 2 つ目は暗号化されていない。Base64URL を戻せば誰でも読める</span>
        <span><Icon name="shield" size={16} />2 つ目を書き換えると 3 つ目と合わなくなり、検証で無効になる</span>
      </div>
    </div>
  );
}

function ProtocolStack() {
  return (
    <div className="d-stack d-protocol-stack">
      <IconNode
        icon="globe"
        kicker="LAYER7 アプリケーション層"
        title="HTTP"
        sub="Network タブ・curl … URL・ステータスコード・Content-Type"
      />
      <Arrow down label="TCP で載せる" />
      <IconNode
        icon="route"
        kicker="LAYER4 トランスポート層"
        title="TCP"
        sub="Test-NetConnection・nc・telnet … ポート 8080 まで"
      />
      <Arrow down label="IP で届ける" />
      <IconNode
        icon="server"
        kicker="LAYER3 ネットワーク層"
        title="IP"
        sub="ping・traceroute … ホスト intranet.example.co.jp まで"
      />
      <div className="d-layer warn">ping は ICMP。HTTP とは別の話で、通否も連動しません</div>
    </div>
  );
}

function CrossCut() {
  return (
    <div className="d-stack">
      <Layer icon="globe">リクエスト</Layer>
      <Arrow down label="サーブレットの仕組み" />
      <Layer icon="shield" accent>
        Filter
      </Layer>
      <Arrow down label="Spring MVC" />
      <Layer icon="route" accent>
        Interceptor
      </Layer>
      <Arrow down label="Java メソッド本体" />
      <Layer icon="inbox">Controller</Layer>
      <Arrow down label="見た目は service.approve()" />
      <Layer icon="wrench" accent>
        AOP / プロキシ
      </Layer>
      <Arrow down label="実体" />
      <Layer icon="cog">Service</Layer>
    </div>
  );
}

function Mapping() {
  return (
    <div className="d-formula">
      <Layer icon="server">/shinsei（コンテキストパス）</Layer>
      <span className="d-plus">+</span>
      <Layer icon="file">@RequestMapping("/requests")</Layer>
      <span className="d-plus">+</span>
      <Layer icon="link">{'@GetMapping("/{id:[0-9]+}")'}</Layer>
      <span className="d-plus">=</span>
      <Layer icon="route" accent>
        GET /shinsei/requests/12
      </Layer>
    </div>
  );
}

function ReadEntry() {
  return (
    <div className="d-row d-flow-4">
      <IconNode icon="link" kicker="1" title="画面の URL" />
      <Arrow label="検索" />
      <IconNode icon="inbox" kicker="2" title="Controller" />
      <Arrow label="降りる" />
      <IconNode icon="cog" kicker="3" title="Service / SQL" />
      <Arrow label="突き合わせ" />
      <IconNode icon="file" kicker="4" title="テンプレート" />
    </div>
  );
}

function ValueOrigin() {
  return (
    <div className="d-origin">
      <div className="d-origin-src">
        <IconNode icon="browser" kicker="FORM" title="画面入力" sub="name=approverId" />
        <IconNode icon="database" kicker="DB" title="テーブル" sub="approver_id" />
        <IconNode icon="user" kicker="SESSION" title="ログイン情報" />
      </div>
      <Arrow down label="セットされる場所を辿る" />
      <div className="d-layer warn">request.getApproverId() が null → NPE</div>
    </div>
  );
}

function StackLine() {
  return (
    <div className="url-anatomy">
      <div className="url-bar stack-bar">
        <span className="url-part host">
          at
          <em>履歴の 1 行</em>
        </span>
        <span className="url-part ctx">
          jp.co.example.shinsei.service.RequestService
          <em>パッケージとクラス</em>
        </span>
        <span className="url-part res">
          .approve
          <em>メソッド</em>
        </span>
        <span className="url-part query">
          (RequestService.java:48)
          <em>ソースのファイルと行</em>
        </span>
      </div>
    </div>
  );
}

function StackOwn() {
  return (
    <div className="d-stack-log">
      {stackDump.map((line) => (
        <div key={line.text} className={`d-stack-log-line ${line.kind}`}>
          <code>{line.text}</code>
          {line.note ? <b>{line.note}</b> : null}
        </div>
      ))}
    </div>
  );
}

const stackDump: { text: string; kind: "ex" | "hit" | "own" | "dim"; note?: string }[] = [
  {
    kind: "ex",
    text: 'java.lang.NullPointerException: Cannot invoke "java.lang.Long.equals(Object)" because the return value of "jp.co.example.shinsei.entity.RequestEntity.getApproverId()" is null',
  },
  {
    kind: "hit",
    text: "    at jp.co.example.shinsei.service.RequestService.approve(RequestService.java:48)",
    note: "このファイルの 48 行目を最初に調べる",
  },
  {
    kind: "dim",
    text: "    at jp.co.example.shinsei.service.RequestService$$FastClassBySpringCGLIB$$a554d8ee.invoke(<generated>)",
    note: "生成コード。飛ばす",
  },
  {
    kind: "dim",
    text: "    …（中略：Spring の AOP の行）",
  },
  {
    kind: "own",
    text: "    at jp.co.example.shinsei.aspect.ServiceLoggingAspect.log(ServiceLoggingAspect.java:20)",
    note: "自作の共通処理（AOP）。呼び出し元ではない",
  },
  {
    kind: "dim",
    text: "    …（中略：@Transactional を含む Spring の AOP の行）",
  },
  {
    kind: "dim",
    text: "    at org.springframework.aop.framework.CglibAopProxy$DynamicAdvisedInterceptor.intercept(CglibAopProxy.java:707)",
  },
  {
    kind: "dim",
    text: "    at jp.co.example.shinsei.service.RequestService$$EnhancerBySpringCGLIB$$1b34f52.approve(<generated>)",
    note: "生成コード。飛ばす",
  },
  {
    kind: "own",
    text: "    at jp.co.example.shinsei.controller.RequestController.approve(RequestController.java:102)",
    note: "呼び出し元。このファイルの 102 行目",
  },
  {
    kind: "dim",
    text: "    …（中略：JDK の反射と Spring MVC の行）",
  },
  {
    kind: "dim",
    text: "    at org.springframework.web.servlet.DispatcherServlet.doDispatch(DispatcherServlet.java:1072)",
  },
  {
    kind: "dim",
    text: "    …（このあと Tomcat の行が続く）",
  },
];

function CauseSides() {
  return (
    <div className="d-cols">
      <ColCard icon="browser" title="クライアント">
        ブラウザ、画面、その PC
      </ColCard>
      <ColCard icon="globe" title="ネットワーク">
        届くまでの経路
      </ColCard>
      <ColCard icon="server" title="サーバ">
        アプリ、DB、ログ
      </ColCard>
    </div>
  );
}

function Divide() {
  return (
    <div className="d-cols">
      <ColCard icon="browser" title="ブラウザ">
        Network タブにリクエストが無いか
      </ColCard>
      <ColCard icon="server" title="アプリ">
        ログに到達しているか。エラーログを確認する
      </ColCard>
      <ColCard icon="database" title="DB / 外部">
        SQL、接続、ロック、権限
      </ColCard>
    </div>
  );
}

function GetPost() {
  return (
    <div className="d-cols">
      <ColCard icon="eye" title="GET">
        見る。再読込しても副作用が小さいことが期待される
      </ColCard>
      <ColCard icon="send" title="POST">
        変える。登録・更新・削除・承認
      </ColCard>
    </div>
  );
}

function StatusCodes() {
  return (
    <div className="d-cols">
      <ColCard icon="check" title="2xx">
        応答を返せた。業務として正しいかは別
      </ColCard>
      <ColCard icon="route" title="3xx">
        別 URL へ誘導。ログイン画面や POST 後のリダイレクト
      </ColCard>
      <ColCard icon="warn" title="4xx">
        送り方・権限・行き先。クライアント側を疑う
      </ColCard>
      <ColCard icon="server" title="5xx">
        サーバ側の失敗。エラーログを確認する
      </ColCard>
    </div>
  );
}

function HtmlJson() {
  return (
    <div className="d-cols">
      <ColCard icon="browser" title="HTML（画面）">
        ブラウザが描画する。Controller がテンプレート名を返す
      </ColCard>
      <ColCard icon="braces" title="JSON（データ）">
        JS や他システムが読む。Web API ではこの形が多い
      </ColCard>
    </div>
  );
}

function CallChain() {
  return (
    <div className="d-row wrap">
      <IconNode icon="inbox" kicker="CALLER" title="呼び出し元" sub="Controller / バッチ" />
      <Arrow label="引数を渡す" />
      <IconNode icon="cog" kicker="HERE" title="今のメソッド" />
      <Arrow label="呼ぶ" />
      <IconNode icon="file" kicker="CALLEE" title="呼び出し先" sub="Mapper / メール" />
    </div>
  );
}

function NotFound() {
  return (
    <div className="d-cols">
      <ColCard icon="search" title="404">
        行き先が無い。URL と実体がずれていることが多い
      </ColCard>
      <ColCard icon="warn" title="500">
        行き先はある。処理の途中でサーバ側の失敗
      </ColCard>
    </div>
  );
}

function EnvDiff() {
  return (
    <div className="d-n1">
      <Layer icon="file">同じコード</Layer>
      <Arrow down label="環境が違う" />
      <div className="d-cols">
        <ColCard icon="terminal" title="ローカル環境">
          dev プロファイル、ローカル環境の DB
        </ColCard>
        <ColCard icon="server" title="検証用環境 / 本番">
          設定、データ、権限、プロキシ
        </ColCard>
      </div>
    </div>
  );
}

function ViewFile() {
  return (
    <div className="d-formula">
      <Layer icon="inbox">return "request/list"</Layer>
      <span className="d-plus">→</span>
      <Layer icon="file" accent>
        templates/request/list.html
      </Layer>
    </div>
  );
}

function TemplateFragment() {
  return (
    <div className="d-template-fragment">
      <div className="d-template-fragment-outer">
        <p className="d-template-fragment-label">fragments/layout.html（共通）</p>
        <div className="d-template-fragment-header">
          <span className="d-template-fragment-mark">①</span>
          <span>申請くん</span>
          <span>申請一覧</span>
          <span>ログアウト</span>
        </div>
        <div className="d-template-fragment-css">
          <span className="d-template-fragment-mark">②</span>
          <span>app.css</span>
        </div>
        <div className="d-template-fragment-slot">
          <span className="d-template-fragment-mark d-template-fragment-mark-individual">③</span>
          <span>&lt;main&gt; の枠</span>
        </div>
        <div className="d-template-fragment-inner">
          <p className="d-template-fragment-label">
            <span className="d-template-fragment-mark d-template-fragment-mark-individual">③</span>
            request/list.html の &lt;main&gt;（個別）
          </p>
          <p className="d-template-fragment-page-title">申請一覧</p>
          <table className="d-template-fragment-table">
            <thead>
              <tr>
                <th>件名</th>
                <th>ステータス</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>研修参加</td>
                <td>PENDING</td>
                <td>承認</td>
              </tr>
              <tr>
                <td>休暇申請</td>
                <td>PENDING</td>
                <td>承認</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function TemplateRendered() {
  return (
    <div className="d-browser-mock">
      <div className="d-browser-chrome">
        <span className="d-browser-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="d-browser-url">http://intranet.example.co.jp:8080/shinsei/requests</span>
      </div>
      <div className="d-browser-page">
        <p className="d-browser-title">申請一覧</p>
        <table className="d-browser-table">
          <thead>
            <tr>
              <th>件名</th>
              <th>ステータス</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>研修参加</td>
              <td>PENDING</td>
              <td>
                <button type="button" className="d-browser-btn">
                  承認
                </button>
              </td>
            </tr>
            <tr>
              <td>休暇申請</td>
              <td>PENDING</td>
              <td>
                <button type="button" className="d-browser-btn">
                  承認
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function LogWhere() {
  return (
    <div className="d-cols">
      <ColCard icon="terminal" title="ローカル環境">
        起動したコンソール。ローカル開発で多い
      </ColCard>
      <ColCard icon="folder" title="ファイル">
        logs/ や日付付きの .log。設定にパスが書いてある
      </ColCard>
      <ColCard icon="server" title="標準出力">
        コンテナや AP サーバが集める先。中身は同じログ
      </ColCard>
    </div>
  );
}

function LogLine() {
  return (
    <div className="url-anatomy">
      <div className="url-bar stack-bar">
        <span className="url-part host">
          04:12:03.512
          <em>時刻</em>
        </span>
        <span className="url-part ctx">
          ERROR
          <em>レベル</em>
        </span>
        <span className="url-part res">
          dispatcherServlet
          <em>ログの名前</em>
        </span>
        <span className="url-part query">
          Servlet.service() … threw exception
          <em>メッセージ</em>
        </span>
      </div>
    </div>
  );
}

function Layer({ icon, children, accent }: { icon: IconName; children: string; accent?: boolean }) {
  return (
    <div className={`d-layer has-icon ${accent ? "accent" : ""}`}>
      <Icon name={icon} size={18} />
      <span>{children}</span>
    </div>
  );
}

function ArchPatterns() {
  return (
    <div>
      <div className="d-cols arch-patterns">
        <div className="d-col">
          <h4>パターン 1: Tomcat などを<wbr />内蔵する</h4>
          <div className="d-stack">
            <Layer icon="browser">ブラウザ</Layer>
            <Arrow down label="HTTP/HTTPS リクエスト" />
            <Layer icon="box" accent>
              内蔵 Tomcat / Jetty
            </Layer>
            <Arrow down label="同じプロセス" />
            <Layer icon="inbox">アプリ</Layer>
          </div>
        </div>
        <div className="d-col">
          <h4>パターン 2: 外部の Tomcat などに WAR を<wbr />載せる</h4>
          <div className="d-stack">
            <Layer icon="browser">ブラウザ</Layer>
            <Arrow down label="HTTP/HTTPS リクエスト" />
            <Layer icon="box" accent>
              外部 Tomcat / Jetty
            </Layer>
            <Arrow down label="載せる" />
            <Layer icon="package">WAR</Layer>
          </div>
        </div>
        <div className="d-col">
          <h4>パターン 3: 手前に Apache&nbsp;/&nbsp;nginx を<wbr />置く</h4>
          <div className="d-stack">
            <Layer icon="browser">ブラウザ</Layer>
            <Arrow down label="HTTP/HTTPS リクエスト" />
            <Layer icon="server" accent>
              Apache / nginx
            </Layer>
            <Arrow down label="中継" />
            <Layer icon="box" accent>
              Tomcat / Jetty
            </Layer>
            <Arrow down label="Java" />
            <Layer icon="inbox">アプリ</Layer>
          </div>
        </div>
      </div>
      <p className="diagram-note">
        <TextWithTerms text="コンテナ（Docker など）で動かしても、重ね方は上の 3 パターンに収まることが多いです。" />
      </p>
    </div>
  );
}

function SqlToSource() {
  return (
    <div className="d-cols">
      <div className="d-col">
        <h4>
          <Icon name="file" size={16} />
          MyBatis
        </h4>
        <div className="d-stack">
          <Layer icon="terminal">調べたい SQL</Layer>
          <Arrow down label="テーブル名やカラム名で探す" />
          <Layer icon="file" accent>
            Mapper XML
          </Layer>
          <Arrow down label="id がメソッド名" />
          <Layer icon="code" accent>
            Mapper.java
          </Layer>
          <Arrow down label="参照検索" />
          <Layer icon="cog">呼び出し元</Layer>
        </div>
      </div>
      <div className="d-col">
        <h4>
          <Icon name="code" size={16} />
          JPA（Hibernate）
        </h4>
        <div className="d-stack">
          <Layer icon="terminal">調べたい SQL</Layer>
          <Arrow down label="テーブル名で探す" />
          <Layer icon="file" accent>
            Entity の @Table
          </Layer>
          <Arrow down label="参照検索" />
          <Layer icon="code" accent>
            Repository
          </Layer>
          <Arrow down label="参照検索" />
          <Layer icon="cog">呼び出し元</Layer>
        </div>
      </div>
      <div className="d-col">
        <h4>
          <Icon name="code" size={16} />
          JdbcTemplate
        </h4>
        <div className="d-stack">
          <Layer icon="terminal">調べたい SQL</Layer>
          <Arrow down label="テーブル名で探す" />
          <Layer icon="code" accent>
            SQL を書いた Java クラス
          </Layer>
          <Arrow down label="参照検索" />
          <Layer icon="cog">呼び出し元</Layer>
        </div>
      </div>
    </div>
  );
}
