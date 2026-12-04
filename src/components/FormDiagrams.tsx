import type { ReactNode } from "react";
import { Icon } from "./Icon";

function FormField({ source, target }: { source: ReactNode; target: ReactNode }) {
  return <div className="form-submit-row">
    <div className="form-submit-source">{source}</div>
    <span className="form-submit-arrow" aria-hidden="true">→</span>
    <div className="form-submit-target">{target}</div>
  </div>;
}

export function FormSubmission() {
  return <div className="teaching-diagram form-submit">
    <p className="td-heading">申請くん：HTML と送信内容の対応</p>
    <div className="form-submit-head" aria-hidden="true">
      <span><Icon name="code" size={18} />HTML・入力した値</span>
      <span><Icon name="send" size={18} />送信するリクエスト</span>
    </div>
    <FormField
      source={<><small>送信先</small><code>{'action="/shinsei/requests"'}</code></>}
      target={<><small>URL</small><code>/shinsei/requests</code></>}
    />
    <FormField
      source={<><small>HTTP メソッドの指定</small><code>{'method="post"'}</code></>}
      target={<><small>HTTP メソッド</small><strong>POST</strong></>}
    />
    <div className="form-submit-body">
      <p className="form-submit-body-label">ここから下は本文に載る値（デコードした表示）</p>
      <FormField
        source={<><small>件名</small><code>{'name="title"'}</code><span>入力：交通費申請</span></>}
        target={<><small><code>name</code> がキー、入力した内容が値</small><code>title=交通費申請</code></>}
      />
      <FormField
        source={<><small>承認者</small><code>{'name="approverId"'}</code><span>表示：佐藤花子</span><small>選んだ <code>option</code> の値</small><code>{'value="3"'}</code></>}
        target={<><small>選んだ <code>option</code> の <code>value</code> を送る</small><code>approverId=3</code><span>送るのは名前ではなく ID</span></>}
      />
      <FormField
        source={<><small>hidden（画面には出ない）</small><code>{'type="hidden" name="_csrf"'}</code></>}
        target={<><small>hidden の値も本文に載る</small><code>_csrf=8f3a…</code></>}
      />
    </div>
    <p className="td-footnote">HTML はブラウザへ届いたものの例です。トークンの値は省略し、<code>_csrf</code> は 1 つだけ示しています。</p>
  </div>;
}

export function FormHandler() {
  return <div className="teaching-diagram form-submit">
    <p className="td-heading">申請くん：POST を受け取る Java メソッド</p>
    <div className="form-submit-head" aria-hidden="true">
      <span><Icon name="send" size={18} />リクエスト</span>
      <span><Icon name="file" size={18} />RequestController.java</span>
    </div>
    <FormField
      source={<><small>URL のパス</small><code>/shinsei/requests</code><span>コンテキストパスの <code>/shinsei</code> を除くと <code>/requests</code></span></>}
      target={<><small>クラスのパス</small><code>{'@RequestMapping("/requests")'}</code></>}
    />
    <FormField
      source={<><small>HTTP メソッド</small><strong>POST</strong></>}
      target={<><small>Java メソッドに付いた指定（パスなし）</small><code>@PostMapping</code><span>この Java メソッドが受け取る：<code>create</code></span></>}
    />
    <div className="form-submit-body">
      <p className="form-submit-body-label">本文の値と <code>create</code> の引数</p>
      <FormField
        source={<code>title=交通費申請</code>}
        target={<code>@RequestParam String title</code>}
      />
      <FormField
        source={<code>approverId=3</code>}
        target={<code>@RequestParam Long approverId</code>}
      />
      <FormField
        source={<code>_csrf=8f3a…</code>}
        target={<><small>引数には無い</small><span>Controller より手前で Spring Security が確かめる</span></>}
      />
    </div>
  </div>;
}

function ModelState({ keys }: { keys: string[] }) {
  return <div className="model-flash-state">
    <span>Model の中身</span>
    {keys.map((key) => <code key={key}>{key}</code>)}
  </div>;
}

