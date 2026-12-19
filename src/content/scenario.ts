import type { Track } from "../types";
import { sourceScenarios } from "./sourceScenarios";

export const scenarioTrack: Track = {
  id: "scenario",
  no: "08",
  title: "実務のシナリオ",
  kicker: "SCENARIO",
  description: "障害調査と影響調査の例を、原因や結論が出るまで順に追います。",
  accent: "#4fb0a5",
  lessons: [
    {
      id: "front",
      title: "[障害調査] 申請一覧で、承認ボタンを押しても何も起きない",
      minutes: 9,
      blocks: [
        {
          type: "p",
          text: "この章のシナリオはすべて、[障害調査] なら「いま分かっていること → 先に見ること → 原因の追跡 → 要点 → 振り返り」、[影響調査] なら「いま分かっていること → 先にやること → 影響の追跡 → 要点 → 振り返り」という型で進みます。",
        },
        {
          type: "p",
          text: "各シナリオは、別々の調査事例として読んでください。画面やログ、DB に出てくる申請の情報は、そのシナリオの状況に合わせています。",
        },
        {
          type: "h2",
          text: "シナリオ",
        },
        {
          type: "p",
          text: "申請一覧画面で、承認ボタンを押しても何も起きない。画面は切り替わらず、エラーメッセージも出ない。",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-list.jpg",
          alt: "承認ボタンが見える申請一覧",
          caption: "ボタンは画面上に見えます。押した瞬間にリクエストが飛んだかは、Network タブで確認しましょう。",
        },
        {
          type: "h2",
          text: "いま分かっていること",
        },
        {
          type: "ul",
          items: [
            "検証用環境。自分の申請が一覧に出ている",
            "ボタンは画面上に見える",
            "サーバのログは、まだ見ていない",
          ],
        },
        {
          type: "h2",
          text: "先に見ること",
        },
        {
          type: "p",
          text: "押した瞬間の Network タブを見ましょう。新しいリクエストが無ければ、バックエンドにも DB にも届いていません。",
        },
        {
          type: "callout",
          kind: "note",
          title: "別ウィンドウのリクエスト",
          text: "Network タブに出るのは、開発者ツールを開いているウィンドウの通信だけです。別ウィンドウを開いて送ったリクエストは、元のウィンドウの Network タブには出ません。",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-network-no-post.jpg",
          alt: "承認を押したあとも新しいリクエストが無く Console に TypeError が出ている Network タブ",
          caption: "承認を押したあとも新しいリクエストは増えていません。Console に TypeError のメッセージが出ています。",
        },
        {
          type: "table",
          headers: ["Network タブ / Console", "分かること", "次に確認すること"],
          rows: [
            ["新しいリクエストが無い", "サーバはまだ関係ない。フォームか JS", "Console、フォーム、一覧の JS"],
            ["Console に JS エラー", "リクエスト送信の手前で止まっている", "エラーのファイルと行"],
            ["リクエストがあり 200 / 302 / 500", "リクエスト送信は終わっている。サーバの応答とログを見る", "レスポンス、操作時刻のサーバ側のエラーログ"],
          ],
        },
        {
          type: "h2",
          text: "原因の追跡",
        },
        {
          type: "p",
          text: "このシナリオでは新しいリクエストが無く、Console に Uncaught TypeError: Cannot read properties of null (reading 'value') がありました。Console のエラーをクリックして、エラーが発生したファイルを開きましょう。",
        },
        {
          type: "code",
          title: "list.js（申請くん・一覧）",
          lang: "javascript",
          highlightLines: [4],
          highlightKind: "error",
          code: `form.addEventListener("submit", (event) => {
  event.preventDefault();
  const tokenEl = document.getElementById("csrfToken");
  const token = tokenEl.value;
  const csrfInput = form.querySelector("input[name='_csrf']");
  csrfInput.value = token;
  form.submit();
});`,
        },
        {
          type: "p",
          text: "この `submit` のハンドラは `id=\"csrfToken\"` の要素から CSRF トークンを読み、フォームの `_csrf` に入れ直してから送信する作りです。開いた `list.js` を、承認ボタンを押したときの流れに沿って読むと次のとおりです。",
        },
        {
          type: "ul",
          items: [
            "`event.preventDefault();` のあと、`const tokenEl = document.getElementById(\"csrfToken\");` で id が `csrfToken` の要素を探し、結果を tokenEl に入れる",
            "その次の行 `const token = tokenEl.value;` で `tokenEl.value` を読もうとしてエラーになる",
            "エラー内容は「null の value を読んだ」となっているので、読もうとした tokenEl が null だと分かる",
            "tokenEl は 1 行上の `document.getElementById(\"csrfToken\")` の戻り値なので、HTML に `id=\"csrfToken\"` の要素が無かったと考えられる",
          ],
        },
        {
          type: "p",
          text: "次は、一覧の HTML に `id=\"csrfToken\"` があるかを見ましょう。",
        },
        {
          type: "code",
          title: "一覧の承認フォーム（ブラウザに出ている HTML）",
          lang: "html",
          code: `<form action="/shinsei/requests/12/approve" method="post">
  <input type="hidden" name="_csrf" value="8f3a2b1c-4e5f-6789-abcd-ef0123456789" />
  <button type="submit" class="btn-approve">承認</button>
</form>`,
        },
        {
          type: "p",
          text: "`id=\"csrfToken\"` はありません。そのため `document.getElementById(\"csrfToken\")` は null を返し、`tokenEl.value` でエラーになります。`list.js` の `form.submit();` まで進まないので、承認のリクエストは飛びません。",
        },
        {
          type: "p",
          text: "原因は、一覧用の JS が HTML に無い `id` を読んでいることです。フロント側の不具合です。",
        },
        {
          type: "h2",
          text: "このシナリオの要点",
        },
        {
          type: "ul",
          items: [
            "ボタンを押しても反応が無いときは、まず Network タブで新しいリクエストが出たかを見る",
            "リクエストが無く Console に JS エラーがあるなら、サーバより先にフロントを疑う",
            "Console のエラーメッセージと、指しているファイル・行を見て、何を読もうとして失敗したかを辿る",
          ],
        },
        {
          type: "h2",
          text: "調査の流れの振り返り",
        },
        {
          type: "investigation-flow",
          items: [
            "Network タブで、リクエストが飛んでいないことを確認",
            "Console で、JS の null 参照エラーを確認",
            "HTML に `id=\"csrfToken\"` の要素が無く、`tokenEl` が null になっていることを確認",
          ],
        },
        { type: "quiz", id: "sc-front" },
      ],
    },
    {
      id: "back",
      title: "[障害調査] 申請詳細で承認すると「エラーが発生しました」",
      minutes: 8,
      blocks: [
        {
          type: "h2",
          text: "シナリオ",
        },
        {
          type: "p",
          text: "申請詳細画面で承認ボタンを押すと、「エラーが発生しました」と出る。一覧には戻らない。",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-network-500.jpg",
          alt: "承認 POST が 500 の Network タブ",
        },
        {
          type: "h2",
          text: "いま分かっていること",
        },
        {
          type: "ul",
          items: [
            "山田（yamada）でログイン。申請詳細で ID 16「研修参加」の承認ボタンを押した。検証用環境",
            "Network タブで `POST /shinsei/requests/16/approve` が 500",
            "`Content-Type` は `text/html`",
          ],
        },
        {
          type: "h2",
          text: "先に見ること",
        },
        {
          type: "p",
          text: "リクエストはサーバに届いています。操作時刻のサーバ側のエラーログを確認しましょう。",
        },
        {
          type: "diagram",
          name: "stack-own",
          caption: "操作時刻のサーバログに出ていたスタックトレースです。",
        },
        {
          type: "h2",
          text: "原因の追跡",
        },
        {
          type: "h3",
          text: "`RequestService.java:48` を開く",
        },
        {
          type: "p",
          text: "上のログには `NullPointerException` がありました。",
        },
        {
          type: "p",
          text: "例外メッセージの次にある、自分たちが書いたコードの最初の at 行は `RequestService.java:48` です。実ファイルの同じ行を開くと、`request.getApproverId().equals(approverId)` があります。",
        },
        {
          type: "code",
          title: "RequestService.java:48（申請くん）",
          lang: "java",
          code: `if (!request.getApproverId().equals(approverId)) {
  throw new ForbiddenException("承認権限がありません");
}`,
        },
        {
          type: "p",
          text: "`getApproverId()` の戻り値が null です。その null に対して `equals` を呼んだため、`NullPointerException` になっています。",
        },
        {
          type: "p",
          text: "request は approve の冒頭で DB から取っています。`approver_id` が null なら、`getApproverId()` も null になります。",
        },
        {
          type: "code",
          title: "RequestService.approve（抜粋）",
          lang: "java",
          code: `RequestEntity request = requestMapper.findById(requestId, approverId);
if (request == null) {
  throw new NotFoundException("指定した申請は無い、または見る権限がありません。");
}
if (!request.getApproverId().equals(approverId)) {
  throw new ForbiddenException("承認権限がありません");
}`,
        },
        {
          type: "h3",
          text: "ID 16 のレコード",
        },
        {
          type: "p",
          text: "ID 16 を DB で確認しましょう。",
        },
        {
          type: "code",
          title: "t_request（申請くん）",
          lang: "sql",
          code: `SELECT id, title, approver_id, status
FROM t_request
WHERE id = 16;`,
        },
        {
          type: "table",
          headers: ["id", "title", "`approver_id`", "status"],
          rows: [["16", "研修参加", "NULL", "PENDING"]],
        },
        {
          type: "p",
          text: "`approver_id` が NULL です。詳細画面の承認者「未設定」と一致します。申請を登録するときは承認者が必須です。承認ボタンが押された際の処理の仕様も、承認者 ID が入っている前提となっており、未設定のときの考慮はありません。つまり ID 16 は、何らかの理由で作られた、仕様と食い違うレコードです。",
        },
        {
          type: "callout",
          kind: "note",
          title: "テーブル定義で不正データを防ぐ",
          text: "こうした不整合なレコードの作成を防ぐには、DB の `approver_id` に NOT NULL を付けるのが有効です。申請くんのカラム定義は NULL 可のままなので、値が空のレコードがあると、今回のように 500 になります。",
        },
        {
          type: "h2",
          text: "このシナリオの要点",
        },
        {
          type: "ul",
          items: [
            "POST が 500 なら、操作時刻のサーバログを先に見る。「エラーが発生しました」だけでは原因は分からない",
            "スタックトレースでは、まず自分たちが書いたコードの最初の at 行を探し、そこからソースを開く",
            "変数の値が原因なら、その値がセットされている箇所を追う",
          ],
        },
        {
          type: "h2",
          text: "調査の流れの振り返り",
        },
        {
          type: "investigation-flow",
          items: [
            "Network タブで、POST が 500 であることを確認",
            "操作時刻のサーバログで `NullPointerException` を確認",
            "スタックから `RequestService.java:48` を開き、`getApproverId()` が null と分かる",
            "DB で `approver_id` が NULL であることを確認",
          ],
        },
        { type: "quiz", id: "sc-back" },
      ],
    },
    {
      id: "message",
      title: "[障害調査] 申請詳細で承認すると「この申請は承認できません」、ログに例外が無い",
      minutes: 8,
      blocks: [
        {
          type: "h2",
          text: "シナリオ",
        },
        {
          type: "p",
          text: "申請詳細で承認ボタンを押すと、「この申請は承認できません」と出る。一覧には戻らない。",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-network-cannot-approve.jpg",
          alt: "POST /shinsei/requests/11/approve が 500 ではない Network タブ",
          caption: "例：`POST /shinsei/requests/11/approve` は 302 で、詳細へリダイレクトしています。画面に「この申請は承認できません」が出ています。",
        },
        {
          type: "h2",
          text: "いま分かっていること",
        },
        {
          type: "ul",
          items: [
            "山田（yamada）でログイン。申請履歴から ID 11「備品購入」の詳細を開き、承認ボタンを押した。検証用環境。ステータスは APPROVED",
            "Network タブで `POST /shinsei/requests/11/approve` は 302。詳細へリダイレクトしている",
            "操作時刻のログに ERROR もスタックトレースも無い",
          ],
        },
        {
          type: "h2",
          text: "先に見ること",
        },
        {
          type: "p",
          text: "例外やエラーのログが無いので、画面の文言でソース全体を検索しましょう。",
        },
        {
          type: "ol",
          items: [
            "「この申請は承認できません」でソース全体を全文検索する",
            "ヒットがプロパティファイルなら、そのキー（error.cannotApprove など）で参照を辿る",
            "ヒットが Java やテンプレートなら、その if 分岐の条件と、参照元を辿る",
            "ソースに無ければ、文言の一部でも再検索する。それでも無ければ DB、外部 API、jar の自作ライブラリを疑う",
            "申請 ID 11 のステータスなど、分岐の条件になるデータを DB で確認する",
          ],
        },
        {
          type: "h2",
          text: "原因の追跡",
        },
        {
          type: "p",
          text: "「この申請は承認できません」で全文検索すると、2 箇所ヒットします。下の Controller の分岐と、`RequestService.approve` が投げる `throw new ConflictException(\"この申請は承認できません\")` です。`ConflictException` は 409 を返しますが、Network タブで見たのは 302 でした。302 を返しているのは、この Controller の分岐です。",
        },
        {
          type: "code",
          title: "検索でヒットした箇所（申請くん）",
          lang: "java",
          code: `var request = requestService.findById(id, user.getId());
if (!"PENDING".equals(request.getStatus())) {
  redirectAttributes.addFlashAttribute(
      "errorMessage", "この申請は承認できません");
  return "redirect:/requests/" + id;
}
requestService.approve(id, user.getId());`,
        },
        {
          type: "p",
          text: "ID 11 はすでに APPROVED です。PENDING ではないため Controller の分岐に入り、flash メッセージを設定して詳細へ戻ります。throw しておらず、承認処理の本体にも入らないため、例外ログは出ません。",
        },
        {
          type: "callout",
          kind: "note",
          title: "理想的な設計",
          text: "承認できない場合は承認ボタンを押せないようにするのが理想的な設計です。申請くんの詳細は、このシナリオを追えるように、ステータスに関係なくボタンを押せるようにしています。",
        },
        {
          type: "h2",
          text: "このシナリオの要点",
        },
        {
          type: "ul",
          items: [
            "固有の文言があるときは、それが最短の検索語",
            "「エラーが発生しました」だけだとヒットが多すぎる。前後の文やキー名も試す",
            "ソースにヒットしなければ、DB のメッセージマスタや、外部 API が返した文を疑う",
          ],
        },
        {
          type: "h2",
          text: "調査の流れの振り返り",
        },
        {
          type: "investigation-flow",
          items: [
            "Network タブで、POST が 302 であることを確認",
            "操作時刻のログに ERROR もスタックも無いことを確認",
            "画面の文言でソースを検索すると 2 箇所ヒットし、409 を返す `ConflictException` ではなく、302 と一致する Controller の分岐だと分かる",
            "DB で申請 ID 11 の status が APPROVED であることを確認",
          ],
        },
        {
          type: "callout",
          kind: "note",
          title: "ソースに無い文言",
          text: "画面の文が、コードにもプロパティファイルにも無いときは、Java のソースに直接書かれていません。メッセージ用のテーブル、ワークフローや認証サーバの応答 JSON を、Network タブと DB で見ましょう。応答の message をそのまま出していることがあります。",
        },
        { type: "quiz", id: "sc-message" },
      ],
    },
    {
      id: "duplicate-mail",
      title: "[障害調査] 承認すると、申請者に確認メールが 2 通届く",
      minutes: 9,
      blocks: [
        {
          type: "h2",
          text: "シナリオ",
        },
        {
          type: "p",
          text: "承認者の佐藤花子から、「申請者にメールを 2 通送ってしまったかもしれない」と報告があった。実際に、申請者の山田には同じ内容の承認完了メールが 2 通届いている。画面にはエラーが出ておらず、DB の申請レコードは 1 件だけ APPROVED になっている。",
        },
        {
          type: "h2",
          text: "いま分かっていること",
        },
        {
          type: "ul",
          items: [
            "申請者（山田）に、同じ内容の承認完了メールが 2 通届いている",
            "画面にはエラーが出ていない。承認操作自体は成功している",
            "DB の該当レコードは 1 件だけで、ステータスは APPROVED（重複レコードは無い）",
            "承認したのは佐藤花子 1 人。二人の承認者が別々に承認したわけではない",
            "佐藤花子は、申請詳細画面から承認した。承認を押したあと、画面がしばらく変わらなかったと言っている",
            "検証用環境。メールは社内の SMTP サーバから送っている",
          ],
        },
        {
          type: "h2",
          text: "先に見ること",
        },
        {
          type: "p",
          text: "画面の更新とメール送信は別処理です。メールが 2 通なら、メール送信の処理そのものが 2 回走った可能性を疑いましょう。アプリのログで、承認処理が何回実行されたかを確認しましょう。",
        },
        {
          type: "h2",
          text: "原因の追跡",
        },
        {
          type: "h3",
          text: "2 回届いた承認のリクエスト",
        },
        {
          type: "p",
          text: "アプリのログで、該当の申請 ID（13）を検索しました。",
        },
        {
          type: "code",
          title: "操作時刻のサーバログ（申請くん・検証用環境・抜粋）",
          code: `04:12:03.100 INFO  [nio-8080-exec-3] j.c.e.s.i.AccessLogInterceptor : POST /shinsei/requests/13/approve
04:12:03.106 DEBUG [nio-8080-exec-3] j.c.e.s.m.RequestMapper.findById : <==      Total: 1
04:12:03.112 DEBUG [nio-8080-exec-3] j.c.e.s.mapper.RequestMapper.update : ==>  Preparing: UPDATE t_request SET status = ?, updated_at = NOW() WHERE id = ?
04:12:03.115 DEBUG [nio-8080-exec-3] j.c.e.s.mapper.RequestMapper.update : <==    Updates: 1
04:12:05.020 INFO  [nio-8080-exec-7] j.c.e.s.i.AccessLogInterceptor : POST /shinsei/requests/13/approve
04:12:05.026 DEBUG [nio-8080-exec-7] j.c.e.s.m.RequestMapper.findById : <==      Total: 1
04:12:05.031 DEBUG [nio-8080-exec-7] j.c.e.s.mapper.RequestMapper.update : ==>  Preparing: UPDATE t_request SET status = ?, updated_at = NOW() WHERE id = ?
04:12:06.418 DEBUG [nio-8080-exec-3] j.c.e.s.aspect.ServiceLoggingAspect : end RequestService.approve(..)
04:12:06.425 DEBUG [nio-8080-exec-7] j.c.e.s.mapper.RequestMapper.update : <==    Updates: 1
04:12:09.702 DEBUG [nio-8080-exec-7] j.c.e.s.aspect.ServiceLoggingAspect : end RequestService.approve(..)`,
        },
        {
          type: "p",
          text: "同じ `POST /shinsei/requests/13/approve` が、`nio-8080-exec-3` と `nio-8080-exec-7` という別々のスレッドで、約 2 秒の間隔で 2 回実行されています。1 回目は `update` のあと、`end` まで約 3 秒かかっています。佐藤花子に確認すると、画面が変わらなかったので、もう一度承認を押し、確認ダイアログでも OK を選んでいました。",
        },
        {
          type: "h3",
          text: "承認ボタンの JavaScript",
        },
        {
          type: "p",
          text: "申請詳細画面の承認フォームを見ましょう。",
        },
        {
          type: "code",
          title: "申請詳細の承認フォーム（申請くん・detail.html）",
          lang: "html",
          code: `<form class="js-approve-confirm"
      th:action="@{/requests/{id}/approve(id=\${requestItem.id})}"
      method="post">
  <input type="hidden" th:name="\${_csrf.parameterName}" th:value="\${_csrf.token}" />
  <button type="submit" class="btn-approve">承認</button>
</form>`,
        },
        {
          type: "p",
          text: "`js-approve-confirm` というクラスが付いています。これを使っている JS を探しましょう。",
        },
        {
          type: "code",
          title: "app.js（申請くん）",
          lang: "javascript",
          highlightLines: [2, 3, 4],
          code: `// 確認ダイアログの文言をそろえる。画面ごとの JS からも呼びます。
function confirmAction(actionName) {
  return window.confirm(actionName + "してよいですか？");
}

document.querySelectorAll("form.js-approve-confirm").forEach((form) => {
  form.addEventListener("submit", (event) => {
    if (!confirmAction("承認")) {
      event.preventDefault();
    }
  });
});`,
        },
        {
          type: "p",
          text: "確認ダイアログで「キャンセル」を選んだときだけ、送信を止めています。「OK」を選ぶと、ボタンを無効化することも、二重に送れないようにすることもなく、そのまま通常のフォーム送信が進みます。この確認は、うっかり押したことに気づくためのもので、二重送信を防ぐ仕組みではありません。",
        },
        {
          type: "h3",
          text: "承認の処理と更新の SQL",
        },
        {
          type: "p",
          text: "承認の処理自体が、この二重送信に耐えられるかを見ます。詳細画面の Controller にも、承認前に同じ `status` の判定があります（シナリオ「この申請は承認できません」で見た分岐です）。ただし、2 回目が届いた `04:12:05.020` の時点では、1 回目のトランザクションはまだ確定していません。2 回目には 1 回目の未確定の更新が見えず、確定済みの古い値の `PENDING` を読むので、判定を通過してしまいます。",
        },
        {
          type: "code",
          title: "RequestService.approve（申請くん）",
          lang: "java",
          code: `RequestEntity request = requestMapper.findById(requestId, approverId);
if (request == null) {
  throw new NotFoundException("指定した申請は無い、または見る権限がありません。");
}
if (!request.getApproverId().equals(approverId)) {
  throw new ForbiddenException("承認権限がありません");
}
if (!"PENDING".equals(request.getStatus())) {
  throw new ConflictException("この申請は承認できません");
}
request.setStatus("APPROVED");
requestMapper.update(request);
mailService.notifyApplicant(request);`,
        },
        {
          type: "p",
          text: "`status` を読んで `PENDING` かどうかを判定したあと、別の SQL で更新しています。この更新の SQL を見ましょう。",
        },
        {
          type: "code",
          title: "RequestMapper.xml の update（申請くん）",
          lang: "xml",
          code: `<update id="update">
  UPDATE t_request
     SET status = #{status},
         updated_at = NOW()
   WHERE id = #{id}
</update>`,
        },
        {
          type: "p",
          text: "`WHERE` に `status = 'PENDING'` のような条件がありません。1 回目が更新したレコードは、まだ確定していません。そのため、2 回目の `update`（`04:12:05.031`）は、1 回目の確定まで待たされます。2 回目の `Updates: 1` がログに出るのが `04:12:06.425` なのは、この待ちのためです。待ったあとも `WHERE` に状態の条件が無いので、そのまま更新し、`mailService.notifyApplicant` まで進んでしまいます。",
        },
        {
          type: "p",
          text: "1 回目が確定するまで約 3 秒かかったのは、`approve` が `@Transactional` で、その中でメールを送っているからです。トランザクションは、SMTP サーバの応答を待ってメール送信が終わるまで確定しません。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "`@Transactional` は同時実行を防がない",
          text: "`@Transactional` は、1 つのリクエストの中の複数の SQL を 1 つの単位にまとめる仕組みで、複数のリクエストが同時に来ることを防ぐものではありません。二重に送信された 2 つのリクエストは、それぞれ別のトランザクションとして、並行して処理されます。",
        },
        {
          type: "p",
          text: "分離レベルや、楽観ロック・悲観ロックといった防ぎ方は、「Java アプリの構成」の「トランザクションと同時実行」で扱います。",
          link: {
            label: "トランザクションと同時実行",
            to: "/tracks/java-map/transaction",
          },
        },
        {
          type: "h2",
          text: "このシナリオの要点",
        },
        {
          type: "ul",
          items: [
            "`window.confirm` の確認ダイアログは、うっかり押したことに気づくためのもので、二重送信を防ぐ仕組みではありません",
            "SQL の `WHERE` に、更新前提の状態（この例では `status = 'PENDING'`）を含めないと、読んでから書くまでの間に他の処理が割り込む余地が残ります",
          ],
        },
        {
          type: "h2",
          text: "調査の流れの振り返り",
        },
        {
          type: "investigation-flow",
          items: [
            "メールが 2 通届いていること、画面にはエラーが無く DB のレコードは 1 件だけであることを確認",
            "アプリのログで、同じ申請への `approve` 処理が、別スレッドで約 2 秒の間隔で 2 回実行されていることを確認",
            "承認フォームに付いた `js-approve-confirm` から `app.js` を辿り、確認ダイアログは二重送信を防ぐ仕組みではないことを確認",
            "`RequestService.approve` が `status` を読んでから判定しており、`update` の SQL に `status` の条件が無いことを確認",
            "1 回目はトランザクションの中のメール送信で確定が約 3 秒遅れ、そのあいだに届いた 2 回目が確定済みの古い `PENDING` を読んだと分かる",
            "二重送信と、`update` に更新前提の `status` 条件が無いことから、同じ申請で承認処理とメール送信が 2 回走ったと特定",
          ],
        },
        { type: "quiz", id: "sc-duplicate-mail" },
      ],
    },
    {
      id: "mail-silent",
      title: "[障害調査] 承認は成功するのに、申請者への通知メールが届かない",
      minutes: 10,
      blocks: [
        {
          type: "h2",
          text: "シナリオ",
        },
        {
          type: "p",
          text: "佐藤花子が ID 13「休暇申請」を承認すると、画面は承認済みに変わり、エラーは出ない。しかし、申請者の山田太郎に確認したところ、通知メールが届いていない。",
        },
        {
          type: "h2",
          text: "いま分かっていること",
        },
        {
          type: "ul",
          items: [
            "佐藤花子（承認者）でログイン。検証用環境。ID 13「休暇申請」を承認した",
            "画面は承認済みに変わり、エラーメッセージは出ていない",
            "申請者の山田太郎に確認したが、通知メールは届いていない",
          ],
        },
        {
          type: "h2",
          text: "先に見ること",
        },
        {
          type: "p",
          text: "Network タブを見ましょう。`POST /shinsei/requests/13/approve` は成功しており、ステータスコードもエラーを示していません。画面にも何も出ていないので、次はサーバ側のログです。",
        },
        {
          type: "h2",
          text: "原因の追跡",
        },
        {
          type: "p",
          text: "操作時刻のアプリログを見ましょう。",
        },
        {
          type: "code",
          title: "操作時刻のサーバログ（申請くん・検証用環境）",
          lang: "text",
          highlightLines: [4],
          code: `10:15:03.100 DEBUG [nio-8080-exec-4] j.c.e.s.aspect.ServiceLoggingAspect : start RequestService.approve(..)
10:15:03.105 DEBUG [nio-8080-exec-4] j.c.e.s.mapper.RequestMapper.update : ==>  Preparing: UPDATE t_request SET status = ?, updated_at = NOW() WHERE id = ?
10:15:03.107 DEBUG [nio-8080-exec-4] j.c.e.s.mapper.RequestMapper.update : <==    Updates: 1
10:15:03.110 WARN  [nio-8080-exec-4] j.c.e.shinsei.service.MailService : 通知メールの送信に失敗しました requestId=13
10:15:03.111 DEBUG [nio-8080-exec-4] j.c.e.s.aspect.ServiceLoggingAspect : end RequestService.approve(..)`,
        },
        {
          type: "p",
          text: "DB の更新（`Updates: 1`）は成功しています。その直後に `MailService` の `WARN` があり、通知メールの送信に失敗したと分かります。ただし、この行には例外のクラス名もスタックトレースもありません。`WARN` の文言をソースで検索しましょう。",
        },
        {
          type: "code",
          title: "MailService.java（申請くん）",
          lang: "java",
          highlightLines: [5, 9],
          highlightKind: "error",
          code: `public void notifyApplicant(RequestEntity request) {
  try {
    SimpleMailMessage message = new SimpleMailMessage();
    message.setTo(request.getApplicantEmail());
    message.setSubject(request.getTitle().substring(0, 10) + " が承認されました");
    message.setText(request.getTitle() + " が承認されました。");
    mailSender.send(message);
  } catch (Exception e) {
    log.warn("通知メールの送信に失敗しました requestId={}", request.getId());
  }
}`,
        },
        {
          type: "p",
          text: "`catch (Exception e)` で例外を捕まえていますが、ログには `e` を渡していません。これでは、例外の種類もスタックトレースも残らず、`WARN` の 1 行だけが手がかりになります。原因を確かめるには、いったん `log.warn(\"...\", e)` のようにログへ `e` を渡すよう直し、検証用環境で、未承認の別の申請を承認して再現させましょう。デバッガでこの `catch` にブレークポイントを張っても、同じ変数を確認できます。",
        },
        {
          type: "code",
          title: "e を渡して再現させたログ（申請くん）",
          lang: "text",
          highlightLines: [2],
          code: `10:15:03.110 WARN  [nio-8080-exec-4] j.c.e.shinsei.service.MailService : 通知メールの送信に失敗しました requestId=13
java.lang.StringIndexOutOfBoundsException: begin 0, end 10, length 4
    at java.base/java.lang.String.checkBoundsBeginEnd(String.java:4602)
    at java.base/java.lang.String.substring(String.java:2707)
    at jp.co.example.shinsei.service.MailService.notifyApplicant(MailService.java:20)`,
        },
        {
          type: "p",
          text: "`StringIndexOutOfBoundsException` です。原因は `request.getTitle().substring(0, 10)` でした。「休暇申請」は 4 文字しかなく、先頭 10 文字を切り出そうとして例外になっています。長い件名を短くするための処理ですが、10 文字に満たない件名を考慮していません。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "catch は握りつぶさない",
          text: "`catch (Exception e)` は、SMTP の一時的な失敗のような「想定内の失敗」だけでなく、`substring` の範囲外アクセスのような「バグによる例外」まで一緒に捕まえてしまいます。ログに `e` を渡さずにメッセージだけ出すと、どちらが起きたのか区別できません。想定内の失敗と、バグによる例外は、分けて扱いましょう。",
        },
        {
          type: "h2",
          text: "このシナリオの要点",
        },
        {
          type: "ul",
          items: [
            "画面にエラーが出ない不具合は、`catch` で例外が握りつぶされていないかを疑う",
            "`catch (Exception e)` は、想定していない種類の例外まで一緒に捕まえてしまう。ログに `e` を渡さないと、原因の手がかりが消える",
            "件数やテストデータが偏っていると、境界値のバグ（今回は 10 文字未満の件名）に気づかないまま本番へ出ることがある",
          ],
        },
        {
          type: "h2",
          text: "調査の流れの振り返り",
        },
        {
          type: "investigation-flow",
          items: [
            "Network タブで `POST /shinsei/requests/13/approve` が成功しており、画面にもエラーが無いことを確認",
            "アプリログで、DB 更新の直後に `MailService` の `WARN` があるが、例外の詳細が無いことを確認",
            "`catch (Exception e)` がログに `e` を渡していないと分かる",
            "ログに `e` を渡して再現させ、`StringIndexOutOfBoundsException` と分かる",
            "`request.getTitle().substring(0, 10)` が原因で、10 文字未満の件名で例外になることを特定",
          ],
        },
        { type: "quiz", id: "sc-mail-silent" },
      ],
    },
    {
      id: "db",
      title: "[障害調査] 検証用環境だけ、申請一覧が 0 件",
      minutes: 8,
      blocks: [
        {
          type: "h2",
          text: "シナリオ",
        },
        {
          type: "p",
          text: "申請一覧画面が、検証用環境だけ 0 件になる。ローカル環境では、同じログインユーザで 4 件出る。",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-network-list-empty.jpg",
          alt: "申請一覧が 0 件のとき、GET /shinsei/requests が 200 の Network タブ",
          caption: "例：`GET /shinsei/requests` は 200、`text/html` です。画面は 0 件ですが、応答自体は成功しています。",
        },
        {
          type: "h2",
          text: "いま分かっていること",
        },
        {
          type: "ul",
          items: [
            "Network タブは `GET /shinsei/requests` が 200、`text/html`",
            "画面にエラーは出ていない",
            "デプロイされているコードは、ローカルと同じ commit / タグだ",
          ],
        },
        {
          type: "h2",
          text: "先に見ること",
        },
        {
          type: "p",
          text: "応答は成功しています。フロントや CSS の問題でも、500 でもありません。実行された SQL を見て、同じ SQL を、アプリが接続している DB で実行しましょう。",
        },
        { type: "diagram", name: "front-back", caption: "データは DB にある。実行された SQL の条件で、アプリが接続している DB を見る。" },
        {
          type: "h2",
          text: "原因の追跡",
        },
        {
          type: "h3",
          text: "実行された SQL",
        },
        {
          type: "p",
          text: "操作時刻のログで `findMine` を見ましょう。",
        },
        {
          type: "code",
          title: "操作時刻のサーバログ（申請くん）",
          lang: "text",
          code: `==>  Preparing: SELECT r.id, r.title, r.status, r.applicant_id, r.approver_id, r.applicant_email, r.created_at,
       a.display_name AS applicant_name, v.display_name AS approver_name
FROM t_request r
JOIN t_user a ON a.id = r.applicant_id
LEFT JOIN t_user v ON v.id = r.approver_id
WHERE (r.applicant_id = ? OR r.approver_id = ?)
AND r.status = 'PENDING'
ORDER BY r.created_at DESC
==> Parameters: 7(Long), 7(Long)
<==      Total: 0`,
        },
        {
          type: "p",
          text: "`Parameters` は 7, 7、`Total` は 0 です。",
        },
        {
          type: "h3",
          text: "2 つの環境の DB を比べる",
        },
        {
          type: "p",
          text: "検証用環境の DB で、同じ条件を実行してみましょう。",
        },
        {
          type: "code",
          title: "t_request（申請くん・検証用環境）",
          lang: "sql",
          code: `SELECT id, title, status, applicant_id, approver_id
FROM t_request
WHERE (applicant_id = 7 OR approver_id = 7)
  AND status = 'PENDING';`,
        },
        {
          type: "table",
          headers: ["id", "title", "status", "`applicant_id`", "`approver_id`"],
          rows: [],
          empty: "0 レコード",
        },
        {
          type: "p",
          text: "検証用環境の DB では、レコードが 0 件です。次に、ローカル環境で同じ SQL を実行してみましょう。",
        },
        {
          type: "code",
          title: "t_request（申請くん・ローカル環境）",
          lang: "sql",
          code: `SELECT id, title, status, applicant_id, approver_id
FROM t_request
WHERE (applicant_id = 7 OR approver_id = 7)
  AND status = 'PENDING';`,
        },
        {
          type: "table",
          headers: ["id", "title", "status", "`applicant_id`", "`approver_id`"],
          rows: [
            ["16", "研修参加", "PENDING", "7", "NULL"],
            ["13", "休暇申請", "PENDING", "7", "3"],
            ["15", "出張旅費", "PENDING", "3", "7"],
            ["12", "交通費申請", "PENDING", "7", "3"],
          ],
        },
        {
          type: "p",
          text: "ローカル環境では 4 件あります。WHERE は検証用環境と同じなので、違うのは各環境の DB に入っているレコードです。",
        },
        {
          type: "h3",
          text: "承認済みのレコード",
        },
        {
          type: "p",
          text: "検証用環境で、`status` の条件だけを外して、山田に関係する申請を見てみましょう。",
        },
        {
          type: "code",
          title: "t_request（申請くん・検証用環境・status の条件なし）",
          lang: "sql",
          code: `SELECT id, title, status, updated_at
FROM t_request
WHERE (applicant_id = 7 OR approver_id = 7);`,
        },
        {
          type: "table",
          headers: ["id", "title", "status", "`updated_at`"],
          rows: [
            ["11", "備品購入", "APPROVED", "2026-04-12 10:03:00"],
            ["12", "交通費申請", "APPROVED", "2026-08-29 17:42:10"],
            ["13", "休暇申請", "APPROVED", "2026-08-29 17:42:31"],
            ["15", "出張旅費", "APPROVED", "2026-08-29 17:43:05"],
          ],
        },
        {
          type: "p",
          text: "山田に関係する申請は 4 件あり、どれも `APPROVED` です。そのうち 3 件は、`updated_at` が 2026-08-29 の夕方の 1 分ほどのあいだに並んでいます。検証の担当者に聞くと、その日の動作確認でまとめて承認していました。",
        },
        {
          type: "p",
          text: "申請一覧は、未承認（`PENDING`）だけを出す画面です。検証用環境では山田に関係する申請がすべて承認済みなので、0 件はコードどおりの動きです。原因は、検証用環境のデータでした。一覧を確認するには、未承認の申請を新しく登録するなど、テスト用のデータを用意しましょう。",
        },
        {
          type: "h2",
          text: "このシナリオの要点",
        },
        {
          type: "ul",
          items: [
            "GET が 200 で件数が違うなら、コード通読より先に、実行された SQL とその条件のレコードを見る",
            "同じ SQL を、アプリが接続している DB で実行し、画面と同じ 0 件なら、コードよりその DB のレコードを疑う",
            "WHERE の条件を 1 つずつ外して実行すると、どの条件で 0 件になっているかが分かる。0 件が仕様どおりのこともある",
          ],
        },
        {
          type: "h2",
          text: "調査の流れの振り返り",
        },
        {
          type: "investigation-flow",
          items: [
            "Network タブで、GET が 200 であることを確認",
            "実行された SQL とその条件を確認",
            "同じ条件で DB を検索し、レコードが 0 件であることを確認",
            "ローカルの DB では同じ条件で 4 件あり、違いは各環境の DB のレコードだと分かる",
            "検証用環境で `status` の条件を外すと、山田に関係する申請はすべて `APPROVED` で、2026-08-29 の動作確認でまとめて承認されていたと分かる",
          ],
        },
        { type: "quiz", id: "sc-db" },
      ],
    },
    {
      id: "history",
      title: "[障害調査] 申請履歴検索の結果が不正",
      minutes: 12,
      blocks: [
        {
          type: "h2",
          text: "シナリオ",
        },
        {
          type: "p",
          text: "申請履歴画面で、件名を「申請」、ステータスを「承認済み」にして検索すると、未承認のレコードが出る。エラーメッセージは出ない。",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-history-search.jpg",
          alt: "件名は申請、ステータスは承認済みなのに、PENDING のレコードが出ている申請履歴",
          caption: "件名は「申請」、ステータスは「承認済み」です。表は休暇申請と交通費申請の 2 件で、どちらも PENDING です。",
        },
        {
          type: "h2",
          text: "いま分かっていること",
        },
        {
          type: "ul",
          items: [
            "山田（yamada）でログイン。検証用環境。申請履歴で件名「申請」、ステータス「承認済み」を選んで検索した",
            "申請日は空",
            "画面にエラーは出ていない",
          ],
        },
        {
          type: "h2",
          text: "先に見ること",
        },
        {
          type: "p",
          text: "Network タブを見ると、`GET /shinsei/requests/history` は 200 です。クエリに `title=申請` と `status=APPROVED` があるので、画面で指定した検索条件はリクエストに含まれてサーバに届いています。なので、次はサーバ側の処理を追います。",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-network-history-search.jpg",
          alt: "申請履歴の検索 GET が 200 で、クエリに title=申請 と status=APPROVED がある Network タブ",
        },
        {
          type: "h2",
          text: "原因の追跡",
        },
        {
          type: "h3",
          text: "Controller と Service",
        },
        {
          type: "p",
          text: "画面に表示している検索結果は、テンプレートが `${results}` から出しています。Controller で `results` に何を載せているかを見ましょう。",
        },
        {
          type: "code",
          title: "RequestController.history（申請くん）",
          lang: "java",
          highlightLines: [13, 14, 15, 16],
          code: `@GetMapping("/history")
public String history(
    @RequestParam(value = "title", required = false) String title,
    @RequestParam(value = "requestStatus", required = false) String requestStatus,
    @RequestParam(value = "createdFrom", required = false) String createdFrom,
    @RequestParam(value = "createdTo", required = false) String createdTo,
    Model model,
    @AuthenticationPrincipal LoginUser user
) {
  model.addAttribute("searchTitle", title);
  model.addAttribute("createdFrom", createdFrom);
  model.addAttribute("createdTo", createdTo);
  model.addAttribute(
      "results",
      requestService.searchHistory(user.getId(), title, requestStatus, createdFrom, createdTo)
  );
  return "request/history";
}`,
        },
        {
          type: "p",
          text: "results の中身は `searchHistory` の戻り値です。Service は引数を Mapper に渡しているだけです。",
        },
        {
          type: "code",
          title: "RequestService.searchHistory（申請くん）",
          lang: "java",
          code: `public List<RequestEntity> searchHistory(
    Long userId,
    String title,
    String requestStatus,
    String createdFrom,
    String createdTo
) {
  return requestMapper.searchHistory(userId, title, requestStatus, createdFrom, createdTo);
}`,
        },
        {
          type: "h3",
          text: "実行された SQL",
        },
        {
          type: "p",
          text: "操作時刻の MyBatis ログが、実際に走った SQL です。",
        },
        {
          type: "code",
          title: "操作時刻のサーバログ（申請くん）",
          lang: "text",
          code: `==>  Preparing: SELECT r.id, r.title, r.status, r.applicant_id, r.approver_id, r.applicant_email, r.created_at, r.updated_at,
       a.display_name AS applicant_name, v.display_name AS approver_name
FROM t_request r
JOIN t_user a ON a.id = r.applicant_id
LEFT JOIN t_user v ON v.id = r.approver_id
WHERE (r.applicant_id = ? OR r.approver_id = ?)
AND r.title LIKE CONCAT('%', ?, '%')
ORDER BY r.created_at DESC
==> Parameters: 7(Long), 7(Long), 申請(String)
<==      Total: 2`,
        },
        {
          type: "p",
          text: "WHERE に `title` の条件はあり、`status` がありません。この SQL を DB で実行すると、画面と同じ 2 件です。",
        },
        {
          type: "code",
          title: "t_request（申請くん・検証用環境）",
          lang: "sql",
          code: `SELECT id, title, status, applicant_id, approver_id
FROM t_request
WHERE (applicant_id = 7 OR approver_id = 7)
  AND title LIKE '%申請%'
ORDER BY created_at DESC;`,
        },
        {
          type: "table",
          headers: ["id", "title", "status", "`applicant_id`", "`approver_id`"],
          rows: [
            ["13", "休暇申請", "PENDING", "7", "3"],
            ["12", "交通費申請", "PENDING", "7", "3"],
          ],
        },
        {
          type: "h3",
          text: "Mapper の XML",
        },
        {
          type: "p",
          text: "Mapper の XML を開き、SQL に `status` の絞り込み条件を足している箇所を見ましょう。",
        },
        {
          type: "code",
          title: "RequestMapper.xml の searchHistory（申請くん）",
          lang: "xml",
          highlightLines: [5, 6],
          code: `WHERE (r.applicant_id = #{userId} OR r.approver_id = #{userId})
<if test="title != null and title != ''">
  AND r.title LIKE CONCAT('%', #{title}, '%')
</if>
<if test="requestStatus != null and requestStatus != ''">
  AND r.status = #{requestStatus}
</if>
<if test="createdFrom != null and createdFrom != ''">
  AND r.created_at &gt;= #{createdFrom}
</if>`,
        },
        {
          type: "p",
          text: "`requestStatus` が空でなければ、SQL に `AND r.status = #{requestStatus}` が足されます。",
        },
        {
          type: "h3",
          text: "Controller の引数とフォームの `name`",
        },
        {
          type: "p",
          text: "この `requestStatus` をセットしている元は、Controller の引数です。",
        },
        {
          type: "code",
          title: "RequestController.history（申請くん）",
          lang: "java",
          highlightLines: [4, 15],
          code: `@GetMapping("/history")
public String history(
    @RequestParam(value = "title", required = false) String title,
    @RequestParam(value = "requestStatus", required = false) String requestStatus,
    @RequestParam(value = "createdFrom", required = false) String createdFrom,
    @RequestParam(value = "createdTo", required = false) String createdTo,
    Model model,
    @AuthenticationPrincipal LoginUser user
) {
  model.addAttribute("searchTitle", title);
  model.addAttribute("createdFrom", createdFrom);
  model.addAttribute("createdTo", createdTo);
  model.addAttribute(
      "results",
      requestService.searchHistory(user.getId(), title, requestStatus, createdFrom, createdTo)
  );
  return "request/history";
}`,
        },
        {
          type: "p",
          text: "`@RequestParam` の value が `requestStatus` なので、Spring は HTTP リクエストから `requestStatus` を探します。しかし、Network タブを見るとクエリパラメータ名は `status` でした。HTTP リクエストに載っている名前は、この `status` です。",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-network-history-search-request.jpg",
          alt: "申請履歴の検索 GET の Payload。Query String Parameters に title と status がある",
          caption: "Payload の Query String Parameters。ステータス側の名前は `status` です。サーバが探す `requestStatus` とは違います。",
          size: "small",
        },
        {
          type: "code",
          title: "申請履歴の検索フォーム（申請くん）",
          lang: "html",
          highlightLines: [3, 7],
          code: `<label>
  件名
  <input type="text" name="title" />
</label>
<label>
  ステータス
  <select name="status">
    <option value="">すべて</option>
    <option value="PENDING">未承認</option>
    <option value="APPROVED">承認済み</option>
  </select>
</label>`,
        },
        {
          type: "p",
          text: "フォームの `name` は `status`、サーバ側の識別子は `requestStatus` です。リクエストには `status=APPROVED` が載っていますが、Spring が `@RequestParam` の引数に入れるのは、名前が一致したパラメータだけです。名前が違うので値は渡らず、SQL の条件に `status` が入りません。件名の `name` は `title` で、`@RequestParam` の `title` と一致しているので、件名の「申請」は SQL の条件に入っています。",
        },
        {
          type: "h2",
          text: "このシナリオの要点",
        },
        {
          type: "ul",
          items: [
            "件数がおかしくても 200 なら、検索結果の元になっている変数から追う",
            "MyBatis の SQL を DB で実行し、画面と同じなら、その SQL の条件を疑う",
            "WHERE に使っている変数を、Mapper → Service → Controller → フォームの `name` まで辿る",
          ],
        },
        {
          type: "h2",
          text: "調査の流れの振り返り",
        },
        {
          type: "investigation-flow",
          items: [
            "Network タブで、クエリに `title=申請` と `status=APPROVED` があることを確認",
            "検索結果が `${results}` であること、`searchHistory` の戻り値であることを確認",
            "MyBatis の SQL を DB で実行し、画面と同じ 2 件であることを確認",
            "Mapper の XML で、`status` 条件の変数が `requestStatus` だと分かる",
            "`requestStatus` を Controller まで辿り、`@RequestParam` の value だと分かる",
            "フォームの `name` が `status` で、サーバ側の `requestStatus` と不一致だと分かる",
          ],
        },
        { type: "quiz", id: "sc-history" },
      ],
    },
    {
      id: "history-back",
      title: "[障害調査] 申請履歴から詳細を開いて戻ると、検索条件が消える",
      minutes: 10,
      blocks: [
        {
          type: "h2",
          text: "シナリオ",
        },
        {
          type: "p",
          text: "申請履歴で件名「研修」、ステータス「未承認」を検索すると 1 件だけ出る。その行から詳細を開き、「← 申請履歴」で一覧に戻ると、絞り込みが消えて全件が表示される。エラーメッセージは出ない。",
        },
        {
          type: "h2",
          text: "いま分かっていること",
        },
        {
          type: "ul",
          items: [
            "山田（yamada）でログイン。検証用環境。",
            "申請履歴で件名「研修」、ステータス「未承認」を検索すると、1 件だけ表示される",
            "その行から詳細を開き、「← 申請履歴」で戻ると、絞り込みの無い全件が表示される",
            "画面にエラーは出ていない",
          ],
        },
        {
          type: "h2",
          text: "先に見ること",
        },
        {
          type: "p",
          text: "Network タブを見ましょう。詳細を開く `GET /shinsei/requests/16?from=history` は 200 です。「← 申請履歴」を押したあとの `GET /shinsei/requests/history` も 200 ですが、検索したときに付いていたはずのクエリパラメータがありません。",
        },
        {
          type: "code",
          title: "Network タブ（申請くん）",
          lang: "text",
          code: `GET /shinsei/requests/16?from=history          200
GET /shinsei/requests/history                   200`,
        },
        // 教材用の意図（読者には表示されない）:
        // - ここはブラウザが送ったクエリの話なので、フォームの name に合わせて `status=PENDING` と書く。
        //   `requestStatus` は Controller の @RequestParam 側の名前で、リクエストには載らない。
        // - name（status）と @RequestParam（requestStatus）の不一致は、シナリオ「申請履歴検索の結果が不正」用の
        //   意図的なバグ（shinsei-kun/NOTES.md）。本文を requestStatus に戻したり、申請くん側の名前を揃えたりしない。
        {
          type: "p",
          text: "検索したときのクエリ（`title=研修`、`status=PENDING`）が、戻ったときのリクエストに載っていません。フォームを再送信したわけではないので、次は「← 申請履歴」のリンク先をサーバがどう組み立てているかを追います。",
        },
        {
          type: "h2",
          text: "原因の追跡",
        },
        {
          type: "h3",
          text: "「戻る」の URL を組み立てる処理",
        },
        {
          type: "p",
          text: "詳細画面の「戻る」リンクは、テンプレートの `backTo` をそのまま `href` にしています。",
        },
        {
          type: "code",
          title: "detail.html（申請くん・抜粋）",
          lang: "html",
          code: `<p class="back"><a th:href="@{\${backTo}}" th:text="\${backLabel}">← 申請一覧</a></p>`,
        },
        {
          type: "p",
          text: "`backTo` は Controller の `detail` メソッドがセットしています。履歴から来たとき（`from=history`）は、`buildHistoryBackUrl` の戻り値です。",
        },
        {
          type: "code",
          title: "RequestController.detail（申請くん）",
          lang: "java",
          highlightLines: [10, 11],
          code: `public String detail(
    @PathVariable Long id,
    @RequestParam(value = "from", required = false) String from,
    Model model,
    @AuthenticationPrincipal LoginUser user,
    HttpSession session
) {
  model.addAttribute("requestItem", requestService.findById(id, user.getId()));
  model.addAttribute("currentUserId", user.getId());
  if ("history".equals(from)) {
    model.addAttribute("backLabel", "← 申請履歴");
    model.addAttribute("backTo", buildHistoryBackUrl(session));
  } else {
    model.addAttribute("backLabel", "← 申請一覧");
    model.addAttribute("backTo", "/requests");
  }
  return "request/detail";
}`,
        },
        {
          type: "p",
          text: "`buildHistoryBackUrl` は、セッションから検索条件を取り出して URL を組み立てています。",
        },
        {
          type: "code",
          title: "RequestController.buildHistoryBackUrl（申請くん）",
          lang: "java",
          highlightLines: [2],
          code: `private String buildHistoryBackUrl(HttpSession session) {
  var condition = (HistorySearchCondition) session.getAttribute("historyCondition");
  if (condition == null) {
    return "/requests/history";
  }
  return UriComponentsBuilder.fromPath("/requests/history")
      .queryParamIfPresent("title", Optional.ofNullable(condition.getTitle()))
      .queryParamIfPresent("requestStatus", Optional.ofNullable(condition.getRequestStatus()))
      .queryParamIfPresent("createdFrom", Optional.ofNullable(condition.getCreatedFrom()))
      .queryParamIfPresent("createdTo", Optional.ofNullable(condition.getCreatedTo()))
      .toUriString();
}`,
        },
        {
          type: "p",
          text: "ここで読んでいるキーは `historyCondition` です。戻り先のクエリ名が `requestStatus` なのは、`history` の `@RequestParam` に合わせているためです。フォームの `name`（`status`）とのずれは、シナリオ「申請履歴検索の結果が不正」で扱った別の不具合です。",
        },
        {
          type: "h3",
          text: "検索条件を保存する処理",
        },
        {
          type: "p",
          text: "検索条件をセッションに保存している側も見てみましょう。",
        },
        {
          type: "code",
          title: "RequestController.history（申請くん）",
          lang: "java",
          highlightLines: [2, 3],
          code: `public String history(/* 省略 */ HttpSession session) {
  session.setAttribute(
      "historySearchCondition",
      new HistorySearchCondition(title, requestStatus, createdFrom, createdTo));
  // ...
}`,
        },
        {
          type: "p",
          text: "保存しているキーは `historySearchCondition`、読んでいるキーは `historyCondition` です。名前は似ていますが、キー名として一致していません。`HttpSession` は、`setAttribute` で使ったキーと同じ文字列で `getAttribute` しないと値を取り出せない仕組みなので、`buildHistoryBackUrl` の `condition` は毎回 `null` になり、クエリの無い `/requests/history` に戻ります。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "セッションのキーは、ただの文字列",
          text: "`setAttribute` と `getAttribute` のキーは、どちらも普通の `String` です。コンパイラは 2 つの文字列リテラルが一致しているかまでは検査しないので、`historySearchCondition` と `historyCondition` のような似た名前の食い違いは、実行するまで気づけません。疑うときは、保存している側と取り出している側のキーの文字列を並べて見比べましょう。",
        },
        {
          type: "h2",
          text: "このシナリオの要点",
        },
        {
          type: "ul",
          items: [
            "エラーが出ない不具合は、まず届いているリクエストの中身を見る。今回はクエリパラメータの有無から、サーバ側で条件が復元できていないと分かる",
            "`HttpSession` の `setAttribute` と `getAttribute` は、キーの文字列が完全に一致しないと結び付かない。片方だけ直しても直らない",
            "同じ値を扱うキーが複数箇所に文字列リテラルで書かれていると、この種の食い違いが起きやすい",
          ],
        },
        {
          type: "h2",
          text: "調査の流れの振り返り",
        },
        {
          type: "investigation-flow",
          items: [
            "Network で、戻ったあとの `GET /shinsei/requests/history` にクエリパラメータが無いと分かる",
            "戻るリンクの `href` が、モデルの `backTo` から来ていると分かる",
            "`backTo` が `buildHistoryBackUrl` の戻り値だと分かる",
            "`buildHistoryBackUrl` がセッションから読むキーが `historyCondition` だと分かる",
            "検索時にセッションへ保存しているキーは `historySearchCondition` で、読むときのキーと違うと分かる",
          ],
        },
        { type: "quiz", id: "sc-history-back" },
      ],
    },
    {
      id: "history-approved-at",
      title: "[障害調査] 申請履歴の「承認日時」が、承認済みでも空欄になる",
      minutes: 10,
      blocks: [
        {
          type: "h2",
          text: "シナリオ",
        },
        {
          type: "p",
          text: "申請履歴を条件なしで表示すると、申請は正しい件数で出る。ただし、新しく追加された「承認日時」の列が、承認済みの「備品購入」も含めて、どの行も「-」のままになっている。",
        },
        {
          type: "h2",
          text: "いま分かっていること",
        },
        {
          type: "ul",
          items: [
            "山田（yamada）でログイン。検証用環境。申請履歴を、検索条件を入れずに表示した",
            "山田に関係する申請が正しい件数で表示される。承認済み（APPROVED）の「備品購入」も出ている",
            "「承認日時」の列だけ、承認済みの行も含めて、どれも「-」になっている",
            "画面にエラーは出ていない",
          ],
        },
        {
          type: "h2",
          text: "先に見ること",
        },
        {
          type: "p",
          text: "Network タブを見ましょう。`GET /shinsei/requests/history` は 200 で、件数も想定どおりです。画面は HTML の応答なので、Network タブだけでは「承認日時」の中身までは分かりません。次はテンプレートとサーバ側です。",
        },
        {
          type: "h2",
          text: "原因の追跡",
        },
        {
          type: "h3",
          text: "テンプレートと Entity",
        },
        {
          type: "p",
          text: "まずテンプレートで、「承認日時」がどの値を出しているかを確認しましょう。",
        },
        {
          type: "code",
          title: "history.html（申請くん・抜粋）",
          lang: "html",
          highlightLines: [1],
          code: `<td th:text="\${item.approvedAt != null ? #temporals.format(item.approvedAt, 'yyyy-MM-dd HH:mm') : '-'}">-</td>`,
        },
        {
          type: "p",
          text: "`item.approvedAt` を見ています。`approvedAt` が `null` なら `-` を出す作りなので、常に `-` ということは `approvedAt` が毎回 `null` だと分かります。`RequestEntity` にこのフィールドはあります。",
        },
        {
          type: "code",
          title: "RequestEntity.java（申請くん・抜粋）",
          lang: "java",
          highlightLines: [2],
          code: `private LocalDateTime createdAt;
private LocalDateTime approvedAt;`,
        },
        {
          type: "h3",
          text: "DB と実行された SQL",
        },
        {
          type: "p",
          text: "申請くんの `t_request` には承認日時のカラムが無く、承認の UPDATE で `updated_at` に時刻が入ります。「承認日時」の列はこの `updated_at` を出す作りです。フィールドはあるのに値が入らないので、次は SQL 側を疑います。まず DB に、承認済みのレコードの `updated_at` があるかを直接確認しましょう。",
        },
        {
          type: "code",
          title: "t_request（申請くん・検証用環境）",
          lang: "sql",
          code: `SELECT id, title, status, updated_at FROM t_request WHERE status = 'APPROVED';`,
        },
        {
          type: "table",
          headers: ["id", "title", "status", "`updated_at`"],
          rows: [["11", "備品購入", "APPROVED", "2026-04-12 10:03:00"]],
        },
        {
          type: "p",
          text: "DB には `updated_at` の値があります。次は、実行された SQL にこのカラムが含まれているかを、アプリのログで確認しましょう。",
        },
        {
          type: "code",
          title: "MyBatis の DEBUG（申請くんの searchHistory）",
          lang: "text",
          highlightLines: [1],
          code: `==>  Preparing: SELECT r.id, r.title, r.status, r.applicant_id, r.approver_id, r.applicant_email, r.created_at, r.updated_at,
       a.display_name AS applicant_name, v.display_name AS approver_name
       FROM t_request r ... WHERE (r.applicant_id = ? OR r.approver_id = ?) ORDER BY r.created_at DESC
==> Parameters: 7(Long), 7(Long)
<==      Total: 5`,
        },
        {
          type: "p",
          text: "SQL にも `r.updated_at` があり、DB にも値があります。ここまでは正しく動いています。残るのは、SELECT の結果を `RequestEntity` へ渡す部分です。",
        },
        {
          type: "h3",
          text: "カラムとフィールドの対応",
        },
        {
          type: "p",
          text: "`RequestMapper.xml` の `searchHistory` を見ましょう。",
        },
        {
          type: "code",
          title: "RequestMapper.xml の searchHistory（申請くん・抜粋）",
          lang: "xml",
          highlightLines: [1],
          code: `SELECT r.id, r.title, r.status, r.applicant_id, r.approver_id, r.applicant_email, r.created_at, r.updated_at,
       a.display_name AS applicant_name,
       v.display_name AS approver_name`,
        },
        {
          type: "p",
          text: "`r.updated_at` にはエイリアスが付いていません。`application.yml` の `map-underscore-to-camel-case: true` により、`updated_at` は `updatedAt` という名前のフィールドに対応付けられます。しかし `RequestEntity` にあるのは `approvedAt` です。この自動変換の仕組みは「mapper.xml の読み方」で扱っています。",
          link: {
            label: "mapper.xml の読み方",
            to: "/tracks/java-map/mapper-xml",
          },
        },
        {
          type: "code",
          title: "application.yml の mybatis 設定（申請くん・抜粋）",
          lang: "yaml",
          code: `mybatis:
  configuration:
    map-underscore-to-camel-case: true`,
        },
        {
          type: "p",
          text: "`updatedAt` という名前のフィールドは `RequestEntity` にありません。MyBatis は、対応するフィールドが無いカラムの値を捨てます。エラーもログも出ません。そのため `approvedAt` は常に `null` のままです。",
        },
        {
          type: "h2",
          text: "このシナリオの要点",
        },
        {
          type: "ul",
          items: [
            "件数が合っているのに一部のカラムだけ空や null なら、SQL の条件ではなく、カラム名とフィールド名の対応を疑う",
            "DB に値があり、SQL にもそのカラムがあることを確認してから、`resultType` の自動変換ルール（`map-underscore-to-camel-case` など）を確認する",
          ],
        },
        {
          type: "h2",
          text: "調査の流れの振り返り",
        },
        {
          type: "investigation-flow",
          items: [
            "Network で `GET /shinsei/requests/history` が 200 で、件数も想定どおりであることを確認",
            "テンプレートが `item.approvedAt` を参照していると分かる",
            "DB に `updated_at` の値があることを確認",
            "MyBatis の DEBUG ログで、SELECT に `r.updated_at` が含まれていると分かる",
            "`application.yml` の `map-underscore-to-camel-case` により `updated_at` が `updatedAt` に変換されると分かる",
            "`RequestEntity` のフィールド名が `approvedAt` で、変換後の `updatedAt` と一致しないと特定",
          ],
        },
        { type: "quiz", id: "sc-history-approved-at" },
      ],
    },
    {
      id: "history-slow",
      title: "[障害調査] 申請履歴の検索が遅い",
      minutes: 13,
      blocks: [
        {
          type: "h2",
          text: "シナリオ",
        },
        {
          type: "p",
          text: "検証用環境で、申請履歴が多い利用者が申請履歴を検索すると、応答が遅い。エラーメッセージは出ない。ローカルでは同じ操作でもすぐ終わる。",
        },
        {
          type: "h2",
          text: "いま分かっていること",
        },
        {
          type: "ul",
          items: [
            "検証用環境。山田（yamada）で申請履歴を検索した。件名・ステータス・申請日は空",
            "画面にエラーは出ていない",
            "ローカルでは遅くない",
          ],
        },
        {
          type: "h2",
          text: "先に見ること",
        },
        {
          type: "p",
          text: "Network タブを見ましょう。`GET /shinsei/requests/history` は 200 です。待ち時間が数秒あります。失敗ではないので、次はサーバのログの時刻差です。",
        },
        {
          type: "h2",
          text: "原因の追跡",
        },
        {
          type: "h3",
          text: "ログの時刻差",
        },
        {
          type: "p",
          text: "操作時刻のログで、`searchHistory` の Mapper を見ましょう。`Preparing` から `Total` まで約 6 秒空いています。SQL の実行が遅いです。",
        },
        {
          type: "code",
          title: "操作時刻のサーバログ（申請くん・検証用環境）",
          lang: "text",
          highlightLines: [2, 4],
          code: `04:12:03.105 DEBUG [nio-8080-exec-3] j.c.e.s.aspect.ServiceLoggingAspect : start RequestService.searchHistory(..)
04:12:03.110 DEBUG [nio-8080-exec-3] j.c.e.s.m.R.searchHistory : ==>  Preparing: SELECT ... FROM t_request r ... WHERE (r.applicant_id = ? OR r.approver_id = ?) ORDER BY r.created_at DESC
04:12:03.112 DEBUG [nio-8080-exec-3] j.c.e.s.m.R.searchHistory : ==> Parameters: 7(Long), 7(Long)
04:12:08.890 DEBUG [nio-8080-exec-3] j.c.e.s.m.R.searchHistory : <==      Total: 1204
04:12:08.895 DEBUG [nio-8080-exec-3] j.c.e.s.aspect.ServiceLoggingAspect : end RequestService.searchHistory(..)`,
        },
        {
          type: "h3",
          text: "`EXPLAIN`",
        },
        {
          type: "p",
          text: "実行された SQL を、アプリが接続している検証用 DB で `EXPLAIN` します。",
        },
        {
          type: "code",
          title: "EXPLAIN（検証用環境の MySQL）",
          lang: "sql",
          code: `EXPLAIN SELECT r.id, r.title, r.status, r.applicant_id, r.approver_id
FROM t_request r
JOIN t_user a ON a.id = r.applicant_id
LEFT JOIN t_user v ON v.id = r.approver_id
WHERE (r.applicant_id = 7 OR r.approver_id = 7)
ORDER BY r.created_at DESC;`,
        },
        {
          type: "p",
          text: "`EXPLAIN` の結果のうち、先頭の `r` は `t_request` です。",
        },
        {
          type: "code",
          title: "EXPLAIN の結果（検証用環境）",
          lang: "text",
          highlightLines: [2],
          code: `table  type  possible_keys  key   rows    Extra
r      ALL   NULL           NULL  850234  Using where; Using filesort
a      eq_ref PRIMARY       PRIMARY  1    Using where
v      eq_ref PRIMARY       PRIMARY  1    Using where`,
        },
        {
          type: "p",
          text: "次の表は、`r` の行をカラムごとに示したものです。",
        },
        {
          type: "table",
          headers: ["カラム", "今回の例", "意味"],
          rows: [
            ["`type`", "`ALL`", "そのテーブルを先頭から全部読む。フルスキャン"],
            ["`possible_keys`", "`NULL`", "この SQL で使えるインデックスの候補。`NULL` は候補が無い"],
            ["`key`", "`NULL`", "使うと決めたインデックス。`NULL` なので使わない"],
            ["`rows`", "`850234`", "このテーブルを何件読むかの見積もり"],
            ["`Extra`", "`Using where; Using filesort`", "`Using filesort` は、`ORDER BY r.created_at DESC` の並べ替えをインデックスでは行えず、追加のソートが必要"],
          ],
        },
        {
          type: "p",
          text: "`possible_keys` が `NULL` なのは、インデックスが 1 つも無いという意味ではありません。この検索は `applicant_id` と `approver_id` で探すため、`PRIMARY KEY` の `id` は候補になりません。",
        },
        {
          type: "p",
          text: "ログの `Total: 1204` は SQL が返した件数です。`type` が `ALL` なので、テーブルの全レコードを読んでから、1204 件に絞っています。`rows` は見積もりですが、全件の数に近い値（約 85 万件）になります。",
        },
        {
          type: "p",
          text: "インデックスが使えないと、条件に合わないレコードも読む必要があります。返す件数より多く読むのは、そのためです。全件を読むので、フルスキャンに時間がかかっています。",
        },
        {
          type: "p",
          text: "直すときは、絞り込みと並べ替えの両方を見ましょう。この SQL では、絞り込みが `applicant_id` と `approver_id` の `OR` で、並べ替えは `created_at` です。`INDEX` を 1 本足すだけでは両方を満たせないことが多いです。",
        },
        {
          type: "h3",
          text: "DB の定義",
        },
        {
          type: "p",
          text: "`schema.sql` の `t_request` を見ましょう。`PRIMARY KEY` の `id` はあります。`INDEX` の定義も、外部キー制約もありません。",
        },
        {
          type: "code",
          title: "schema.sql の t_request（申請くん）",
          lang: "sql",
          code: `CREATE TABLE IF NOT EXISTS t_request (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  status VARCHAR(32) NOT NULL,
  applicant_id BIGINT NOT NULL,
  approver_id BIGINT,
  applicant_email VARCHAR(255),
  created_at DATETIME NOT NULL,
  updated_at DATETIME
);`,
        },
        {
          type: "callout",
          kind: "note",
          title: "外部キーとインデックス",
          text: "MySQL（InnoDB）では、外部キー制約を付けたカラムにインデックスが自動で作られます。`INDEX` の定義が無くても `possible_keys` に候補が出ることがあるのは、このためです。定義を見るときは、外部キー制約も確認しましょう。稼働中の DB なら `SHOW INDEX FROM t_request;` で、実際にあるインデックスを一覧できます。",
        },
        {
          type: "p",
          text: "検証用 DB では、`t_request` がフルスキャンです。全件（見積もりで約 85 万件）を読んで、返しているのは 1204 件でした。履歴が多いユーザで、応答が遅くなっていました。",
        },
        {
          type: "callout",
          kind: "note",
          title: "直す対象",
          text: "今回はインデックス設計を見直すケースですが、SQL の作りが悪いだけのケースもあります。その場合は、アプリに実装されている SQL を直すのが正しいチューニングです。",
        },
        {
          type: "h2",
          text: "このシナリオの要点",
        },
        {
          type: "ul",
          items: [
            "遅さはエラーログに出ないことが多い。Network の待ち時間と、ログの時刻差（`Preparing` 〜 `Total`）で疑わしい SQL を絞り込む",
            "`EXPLAIN` の `type` が `ALL`（フルスキャン）なら、`rows`（見積もり件数）に近い件数を実際に読んでいる",
            "`OR` の左右が別カラムで `ORDER BY` があると、`INDEX` を 1 本足すだけでは足りないことが多い",
          ],
        },
        {
          type: "h2",
          text: "調査の流れの振り返り",
        },
        {
          type: "investigation-flow",
          items: [
            "Network で `GET /shinsei/requests/history` が 200、待ち時間が数秒と分かる",
            "ログで `searchHistory` の SQL 実行が約 6 秒と分かる",
            "`EXPLAIN` で `t_request` の `type` が `ALL`、`possible_keys` が `NULL` と分かる",
            "`OR` と `ORDER BY` が重なっていること、`schema.sql` に履歴検索向けの `INDEX` が無いと分かる",
          ],
        },
        { type: "quiz", id: "sc-history-slow" },
      ],
    },
    {
      id: "net",
      title: "[障害調査] 検証用環境だけ、読み込みが終わらない",
      minutes: 8,
      blocks: [
        {
          type: "h2",
          text: "シナリオ",
        },
        {
          type: "p",
          text: "検証用環境の URL を開いても読み込みが終わらない。ログイン画面も申請一覧も同じ。HTML が返らないので画面は白いまま、タブが読み込み中になることが多い。ローカルでは同じ URL で 200。",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-network-login-fail.jpg",
          alt: "ログイン URL の document が失敗した Network タブ",
          caption: "例：ログイン URL を開いたとき、Network タブの document（HTML）が終わらない、または失敗しています。申請一覧も同様です。アプリのログにアクセスが無ければ、まだサーバに届いていません。",
        },
        {
          type: "h2",
          text: "いま分かっていること",
        },
        {
          type: "ul",
          items: [
            "Network タブで、画面を開いたときの最初のリクエスト（HTML）が終わらない、または失敗する",
            "画面は白いまま、タブが読み込み中になる（ログイン画面はまだ出ない）",
            "アプリのログに、操作時刻のアクセスが無い",
            "デプロイされているコードは、ローカルと同じ commit / タグだ",
          ],
        },
        {
          type: "h2",
          text: "先に見ること",
        },
        {
          type: "p",
          text: "アプリに届いていなければ、Controller も SQL もまだ関係ありません。次を見ましょう。ping や curl の打ち方は、「サーバ＆ネットワーク」の「ネットワークの疎通確認」にあります。",
          link: {
            label: "ネットワークの疎通確認",
            to: "/tracks/server-network/net-check",
          },
        },
        {
          type: "ul",
          items: [
            "宛先",
            "ポート",
            "ファイアウォール",
            "プロキシ",
          ],
        },
        { type: "diagram", name: "env-diff", caption: "コードが同じでも、届く道が違うことがあります。" },
        {
          type: "h2",
          text: "原因の追跡",
        },
        {
          type: "p",
          text: "社内ネットワークから、検証用環境のサーバへの経路を確認しましょう。ブラウザからのリクエストがサーバまで届いていなければ、アプリは何も記録しません。",
        },
        {
          type: "p",
          text: "申請くんを開いていた社内 Windows 端末の PowerShell から、次のコマンドを打ちました。",
        },
        {
          type: "code",
          highlightLines: [13],
          highlightKind: "error",
          title: "例（社内端末から）",
          lang: "powershell",
          code: `PS> ping intranet.example.co.jp

intranet.example.co.jp [10.20.30.40]に ping を送信しています 32 バイトのデータ:
10.20.30.40 からの応答: バイト数 =32 時間 =2ms TTL=58
10.20.30.40 からの応答: バイト数 =32 時間 =1ms TTL=58

PS> Test-NetConnection -ComputerName intranet.example.co.jp -Port 8080

ComputerName     : intranet.example.co.jp
RemoteAddress    : 10.20.30.40
RemotePort       : 8080
PingSucceeded    : True
TcpTestSucceeded : False`,
        },
        {
          type: "p",
          text: "ping では応答がありますが、ポート 8080 の TCP は開いていません。ping は ICMP、HTTP は TCP なので別です。ping が通っても 8080 に届かなければ、アプリには届きません。",
        },
        {
          type: "p",
          text: "検証用環境のサーバ上でも、待ち受けと応答を確認しましょう。",
        },
        {
          type: "ul",
          items: [
            "`ss -tlnp | grep 8080` … 8080 ポートで待ち受けしているプロセスがあるかを出す",
            "`curl -I http://localhost:8080/shinsei/login` … サーバ自身（localhost）からログイン URL へ HTTP を送る。`-I` は HEAD メソッドで送り、ステータスコードとヘッダだけを受け取る",
          ],
        },
        {
          type: "code",
          title: "例（検証用環境のサーバ上）",
          lang: "shell",
          code: `$ ss -tlnp | grep 8080
LISTEN 0      100               *:8080            *:*    users:(("java",pid=2841,fd=46))

$ curl -I http://localhost:8080/shinsei/login
HTTP/1.1 200
Content-Type: text/html;charset=UTF-8`,
        },
        {
          type: "ul",
          items: [
            "`LISTEN` と `*:8080` … 8080 で待ち受けしている（java は申請くんのプロセス）",
            "`HTTP/1.1 200` … サーバ自身からはログイン URL に応答できている",
          ],
        },
        {
          type: "p",
          text: "社内端末からは 8080 に届かない一方、サーバ上では待ち受けと応答が確認できました。アプリは動いています。社内端末からサーバの 8080 までのあいだで、通信が遮断されています。止めているのがネットワークのファイアウォールか、サーバ自身のファイアウォールかは、ネットワークやサーバの担当者に確認しましょう。",
        },
        {
          type: "h2",
          text: "このシナリオの要点",
        },
        {
          type: "ul",
          items: [
            "ログが無いときは、アプリ未到達か、見ているログが違うことが多いです",
            "ローカル環境で動くことと、検証用環境のホストへ届くことは別",
            "ポートの疎通とプロキシ・ファイアウォールの有無は、クライアント側とサーバ側の両方で確認する",
          ],
        },
        {
          type: "h2",
          text: "調査の流れの振り返り",
        },
        {
          type: "investigation-flow",
          items: [
            "Network タブで、HTML のリクエストが終わらない、または失敗していることを確認",
            "操作時刻のアプリログにアクセスが無いことを確認",
            "社内端末から ping と Test-NetConnection で、ping では応答があるがポート 8080 の TCP は開いていないことを確認",
            "検証用サーバ上で、8080 の待ち受けとログイン URL への応答を確認",
          ],
        },
        { type: "quiz", id: "sc-net" },
      ],
    },
    {
      id: "db-network",
      title: "[障害調査] 検証用環境で、申請一覧を開くとしばらくしてエラーになる",
      minutes: 10,
      blocks: [
        {
          type: "h2",
          text: "シナリオ",
        },
        {
          type: "p",
          text: "検証用環境で申請一覧を開くと、しばらく待ってから「エラーが発生しました」と出る。ローカル環境では、同じ操作で問題なく開ける。",
        },
        {
          type: "h2",
          text: "いま分かっていること",
        },
        {
          type: "ul",
          items: [
            "検証用環境で申請一覧を開くと、30 秒ほど待ってから画面にエラーが出る",
            "Network タブでは、リクエストは出ているが、応答までかなり時間がかかったあと 500 になる",
            "ローカル環境では、同じ操作で問題なく開ける",
          ],
        },
        {
          type: "h2",
          text: "先に見ること",
        },
        {
          type: "p",
          text: "応答はあるので、リクエストはサーバまで届いています。時間がかかったあとの 500 なので、操作時刻のサーバのエラーログを確認しましょう。",
        },
        {
          type: "h2",
          text: "原因の追跡",
        },
        {
          type: "h3",
          text: "ログに出た例外",
        },
        {
          type: "p",
          text: "操作時刻のログを見ましょう。",
        },
        {
          type: "code",
          highlightLines: [1, 5],
          title: "操作時刻のサーバログ（申請くん・検証用環境・抜粋）",
          lang: "text",
          code: `04:12:03.512 INFO  [nio-8080-exec-3] j.c.e.s.i.AccessLogInterceptor : GET /shinsei/requests
04:12:13.932 WARN  [nio-8080-exec-3] com.zaxxer.hikari.pool.PoolBase : HikariPool-1 - Failed to validate connection com.mysql.cj.jdbc.ConnectionImpl@5b1c8b2b (No operations allowed after connection closed.). Possibly consider using a shorter maxLifetime value.
04:12:24.342 WARN  [nio-8080-exec-3] com.zaxxer.hikari.pool.PoolBase : HikariPool-1 - Failed to validate connection com.mysql.cj.jdbc.ConnectionImpl@578061b9 (No operations allowed after connection closed.). Possibly consider using a shorter maxLifetime value.
04:12:33.562 WARN  [nio-8080-exec-3] com.zaxxer.hikari.pool.PoolBase : HikariPool-1 - Failed to validate connection com.mysql.cj.jdbc.ConnectionImpl@7ad68627 (No operations allowed after connection closed.). Possibly consider using a shorter maxLifetime value.
04:12:33.570 ERROR [nio-8080-exec-3] o.a.c.c.C.[.[.[.[dispatcherServlet] : Servlet.service() for servlet [dispatcherServlet] in context with path [/shinsei] threw exception [Request processing failed; nested exception is org.mybatis.spring.MyBatisSystemException: nested exception is org.apache.ibatis.exceptions.PersistenceException:
### Error querying database.  Cause: org.springframework.jdbc.CannotGetJdbcConnectionException: Failed to obtain JDBC Connection; nested exception is java.sql.SQLTransientConnectionException: HikariPool-1 - Connection is not available, request timed out after 30052ms.
### The error may exist in class path resource [mapper/RequestMapper.xml]
### The error may involve jp.co.example.shinsei.mapper.RequestMapper.findMine
### The error occurred while executing a query
### Cause: org.springframework.jdbc.CannotGetJdbcConnectionException: Failed to obtain JDBC Connection; nested exception is java.sql.SQLTransientConnectionException: HikariPool-1 - Connection is not available, request timed out after 30052ms.] with root cause
com.mysql.cj.exceptions.ConnectionIsClosedException: No operations allowed after connection closed.
    （中略）`,
        },
        {
          type: "p",
          text: "リクエストを受けてから例外まで約 30 秒あります。ERROR 行の `CannotGetJdbcConnectionException` は、SQL の文法エラーではなく、DB への接続を取れなかったことを示します。`Connection is not available, request timed out after 30052ms` は、コネクションプール（HikariCP）から接続を借りようとして、約 30 秒待っても借りられなかったという意味です。その前の 3 行の WARN は、プールにあった接続を、使う前に確かめたところ、すでに使えなくなっていたことを示しています。DB との通信そのものがうまくいっていない疑いがあります。",
        },
        {
          type: "p",
          text: "いちばん下の原因（root cause）の `ConnectionIsClosedException` は、使えなくなった接続を扱おうとしたときの例外です。通信が止まった理由までは書かれていません。root cause の行だけで判断せず、ERROR 行のメッセージと WARN もあわせて読みましょう。",
        },
        {
          type: "h3",
          text: "接続先の設定",
        },
        {
          type: "p",
          text: "まず、接続先の設定を確認しましょう。",
        },
        {
          type: "code",
          title: "application-stg.yml（申請くん・検証用環境）",
          lang: "yaml",
          code: `spring:
  datasource:
    url: jdbc:mysql://stg-db.example.internal:3306/shinsei
    username: app
    password: \${DB_PASSWORD}`,
        },
        {
          type: "p",
          text: "ホスト名、ポート、DB 名に誤りは見当たりません。設定が正しいなら、次はネットワークの疎通です。",
        },
        {
          type: "h3",
          text: "TCP の疎通と経路",
        },
        {
          type: "p",
          text: "この設定に書かれているホストとポートへ、アプリが動いているサーバから、まず TCP のポートが開いているかを確認しましょう。",
        },
        {
          type: "code",
          title: "例（検証用環境のアプリサーバから）",
          lang: "shell",
          code: `$ nc -zv stg-db.example.internal 3306
nc: connect to stg-db.example.internal (10.30.40.50) port 3306 (tcp) failed: Connection timed out`,
        },
        {
          type: "p",
          text: "3306 番ポートへの TCP 接続がタイムアウトしています。設定は正しいのに TCP が通らないので、次は経路のどこで止まっているかを見ましょう。",
        },
        {
          type: "code",
          title: "例（検証用環境のアプリサーバから）",
          lang: "shell",
          code: `$ traceroute -T -p 3306 stg-db.example.internal
traceroute to stg-db.example.internal (10.30.40.50), 30 hops max, 60 byte packets
 1  gw-app.internal (10.20.30.1)  0.412 ms
 2  fw-core.internal (10.20.1.1)  0.891 ms
 3  * * *
 4  * * *
 5  * * *`,
        },
        {
          type: "p",
          text: "2 ホップ目までは応答がありますが、その先は応答がありません。2 ホップ目の `fw-core.internal` は、アプリのセグメントと DB のセグメントのあいだにあるファイアウォールです。ネットワーク担当者に確認したところ、直近の変更で、このファイアウォールに DB セグメント向けの 3306 番ポートの許可ルールが無いことが分かりました。",
        },
        {
          type: "h2",
          text: "このシナリオの要点",
        },
        {
          type: "ul",
          items: [
            "応答はあるが時間がかかったあとの 5xx は、DB や外部 API など、通信先とのやり取りを疑う",
            "設定ファイルの接続先が正しくても、そこまでの経路が通っているとは限らない",
            "traceroute で止まった場所が分かっても、原因はそこにある機器の担当チームに確認する",
          ],
        },
        {
          type: "h2",
          text: "調査の流れの振り返り",
        },
        {
          type: "investigation-flow",
          items: [
            "検証用環境だけ、しばらく待ってから画面にエラーが出ることを確認",
            "操作時刻のログで、コネクションプールから接続を借りられなかったことを示す `CannotGetJdbcConnectionException` と、接続の検証に失敗した WARN を確認",
            "`application-stg.yml` の接続先（ホスト・ポート）に誤りが無いことを確認",
            "`nc -zv` で、3306 番ポートへの TCP 接続がタイムアウトすることを確認",
            "`traceroute -T -p 3306` を実行し、2 ホップ目のファイアウォールより先で応答が途切れることを確認",
            "ネットワーク担当者に確認し、ファイアウォールのルール不足が原因と特定",
          ],
        },
        { type: "quiz", id: "sc-db-network" },
      ],
    },
    {
      id: "process-user",
      title: "[障害調査] デプロイ後、検証用環境でアプリが起動しなくなった",
      minutes: 8,
      blocks: [
        {
          type: "h2",
          text: "シナリオ",
        },
        {
          type: "p",
          text: "検証用環境にデプロイした直後から、申請くんの画面が開けない。ブラウザは 502 を返す。直前に、運用担当者がログの出力先ディレクトリを作り直す作業をしていた。ローカル環境では、同じコード・同じ手順で問題なく起動する。",
        },
        {
          type: "h2",
          text: "いま分かっていること",
        },
        {
          type: "ul",
          items: [
            "デプロイ直後から画面が開けない。ブラウザは 502",
            "直前に、運用担当者（Linux のユーザ `opsuser`）が SSH でログインし、ログの出力先ディレクトリを作り直していた",
            "ローカル環境では、同じコード・同じ手順で問題なく起動する",
          ],
        },
        {
          type: "h2",
          text: "先に見ること",
        },
        {
          type: "p",
          text: "502 は、手前の HTTP サーバから後ろのアプリに届いていないときに出ることが多いステータスコードです。まず、申請くんのプロセスが起動しているかどうかを見ましょう。`ps` コマンドの使い方は、「サーバ＆ネットワーク」の「Linux の基本操作」にあります。",
          link: {
            label: "Linux の基本操作",
            to: "/tracks/server-network/linux-basics",
          },
        },
        {
          type: "h2",
          text: "原因の追跡",
        },
        {
          type: "h3",
          text: "プロセスの有無と起動時のエラー",
        },
        {
          type: "p",
          text: "検証用環境のサーバに SSH でログインし、申請くんのプロセスを探しました。",
        },
        {
          type: "code",
          title: "例（検証用環境のサーバ上）",
          lang: "shell",
          code: `$ ps -eo user,pid,cmd | grep java | grep -v grep
$`,
        },
        {
          type: "p",
          text: "該当する行がありません。プロセスがそもそも起動していないということです。手動で起動を試してみます。成功するとそのままアプリが動き出すので、確認が終わったら Ctrl+C で止めましょう。",
        },
        {
          type: "code",
          title: "例（アプリの実行ユーザで起動を試す）",
          lang: "shell",
          code: `$ sudo -u appuser java -jar shinsei-kun.jar
Exception in thread "main" java.io.FileNotFoundException: /var/log/shinsei-kun/app.log (Permission denied)
    at java.base/java.io.FileOutputStream.open0(Native Method)`,
        },
        {
          type: "p",
          text: "ログファイルへの書き込みで失敗しています。",
        },
        {
          type: "h3",
          text: "ログの出力先の権限",
        },
        {
          type: "p",
          text: "ログの出力先ディレクトリの権限を見ましょう。",
        },
        {
          type: "code",
          title: "例（ログの出力先ディレクトリ）",
          lang: "shell",
          code: `$ ls -l /var/log/
drwxr-xr-x 2 opsuser opsuser 4096 Aug 20 09:10 shinsei-kun`,
        },
        {
          type: "p",
          text: "所有者もグループも `opsuser`（直前に作業した運用担当者のユーザ）で、それ以外（other）には書き込み権限がありません。申請くんのプロセスは `appuser` というユーザで動く設定なので、所有者にもグループにも属さず、書き込めません。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "SSH でログインできることと、アプリが動くことは別",
          text: "`opsuser` は SSH でログインでき、sudo で何でもできる強い権限を持っていました。それでも、ディレクトリを作った時点の所有者・グループがアプリの実行ユーザ（`appuser`）に合っていなければ、アプリはそこへ書き込めません。ディレクトリやファイルを作る作業では、所有者まで合わせる必要があります。",
        },
        {
          type: "h3",
          text: "所有者とグループを直す",
        },
        {
          type: "p",
          text: "所有者とグループを、申請くんの実行ユーザに合わせて直しました。",
        },
        {
          type: "code",
          title: "例（直す）",
          lang: "shell",
          code: `$ sudo chown appuser:appuser /var/log/shinsei-kun`,
        },
        {
          type: "p",
          text: "アプリを起動し直すと、ログが出力され、画面も開けるようになりました。",
        },
        {
          type: "h2",
          text: "このシナリオの要点",
        },
        {
          type: "ul",
          items: [
            "ブラウザが 502 のときは、後ろのアプリのプロセスが起動しているかをまず確認します",
            "SSH でログインしたユーザの権限と、アプリを動かしているユーザの権限は別です",
            "ディレクトリやファイルを作る作業では、所有者やグループがアプリの実行ユーザに合っているかまで確認します",
          ],
        },
        {
          type: "h2",
          text: "調査の流れの振り返り",
        },
        {
          type: "investigation-flow",
          items: [
            "ブラウザが 502 になることと、直前にログ出力先ディレクトリを作り直す作業があったことを確認",
            "`ps -eo user,pid,cmd` で、申請くんのプロセスが起動していないことを確認",
            "`sudo -u appuser` で手動起動し、ログファイルへの書き込みで Permission denied が出ることを確認",
            "`ls -l` で、ログ出力先ディレクトリの所有者・グループが運用担当者のユーザのままだったことを確認",
            "`chown` で所有者・グループをアプリの実行ユーザに合わせ、起動と画面表示を確認",
          ],
        },
        { type: "quiz", id: "sc-process-user" },
      ],
    },
    {
      id: "http-server",
      title: "[障害調査] 一覧は出るが、画面だけ崩れている",
      minutes: 8,
      blocks: [
        {
          type: "h2",
          text: "シナリオ",
        },
        {
          type: "p",
          text: "申請一覧画面は開くが、表の罫線も色も付いていない。文字だけが並ぶ。",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-list-unstyled.jpg",
          alt: "CSS が適用されていない申請一覧",
          caption: "文字は出ています。Network タブで CSS の行が 404 になっていないかを見ましょう。",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-network-css-404.jpg",
          alt: "HTML は 200 で CSS が 404 の Network タブ",
          caption: "HTML は 200、`app.css` だけ 404 の例です。一覧の Java 処理は通っています。",
        },
        {
          type: "h2",
          text: "いま分かっていること",
        },
        {
          type: "ul",
          items: [
            "画面の HTML は 200",
            "`app.css` は 404。Request URL は `/shinsei/css/app.css`",
            "開発者ツールの Console に、CSS の 404 のエラーが出ている",
            "Java のログに、一覧の INFO は出ている",
            "見た目がおかしい以外のエラーは画面に無い",
          ],
        },
        {
          type: "h2",
          text: "先に見ること",
        },
        {
          type: "p",
          text: "HTML が 200 なら、一覧の Controller は動いています。次は 404 の Request URL と、サーバ上のファイルの有無を見ましょう。",
        },
        { type: "diagram", name: "not-found", caption: "HTML が 200 でも、静的ファイルだけ 404 のことがあります。" },
        {
          type: "h2",
          text: "原因の追跡",
        },
        {
          type: "h3",
          text: "Tomcat の展開先の CSS",
        },
        {
          type: "p",
          text: "Network タブの 404 は `/shinsei/css/app.css` でした。一覧の HTML のリクエストは Java まで届いています。この検証用環境は、申請くんを WAR にして Tomcat へ載せる構成です（配布している Docker 版は jar 起動で、構成が異なります）。WAR を展開した先に `app.css` があるかを、サーバ上で見ます。WAR では static が `WEB-INF/classes/static` に入ります。",
        },
        {
          type: "ul",
          items: [
            "`ls -l /opt/tomcat/webapps/shinsei/WEB-INF/classes/static/css/` … 展開先の CSS ディレクトリを一覧する",
          ],
        },
        {
          type: "code",
          title: "例（検証用環境のサーバ上）",
          lang: "shell",
          code: `$ ls -l /opt/tomcat/webapps/shinsei/WEB-INF/classes/static/css/
-rw-r--r-- 1 tomcat tomcat 4120 Aug 16 04:00 app.css`,
        },
        {
          type: "p",
          text: "ファイルはあります。CSS のリクエストも Java まで届いていれば 200 になるはずなので、Java より手前に何か挟まっていないか疑いましょう。この検証用環境では、手前に nginx が動いています。",
        },
        {
          type: "h3",
          text: "手前の nginx の設定",
        },
        {
          type: "p",
          text: "nginx の設定を見ます。",
        },
        {
          type: "code",
          title: "nginx の設定の例（このシナリオ）",
          lang: "nginx",
          highlightLines: [1],
          code: `location /shinsei/css/ {
    alias /var/www/html/css/;
}

location /shinsei/ {
    proxy_pass http://127.0.0.1:8080;
}`,
        },
        {
          type: "p",
          text: "nginx が見ているディレクトリにも、同じように ls します。",
        },
        {
          type: "code",
          title: "例（nginx が見ている先）",
          lang: "shell",
          code: `$ ls -l /var/www/html/css/
ls: cannot access '/var/www/html/css/': No such file or directory`,
        },
        {
          type: "p",
          text: "手前の nginx が `/shinsei/css/` を先に受け、ディスクの別ディレクトリを見ています。そこには `app.css` が無いので 404 となっています。",
        },
        {
          type: "h3",
          text: "直し方",
        },
        {
          type: "p",
          text: "直し方は複数あります。それぞれ利点と欠点があります。",
        },
        {
          type: "table",
          headers: ["触る場所", "すること", "利点", "欠点"],
          rows: [
            [
              "nginx が見ているディレクトリ",
              "`app.css` を置く",
              "静的ファイルを nginx が返すので速い",
              "アプリの `app.css` とは別に置く。片方だけ直すとずれる",
            ],
            [
              "nginx の設定（alias）",
              "向き先を WAR の展開先にする",
              "コピーを増やさない。静的ファイルを nginx が返すので速い",
              "展開先のパスに縛られる",
            ],
            [
              "nginx の設定（location）",
              "CSS 用の location を外し、proxy_pass だけにする",
              "構成が単純。ファイルは WAR だけ",
              "静的ファイルも Java が処理する",
            ],
          ],
        },
        {
          type: "h2",
          text: "このシナリオの要点",
        },
        {
          type: "ul",
          items: [
            "見た目の崩れは、先に静的ファイルのステータスコードを確認しましょう",
            "HTML が 200 でも CSS が 404 なら、404 になっている静的ファイルの配信設定を疑う",
            "手前に Apache / nginx があるなら、静的ファイルのパス設定を疑う",
          ],
        },
        {
          type: "h2",
          text: "調査の流れの振り返り",
        },
        {
          type: "investigation-flow",
          items: [
            "Network タブで、HTML が 200 であることを確認",
            "CSS の行が 404 であることを確認",
            "WAR を展開した先に `app.css` があることを ls で確認",
            "手前の nginx が CSS の URL を先に受け、別ディレクトリを見ている",
          ],
        },
        { type: "quiz", id: "sc-http" },
      ],
    },
    ...sourceScenarios,
    {
      id: "impact-status",
      title: "[影響調査] 申請ステータスに CANCELLED を追加したい",
      minutes: 11,
      blocks: [
        {
          type: "h2",
          text: "シナリオ",
        },
        {
          type: "p",
          text: "取り下げ機能の見積もりのため、申請ステータスに `CANCELLED` を追加したときの影響範囲を調べてほしいと依頼された。不具合報告ではない。",
        },
        {
          type: "p",
          text: "ここからは障害調査ではなく影響調査です。原因を 1 つ特定して直すのではなく、関係しそうな箇所を洗い出し、それぞれ直す必要があるかを 1 つずつ判断します。",
        },
        {
          type: "h2",
          text: "いま分かっていること",
        },
        {
          type: "ul",
          items: [
            "対象は申請くん。既存のステータスには `PENDING` と `APPROVED` があると聞いている",
            "DB には `t_request.status` がある",
            "取り下げの画面や API を追加するかは、まだ決まっていない",
          ],
        },
        {
          type: "h2",
          text: "先にやること",
        },
        {
          type: "p",
          text: "`status`、`PENDING`、`APPROVED` で全文検索しましょう。ヒットしたソースをひとつひとつ確認し、修正の要否を判断します。依頼内容から修正の要否が断定できない箇所は、依頼者へ確認する必要があるので、情報をまとめておきましょう。",
        },
        {
          type: "callout",
          kind: "note",
          title: "検索ですべて見つかるとは限らない",
          text: "カラム名や既存のステータスの値で検索しても、影響する箇所をすべて洗い出せるとは限りません。機械的に調べられない部分を洗い出すには、仕様やドメイン知識が要ります。",
        },
        {
          type: "h2",
          text: "影響の追跡",
        },
        {
          type: "h3",
          text: "承認ボタン押下時の分岐",
        },
        {
          type: "p",
          text: "`PENDING` で検索すると、承認の入口の if がヒットします。",
        },
        {
          type: "code",
          title: "RequestController.approve（申請くん）",
          lang: "java",
          highlightLines: [1],
          code: `if (!"PENDING".equals(request.getStatus())) {
  redirectAttributes.addFlashAttribute(
      "errorMessage", "この申請は承認できません");
  return "redirect:/requests/" + id;
}
requestService.approve(id, user.getId());`,
        },
        {
          type: "p",
          text: "PENDING 以外は承認できません。取り下げ済みの申請は承認できないのが正しい仕様です。そのため、`CANCELLED` を追加しても、この分岐の修正は不要です。",
        },
        {
          type: "h3",
          text: "申請一覧の SQL",
        },
        {
          type: "p",
          text: "一覧の SQL は、未承認だけ取る条件です。",
        },
        {
          type: "code",
          title: "RequestMapper.xml の findMine（申請くん）",
          lang: "xml",
          highlightLines: [3],
          code: `WHERE (r.applicant_id = #{userId}
   OR r.approver_id = #{userId})
  AND r.status = 'PENDING'`,
        },
        {
          type: "p",
          text: "申請一覧は未承認の作業画面です。取り下げ済みは、この画面で扱う申請ではないので、一覧に出ないのは妥当です。この SQL の修正は不要です。",
        },
        {
          type: "h3",
          text: "履歴の検索フォーム",
        },
        {
          type: "p",
          text: "申請履歴の検索フォームは、未承認と承認済みです。「すべて」もあります。",
        },
        {
          type: "code",
          title: "history.html のステータス（申請くん）",
          lang: "html",
          code: `<option value="">すべて</option>
<option value="PENDING">未承認</option>
<option value="APPROVED">承認済み</option>`,
        },
        {
          type: "p",
          text: "「すべて」なら、`CANCELLED` のレコードも SQL の結果に含まれます。`CANCELLED` だけに絞る選択肢はありません。取り下げ済みを履歴検索画面でどう扱うかは依頼文に無いので、依頼者へ確認します。",
        },
        {
          type: "h3",
          text: "ステータスの見た目",
        },
        {
          type: "p",
          text: "一覧・履歴・詳細の画面では、PENDING かどうかで色を分けています。一覧は未承認だけを出すので、`CANCELLED` が出るのは履歴と詳細です。",
        },
        {
          type: "code",
          title: "history.html のステータス（申請くん）",
          lang: "html",
          highlightLines: [2],
          code: `<span class="status"
      th:classappend="\${item.status == 'PENDING'} ? ' is-pending' : ' is-approved'"
      th:text="\${item.status}">PENDING</span>`,
        },
        {
          type: "p",
          text: "PENDING 以外は `is-approved` なので、`CANCELLED` は画面上、承認済みと同じ見た目になります。取り下げ済みが承認済みに見えるのは妥当ではありません。",
        },
        {
          type: "h3",
          text: "新規申請の `INSERT` と、承認時の `UPDATE`",
        },
        {
          type: "p",
          text: "これは DB へ登録する値の話です。新規申請の `INSERT` では `status` に `PENDING` を入れます。承認の `UPDATE` では `APPROVED` にします。",
        },
        {
          type: "code",
          title: "RequestService.create（申請くん）",
          lang: "java",
          highlightLines: [1],
          code: `request.setStatus("PENDING");
requestMapper.insert(request);`,
        },
        {
          type: "code",
          title: "RequestService.approve（申請くん）",
          lang: "java",
          highlightLines: [1],
          code: `request.setStatus("APPROVED");
requestMapper.update(request);`,
        },
        {
          type: "p",
          text: "`CANCELLED` を追加しても、この 2 つの処理の修正は不要です。",
        },
        {
          type: "h3",
          text: "`CANCELLED` にする処理",
        },
        {
          type: "p",
          text: "`CANCELLED` にするメソッドは現時点ではありません。「取り下げの画面や API を追加するかは、まだ決まっていない」という前提があるため、`CANCELLED` への更新処理を追加するかは、依頼者へ確認します。",
        },
        {
          type: "h3",
          text: "JSON の応答",
        },
        {
          type: "p",
          text: "JSON の `RequestResponse` は `status` を文字列で返すだけです。新しい値でもそのまま返ります。この DTO の修正は不要です。",
        },
        {
          type: "h3",
          text: "テーブル定義",
        },
        {
          type: "p",
          text: "`schema.sql` の `status` は `VARCHAR(32) NOT NULL` です。`CANCELLED` は収まります。長さの変更は不要です。CHECK は無いので、DB が値を拒むことはありません。制約を追加するかは依頼に無いので、依頼者へ確認します。",
        },
        {
          type: "callout",
          kind: "note",
          title: "テーブル定義の場所",
          text: "申請くんは、テーブル定義を `schema.sql` 1 つにまとめています。一方、マイグレーションツールの Flyway を使うアプリでは、`V1__create_tables.sql`、`V2__add_department.sql` のように、テーブル定義を変えるたびに SQL ファイルが増えます。そのため、ファイルから最新の定義を知るには、これらを番号順にすべて読む必要があります。また、ファイルと稼働中の DB がずれていることもあるので、DB の定義を直接見るのが最も正確です。",
        },
        {
          type: "h3",
          text: "修正の要否",
        },
        {
          type: "p",
          text: "ここまでの判断は、次です。",
        },
        {
          type: "table",
          headers: ["箇所", "いま", "修正の要否"],
          rows: [
            ["`RequestController.approve`", "PENDING 以外は承認できない", "不要"],
            ["`findMine`", "`status = 'PENDING'`", "不要"],
            ["`history.html` の select", "すべて / PENDING / APPROVED", "依頼者へ確認"],
            ["履歴・詳細の見た目", "PENDING でなければ `is-approved`", "要修正"],
            ["`RequestService` の create / approve", "新規は PENDING、承認は APPROVED", "不要"],
            ["`CANCELLED` にする処理", "メソッドが無い", "依頼者へ確認"],
            ["`schema.sql`", "`VARCHAR(32) NOT NULL`", "長さは不要。制約の追加は依頼者へ確認"],
            ["`RequestResponse`", "status を文字列で返す", "不要"],
            ["`InvestigationService`（再現用）", "承認の判定は PENDING 以外を拒否する。CSV 出力は status を文字列のまま書く", "不要。ほかのシナリオを再現するための処理で、`investigation` プロファイルで起動したときだけ動く。業務の画面や API ではない"],
          ],
        },
        {
          type: "callout",
          kind: "note",
          title: "申請くんに無いもの",
          text: "enum、DB の CHECK、夜間バッチは、申請くんにはありません。CSV エクスポートがあるのは、ほかのシナリオを再現するための `InvestigationService` だけです。同じ語で検索して業務の処理にヒットしなければ、見積もりに「無い」と書けます。現場のアプリではヒットすることがあります。",
        },
        {
          type: "h2",
          text: "このシナリオの要点",
        },
        {
          type: "ul",
          items: [
            "既存の値名（`PENDING`）から逆引きすると漏れが減る",
            "動作に影響しない箇所でも、見た目が業務的な誤解を招くなら修正対象になる",
            "新しい値をどう扱うかが依頼文に無い箇所（検索フォーム、更新処理、DB 制約）は、依頼者へ確認する",
          ],
        },
        {
          type: "h2",
          text: "調査の流れの振り返り",
        },
        {
          type: "investigation-flow",
          items: [
            "`PENDING` で検索すると、承認の分岐・一覧の SQL・`INSERT`/`UPDATE` がヒットし、いずれも修正不要と分かる",
            "履歴の検索フォームは「すべて」で `CANCELLED` も表示されるため、扱いを依頼者へ確認する",
            "履歴・詳細の見た目は、`CANCELLED` も承認済みと同じ表示になり、要修正と分かる",
            "`CANCELLED` にする処理がまだ無いことを確認する",
            "JSON の応答（`RequestResponse`）は修正不要。`schema.sql` は長さの変更は不要だが、CHECK 制約を足すかは依頼者へ確認する",
          ],
        },
        { type: "quiz", id: "sc-impact-status" },
      ],
    },
    {
      id: "impact-search",
      title: "[影響調査] 一覧と申請履歴に部署で絞り込みを追加したい",
      minutes: 14,
      blocks: [
        {
          type: "h2",
          text: "シナリオ",
        },
        {
          type: "p",
          text: "申請一覧と申請履歴に「部署で絞り込み」を追加したい。既存の処理への影響を教えてほしいと依頼された。",
        },
        {
          type: "h2",
          text: "いま分かっていること",
        },
        {
          type: "ul",
          items: [
            "対象画面は申請一覧と申請履歴。URL は `/shinsei/requests` と `/shinsei/requests/history`",
            "フォームに部署のプルダウンを追加する想定",
          ],
        },
        {
          type: "h2",
          text: "先にやること",
        },
        {
          type: "p",
          text: "処理の入口は各画面の URL です。一覧は `/shinsei/requests`、履歴は `/shinsei/requests/history` で検索し、Controller から Service、Mapper へと呼び出しを辿りましょう。同じ処理を別の画面や API からも呼んでいないかも見ましょう。",
        },
        {
          type: "h2",
          text: "影響の追跡",
        },
        {
          type: "h3",
          text: "一覧の入口",
        },
        {
          type: "p",
          text: "`GET /shinsei/requests` の入口は `RequestController.list` です。クエリの引数はありません。",
        },
        {
          type: "code",
          title: "RequestController.list（申請くん）",
          lang: "java",
          highlightLines: [1, 3],
          code: `@GetMapping
public String list(Model model, @AuthenticationPrincipal LoginUser user) {
  model.addAttribute("applications", requestService.findMine(user.getId()));
  return "request/list";
}`,
        },
        {
          type: "h3",
          text: "一覧の SQL",
        },
        {
          type: "p",
          text: "`findMine` はユーザ ID だけ受け取ります。Mapper は未承認だけ取ります。部署の条件はありません。",
        },
        {
          type: "code",
          title: "RequestService.findMine（申請くん）",
          lang: "java",
          highlightLines: [1],
          code: `public List<RequestEntity> findMine(Long userId) {
  return requestMapper.findMine(userId);
}`,
        },
        {
          type: "code",
          title: "RequestMapper.xml の findMine（申請くん）",
          lang: "xml",
          code: `WHERE (r.applicant_id = #{userId}
   OR r.approver_id = #{userId})
  AND r.status = 'PENDING'`,
        },
        {
          type: "h3",
          text: "一覧の画面",
        },
        {
          type: "p",
          text: "`list.html` に検索フォームはありません。",
        },
        {
          type: "code",
          title: "list.html（申請くん）",
          lang: "html",
          code: `<div class="page-head">
  <h1>申請一覧</h1>
  <a class="btn" th:href="@{/requests/new}">新規申請</a>
</div>
<p class="lead">未承認の申請です。承認と新規申請は、この画面から行います。</p>
<table class="data">`,
        },
        {
          type: "p",
          text: "プルダウンを追加すると、テンプレートと Controller の引数が増えます。フォームの `name` と `@RequestParam` の名前は揃えます。",
        },
        {
          type: "h3",
          text: "申請履歴",
        },
        {
          type: "p",
          text: "申請履歴の入口は `GET /shinsei/requests/history` です。`RequestController.history` が `searchHistory` を呼びます。部署の引数はありません。",
        },
        {
          type: "code",
          title: "RequestController.history（申請くん）",
          lang: "java",
          highlightLines: [1, 12],
          code: `@GetMapping("/history")
public String history(
    @RequestParam(value = "title", required = false) String title,
    @RequestParam(value = "requestStatus", required = false) String requestStatus,
    @RequestParam(value = "createdFrom", required = false) String createdFrom,
    @RequestParam(value = "createdTo", required = false) String createdTo,
    Model model,
    @AuthenticationPrincipal LoginUser user
) {
  model.addAttribute(
      "results",
      requestService.searchHistory(
          user.getId(), title, requestStatus, createdFrom, createdTo)
  );
  return "request/history";
}`,
        },
        {
          type: "p",
          text: "`searchHistory` は、一覧の `findMine` とは別メソッドです。部署の引数はありません。",
        },
        {
          type: "code",
          title: "RequestService.searchHistory（申請くん）",
          lang: "java",
          highlightLines: [1],
          code: `public List<RequestEntity> searchHistory(
    Long userId,
    String title,
    String requestStatus,
    String createdFrom,
    String createdTo
) {
  return requestMapper.searchHistory(
      userId, title, requestStatus, createdFrom, createdTo);
}`,
        },
        {
          type: "p",
          text: "Mapper の条件は、ユーザと、任意の件名・ステータス・申請日です。部署はありません。",
        },
        {
          type: "code",
          title: "RequestMapper.xml の searchHistory（申請くん）",
          lang: "xml",
          code: `WHERE (r.applicant_id = #{userId} OR r.approver_id = #{userId})
<if test="title != null and title != ''">
  AND r.title LIKE CONCAT('%', #{title}, '%')
</if>
<if test="requestStatus != null and requestStatus != ''">
  AND r.status = #{requestStatus}
</if>
<if test="createdFrom != null and createdFrom != ''">
  AND r.created_at &gt;= #{createdFrom}
</if>
<if test="createdTo != null and createdTo != ''">
  AND r.created_at &lt; DATE_ADD(#{createdTo}, INTERVAL 1 DAY)
</if>`,
        },
        {
          type: "p",
          text: "履歴には検索フォームがあります。部署のプルダウンは無いので、追加します。フォームの `name` と `@RequestParam` の名前は揃えます。",
        },
        {
          type: "code",
          title: "history.html の検索フォーム（申請くん）",
          lang: "html",
          code: `<form class="search" th:action="@{/requests/history}" method="get">
  <label>
    件名
    <input type="text" name="title" />
  </label>
  <label>
    ステータス
    <select name="status">
      <option value="">すべて</option>
      <option value="PENDING">未承認</option>
      <option value="APPROVED">承認済み</option>
    </select>
  </label>
  <label>
    申請日（開始）
    <input type="date" name="createdFrom" />
  </label>
  <label>
    申請日（終了）
    <input type="date" name="createdTo" />
  </label>
</form>`,
        },
        {
          type: "callout",
          kind: "note",
          title: "ステータスの name",
          text: "この `status` と Controller の `requestStatus` の食い違いは「申請履歴検索の結果が不正」で扱った別シナリオの不具合です。ここでは部署の追加に集中し、既存のずれには触れません。",
        },
        {
          type: "h3",
          text: "JSON の一覧",
        },
        {
          type: "p",
          text: "同じ `findMine` を、JSON の一覧も呼んでいます。依頼の画面ではありませんが、同じデータを出す経路です。",
        },
        {
          type: "code",
          title: "RequestApiController.list（申請くん）",
          lang: "java",
          highlightLines: [3],
          code: `@GetMapping
public List<RequestResponse> list(@AuthenticationPrincipal LoginUser user) {
  return requestService.findMine(user.getId()).stream()
      .map(RequestResponse::from)
      .toList();
}`,
        },
        {
          type: "p",
          text: "一覧と履歴の SQL だけ部署を追加すると、`GET /shinsei/api/requests` は絞られません。画面と API の両方を直すか、API は現状のままか、見積もりに書きます。",
        },
        {
          type: "h3",
          text: "部署のカラム",
        },
        {
          type: "p",
          text: "`t_user` にも `t_request` にも、部署のカラムはありません。",
        },
        {
          type: "code",
          title: "schema.sql（申請くん）",
          lang: "sql",
          code: `CREATE TABLE IF NOT EXISTS t_user (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(64) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  display_name VARCHAR(64) NOT NULL,
  email VARCHAR(255) NOT NULL,
  role VARCHAR(32) NOT NULL
);

CREATE TABLE IF NOT EXISTS t_request (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  status VARCHAR(32) NOT NULL,
  applicant_id BIGINT NOT NULL,
  approver_id BIGINT,
  applicant_email VARCHAR(255),
  created_at DATETIME NOT NULL,
  updated_at DATETIME
);`,
        },
        {
          type: "p",
          text: "DB の定義の修正が必要です。修正案は複数あり、案によって修正規模が変わります。たとえば、部署マスタ（`t_department`）を新設して `t_user.department_id` に外部キーを足す案、`t_user` に部署名だけを持たせる案、集計のため `t_request` にも部署を複製する案などがあります。マスタを増やすほど正規化はできますが、既存データの移行や結合が増えます。",
        },
        {
          type: "h3",
          text: "直す対象",
        },
        {
          type: "p",
          text: "申請くんで直す対象は、次です。",
        },
        {
          type: "table",
          headers: ["箇所", "いま", "部署で絞ると"],
          rows: [
            ["`RequestController.list`", "クエリ引数が無い", "部署の `@RequestParam` を追加する"],
            ["`RequestService.findMine`", "userId だけ", "部署の引数を追加して Mapper へ渡す"],
            ["`RequestMapper.xml` の findMine", "ユーザと PENDING", "WHERE に部署を追加する"],
            ["`list.html`", "検索フォームが無い", "プルダウンを追加する。`name` を Controller と揃える"],
            ["`RequestController.history`", "件名・ステータス・申請日", "部署の `@RequestParam` を追加する"],
            ["`RequestService.searchHistory`", "userId と件名など", "部署の引数を追加して Mapper へ渡す"],
            ["`RequestMapper.xml` の searchHistory", "ユーザと任意の件名など", "WHERE に部署を追加する"],
            ["`history.html`", "件名・ステータス・申請日", "プルダウンを追加する。`name` を Controller と揃える"],
            ["`RequestApiController.list`", "同じ `findMine`", "画面だけ直すと JSON は絞られない"],
            ["`InvestigationService`（再現用）", "`RequestMapper` の `findMine` と `searchHistory` を直接呼ぶ", "Mapper に引数を足すと、ここの呼び出しがコンパイルエラーになる。呼び出しにも引数を足す。ほかのシナリオを再現するための処理で、`investigation` プロファイルで起動したときだけ動く。絞り込みの対象ではない"],
            ["`schema.sql`", "部署のカラムが無い", "DB の定義を直す。修正案は複数あり、案によって修正規模が変わる"],
          ],
        },
        {
          type: "callout",
          kind: "note",
          title: "申請くんに無いもの",
          text: "CSV エクスポートがあるのは、ほかのシナリオを再現するための `InvestigationService` だけです。業務の画面や API のうち、同じ一覧を出す別経路としてヒットしたのは JSON の API です。",
        },
        {
          type: "h2",
          text: "このシナリオの要点",
        },
        {
          type: "ul",
          items: [
            "対象画面が決まっていれば、影響調査も処理の入口は URL",
            "同じメソッドを呼ぶ API が無いかを見る",
            "履歴は `searchHistory` で、一覧とは別の SQL になる",
            "絞る値がスキーマに無ければ、画面より先に DB の定義を直す",
          ],
        },
        {
          type: "h2",
          text: "調査の流れの振り返り",
        },
        {
          type: "investigation-flow",
          items: [
            {
              tracks: [
                {
                  label: "一覧",
                  steps: [
                    "URL から `list` を特定する",
                    "`findMine` と Mapper の WHERE を確認する",
                    "同じ `findMine` を使う API がある",
                  ],
                },
                {
                  label: "履歴",
                  steps: ["URL から `history` と `searchHistory` を特定する"],
                },
              ],
            },
            "部署のカラムがスキーマに無い",
          ],
        },
        { type: "quiz", id: "sc-impact-search" },
      ],
    },
    {
      id: "impact-role",
      title: "[影響調査] 承認できる役割を、承認者だけでなく部長職にも広げたい",
      minutes: 13,
      blocks: [
        {
          type: "h2",
          text: "シナリオ",
        },
        {
          type: "p",
          text: "承認者が不在のときに備え、部長職の人なら誰でも承認できるようにしたい。影響範囲を教えてほしいと依頼された。",
        },
        {
          type: "h2",
          text: "いま分かっていること",
        },
        {
          type: "ul",
          items: [
            "対象は申請くんの承認処理",
            "「部長職」がどの利用者を指すか、部署との関係はまだ決まっていない",
          ],
        },
        {
          type: "h2",
          text: "先にやること",
        },
        {
          type: "p",
          text: "承認の処理の入口である `RequestController.approve` から Service へ呼び出しを辿り、今の承認権限がどう判定されているかを確認しましょう。あわせて、ログインユーザの役割（ロール）がどこに持たれているかも見ましょう。",
        },
        {
          type: "h2",
          text: "影響の追跡",
        },
        {
          type: "h3",
          text: "今の承認権限の判定",
        },
        {
          type: "code",
          title: "RequestService.approve（申請くん）",
          lang: "java",
          highlightLines: [3, 4, 6, 7],
          code: `public void approve(Long requestId, Long approverId) {
  RequestEntity request = requestMapper.findById(requestId, approverId);
  if (request == null) {
    throw new NotFoundException("指定した申請は無い、または見る権限がありません。");
  }
  if (!request.getApproverId().equals(approverId)) {
    throw new ForbiddenException("承認権限がありません");
  }
  if (!"PENDING".equals(request.getStatus())) {
    throw new ConflictException("この申請は承認できません");
  }
  request.setStatus("APPROVED");
  requestMapper.update(request);
  mailService.notifyApplicant(request);
}`,
        },
        {
          type: "p",
          text: "`ForbiddenException` の if だけを見ると、権限判定はここだけのように見えます。役割（ロール）はどちらの if でも見ていません。部長職なら誰でも承認できるという条件を足すには、この 2 つの if に分岐を追加すればよさそうに思えます。",
        },
        {
          type: "h3",
          text: "その前に、SQL 自体が絞っている",
        },
        {
          type: "p",
          text: "`requestMapper.findById` の中身を見ると、この 2 つの if に届く前に、SQL 自体がすでに絞り込んでいます。",
        },
        {
          type: "code",
          title: "RequestMapper.xml の findById（申請くん・抜粋）",
          lang: "xml",
          highlightLines: [2],
          code: `WHERE r.id = #{id}
  AND (r.applicant_id = #{userId} OR r.approver_id = #{userId})`,
        },
        {
          type: "p",
          text: "部長職の利用者が、自分が申請者でも今の承認者でもない申請を承認しようとすると、この `WHERE` に一致せず `findById` は `null` を返します。その結果、`ForbiddenException` の分岐には辿り着かず、その手前の `NotFoundException`（「指定した申請は無い、または見る権限がありません」）になります。`RequestService.approve` の if にロール分岐を足しても、SQL がレコードを返さなければ、その分岐まで処理が進みません。この `WHERE` 句自体を、ロールに応じて緩めるか、SQL の絞り込みをやめて Java 側だけで判定する形に見直す必要があります。",
        },
        {
          type: "p",
          text: "同じ絞り込みは、申請一覧の `findMine` にもあります。部長職の利用者が承認待ちの申請を探そうとしても、自分が申請者でも承認者でもない申請は一覧にすら出ません。承認する対象を見つける画面自体も、影響範囲に含めて考える必要があります。",
        },
        {
          type: "h3",
          text: "ロールはどこにあるか",
        },
        {
          type: "p",
          text: "ログインユーザの役割は `LoginUser` にあります。",
        },
        {
          type: "code",
          title: "LoginUser（申請くん・抜粋）",
          lang: "java",
          highlightLines: [2],
          code: `public Collection<? extends GrantedAuthority> getAuthorities() {
  return List.of(new SimpleGrantedAuthority("ROLE_" + role));
}`,
        },
        {
          type: "p",
          text: "`role` は `t_user.role` から来ています。ただし今の値は `ADMIN` と `USER` の 2 種類だけで、`data.sql` にも部長職に当たる値はありません。新しいロール（たとえば `MANAGER`）を追加する DB の変更が要ります。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "SecurityConfig にロールを足しても解決しない",
          text: "`SecurityConfig` の `.antMatchers(\"/admin/**\").hasRole(\"ADMIN\")` のような書き方は、URL ごとに一律で許可・拒否を決める仕組みです。「部長職なら、どの申請でも承認できる」という条件には使えますが、「この申請の承認者は誰か」という 1 件ごとのデータに基づく判定はできません。今回のような、レコードの中身を見て判定する権限チェックは、`SecurityConfig` ではなく `RequestService` 側に書くことになります。",
        },
        {
          type: "h3",
          text: "Controller から渡す情報",
        },
        {
          type: "p",
          text: "`RequestController.approve` は、今は利用者 ID しか `RequestService.approve` へ渡していません。",
        },
        {
          type: "code",
          title: "RequestController.approve（申請くん）",
          lang: "java",
          highlightLines: [7],
          code: `public String approve(
    @PathVariable Long id,
    @AuthenticationPrincipal LoginUser user,
    RedirectAttributes redirectAttributes
) {
  ...
  requestService.approve(id, user.getId());
  return "redirect:/requests";
}`,
        },
        {
          type: "p",
          text: "役割で判定するには、`user.getId()` だけでなく `user.getRole()`（またはユーザそのもの）も渡すよう、`RequestController` と `RequestService.approve` のシグネチャを変える必要があります。",
        },
        {
          type: "h3",
          text: "承認者の表示",
        },
        {
          type: "p",
          text: "一覧・履歴・詳細の画面は、`t_request.approver_id` から引いた `approverName` を表示します。",
        },
        {
          type: "code",
          title: "detail.html（申請くん・抜粋）",
          lang: "html",
          code: `<dd th:text="\${requestItem.approverName != null ? requestItem.approverName : '未設定'}">佐藤花子</dd>`,
        },
        {
          type: "p",
          text: "`RequestService.approve` は `status` を更新するだけで、`approver_id` は書き換えません。部長職の誰かが代わりに承認しても、画面には元々指定されていた承認者の名前が表示されたままになります。承認した本人の記録を残したいなら、`approver_id` を更新するか、別カラムで実際の承認者を持つ必要があります。",
        },
        {
          type: "h3",
          text: "部署の範囲",
        },
        {
          type: "p",
          text: "「部長職」が、申請者と同じ部署の部長だけを指すのか、部署を問わず誰でもよいのかは、依頼文だけでは分かりません。「一覧と申請履歴に部署で絞り込みを追加したい」のシナリオで見たとおり、`t_user` にも `t_request` にも部署のカラムは無く、部署で範囲を絞るなら、その調査も合わせて必要になります。ここは依頼者へ確認しましょう。",
          link: {
            label: "一覧と申請履歴に部署で絞り込みを追加したい",
            to: "/tracks/scenario/impact-search",
          },
        },
        {
          type: "h3",
          text: "修正の要否",
        },
        {
          type: "table",
          headers: ["箇所", "いま", "修正の要否"],
          rows: [
            ["`RequestMapper.xml` の `findById`", "`applicant_id OR approver_id` でしか取れない", "要修正。SQL の絞り込み自体を見直さないと、部長職ではレコードを取得できない"],
            ["`RequestMapper.xml` の `findMine`", "同上。一覧にも出ない", "要修正しないと、承認する対象を部長職が見つけられない"],
            ["`RequestService.approve` の権限判定", "`approver_id` と完全一致のみ", "要修正。ロールによる分岐を追加"],
            ["`t_user.role` / `data.sql`", "`ADMIN` / `USER` のみ", "要修正。部長職に当たるロールの追加が必要"],
            ["`SecurityConfig`", "URL 単位の一律な制御", "変更不要（この判定には使えない）"],
            ["`RequestController.approve`", "利用者 ID だけを渡す", "要修正。ロール（またはユーザ）を渡す"],
            ["承認者の表示（`approverName`）", "`approver_id` の人を表示", "代理承認の記録方法を依頼者へ確認"],
            ["部署による範囲の限定", "部署カラムが無い", "範囲を絞るか依頼者へ確認。絞るなら DB 変更も必要"],
          ],
        },
        {
          type: "callout",
          kind: "note",
          title: "申請くんに無いもの",
          text: "部署マスタ、役職と承認範囲の対応表、ロールベースのアクセス制御ライブラリは、申請くんにはありません。現場のアプリでは、こうした仕組みがすでに用意されていることもあります。",
        },
        {
          type: "h2",
          text: "このシナリオの要点",
        },
        {
          type: "ul",
          items: [
            "Java の if だけを見て安心せず、その手前の SQL がすでに絞り込んでいないかを確認する",
            "レコードの中身に基づく権限判定は、`SecurityConfig`（URL 単位）ではなくビジネスロジック側の役目",
            "ロールを増やすときは、コードだけでなく DB の値（`data.sql` や既存レコード）も見る",
            "「誰が実際に承認したか」を記録したいなら、更新対象のカラム設計から見直しが要る",
            "依頼文にある言葉（部長職）が、既存のデータモデルに無い概念なら、範囲を依頼者へ確認する",
          ],
        },
        {
          type: "h2",
          text: "調査の流れの振り返り",
        },
        {
          type: "investigation-flow",
          items: [
            "`RequestService.approve` の if だけを見ると、`approver_id` の完全一致とロール未対応が分かる",
            "その手前で `findById` の `WHERE` がすでに `applicant_id OR approver_id` で絞っており、部長職ではレコードを取得できないと気づく",
            "`findMine`（一覧）も同じ絞り込みで、承認対象を見つける画面にも影響すると分かる",
            "`LoginUser.role` はあるが、`data.sql` に部長職に当たる値が無いと分かる",
            "`SecurityConfig` は URL 単位の制御であり、レコード単位の判定には使えないと分かる",
            "`RequestController.approve` がロールを渡していないと分かる",
            "代理承認時に `approver_id` が更新されず、表示上の承認者が実態とずれると分かる",
            "部署による範囲は依頼文だけでは決まらず、依頼者へ確認する",
          ],
        },
        { type: "quiz", id: "sc-impact-role" },
      ],
    },
    {
      id: "impact-approver-search",
      title: "[影響調査] 申請履歴検索に「承認者名」の絞り込みを追加したい",
      minutes: 12,
      blocks: [
        {
          type: "h2",
          text: "シナリオ",
        },
        {
          type: "p",
          text: "申請履歴検索に、承認者の名前で絞り込む機能を追加したい。影響範囲を教えてほしいと依頼された。",
        },
        {
          type: "h2",
          text: "いま分かっていること",
        },
        {
          type: "ul",
          items: [
            "対象は申請履歴（`/shinsei/requests/history`）の検索フォーム",
            "承認者の名前は、一覧の列にはすでに表示されている",
          ],
        },
        {
          type: "h2",
          text: "先にやること",
        },
        {
          type: "p",
          text: "処理の入口は `GET /shinsei/requests/history` です。`RequestController.history` から `RequestService.searchHistory`、`RequestMapper.xml` の `searchHistory` へと呼び出しを辿り、既存の検索条件（件名・ステータス・申請日）がどこを通っているかを確認しましょう。承認者名も同じ経路を辿るはずです。",
        },
        {
          type: "h2",
          text: "影響の追跡",
        },
        {
          type: "h3",
          text: "検索フォーム",
        },
        {
          type: "code",
          title: "history.html（申請くん・抜粋）",
          lang: "html",
          code: `<form class="search" th:action="@{/requests/history}" method="get">
  <label>
    件名
    <input type="text" name="title" th:value="\${searchTitle}" placeholder="一部でも可" />
  </label>
  <label>
    ステータス
    <select name="status">...</select>
  </label>
  ...
</form>`,
        },
        {
          type: "p",
          text: "既存の項目にならい、`approverName` という `name` の入力欄を追加します。",
        },
        {
          type: "h3",
          text: "Controller の引数",
        },
        {
          type: "code",
          title: "RequestController.history（申請くん）",
          lang: "java",
          highlightLines: [3, 4, 5, 6],
          code: `@GetMapping("/history")
public String history(
    @RequestParam(value = "title", required = false) String title,
    @RequestParam(value = "requestStatus", required = false) String requestStatus,
    @RequestParam(value = "createdFrom", required = false) String createdFrom,
    @RequestParam(value = "createdTo", required = false) String createdTo,
    Model model,
    @AuthenticationPrincipal LoginUser user,
    HttpSession session
) {
  session.setAttribute(
      "historySearchCondition",
      new HistorySearchCondition(title, requestStatus, createdFrom, createdTo));
  ...
}`,
        },
        {
          type: "p",
          text: "既存の 4 つの検索項目と同じ並びで `approverName` を `@RequestParam` に追加し、`requestService.searchHistory(...)` の呼び出しにも渡します。",
        },
        {
          type: "h3",
          text: "検索条件を覚えている仕組み",
        },
        {
          type: "p",
          text: "`history` は検索条件を `HistorySearchCondition` としてセッションに保存しています。",
        },
        {
          type: "code",
          title: "HistorySearchCondition（申請くん）",
          lang: "java",
          code: `@Data
@AllArgsConstructor
public class HistorySearchCondition {
  private String title;
  private String requestStatus;
  private String createdFrom;
  private String createdTo;
}`,
        },
        {
          type: "callout",
          kind: "trap",
          title: "足し忘れても検索は通るが、承認者名の条件は保存されない",
          text: "このクラスに `approverName` を足し忘れると、検索そのものは通っても、承認者名の条件だけがセッションに保存されません。新しい項目を追加するときは、検索条件を保存する仕組みの全体に、その項目が通っているかを 1 つずつ確認しましょう。",
        },
        {
          type: "p",
          text: "検索条件を運ぶ経路は、セッションだけではありません。詳細画面から「← 申請履歴」で戻るときの URL は、`RequestController.buildHistoryBackUrl` が組み立てています。",
        },
        {
          type: "code",
          title: "RequestController.buildHistoryBackUrl（申請くん・抜粋）",
          lang: "java",
          code: `return UriComponentsBuilder.fromPath("/requests/history")
    .queryParamIfPresent("title", Optional.ofNullable(condition.getTitle()))
    .queryParamIfPresent("requestStatus", Optional.ofNullable(condition.getRequestStatus()))
    .queryParamIfPresent("createdFrom", Optional.ofNullable(condition.getCreatedFrom()))
    .queryParamIfPresent("createdTo", Optional.ofNullable(condition.getCreatedTo()))
    .toUriString();`,
        },
        {
          type: "p",
          text: "`HistorySearchCondition` に `approverName` を足しても、ここに `.queryParamIfPresent(\"approverName\", ...)` を足し忘れると、検索結果の詳細画面から「戻る」で一覧に戻ったときだけ、承認者名の条件が URL から抜け落ちます。セッションへの保存と、戻り URL の組み立て、2 箇所とも直す必要があります。",
        },
        {
          type: "h3",
          text: "動的 SQL への追加",
        },
        {
          type: "code",
          title: "RequestMapper.xml の searchHistory（承認者名を追加した例）",
          lang: "xml",
          highlightLines: [11, 12, 13],
          code: `FROM t_request r
JOIN t_user a ON a.id = r.applicant_id
LEFT JOIN t_user v ON v.id = r.approver_id
WHERE (r.applicant_id = #{userId} OR r.approver_id = #{userId})
<if test="title != null and title != ''">
  AND r.title LIKE CONCAT('%', #{title}, '%')
</if>
<if test="requestStatus != null and requestStatus != ''">
  AND r.status = #{requestStatus}
</if>
<if test="approverName != null and approverName != ''">
  AND v.display_name LIKE CONCAT('%', #{approverName}, '%')
</if>
ORDER BY r.created_at DESC`,
        },
        {
          type: "p",
          text: "承認者名は `v.display_name`（`t_user` を `approver_id` で左外部結合した別名）です。既存の `title` の `<if>` と同じ書き方で追加できます。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "承認者が未定の申請は結果から消える",
          text: "`v` は `LEFT JOIN` なので、承認者が未定の申請（`approver_id` が `NULL`）でも一覧には出ます。ただし `v.display_name LIKE ...` の条件を足すと、`display_name` が無い（`NULL` の）レコードは比較が真になりません。承認者名で絞り込んだ瞬間、承認者未定の申請は検索結果から見えなくなります。これが意図した挙動かは、依頼者へ確認しましょう。",
        },
        {
          type: "h3",
          text: "修正の要否",
        },
        {
          type: "table",
          headers: ["箇所", "いま", "修正の要否"],
          rows: [
            ["`history.html` の検索フォーム", "件名・ステータス・申請日", "要修正。承認者名の入力欄を追加"],
            ["`RequestController.history`", "4 つの `@RequestParam`", "要修正。`approverName` を追加"],
            ["`HistorySearchCondition`", "4 つのフィールド", "要修正。足し忘れると条件がセッションに保存されない"],
            ["`buildHistoryBackUrl`", "4 つの `queryParamIfPresent`", "要修正。足し忘れると詳細から戻ったときだけ条件が消える"],
            ["`RequestService.searchHistory`", "4 つの引数を Mapper へ渡す", "要修正。引数を追加して渡す"],
            ["`RequestMapper.xml` の `searchHistory`", "件名などの `<if>`", "要修正。`v.display_name` への `<if>` を追加"],
            ["`InvestigationService`（再現用）", "`RequestMapper.searchHistory` を直接呼ぶ", "要修正。Mapper に引数を足すと、ここの呼び出しがコンパイルエラーになる。呼び出しにも引数を足す。ほかのシナリオを再現するための処理で、`investigation` プロファイルで起動したときだけ動く。業務の画面や API ではない"],
            ["承認者未定の申請の扱い", "一覧には出る", "絞り込むと消える。意図どおりか依頼者へ確認"],
          ],
        },
        {
          type: "callout",
          kind: "note",
          title: "申請くんに無いもの",
          text: "承認者名の部分一致ではなく、候補から選ぶプルダウン形式や、フリガナでの絞り込みは、申請くんにはありません。名前の一部一致で十分かも、依頼者へ確認する対象です。",
        },
        {
          type: "h2",
          text: "このシナリオの要点",
        },
        {
          type: "ul",
          items: [
            "既存の検索項目と同じ経路（フォーム → Controller → セッション → Service → 動的 SQL）を、そのまま辿ればよい",
            "検索条件を運ぶ経路は 1 つではない。セッション保存と、詳細から戻るときの URL 組み立て、両方に新項目を通す必要がある",
            "`LEFT JOIN` したカラムに絞り込み条件を足すと、結合できなかったレコードが結果から消える",
          ],
        },
        {
          type: "h2",
          text: "調査の流れの振り返り",
        },
        {
          type: "investigation-flow",
          items: [
            "既存の検索項目（件名）が辿る経路を確認する",
            "`history.html` → `RequestController.history` → `HistorySearchCondition` → `RequestService.searchHistory` → `RequestMapper.xml` の順に、同じ経路へ承認者名を追加する必要があると分かる",
            "`buildHistoryBackUrl` にも同じ 4 項目があり、ここへの追加漏れは詳細画面から戻ったときだけ症状が出ると気づく",
            "`LEFT JOIN` したカラムへの絞り込みで、承認者未定の申請が結果から消えると分かる",
          ],
        },
        { type: "quiz", id: "sc-impact-approver-search" },
      ],
    },
    {
      id: "impact-slack",
      title: "[影響調査] 承認時に外部の Slack 通知を追加したい",
      minutes: 13,
      blocks: [
        {
          type: "h2",
          text: "シナリオ",
        },
        {
          type: "p",
          text: "承認が完了したタイミングで、社内 Slack へ通知を送りたい。影響範囲を教えてほしいと依頼された。",
        },
        {
          type: "h2",
          text: "いま分かっていること",
        },
        {
          type: "ul",
          items: [
            "対象は承認処理。承認が完了した申請くんから、外部の Slack Incoming Webhook を呼び出す想定",
            "Webhook の URL は、まだ用意されていない",
          ],
        },
        {
          type: "h2",
          text: "先にやること",
        },
        {
          type: "p",
          text: "承認完了時に何が起きているかを、承認の処理の入口から辿りましょう。すでにメール通知があるので、同じ仕組みの続きとして読めます。",
        },
        {
          type: "h2",
          text: "影響の追跡",
        },
        {
          type: "h3",
          text: "承認完了時の処理",
        },
        {
          type: "code",
          title: "RequestService.approve（申請くん）",
          lang: "java",
          highlightLines: [6],
          code: `@Transactional
public void approve(Long requestId, Long approverId) {
  ...
  request.setStatus("APPROVED");
  requestMapper.update(request);
  mailService.notifyApplicant(request);
}`,
        },
        {
          type: "p",
          text: "`update` のあとに `mailService.notifyApplicant(request)` を呼んでいます。Slack 通知も同じ位置に追加できますが、ここはトランザクションの中です。通知を送ったあとで処理がロールバックすると、「承認されました」の通知だけが残ります。確定してから送るなら、`approve` の中では `ApplicationEventPublisher` でイベントを発行するだけにし、`@TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)` を付けたリスナーで送る方法があります。",
        },
        {
          type: "h3",
          text: "呼び出し先の持たせ方",
        },
        {
          type: "p",
          text: "Webhook の URL は、知っていれば誰でも投稿できる秘密の値です。ソースにも、リポジトリに入る設定ファイルにも直接書かず、環境変数から渡します。",
        },
        {
          type: "code",
          title: "application.yml（追加する設定の例）",
          lang: "yaml",
          code: `app:
  slack:
    webhook-url: \${SLACK_WEBHOOK_URL}`,
        },
        {
          type: "code",
          title: "SlackNotificationService（例）",
          lang: "java",
          highlightLines: [4],
          code: `@Slf4j
@Service
public class SlackNotificationService {
  @Value("\${app.slack.webhook-url}")
  private String webhookUrl;

  // 実際には、接続と読み取りのタイムアウトを設定した RestTemplate を使う（設定は省略）
  private final RestTemplate restTemplate = new RestTemplate();

  public void notifyApproved(RequestEntity request) {
    try {
      restTemplate.postForEntity(webhookUrl, Map.of("text", request.getTitle() + " が承認されました"), String.class);
    } catch (Exception e) {
      log.warn("Slack 通知に失敗しました requestId={}", request.getId(), e);
    }
  }
}`,
        },
        {
          type: "p",
          text: "「設定値を読む Java コード」で見た `@Value` が、ここでも使えます。`${SLACK_WEBHOOK_URL}` には、起動時の環境変数の値が入ります。",
          link: {
            label: "設定値を読む Java コード",
            to: "/tracks/java-map/yml#h-1",
          },
        },
        {
          type: "h3",
          text: "失敗時にどうするか",
        },
        {
          type: "p",
          text: "`MailService.notifyApplicant` は、送信に失敗しても例外を投げず、ログに警告を出すだけです。承認そのものは成功させ、通知の失敗で承認処理全体を失敗させないという設計です。",
        },
        {
          type: "code",
          title: "MailService.notifyApplicant（申請くん）",
          lang: "java",
          highlightLines: [5, 6],
          code: `public void notifyApplicant(RequestEntity request) {
  try {
    ...
    mailSender.send(message);
  } catch (Exception e) {
    log.warn("通知メールの送信に失敗しました requestId={}", request.getId());
  }
}`,
        },
        {
          type: "p",
          text: "Slack 通知も同じ方針にするなら、失敗を握りつぶして良いかを依頼者に確認しましょう。「通知が届かないと困る」なら、リトライや、失敗を後から確認できる仕組みが別途必要になり、見積もりの規模が変わります。",
        },
        {
          type: "h3",
          text: "承認処理がハングするリスク",
        },
        {
          type: "p",
          text: "`approve` は `@Transactional` です。Slack の Webhook 呼び出しがこのメソッドの中にあると、外部通信が終わるまでトランザクションが終わりません。「トラブル例：外部システム / 外部 API」で見たとおり、外部呼び出しはタイムアウトを明示的に設定しないと、応答が返らないまま長時間待つことがあります。",
          link: {
            label: "トラブル例：外部システム / 外部 API",
            to: "/tracks/troubleshoot/p-external",
          },
        },
        {
          type: "callout",
          kind: "trap",
          title: "遅い外部呼び出しは、DB 接続も長く占有する",
          text: "`@Transactional` のメソッドは、開始時に DB のコネクションを 1 つ借りたまま処理を進めます。その中で外部呼び出しが遅いと、DB への SQL がすでに終わっていても、コネクションを借りたまま待ち続けることになります。同時にアクセスが増えると、他のリクエストがコネクションプールの枯渇で待たされる可能性があります。Webhook の呼び出しには、必ず短いタイムアウトを設定しましょう。",
        },
        {
          type: "h3",
          text: "修正の要否",
        },
        {
          type: "table",
          headers: ["箇所", "いま", "修正の要否"],
          rows: [
            ["`RequestService.approve`", "メール通知のみ", "要修正。Slack 通知を追加する。コミットのあとで送るなら、ここではイベントの発行だけを追加する"],
            ["`application.yml`", "Slack 関連の設定なし", "要追加。`app.slack.webhook-url` に `${SLACK_WEBHOOK_URL}` を書く"],
            ["通知を送るタイミング", "（メールは）トランザクションの中で送る", "コミットのあとで送るかを依頼者と決める"],
            ["Slack 通知サービス（新規）", "存在しない", "新規作成。`RestTemplate` などで呼び出す"],
            ["失敗時の扱い", "（メールは）失敗を握りつぶす", "同じ方針でよいか依頼者へ確認"],
            ["タイムアウトの設定", "（外部呼び出しの前例なし）", "要設定。無いと DB コネクションを長く占有する"],
          ],
        },
        {
          type: "callout",
          kind: "note",
          title: "申請くんに無いもの",
          text: "外部 API 呼び出し用の共通クライアントや、リトライ・サーキットブレーカーの仕組みは、申請くんにはありません。現場のアプリでは、こうした共通部品がすでに用意されていることもあります。",
        },
        {
          type: "h2",
          text: "このシナリオの要点",
        },
        {
          type: "ul",
          items: [
            "似た処理（メール通知）がすでにあれば、その設計方針をそのまま踏襲できるか、変えるべきかを考える",
            "Webhook の URL のような秘密の値は、ソースにも設定ファイルにも書かず、環境変数から渡す",
            "`@Transactional` の中で遅い外部呼び出しをすると、DB コネクションを長く占有する。タイムアウトの設定が要る",
            "失敗時の扱い（握りつぶす／リトライする）は仕様なので、依頼者へ確認する",
          ],
        },
        {
          type: "h2",
          text: "調査の流れの振り返り",
        },
        {
          type: "investigation-flow",
          items: [
            "`RequestService.approve` のメール通知の直後が、Slack 通知の追加位置になると分かる",
            "Webhook URL の持たせ方として `@Value` が使えると分かる",
            "`MailService` の失敗時の扱い（ログのみ）を確認し、Slack も同じでよいか依頼者へ確認する",
            "`approve` が `@Transactional` であることから、外部呼び出しの遅延が DB コネクションを長く占有するリスクに気づく",
          ],
        },
        { type: "quiz", id: "sc-impact-slack" },
      ],
    },
  ],
};