export function ModelFlash() {
  return <div className="teaching-diagram model-flash">
    <p className="td-heading">申請くん：<code>errorMessage</code> が <code>detail.html</code> に届くまで</p>
    <div className="td-boundary">
      <p className="td-boundary-label">1 回目のリクエスト <code>POST /shinsei/requests/11/approve</code></p>
      <ol className="td-timeline">
        <li>
          <span className="td-number">1</span>
          <div className="td-card">
            <strong><code>approve</code> が <code>addFlashAttribute</code> を呼ぶ</strong>
            <code>{'addFlashAttribute("errorMessage", "この申請は承認できません")'}</code>
            <small>リダイレクト先へ渡す値として、Spring が預かる（既定ではセッションに保存）</small>
          </div>
        </li>
        <li>
          <span className="td-number">2</span>
          <div className="td-card">
            <strong><code>approve</code> がリダイレクトを返す</strong>
            <code>{'return "redirect:/requests/" + id;'}</code>
            <small>ブラウザには 302 と詳細の URL が返る</small>
          </div>
        </li>
      </ol>
    </div>
    <div className="td-connector"><span aria-hidden="true">↓</span>ブラウザが詳細の URL を GET で開き直す</div>
    <div className="td-boundary">
      <p className="td-boundary-label">2 回目のリクエスト <code>GET /shinsei/requests/11</code></p>
      <ol className="td-timeline">
        <li>
          <span className="td-number">3</span>
          <div className="td-card">
            <strong>Spring が <code>Model</code> を作り、預かった値を入れる</strong>
            <ModelState keys={["errorMessage"]} />
          </div>
        </li>
        <li>
          <span className="td-number">4</span>
          <div className="td-card">
            <strong><code>detail</code> が呼ばれ、<code>requestItem</code> を載せる</strong>
            <small>受け取った <code>model</code> にはもう <code>errorMessage</code> が入っている</small>
            <ModelState keys={["errorMessage", "requestItem"]} />
          </div>
        </li>
        <li>
          <span className="td-number">5</span>
          <div className="td-card">
            <strong><code>detail.html</code> が <code>{"${errorMessage}"}</code> を表示する</strong>
          </div>
        </li>
      </ol>
    </div>
    <p className="td-footnote">1 回目と 2 回目は別のリクエストで、<code>Model</code> も別です。</p>
  </div>;
}

export function FormRedirect() {
  const steps = [
    { method: "POST", detail: "/shinsei/requests", isCode: true, browser: "提出", server: <>申請を<wbr />登録</>, response: false },
    { method: "302", detail: "Location: http://localhost:8080/shinsei/requests", isCode: true, browser: <>一覧の URL を<wbr />受け取る</>, server: "", response: true },
    { method: "GET", detail: "/shinsei/requests", isCode: true, browser: <>一覧を<wbr />要求</>, server: <>一覧を<wbr />取得</>, response: false },
    { method: "200", detail: "一覧の HTML", isCode: false, browser: <>一覧を<wbr />表示</>, server: "", response: true },
  ];
  return <div className="teaching-diagram form-redirect">
    <p className="td-heading">申請くん：提出してから一覧が表示されるまで</p>
    <div className="form-redirect-head">
      <span><Icon name="browser" size={22} />ブラウザ</span>
      <span><Icon name="server" size={22} />サーバ</span>
    </div>
    <ol className="form-redirect-steps">{steps.map((step, index) => <li key={index} className={step.response ? "is-response" : undefined}>
      <span className="form-redirect-end">{step.browser}</span>
      <div className="form-redirect-transfer">
        <span className="form-redirect-label"><b>{index + 1}</b><strong>{step.method}</strong><small>{step.response ? "サーバ → ブラウザ" : "ブラウザ → サーバ"}</small></span>
        {step.isCode ? <code>{step.detail}</code> : <span>{step.detail}</span>}
        <i className="form-redirect-wire" aria-hidden="true" />
      </div>
      <span className="form-redirect-end">{step.server}</span>
    </li>)}</ol>
    <p className="td-footnote">1 と 3 は別のリクエストです。</p>
  </div>;
}
