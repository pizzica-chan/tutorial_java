import type { Track } from "../types";
import { shinseiLayoutStaticSnippet } from "../data/project";

export const webTrack: Track = {
  id: "web",
  no: "02",
  title: "Web の基礎",
  kicker: "HTTP",
  description: "URL、ステータスコード、Cookie など HTTP の読み方に加え、フロントエンドとバックエンドの役割分担や Ajax・JSON の扱いも身につけます。",
  accent: "#4fb0a5",
  lessons: [
    {
      id: "letter",
      title: "HTTP のリクエストとレスポンス",
      minutes: 11,
      blocks: [
        {
          type: "p",
          text: "URL を入力して Enter を押す、リンクをクリックする。ふだん何気なくしているその操作のたびに、裏側では次のようなやり取りが起きています。ブラウザは、インターネットの先にあるサーバというコンピュータに何かを頼みます。サーバはそれに応え、結果を返します。ブラウザは、返ってきた中身をもとに画面を組み立てて表示します。",
        },
        {
          type: "p",
          text: "この「頼む」をリクエスト（要求）、「返す」をレスポンス（応答）と呼びます。この一往復のやり取りの約束事が HTTP です。",
        },
        {
          type: "p",
          text: "次のような操作のとき、この往復が起きます。",
        },
        {
          type: "ul",
          items: [
            "アドレスバーに URL を入力して Enter を押したとき",
            "ページ上のリンク（ハイパーリンク）をクリックしたとき",
            "更新、戻る、進むのボタンを押したとき",
            "フォームの送信ボタンを押したとき（ログイン、検索、登録など）",
            "HTML を受け取ったあと、ブラウザが CSS・画像・JS を取りに行くとき",
          ],
        },
        {
          type: "h2",
          text: "画面の裏にあるリクエストとレスポンス",
        },
        {
          type: "p",
          text: "画面に出ているのは、返ってきた HTML をブラウザが表示したものです。不具合は画面で気づくことが多いですが、画面だけ見て原因を決めず、リクエストとレスポンスも確認しましょう。",
        },
        { type: "diagram", name: "http-roundtrip", caption: "ブラウザが送り、サーバが返す。" },
        {
          type: "h2",
          text: "申請くんの例",
        },
        {
          type: "p",
          text: "申請くんは、この教材で使う社内申請アプリのサンプルです。",
        },
        {
          type: "p",
          text: "次は、申請一覧を開いた瞬間の画面です。ブラウザは `/shinsei/requests` へ GET リクエストを送ります。サーバから返ってきた HTML が、そのまま画面になります。",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-list.jpg",
          alt: "申請くんの申請一覧画面",
          caption: "申請一覧。アドレスバーは `/shinsei/requests` です。",
        },
        {
          type: "p",
          text: "実際のリクエストとレスポンスは、次のようなテキストです。",
        },
        { type: "widget", name: "http" },
        {
          type: "h2",
          text: "1 画面で複数のリクエスト",
        },
        {
          type: "p",
          text: "ブラウザは、まず画面の HTML を取ります。HTML の中には、CSS や JS、画像などの URL が書いてあります。上のレスポンスでは、`<link>` の `href` と `<script>` の `src` がその URL です。ブラウザはそれを見て、それぞれ別のリクエストを送ります。",
        },
        {
          type: "p",
          text: "開発者ツール（Chrome や Edge では F12、または右クリック→「検証」）を開き、Network タブを見ると、HTML のあとにそれらの行が並びます。",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-network-rows.jpg",
          alt: "申請一覧を開いた Network。HTML、CSS、JS が別の行",
          caption: "申請一覧を開いた Network タブ。HTML（requests）のあとに、CSS と JS が別の行として並びます。",
        },
        { type: "diagram", name: "page-assets" },
        {
          type: "h2",
          text: "HTML と JSON",
        },
        { type: "diagram", name: "html-json", caption: "同じ HTTP の往復です。" },
        {
          type: "p",
          text: "HTML は、見出しやボタンなど、画面の構成要素を含む形式です。案内文だけのページのように、データが 1 件も載っていないこともあります。JSON は、これらの構成要素を含まず、データだけを返す形式です。",
        },
        {
          type: "p",
          text: "そのため、JSON から画面を作るには、受け取る側（ブラウザの JavaScript やアプリ）が、表示方法をあらかじめ用意しておく必要があります。JSON を返す URL は、Web API と呼ばれることが多いです。",
        },
        {
          type: "p",
          text: "申請一覧を HTML で返すと、次のようになります。",
        },
        {
          type: "code",
          lang: "http",
          title: "HTML のレスポンス（例）",
          highlightLines: [2],
          code: `HTTP/1.1 200 OK
Content-Type: text/html;charset=UTF-8

<!DOCTYPE html>
<html>
  <head>
    <link rel="stylesheet" href="/shinsei/css/app.css" />
    <script src="/shinsei/js/app.js" defer></script>
  </head>
  <body>
    <h1>申請一覧</h1>
    <table>
      <tr><td>研修参加</td><td>PENDING</td></tr>
      <tr><td>休暇申請</td><td>PENDING</td></tr>
      <tr><td>出張旅費</td><td>PENDING</td></tr>
      <tr><td>交通費申請</td><td>PENDING</td></tr>
    </table>
    <script src="/shinsei/js/list.js"></script>
  </body>
</html>`,
        },
        {
          type: "p",
          text: "同じ申請データを JSON で返すと、次のようになります。見出しや表は無く、名前と値が並びます。",
        },
        {
          type: "code",
          lang: "http",
          title: "JSON のレスポンス（例）",
          highlightLines: [2],
          code: `HTTP/1.1 200 OK
Content-Type: application/json

[
  {"id": 16, "title": "研修参加", "status": "PENDING"},
  {"id": 13, "title": "休暇申請", "status": "PENDING"},
  {"id": 15, "title": "出張旅費", "status": "PENDING"},
  {"id": 12, "title": "交通費申請", "status": "PENDING"}
]`,
        },
        {
          type: "p",
          text: "どちらも HTTP のレスポンスです。違うのは `Content-Type` と本文の形です。",
        },
      ],
    },
    {
      id: "url-method",
      title: "URL・HTTP メソッド・ステータスコード",
      minutes: 10,
      blocks: [
        {
          type: "p",
          text: "リクエストとレスポンスを読むときは、まず URL、HTTP メソッド、ステータスコードの 3 つを見ます。",
        },
        {
          type: "h2",
          text: "URL の分解",
        },
        {
          type: "p",
          text: "`http://intranet.example.co.jp:8080/shinsei/requests/history?status=PENDING` は次のように読めます。",
        },
        { type: "diagram", name: "url-parts" },
        {
          type: "table",
          headers: ["URL の該当部分", "名称", "意味"],
          rows: [
            ["`http://`", "スキーム", "通信方式の種類。Web アプリでは `http` か `https` がほとんど"],
            ["`intranet.example.co.jp`", "ホスト", "どのサーバか"],
            ["`:8080`", "ポート", "同じサーバ内でどのサービス・プロセスか。省略すると `http` は 80、`https` は 443 番"],
            ["`/shinsei`", "コンテキストパス", "アプリを区別する、パスの先頭部分"],
            ["`/requests/history`", "アプリ内のパス", "申請履歴の検索画面"],
            ["`?status=PENDING`", "クエリ", "絞り込みなどの条件"],
          ],
        },
        {
          type: "p",
          text: "まとめると、「この URL は、`intranet.example.co.jp` というサーバの `8080` 番ポートへ `http` で接続し、`/shinsei` というアプリの申請履歴の検索画面を、ステータスが `PENDING` の条件で絞り込んで開いている」と読めます。",
        },
        {
          type: "h2",
          text: "HTTP メソッド",
        },
        {
          type: "p",
          text: "HTTP メソッドは、操作の意味を表す約束事です。",
        },
        {
          type: "ul",
          items: [
            "GET … 取得",
            "POST … 登録や送信",
            "PUT / PATCH … 更新",
            "DELETE … 削除",
          ],
        },
        {
          type: "p",
          text: "ただし、更新を POST だけで送る、削除を GET で呼ぶといった、約束事と違う実装も現場では多いです。同じ URL でも HTTP メソッドが違えば、別の処理が呼ばれることがあります。実務では、教科書どおりの意味より、実際に送っている HTTP メソッドと URL を見ましょう。",
        },
        { type: "diagram", name: "get-post" },
        {
          type: "h2",
          text: "HTTPステータスコード",
        },
        {
          type: "p",
          text: "ステータスコードは、応答の結果を表す 3 桁の数字です。",
        },
        { type: "diagram", name: "status-codes" },
        {
          type: "table",
          headers: ["ステータスコード", "読み方"],
          rows: [
            ["200", "サーバは応答を返せた。業務的に正しいかは別"],
            ["302/303", "別 URL へ誘導。ログインへ飛ばされた、POST 後のリダイレクトなど"],
            ["400", "送り方が不正。パラメータ不足、バリデーション"],
            ["401/403", "読み方は未ログイン / 権限不足。画面や実際のステータスコードはアプリによる"],
            ["404", "URL に対応する処理が無い、または資源が無い"],
            ["500", "サーバ側の失敗。エラーログを確認する"],
          ],
        },
        {
          type: "callout",
          kind: "note",
          title: "ステータスコードの読み方と、アプリの応答",
          text: "403 は「権限が無い」と読むステータスコードです。権限不足が必ず 403 になるわけではありません。未ログインも 401 とは限らず、ログイン画面へ飛ばす実装が多いです。実務では Network タブのステータスコードと本文を見ましょう。",
        },
        { type: "quiz", id: "web-status" },
      ],
    },
    {
      id: "params",
      title: "リクエストのパラメータ",
      minutes: 15,
      blocks: [
        {
          type: "p",
          text: "リクエストには、操作の対象や条件を伝える値が付きます。これをパラメータと呼びます。載る場所は、主にパス・クエリ・本文（フォームや JSON）です。",
        },
        {
          type: "p",
          text: "値が届かないときや、想定と違う値が届くときは、Network タブで「どこに何が載っているか」を先に確認しましょう。",
        },
        {
          type: "diagram",
          name: "request-params",
          caption: "載せ方はいくつかあります。JSON の行は、申請を新しく登録するときの例です。GET と POST でよく使う場所が違います。",
        },
        {
          type: "table",
          headers: ["種類", "載る場所", "例"],
          rows: [
            ["パス", "URL の /12 の部分", "`/shinsei/requests/12`"],
            ["クエリ", "URL の ? 以降", "`?status=PENDING`"],
            ["フォーム", "POST の本文（form）", "`title=休暇申請&approverId=3`"],
            ["JSON", "POST / PUT の本文", '`{"title":"休暇申請","approverId":3}`'],
          ],
        },
        {
          type: "h2",
          text: "申請くんの例",
        },
        {
          type: "h3",
          text: "パス",
        },
        {
          type: "p",
          text: "申請くんの申請詳細画面では、URL のパスの `/12` で、表示する申請を指定しています。",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-detail-path.jpg",
          alt: "申請詳細のアドレスバーが /shinsei/requests/12。画面の申請IDも 12",
          caption: "申請詳細。アドレスバーの `/12` が申請 ID です。",
        },
        {
          type: "h3",
          text: "クエリ",
        },
        {
          type: "p",
          text: "申請履歴の検索では、検索条件が URL のクエリに載ります。アドレスバーの `?` 以降と、フォームの入力が対応しています。",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-history-search-query.jpg",
          alt: "申請履歴の検索。アドレスバーに title=申請 と status=APPROVED。フォームの件名とステータスがそれに対応",
          caption: "申請履歴の検索。アドレスバーの `?` 以降が、フォームの件名・ステータスと対応しています。",
        },
        {
          type: "p",
          text: "Network タブでは次の欄に出ます。",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-network-history-search-request.jpg",
          alt: "Network の Payload。Query String Parameters に title と status がある",
          caption: "Payload の Query String Parameters。GET の `?` 以降のキーと値です。",
          size: "small",
        },
        {
          type: "table",
          headers: ["欄の名前（例）", "中身"],
          rows: [
            ["Query String Parameters", "GET の ? 以降。検索条件やページ番号"],
            ["Form Data", "フォーム送信の name と値"],
            ["Request Payload", "JSON 本文。fetch で送る Web API で多い"],
          ],
        },
        {
          type: "p",
          text: "ブラウザやバージョンによって、欄の表示名が違うことがあります。",
        },
        {
          type: "h3",
          text: "承認",
        },
        {
          type: "p",
          text: "ここでは、山田（申請くんのログインユーザの 1 人）が承認者になっている別の申請（ID 15）を例にします。承認は `POST /shinsei/requests/15/approve` です。15 はパスに入っているので、フォーム本文には載りません。",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-network-approve-payload.jpg",
          alt: "承認 POST の Payload。Form Data に同じ値の _csrf が 2 行ある",
          caption: "承認 POST の Payload。Form Data には CSRF トークン（`_csrf`）だけが載り、申請 ID はここには出てきません。`_csrf` が 2 行あるのは、テンプレートに書いた hidden と、Spring Security が自動で足す hidden の両方が送られているためです。値が同じなので、CSRF の確認は通ります。",
          size: "small",
        },
        {
          type: "h2",
          text: "GET と POST",
        },
        {
          type: "ul",
          items: [
            "GET は、クエリに載せることが多い。一覧の絞り込みやページ番号など",
            "POST は、フォーム本文か JSON 本文に載せることが多い。登録・承認など",
            "現場では、更新を GET のクエリで送る実装もあります。約束事より、実際に送っている内容を見ましょう",
          ],
        },
        { type: "quiz", id: "web-params" },
        {
          type: "h2",
          text: "Java 側で受け取る（Spring の例）",
        },
        {
          type: "p",
          text: "Network タブで値の場所が分かったら、Controller の Java メソッドの引数で、その値を受け取っている箇所を探しましょう。Spring では、引数に付けるアノテーションで、リクエストのどこから値を取るかが決まります。",
        },
        {
          type: "table",
          headers: ["載る場所", "受け取り方（例）", "名前を確かめる場所"],
          rows: [
            ["パス", "`@PathVariable Long id`", "マッピングの `{id}`"],
            ["クエリ・フォーム（1 つずつ）", "`@RequestParam String title`", "`@RequestParam` の value。書いていなければ引数名"],
            ["クエリ・フォーム（まとめて）", "`@ModelAttribute OrderSearchForm form`", "受け取るクラスのフィールド名"],
            ["JSON 本文", "`@RequestBody NewRequest body`", "受け取るクラスのフィールド名。`@JsonProperty` があればその名前"],
            ["ヘッダ", "`@RequestHeader(\"X-Request-Id\") String requestId`", "アノテーションに書いたヘッダ名"],
            ["Cookie", "`@CookieValue(\"lang\") String lang`", "アノテーションに書いた Cookie 名"],
          ],
        },
        {
          type: "h3",
          text: "クラスにまとめて受け取る（@ModelAttribute）",
        },
        {
          type: "p",
          text: "検索条件のように項目が多いときは、`@RequestParam` を並べずに、項目をまとめたクラスで受け取る書き方がよくあります。",
        },
        {
          type: "code",
          title: "OrderSearchForm.java（例。申請くんではありません）",
          lang: "java",
          code: `public class OrderSearchForm {
  private String customerName;
  private String orderStatus;

  public String getCustomerName() { return customerName; }
  public void setCustomerName(String customerName) { this.customerName = customerName; }
  public String getOrderStatus() { return orderStatus; }
  public void setOrderStatus(String orderStatus) { this.orderStatus = orderStatus; }
}`,
        },
        {
          type: "code",
          title: "OrderController.java（例。申請くんではありません）",
          lang: "java",
          highlightLines: [2],
          code: `@GetMapping("/search")
public String search(@ModelAttribute OrderSearchForm form, Model model) {
  model.addAttribute("orders", orderService.search(form));
  return "order/search";
}`,
        },
        {
          type: "p",
          text: "`?customerName=山田&orderStatus=SHIPPED` が届くと、Spring は同じ名前のフィールドへ、Setter を通して値を入れます。Controller の引数にはパラメータ名が出てこないので、`customerName` で Controller を検索してもヒットしません。受け取るクラス（ここでは `OrderSearchForm`）を開いて、フィールド名を確かめましょう。",
        },
        {
          type: "p",
          text: "申請くんの申請履歴の検索は、この書き方ではありません。`RequestController.history` で、検索項目を 1 つずつ `@RequestParam` で受け取っています。",
        },
        {
          type: "h3",
          text: "アノテーションが無い引数",
        },
        {
          type: "p",
          text: "アノテーションを省いても、値は入ります。Spring は、`String` や `Long` のような単純な型の引数を `@RequestParam` と同じように扱い、それ以外のクラスの引数を `@ModelAttribute` と同じように扱います。`Model` のように、Spring が別に用意して渡す型は除きます。`search(OrderSearchForm form, Model model)` と書いても、`form` にフォームの値が入ります。",
        },
        {
          type: "p",
          text: "`@RequestParam` を書いた引数は、既定では値が必須です。パラメータが無いと、Java メソッドが動く前に 400 になることが多いです。`String` や `Long` の引数でアノテーションを省くと必須にならず、値が無ければ null が入ります。",
        },
        {
          type: "p",
          text: "Spring のアノテーションを使わないコードでは、`request.getParameter(\"title\")` のように、`HttpServletRequest` から名前を指定して取り出します。この場合は `getParameter(` で検索すると、受け取っている箇所が見つかります。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "名前の不一致",
          text: "フォームの `name` と、サーバ側で受け取る名前（`@RequestParam` の名前や、`@ModelAttribute` で受け取るクラスの Setter に対応する名前）が違うと、Java の引数やフィールドが null のままになることがあります。400 やバリデーションエラーになることもあります。画面、Network タブ、Java の引数を並べて確認しましょう。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "型に変換できない値と BindingResult",
          text: "`approverId=abc` のように型に変換できない値が届くと、Java メソッドが動く前に失敗し、400 になることが多いです。`@RequestParam` でも `@ModelAttribute` でも同じです。ただし、`@ModelAttribute` の引数のすぐ後ろに `BindingResult` の引数があると、例外にならずに Java メソッドが動きます。そのフィールドには値が入らず、失敗の内容は `BindingResult` に入ります。値が入っていないのにログに例外が無いときは、`BindingResult` を確認しましょう。",
        },
        { type: "quiz", id: "web-params-bind" },
      ],
    },
    {
      id: "form-post",
      title: "フォームの送信",
      minutes: 15,
      blocks: [
        {
          type: "p",
          text: "画面のフォームを送信すると、ブラウザは入力欄の値を集めて送ります。`method=\"post\"` のフォームでは、値はリクエストの本文に載ります。登録・更新・承認の画面の多くは、この形です。`method=\"get\"` のフォームでは、同じ値が URL のクエリに載ります（申請くんの申請履歴の検索がこの形）。",
        },
        {
          type: "h2",
          text: "申請くんの例：新規申請",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-create-form.jpg",
          alt: "申請くんの新規申請の画面。件名に交通費申請、承認者に佐藤花子が入っている",
          caption: "新規申請の画面。件名に「交通費申請」を入力し、承認者に佐藤花子を選んだところです。",
        },
        {
          type: "p",
          text: "新規申請の画面で、ブラウザが受け取った HTML です（元は `request/form.html` のテンプレート）。送られるパラメータ名は、入力欄の `name` で決まります。",
        },
        {
          type: "code",
          title: "ブラウザが受け取った HTML（申請くん・抜粋）",
          lang: "html",
          highlightLines: [1, 2, 5, 9, 12, 15],
          code: `<form class="stack js-submit-confirm" action="/shinsei/requests" method="post">
  <input type="hidden" name="_csrf" value="8f3a2b1c-4e5f-6789-abcd-ef0123456789"/>
  <label>
    件名
    <input type="text" name="title" required maxlength="255" placeholder="例: 交通費申請" />
  </label>
  <label>
    承認者
    <select name="approverId" required>
      <option value="">選択してください</option>
      <option value="1">管理者</option>
      <option value="3">佐藤花子</option>
    </select>
  </label>
  <input type="hidden" name="_csrf" value="8f3a2b1c-4e5f-6789-abcd-ef0123456789" />
  <button type="submit">提出</button>
</form>`,
        },
        {
          type: "diagram",
          name: "form-submission",
          caption: "入力欄の `name` が本文のキーになり、入力した値や選んだ `<option>` の `value` が値になります。",
        },
        {
          type: "p",
          text: "上の画面のとおりに入力して提出すると、次のリクエストが送られます。",
        },
        {
          type: "code",
          lang: "http",
          title: "送られるリクエスト（例）",
          highlightLines: [1, 3, 6],
          code: `POST /shinsei/requests HTTP/1.1
Host: localhost:8080
Content-Type: application/x-www-form-urlencoded
Cookie: JSESSIONID=AB12CD34

_csrf=8f3a2b1c-4e5f-6789-abcd-ef0123456789&title=%E4%BA%A4%E9%80%9A%E8%B2%BB%E7%94%B3%E8%AB%8B&approverId=3&_csrf=8f3a2b1c-4e5f-6789-abcd-ef0123456789`,
        },
        {
          type: "p",
          text: "本文は、`name=値` を `&` でつないだ形です。ブラウザは、この形であることを `Content-Type: application/x-www-form-urlencoded` のヘッダで伝えます。日本語や記号は、`%E4%BA%A4...` のように URL エンコードされます。Network タブの Payload の Form Data には、デコードした値が出ます。",
        },
        {
          type: "p",
          text: "ファイルを添付するフォームでは、`<form>` に `enctype=\"multipart/form-data\"` を書きます。本文の形が変わり、Spring では `MultipartFile` の引数で受け取ります。",
        },
        {
          type: "p",
          text: "HTML に `_csrf` の hidden が 2 つあるので、`_csrf` も 2 つ送られます。1 つ目は Spring Security が自動で足したもの、2 つ目はテンプレートに書いたものです。承認の POST でも同じように 2 つ送られています。",
          link: { label: "承認の POST", to: "/tracks/web/params" },
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-network-create-payload.jpg",
          alt: "新規申請の POST の Payload。Form Data に _csrf、title（交通費申請）、approverId（3）、_csrf が並ぶ",
          caption: "新規申請の POST の Payload。",
          size: "small",
        },
        {
          type: "h3",
          text: "受け取る Java メソッド",
        },
        {
          type: "p",
          text: "送信先の `POST /shinsei/requests` は、`RequestController.create` が受け取ります。",
        },
        {
          type: "code",
          title: "RequestController.java（申請くん・抜粋）",
          lang: "java",
          highlightLines: [2, 4, 6, 7, 11],
          code: `@Controller
@RequestMapping("/requests")
public class RequestController {
  @PostMapping
  public String create(
      @RequestParam String title,
      @RequestParam Long approverId,
      @AuthenticationPrincipal LoginUser user
  ) {
    requestService.create(user.getId(), title, approverId);
    return "redirect:/requests";
  }
}`,
        },
        {
          type: "diagram",
          name: "form-handler",
          caption: "コンテキストパスを除いた URL のパスと HTTP メソッドで、受け取る Java メソッドが決まります。本文の値は、同じ名前の `@RequestParam` の引数に入ります。",
        },
        {
          type: "h2",
          text: "送られない項目",
        },
        {
          type: "p",
          text: "画面に入力欄やボタンがあっても、本文に載らないものがあります。値が届かないときは、HTML の書き方を確かめましょう。",
        },
        {
          type: "ul",
          items: [
            "`name` の無い入力欄。値を入れても送られない",
            "`disabled` の入力欄。書き換えられないだけの `readonly` は送られる",
            "チェックの入っていないチェックボックスとラジオボタン。`false` や空の値ではなく、キーごと送られない",
            "押されなかった送信ボタンの `name` と `value`。送られるのは、押したボタンの分だけ",
          ],
        },
        {
          type: "p",
          text: "チェックボックスやラジオボタンをチェックしたときは、`value` の値が送られます。`value` を書いていなければ `on` が送られます。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "チェックを外したのに更新されない",
          text: "チェックを外して送ると、そのキーは本文に無いので、サーバは「外した」と「項目が無い画面から送った」を区別できません。前の値をそのまま残す実装だと、外しても更新されません。`@ModelAttribute` で受け取る Spring のアプリでは、チェックボックスの `name` の前に `_` を付けた hidden（`active` なら `_active=on`）を一緒に送る方法があります。この hidden があると、Spring はキーの無いチェックボックスを false として扱います。Thymeleaf の `th:field` は、この hidden を自動で足します。`_active` のように `_` で始まるキーが Form Data にあるかを確認しましょう。",
        },
        {
          type: "h2",
          text: "送信のあと",
        },
        {
          type: "p",
          text: "フォームの送信は、ページの移動です。返ってきたレスポンスで、画面全体が置き換わります。Network タブでは、種類が document の行になります。JavaScript から送る Ajax とは、ここが違います。",
          link: { label: "Ajax", to: "/tracks/web/ajax" },
        },
        {
          type: "p",
          text: "申請くんの `create` は `redirect:/requests` を返すので、POST のあとに一覧の GET が続きます。画面が切り替わると POST の行が Network タブから消えることがあるので、Keep log（Chrome のバージョンによっては Preserve log）にチェックを入れてから送信しましょう。",
        },
        {
          type: "diagram",
          name: "form-redirect",
          caption: "302 を受け取ったブラウザは、利用者の操作を待たずに GET を送ります。",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-network-create-post.jpg",
          alt: "新規申請を送信したあとの申請一覧と Network タブ。requests の行が 2 つあり、1 行目が 302、2 行目が 200。どちらも Type は document",
          caption: "新規申請を送信したあと（Keep log をオン）。1 行目の `requests` が POST の 302、2 行目がリダイレクト先の GET の 200 です。",
        },
        {
          type: "p",
          text: "POST のあとにリダイレクトするのは、再読み込みで同じ POST がもう一度送られないようにするためです。POST の応答の画面のまま再読み込みすると、ブラウザは再送信してよいかを確認します。再送信すると同じ POST がもう一度届くので、登録の処理なら同じ内容が 2 件登録されることがあります。リダイレクトしておけば、再読み込みしても一覧の GET が送られるだけです。",
        },
        {
          type: "h3",
          text: "入力エラーのとき",
        },
        {
          type: "p",
          text: "入力エラーのときは、リダイレクトせずに、入力画面の HTML をそのまま返すアプリもあります。このときは、POST の行のステータスコードが 200 になることが多いです。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "required はブラウザのチェック",
          text: "`required` や `maxlength` は、送信の前にブラウザが確かめるだけです。curl や JavaScript からリクエストを直接送ると、このチェックを通らずにサーバへ届きます。サーバ側でも入力をチェックしているかは、Controller や Service を確認しましょう。",
        },
        {
          type: "p",
          text: "ブラウザの `required` のチェックを通さずに空の件名を送り、サーバ側の入力チェックを入口ごとに比べる例を、シナリオ「画面では拒否される空の件名が、API から登録できる」で追っています。",
          link: { label: "画面では拒否される空の件名が、API から登録できる", to: "/tracks/scenario/validation-paths" },
        },
        {
          type: "h2",
          text: "GET と POST 以外を送るフォーム",
        },
        {
          type: "p",
          text: "HTML のフォームが送れる HTTP メソッドは、GET と POST だけです。`@PutMapping` や `@DeleteMapping` の Java メソッドをフォームから呼ぶアプリでは、hidden の `_method`（`_method=delete` など）を付けて POST で送ります。サーバのフィルタ（Spring なら `HiddenHttpMethodFilter`）が、それを DELETE などとして扱います。Spring Boot 2.2 以降では、このフィルタは既定で無効です。`spring.mvc.hiddenmethod.filter.enabled=true` を設定しているかを確認しましょう。Thymeleaf の `th:method=\"delete\"` はこの hidden を自動で足します。Network タブでは POST と表示されるので、Form Data の `_method` の値で Java メソッドを探しましょう。",
        },
        { type: "quiz", id: "web-form-post" },
      ],
    },
    {
      id: "headers",
      title: "ヘッダ",
      minutes: 8,
      blocks: [
        {
          type: "p",
          text: "ヘッダは本文とは別に付く「名前: 値」の形の情報です（例：`Content-Type: text/html`）。リクエスト側とレスポンス側の両方にあります。Network タブでは、行を選んで Headers 欄の Response Headers と Request Headers を見ましょう。実務では、まず返ってきたレスポンスのヘッダを見ることが多いです。",
        },
        {
          type: "h2",
          text: "申請くんの例",
        },
        {
          type: "p",
          text: "申請一覧を開いたときの、実際の Headers です。",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-network-headers-detail.jpg",
          alt: "Network タブの Headers。Response headers に Content-Type、Request Headers に Cookie が見える",
          caption: "上が Response headers、下が Request Headers。`Content-Type` はレスポンス側、`Cookie` はリクエスト側にあります。",
        },
        {
          type: "p",
          text: "HTML か JSON かは、レスポンスの `Content-Type` を見ましょう。",
        },
        {
          type: "table",
          headers: ["`Content-Type`", "中身"],
          rows: [
            ["`text/html`", "画面。ブラウザが描画する"],
            ["`application/json`", "データ。Web API の応答"],
          ],
        },
        {
          type: "ul",
          items: [
            "`Content-Type`（レスポンス）… HTML か JSON か",
            "`Location`（レスポンス）… リダイレクト先",
            "`Set-Cookie`（レスポンス）… サーバがブラウザへ渡す Cookie",
            "`Cookie`（リクエスト）… ブラウザが送る Cookie。ログイン状態の識別子",
            "`Referer`（リクエスト）… どの画面から来たリクエストか。POST に限らず、リンクのクリックや CSS の取得にも付くことが多い",
          ],
        },
        { type: "quiz", id: "web-api" },
      ],
    },
    {
      id: "session",
      title: "Cookie とセッション",
      minutes: 10,
      blocks: [
        {
          type: "p",
          text: "HTTP では、1 回ごとのリクエストが独立しています。たとえば、ログイン済みかどうかも次のリクエストには引き継がれません。そこでサーバはセッションを作り、ログイン情報はサーバ側に置いたまま、そのセッションを指す ID だけを Cookie としてブラウザに渡します。",
        },
        { type: "diagram", name: "session", caption: "ブラウザが持つのはキーだけです。中身はサーバ側にあります。" },
        {
          type: "h2",
          text: "申請くんの例",
        },
        {
          type: "p",
          text: "以下は、山田太郎でログインしたあとの例です。Cookie は ID だけで、表示名や権限はサーバ側のセッションにあります。",
        },
        {
          type: "code",
          lang: "http",
          title: "ログイン成功の応答（例）",
          highlightLines: [3],
          code: `HTTP/1.1 302 Found
Location: http://intranet.example.co.jp:8080/shinsei/requests
Set-Cookie: JSESSIONID=AB12CD34; Path=/shinsei; HttpOnly`,
        },
        {
          type: "code",
          lang: "http",
          title: "続く一覧のリクエスト（例）",
          highlightLines: [3],
          code: `GET /shinsei/requests HTTP/1.1
Host: intranet.example.co.jp:8080
Cookie: JSESSIONID=AB12CD34`,
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-application-cookies.jpg",
          alt: "開発者ツールの Application タブで見た JSESSIONID の Cookie",
          caption: "上のログイン後、ブラウザの開発者ツール（Application タブ → Cookies）で見た `JSESSIONID` です。値だけが入っており、ログインユーザの情報はここには含まれません。値が上の例と違うのは、ログインのたびに新しい値になるためです。",
        },
        {
          type: "p",
          text: "`Expires / Max-Age` が `Session` なのは、有効期限を持たない Cookie（セッション Cookie）だからです。ブラウザ自体を閉じると消えるのが基本です。ただし、前回のタブを復元する設定のブラウザでは、閉じても残ることがあります。",
        },
        {
          type: "p",
          text: "サーバは、この `JSESSIONID` をキーにセッションを取り出します。",
        },
        {
          type: "code",
          title: "サーバ側のセッション（例）",
          code: `ID: AB12CD34
ログインユーザ:
  id: 7
  username: yamada
  displayName: 山田太郎
  role: USER`,
        },
        {
          type: "diagram",
          name: "session-store",
          caption: "サーバは、ログイン中の利用者の数だけセッションを持っています。上のコード例は、そのうちの `AB12CD34` の 1 件です。",
        },
        {
          type: "p",
          text: "中身をどう持つかは、アプリとフレームワーク次第です。パスワードは Cookie には出ません。",
        },
        {
          type: "code",
          title: "セッションから取り出す（申請くん・Controller）",
          lang: "java",
          highlightLines: [1],
          code: `public String list(Model model, @AuthenticationPrincipal LoginUser user) {
  model.addAttribute("applications", requestService.findMine(user.getId()));
  return "request/list";
}`,
        },
        {
          type: "p",
          text: "`@AuthenticationPrincipal` が、セッションに結び付いたログインユーザを渡します。`user.getId()` が返す `7` は、Cookie の値ではなく、上のセッションの `id: 7` から来ています。",
        },
        {
          type: "p",
          text: "ここまでの流れは、セッション作成 → Cookie 付与 → ID からの復元です。タイムアウトでサーバがセッションを破棄したり、ブラウザが Cookie を消してセッション ID を送らなくなったりすると、この復元ができなくなり、未ログイン扱いになります。ログアウトも、タイムアウトを待たずにセッションを明示的に破棄する操作です。",
        },
        {
          type: "h2",
          text: "ログインユーザ以外の情報を扱う",
        },
        {
          type: "p",
          text: "セッションに乗せられるのは、ログインユーザだけではありません。任意の情報を `HttpSession` に直接読み書きできます。次は、申請くんではない一般的な例です。",
        },
        {
          type: "code",
          title: "セッションへの読み書き（例。申請くんではありません）",
          lang: "java",
          highlightLines: [8, 14],
          code: `@PostMapping("/cart/add")
public String addToCart(@RequestParam String itemId, HttpSession session) {
  List<String> cart = (List<String>) session.getAttribute("cart");
  if (cart == null) {
    cart = new ArrayList<>();
  }
  cart.add(itemId);
  session.setAttribute("cart", cart);
  return "redirect:/cart";
}

@GetMapping("/cart")
public String showCart(HttpSession session, Model model) {
  List<String> cart = (List<String>) session.getAttribute("cart");
  model.addAttribute("items", cart != null ? cart : List.of());
  return "cart";
}`,
        },
        {
          type: "p",
          text: "`addToCart` で `session.setAttribute` した値を、別のリクエストで呼ばれる `showCart` が `session.getAttribute` で読み出しています。キーの名前（ここでは `cart`）を揃えれば、同じセッションの中で値を受け渡せます。",
        },
        {
          type: "p",
          text: "このキーの文字列がずれると、エラーにならないまま値が取り出せなくなります。実際にこれが起きた例は、「実務のシナリオ」の「申請履歴から詳細を開いて戻ると、検索条件が消える」で扱います。",
          link: {
            label: "申請履歴から詳細を開いて戻ると、検索条件が消える",
            to: "/tracks/scenario/history-back",
          },
        },
        { type: "quiz", id: "web-cookie" },
      ],
    },
    {
      id: "front-back",
      title: "フロントエンドとバックエンド",
      minutes: 9,
      blocks: [
        {
          type: "p",
          text: "フロントエンドはブラウザで画面を出し、バックエンドはサーバでリクエストを処理します。あいだのやり取りが HTTP です。",
        },
        { type: "diagram", name: "front-back", caption: "フロントとバックの境目は HTTP。データは DB にあります。" },
        {
          type: "table",
          headers: ["観点", "フロントエンド", "バックエンド", "DB"],
          rows: [
            ["動く場所", "ブラウザ", "サーバ（Java など）", "別プロセスの MySQL など"],
            ["すること", "画面を出す、リクエストを送る", "リクエストを受け、SQL を投げる、応答を返す", "データを保存し、SQL の結果を返す"],
            ["主な材料", "HTML、CSS、JavaScript", "Controller、Service、設定", "テーブル、レコード、マスタ"],
            ["見るもの", "画面、開発者ツール", "ソース、ログ、IDE のデバッガ", "件数、中身、承認者などの実データ"],
          ],
        },
        {
          type: "p",
          text: "申請くんのようにサーバ側で画面用 HTML を返すアプリでは、バックエンドがテンプレートをもとに HTML を動的に組み立てます。ブラウザは、返ってきた HTML を画面として表示します。",
        },
        {
          type: "p",
          text: "JSON を受け取ってブラウザが画面を組む形もあります。申請くんの画面はこの形ではありません。短い例は、この章の「Ajax」から順に説明します。",
          link: {
            label: "Ajax",
            to: "/tracks/web/ajax",
          },
        },
        {
          type: "h2",
          text: "どこを先に見るか",
        },
        {
          type: "p",
          text: "画面がおかしく見えても、原因はフロントとは限りません。先に確認する場所を、症状で決めましょう。",
        },
        {
          type: "ul",
          items: [
            "見た目だけおかしい（色、位置、CSS の 404）→ フロント側を先に見る",
            "件数や中身がおかしい → 実行された SQL を見て、同じ条件で DB のレコードを数える",
            "500 が出る → サーバ側のエラーログ",
            "ボタンを押しても画面が変わらない → Network タブで、リクエストが飛んだか、応答は HTML か JSON かを確認",
          ],
        },
        {
          type: "p",
          text: "件数や中身は DB にあります。どのレコードが対象かは、実行された SQL の WHERE で決まります。コードが正しくても、画面に何も出なかったり、古い値が出たりすることがあります。WHERE の条件に合うレコードが無い、部署や利用者などの基本データ（マスタ）の中身が違う、別の DB に接続しているといった場合です。",
        },
        { type: "quiz", id: "web-front-back" },
      ],
    },
    {
      id: "front-roles",
      title: "HTML / CSS / JavaScript の役割",
      minutes: 10,
      tags: ["JavaScript", "Thymeleaf"],
      blocks: [
        {
          type: "p",
          text: "ブラウザに表示される画面には、HTML、CSS、JavaScript が関わります。まず、それぞれが何を担当するかを分けて見ましょう。",
        },
        {
          type: "table",
          headers: ["技術", "主な役割", "申請くんで見る例"],
          rows: [
            ["HTML", "見出し、入力欄、ボタンなど、画面の要素を表す", "form、input、button"],
            ["CSS", "色、位置、余白、表示・非表示など、見え方を指定する", "ボタンの色、表の幅、レイアウト"],
            ["JavaScript", "ページを開いたときや操作したときに、画面を変えたり HTTP 通信を始めたりする", "確認ダイアログ"],
          ],
        },
        {
          type: "h2",
          text: "HTML テンプレート：送る内容と表示条件",
        },
        {
          type: "p",
          text: "申請くんでは、サーバが Thymeleaf テンプレートから HTML を組み立てます。フォームの送信先や、ボタンを表示する条件を追うときは、Java のコードとテンプレートの両方を確認しましょう。Thymeleaf の基本は、「テンプレートの読み方」で説明しています。",
          link: {
            label: "テンプレートの読み方",
            to: "/tracks/java-map/template-read",
          },
        },
        {
          type: "table",
          headers: ["テンプレートで見るもの", "確認すること"],
          rows: [
            ["form の action / method", "送信先の URL と HTTP メソッド"],
            ["input の name / hidden", "サーバへ送る項目、ID、CSRF トークン"],
            ["`th:if`", "サーバがその要素を HTML に出す条件"],
          ],
        },
        {
          type: "h2",
          text: "ページを開いたときの順番",
        },
        {
          type: "p",
          text: "ブラウザは、返ってきた HTML を上から順に読んで、画面を組み立てます。",
        },
        {
          type: "p",
          text: "途中で `<link>` や `<script>` まで読むと、その CSS や JavaScript を別のリクエストで取りに行きます。",
        },
        {
          type: "p",
          text: "`defer` のような指定が付いていなければ、読み込んだ JavaScript は、その `<script>` の位置で実行されます。",
        },
        {
          type: "p",
          text: "その時点では、`<script>` より下に書かれた要素はまだ読み込まれていません。JavaScript から探しても見つかりません。",
        },
        {
          type: "p",
          text: "画面の要素を探す JavaScript は、要素が読み込まれたあとに動く必要があります。申請くんには、そのための書き方が 2 つ出てきます。",
        },
        {
          type: "h3",
          text: "defer を付ける",
        },
        {
          type: "code",
          title: "fragments/layout.html（抜粋）",
          lang: "html",
          highlightLines: [3],
          code: shinseiLayoutStaticSnippet,
        },
        {
          type: "p",
          text: "`app.js` は `<head>` から読み込みますが、`<script>` に `defer` が付いています。`defer` が付いた JavaScript は、HTML を最後まで読み終えてから実行されます。",
        },
        {
          type: "p",
          text: "もし `defer` が無ければ、`app.js` は `<head>` の位置で実行されます。その時点では申請詳細画面の承認フォームがまだ読み込まれていないので、`document.querySelectorAll(\"form.js-approve-confirm\")` は 1 件も見つけられません。",
        },
        {
          type: "h3",
          text: "要素より下に置く",
        },
        {
          type: "p",
          text: "申請一覧の画面は、`list.js` を表よりあとで読み込みます。",
        },
        {
          type: "code",
          title: "request/list.html（末尾）",
          lang: "html",
          highlightLines: [3],
          code: `    </tbody>
  </table>
  <script th:src="@{/js/list.js}"></script>
</main>`,
        },
        {
          type: "p",
          text: "この `<script>` に `defer` はありません。ブラウザがこの行を読む時点では、上の表と、表の各行にある承認フォームがすでに読み込まれています。`list.js` は、その承認フォームを探せます。",
        },
        {
          type: "table",
          headers: ["書き方", "申請くんの例", "JavaScript が動くとき"],
          rows: [
            ["`<script>` に `defer` を付ける", "`fragments/layout.html` の `app.js`", "HTML を最後まで読み終えたあと"],
            ["`<script>` を要素より下に置く", "`request/list.html` の `list.js`", "その `<script>` の行を読んだとき"],
          ],
        },
        {
          type: "callout",
          kind: "note",
          title: "ほかのアプリで見る書き方",
          text: "申請くんには出てきませんが、`DOMContentLoaded` を待ってから処理を始める書き方もよくあります。HTML を最後まで読み終えたときに動くので、`defer` と同じように、要素がそろってから実行できます。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "エラーが出ないこともある",
          text: "要素が見つからないとき、`document.querySelectorAll` は 0 件を返すだけです。例外にならないので、Console にも何も出ません。イベントの処理が登録されず、ボタンを押しても何も起きないという見え方になります。",
        },
        {
          type: "p",
          text: "JavaScript が画面の要素を見つけられないときは、`<script>` の位置と `defer` の有無を確認しましょう。要素が HTML にそもそも無いのか、実行の時点でまだ読み込まれていないのかで、直す場所が変わります。",
        },
        {
          type: "h2",
          text: "JavaScript：画面の更新と HTTP 通信",
        },
        {
          type: "p",
          text: "ボタンを押してもページが切り替わらないときは、JavaScript が画面だけを更新している場合と、HTTP 通信を始めている場合があります。まず Network タブで新しい通信があるかを確認しましょう。ページを開いたまま通信する方法は、次の「Ajax」で説明します。",
          link: {
            label: "Ajax",
            to: "/tracks/web/ajax",
          },
        },
        {
          type: "p",
          text: "新しい通信が無いときは、Console に JavaScript の例外が出ていないかを確認しましょう。通信せずに画面内の表示だけを変える処理なら、処理の前後で HTML の要素がどう変わったかを Elements タブで見ましょう。",
        },
        {
          type: "h2",
          text: "CSS：要素の見え方",
        },
        {
          type: "p",
          text: "ボタンが見えないときは、開発者ツールの Elements タブでボタンの要素があるかを確認しましょう。要素が無ければ、HTML テンプレートの表示条件や JavaScript を調べましょう。要素があれば、CSS で隠れていないか、画面の外に出ていないか、ほかの要素に覆われていないかを確認しましょう。",
        },
        {
          type: "p",
          text: "症状に関係する役割から確認すれば、画面側のすべてを一度に読む必要はありません。",
        },
        { type: "quiz", id: "web-front-roles" },
      ],
    },
    {
      id: "ajax",
      title: "Ajax",
      minutes: 5,
      tags: ["JavaScript"],
      blocks: [
        {
          type: "p",
          text: "ページ全体を読み直さず、JavaScript から HTTP 通信する方法を Ajax と呼びます。通信のあと、JavaScript が必要な部分だけ画面を更新できます。",
        },
        {
          type: "h2",
          text: "ページ遷移との違い",
        },
        {
          type: "table",
          headers: ["方法", "よくある見え方", "通信を始めるもの"],
          rows: [
            ["リンクやフォーム送信", "別のページへ移る、またはページ全体を読み直す", "ブラウザ"],
            ["Ajax", "今のページを残し、必要な部分を更新する", "JavaScript"],
          ],
        },
        {
          type: "p",
          text: "アドレスバーが変わらなくても、HTTP 通信が無いとは限りません。画面内の検索、候補表示、一覧を追加で読み込む動きなどで Ajax が使われることがあります。",
        },
        {
          type: "h2",
          text: "XMLHttpRequest と fetch",
        },
        {
          type: "p",
          text: "既存のコードでは XMLHttpRequest や jQuery の $.ajax、比較的新しいコードでは fetch を使う例があります。どれも、JavaScript から HTTP 通信を始めるために使えます。",
        },
        {
          type: "p",
          text: "XMLHttpRequest や Ajax には XML という名前が入っていますが、応答は XML に限りません。現在は JSON を受け取る通信も多くあります。",
        },
        {
          type: "p",
          text: "Ajax で表だけを更新するアプリでは、サーバが HTML の一部分だけを返すことがあります。申請くんはページ全体を返すので、この動きはありません。",
        },
        {
          type: "h2",
          text: "Network タブで通信を確認する",
        },
        {
          type: "p",
          text: "Ajax かどうかは、画面やアドレスバーだけでは分かりにくいことがあります。開発者ツールの Network タブを開き、Fetch/XHR を選びましょう。ここに並ぶのは、JavaScript から始めた通信です。検索や、一覧を追加で読み込む動きなどを試したあと、行が増えていれば Ajax で通信しています。",
        },
        {
          type: "p",
          text: "行を開くと、送信先、ステータスコード、応答の本文を確認できます。本文は JSON のことも、HTML の一部分のこともあります。行自体が無ければ、ブラウザの Console に JavaScript の例外が出ていないかを確認しましょう。",
        },
        {
          type: "callout",
          kind: "note",
          title: "Ajax、Web API、JSON の違い",
          text: "Ajax は通信の方法です。Web API はデータを提供する HTTP の窓口、JSON は送受信するデータ形式です。Ajax で Web API を呼び、JSON の応答を受け取るという組み合わせがあります。",
        },
        { type: "quiz", id: "web-ajax" },
      ],
    },
    {
      id: "api-json",
      title: "Web API から JSON を受け取る",
      minutes: 12,
      tags: ["JavaScript"],
      blocks: [
        {
          type: "p",
          text: "申請くんの一覧画面は、サーバが作った HTML を表示します。同じ申請データを、画面ではなく JSON で受け取る URL もあります。",
        },
        {
          type: "p",
          text: "`GET /shinsei/api/requests` は、申請一覧のデータを返します。このように、データを HTTP で提供する窓口を Web API と呼びます。",
        },
        {
          type: "h2",
          text: "JSON の応答",
        },
        {
          type: "p",
          text: "次の JSON の応答には、画面を組み立てる要素は無く、申請データだけが入っています。この JSON から画面をどう組み立てるかは、次の「JSON から画面を作る」で確認します。",
          link: {
            label: "JSON から画面を作る",
            to: "/tracks/web/json-ui",
          },
        },
        {
          type: "p",
          text: "山田でログインして一覧 API を呼んだときの応答から、1 件だけ抜粋します。",
        },
        {
          type: "code",
          title: "GET /shinsei/api/requests の応答から 1 件を抜粋",
          lang: "json",
          code: `{
  "id": 16,
  "title": "研修参加",
  "status": "PENDING",
  "applicantId": 7,
  "approverId": null,
  "applicantEmail": "yamada@example.co.jp",
  "createdAt": "2026-04-13T10:00:00"
}`,
        },
        {
          type: "h2",
          text: "ブラウザから取得する",
        },
        {
          type: "p",
          text: "JavaScript では fetch を使って Web API を呼べます。この例では画面と API が同じオリジン（URL のスキーム・ホスト・ポートが同じ）にあるため、ログイン済みならセッション Cookie も送られます。",
        },
        {
          type: "p",
          text: "JavaScript の文法を細かく追う必要はありません。流れだけ見ましょう。",
        },
        {
          type: "code",
          title: "一覧 API を呼ぶ",
          lang: "javascript",
          highlightLines: [3, 4, 7],
          code: `fetch("/shinsei/api/requests")
  .then((res) => {
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    if (!res.headers.get("content-type")?.includes("application/json")) {
      throw new Error("JSON ではありません");
    }
    return res.json();
  })
  .then((data) => console.log(data))
  .catch((error) => console.error(error));`,
        },
        {
          type: "steps",
          items: [
            { title: "Web API へ GET", text: "ブラウザが `/shinsei/api/requests` を送ります。" },
            { title: "応答の種類を確認", text: "ステータスコードが成功で、`Content-Type` が `application/json` かを確認します。" },
            { title: "JSON を読む", text: "成功した応答の本文を `res.json()` で読み取ります。" },
          ],
        },
        {
          type: "p",
          text: "Web API は画面専用ではありません。同じデータを、ブラウザの画面、モバイルアプリ、ほかのサーバなどから利用できます。",
        },
        {
          type: "h2",
          text: "別のオリジンの API を呼ぶとき",
        },
        {
          type: "p",
          text: "ここまでの例では、画面と API が同じオリジンにありました。画面と API のオリジンが違うと、サーバが応答を返しても、fetch が失敗することがあります。",
        },
        {
          type: "h3",
          text: "応答を読ませない理由",
        },
        {
          type: "p",
          text: "ブラウザは、開いたページの JavaScript から、ほかのオリジンへもリクエストを送れます。たとえば、利用者がネットバンキングにログインしたまま、悪意のあるサイトを開いたとします。そのページの JavaScript は、ネットバンキングの残高の API を呼べます。",
        },
        {
          type: "p",
          text: "このリクエストに Cookie が付くと、API はログイン中の利用者からのリクエストとして、残高を返します。応答を読めれば、その JavaScript は残高を悪意のあるサイトへ送れます。",
        },
        {
          type: "diagram",
          name: "same-origin-none",
          caption: "例。ブラウザに対策が無かった場合です。",
        },
        {
          type: "p",
          text: "そこでブラウザは別のオリジンから返った応答を、原則として JavaScript に渡しません。この決まりを同一オリジンポリシーと呼びます。",
        },
        {
          type: "diagram",
          name: "same-origin-why",
          caption: "例。リクエストと応答は行き来しますが、ブラウザが応答を JS に渡さないので、残高は外へ送れません。",
        },
        {
          type: "callout",
          kind: "note",
          title: "Cookie が付かないこともある",
          text: "別のサイトからのリクエストに Cookie を付けるかどうかは、Cookie の SameSite 属性などで決まります。今のブラウザでは付かないことも多いです。同一オリジンポリシーは、Cookie が付いた場合でも、応答を JavaScript に読ませないための決まりです。",
        },
        {
          type: "h3",
          text: "API が許可を示す",
        },
        {
          type: "p",
          text: "画面と API を別のサーバに置く構成もあります。たとえば画面が `https://app.example.com`、API が `https://api.example.com` にあると、ホスト名が違うので別のオリジンです。このようなときは API 側が応答の `Access-Control-Allow-Origin` ヘッダで、読ませてよいオリジンを示します。この仕組みを CORS（Cross-Origin Resource Sharing）と呼びます。守る対象は API のデータなので、許可を出すのも API 側です。",
        },
        {
          type: "diagram",
          name: "cors-flow",
        },
        {
          type: "p",
          text: "許可が無いと、Console に `blocked by CORS policy` と出て、fetch は失敗します。ブラウザが止めるのは応答の受け取りなので、リクエストはサーバに届いて処理され、API 側のアクセスログに 200 が残っていることがあります。",
        },
        {
          type: "p",
          text: "ただし `Content-Type: application/json` を付けた POST などでは、ブラウザは先に、HTTP メソッドが OPTIONS の事前確認のリクエスト（プリフライト）を送ります。プリフライトが許可されなければ、本来のリクエストは送られません。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "curl では再現しない",
          text: "同一オリジンポリシーと CORS は、ブラウザが守る決まりです。curl やサーバ間の呼び出しはこの制限を受けないので、同じ URL を curl で試すと成功します。fetch の書き方を変えても、応答を読めるようにはなりません。直すのは API 側の応答ヘッダです。",
        },
        {
          type: "h2",
          text: "データを送るときは CSRF トークンも送る",
        },
        {
          type: "p",
          text: "ログイン中のセッション（Cookie）で呼ぶ Web API では、登録や更新の POST に CSRF トークンを求めるアプリがあります。申請くんもその 1 つで、トークンの無い POST は 403 になります。",
        },
        {
          type: "p",
          text: "申請くんでは、申請詳細などフォームのある画面の hidden（`_csrf`）にトークンが入っています。JavaScript からはそれを読み、`X-CSRF-TOKEN` ヘッダに付けて送ります。",
        },
        {
          type: "code",
          title: "新規申請を Web API で登録する（申請くん・例）",
          lang: "javascript",
          highlightLines: [1, 7],
          code: `const token = document.querySelector("input[name='_csrf']").value;

fetch("/shinsei/api/requests", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-CSRF-TOKEN": token,
  },
  body: JSON.stringify({ title: "休暇申請", approverId: 3 }),
})
  .then((res) => {
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    return res.json();
  })
  .then((data) => console.log(data))
  .catch((error) => console.error(error));`,
        },
        {
          type: "p",
          text: "フォームの無い画面で動かすと、`document.querySelector` が `null` を返し、1 行目で `TypeError` になります。この場合、POST は送られません。",
        },
        {
          type: "p",
          text: "トークンの置き場所（hidden か `<meta>` か）とヘッダ名は、アプリによって違います。POST が 403 になったら、Network タブでこのヘッダが付いているかを確認しましょう。",
        },
        { type: "quiz", id: "web-api-json" },
      ],
    },
    {
      id: "json-ui",
      title: "JSON から画面を作る",
      minutes: 7,
      tags: ["JavaScript"],
      blocks: [
        {
          type: "p",
          text: "前の項目では、Web API から申請一覧の JSON を受け取りました。次は、その JSON をブラウザの一覧として表示します。",
        },
        {
          type: "p",
          text: "下の例では React を使います。React の文法を覚えるのではなく、JSON が画面になるまでの流れを見ましょう。`fetch` が受け取るのは、次のような JSON の配列です。前の項目で見た 1 件の抜粋が、複数並んだものと考えましょう。",
        },
        {
          type: "code",
          title: "GET /shinsei/api/requests の応答から 2 件を抜粋",
          lang: "json",
          code: `[
  {
    "id": 16,
    "title": "研修参加",
    "status": "PENDING",
    "applicantId": 7,
    "approverId": null,
    "applicantEmail": "yamada@example.co.jp",
    "createdAt": "2026-04-13T10:00:00"
  },
  {
    "id": 13,
    "title": "休暇申請",
    "status": "PENDING",
    "applicantId": 7,
    "approverId": 3,
    "applicantEmail": "yamada@example.co.jp",
    "createdAt": "2026-04-12T11:00:00"
  }
]`,
        },
        {
          type: "code",
          title: "React で一覧を組む例",
          lang: "javascript",
          highlightLines: [15, 21, 23],
          code: `import { useEffect, useState } from "react";

function RequestList() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("/shinsei/api/requests")
      .then((res) => {
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        if (!res.headers.get("content-type")?.includes("application/json")) {
          throw new Error("JSON ではありません");
        }
        return res.json();
      })
      .then((data) => setItems(data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          {item.title}（{item.status}）
        </li>
      ))}
    </ul>
  );
}`,
        },
        {
          type: "steps",
          items: [
            { title: "JSON を受け取る", text: "fetch が一覧 API の応答を読みます。" },
            { title: "React の state に入れる", text: "`setItems` で、React が管理する値を更新します。" },
            { title: "一覧を作る", text: "`items.map` が JSON の各要素を一覧の行にします。" },
          ],
        },
        {
          type: "p",
          text: "先ほどの JSON（2 件）を `items.map` に渡すと、ブラウザには次の HTML が組み立てられます。`key` は React が内部で使う目印なので、実際の HTML には出ません。",
        },
        {
          type: "code",
          title: "組み立てられたあとの HTML",
          lang: "html",
          code: `<ul>
  <li>研修参加（PENDING）</li>
  <li>休暇申請（PENDING）</li>
</ul>`,
        },
        {
          type: "p",
          text: "`item.title` と `item.status` は、前の項目で見た JSON の `title` と `status` です。JSON 側と違う名前を書くと、その値だけが空になります。行自体は出るので、JSON は届いているのに中身が抜けているという見え方になります。",
        },
        {
          type: "h2",
          text: "HTML に一覧がある場合との違い",
        },
        {
          type: "table",
          headers: ["観点", "申請くんの一覧画面", "上の React の例"],
          rows: [
            ["一覧データの主な取得元", "最初に返る HTML", "Web API の JSON"],
            ["画面の組み立て", "サーバのテンプレート", "ブラウザの JavaScript"],
            ["件数の根拠として見る行", "一覧 HTML の応答", "Fetch/XHR に表示される一覧 API の応答"],
          ],
        },
        {
          type: "h2",
          text: "SPA という構成",
        },
        {
          type: "p",
          text: "ページ全体の読み直しを減らし、JavaScript で画面を切り替えるアプリを、シングルページアプリケーション（SPA）と呼びます。SPA では、Web API の JSON から画面を作る構成が多くあります。",
        },
        {
          type: "p",
          text: "上の例のように、React は JSON から画面を作るために使えます。ただし、React を使うだけで SPA になるわけではありません。Web API も SPA 専用ではありません。",
        },
        {
          type: "p",
          text: "使っているライブラリの名前ではなく、Network タブの通信で判断しましょう。画面を切り替えたときに HTML が返ってくるのか、JSON だけが返ってくるのかで、どちらの作りかが分かります。",
        },
        {
          type: "h2",
          text: "表示がおかしいとき",
        },
        {
          type: "p",
          text: "まず、Network タブの Fetch/XHR で一覧 API の応答を開きましょう。画面の元になるデータは、そこにあります。",
        },
        {
          type: "p",
          text: "JSON の時点で件数や値がおかしいなら、画面を組む前の段階で違っています。API 側の Java のコードと SQL、DB のレコードを確認しましょう。",
        },
        {
          type: "p",
          text: "JSON は正しいのに画面だけ違うなら、JSON を画面にする側を疑います。プロパティ名、React の state、ブラウザの Console に出る JavaScript の例外を確認しましょう。",
        },
        { type: "quiz", id: "web-json-ui" },
      ],
    },
    {
      id: "jwt",
      title: "トークン認証と JWT",
      minutes: 10,
      tags: ["JavaScript"],
      blocks: [
        {
          type: "p",
          text: "申請くんは、ログイン状態をセッションで持っています。Web API では、セッションの代わりにトークンでログイン状態を伝えるアプリもあります。そのトークンの形式としてよく使われるのが JWT（JSON Web Token）です。",
        },
        {
          type: "p",
          text: "申請くんは JWT を使っていません。この項目のコードと通信は、一般的な例です。",
        },
        {
          type: "h2",
          text: "JWT が使われる理由",
        },
        {
          type: "p",
          text: "セッションでは、ログイン情報をサーバ側に保管します。JWT では、ログインユーザの ID などをトークンの中に入れて渡します（パスワードは入れません）。そのため、次のような構成で使いやすくなります。",
        },
        {
          type: "ul",
          items: [
            "サーバが複数台あっても、セッションを共有せずに、どのサーバでもログインユーザが分かる",
            "Cookie を使わないモバイルアプリやほかのサーバからも、同じ方法で Web API を呼べる",
          ],
        },
        {
          type: "h2",
          text: "JWT の仕組み",
        },
        {
          type: "p",
          text: "JWT では、サーバがログインユーザの ID や有効期限をトークンに書き込み、署名を付けて渡します。次の図を、「Cookie とセッション」の図と見比べましょう。",
          link: {
            label: "Cookie とセッション",
            to: "/tracks/web/session",
          },
        },
        {
          type: "diagram",
          name: "jwt-flow",
          caption: "ログイン情報はサーバではなくトークンの中にあり、サーバは署名を検証して中身を読みます。送り方は `Authorization` ヘッダが多いですが、Cookie に入れるアプリもあります。",
        },
        {
          type: "p",
          text: "中身を書き換えたトークンは、署名の検証で無効になります。サーバがセッションを保管していなくても、トークンの中身を信用できるのはこのためです。有効期限の前に無効にしたいときは、ログアウトしたトークンをサーバ側で記録するなどの仕組みを用意します。",
        },
        {
          type: "table",
          headers: ["観点", "セッション", "JWT（例）"],
          rows: [
            ["ブラウザが持つもの", "セッション ID だけ", "ログイン情報を書いたトークン"],
            ["送り方", "Cookie。ブラウザが自動で付ける", "`Authorization` ヘッダが多い。JavaScript が付ける"],
            ["サーバがすること", "ID でセッションを取り出す", "署名と期限を確かめる"],
            ["サーバが複数台のとき", "セッションを共有する仕組みが要る", "署名の鍵があれば、どのサーバでも検証できる"],
            ["期限前に無効にする", "セッションを破棄すればよい", "記録するなどの仕組みを用意する"],
          ],
        },
        {
          type: "h2",
          text: "トークンの受け取りと送信",
        },
        {
          type: "p",
          text: "トークンは、ログイン API の応答で受け取る形が多いです。受け取ったトークンを JavaScript が保存し、以降の Web API のリクエストに付けて送ります。",
        },
        {
          type: "code",
          lang: "http",
          title: "ログイン API の応答（例）",
          highlightLines: [5],
          code: `HTTP/1.1 200 OK
Content-Type: application/json

{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI3Iiwicm9sZSI6IlVTRVIiLCJpYXQiOjE3OTE4NTMyMDAsImV4cCI6MTc5MTg1NjgwMH0.pzp9uFZZNZsp1kiulMHPPaxz1wkLa-YyfyQfbti_wJM",
  "tokenType": "Bearer"
}`,
        },
        {
          type: "code",
          lang: "http",
          title: "続く一覧のリクエスト（例）",
          highlightLines: [3],
          code: `GET /api/requests HTTP/1.1
Host: api.example.co.jp
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI3Iiwicm9sZSI6IlVTRVIiLCJpYXQiOjE3OTE4NTMyMDAsImV4cCI6MTc5MTg1NjgwMH0.pzp9uFZZNZsp1kiulMHPPaxz1wkLa-YyfyQfbti_wJM`,
        },
        {
          type: "p",
          text: "`Authorization` ヘッダの値は方式の名前 `Bearer` と、そのあとに続くトークンでできています。Bearer は「持参人」という意味です。サーバは署名で改ざんが無いかを確かめ、トークンに書かれた利用者からのリクエストとして処理します。トークンを送ってきた人が、その利用者本人かどうかは確かめません。そのため、たとえば山田さんのトークンをほかの人が付けて送っても、山田さんのリクエストとして扱われます。",
        },
        {
          type: "p",
          text: "Network タブでは行を選んで Headers 欄の Request Headers を開き、`Authorization` ヘッダを確認しましょう。",
        },
        {
          type: "code",
          title: "トークンを付けて Web API を呼ぶ（例）",
          lang: "javascript",
          highlightLines: [1, 4],
          code: `const token = localStorage.getItem("accessToken");

fetch("/api/requests", {
  headers: { Authorization: \`Bearer \${token}\` },
})
  .then((res) => {
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    return res.json();
  })
  .then((data) => console.log(data))
  .catch((error) => console.error(error));`,
        },
        {
          type: "p",
          text: "トークンをどこに保存するかは、アプリによって違います。この例では `localStorage` から読んでいます。`localStorage` のトークンは、画面に XSS の穴があると JavaScript から盗まれます。調査では保存場所より先に、リクエストにトークンが付いているかを確認しましょう。",
        },
        {
          type: "p",
          text: "Cookie と違い、`Authorization` ヘッダはブラウザが自動では付けません。JavaScript が付け忘れると、ログイン済みでも、トークンの無いリクエストになります。",
        },
        {
          type: "callout",
          kind: "note",
          title: "CSRF トークンとは別のもの",
          text: "「Web API から JSON を受け取る」の CSRF トークンも「トークン」と呼ばれますが、役割が違います。CSRF トークンは、POST が自分のアプリの画面から送られたことを確かめる値です。JWT は、誰のリクエストかをサーバに伝える値です。",
        },
        {
          type: "h2",
          text: "トークンの中身を読む",
        },
        {
          type: "p",
          text: "JWT は、ドット（`.`）で区切った 3 つの部分でできています。",
        },
        {
          type: "diagram",
          name: "jwt-parts",
          caption: "上の例のトークンを 3 つに分けたものです（途中を省略）。文字列の色と、下の各部分の色が対応しています。",
        },
        {
          type: "p",
          text: "ヘッダとペイロードは、JSON を Base64URL という方式で文字列にしたものです。暗号化ではないので、元に戻せば誰でも読めます。JSON の `{\"` から始まるので、変換後は `eyJ` で始まることが多いです。",
        },
        {
          type: "p",
          text: "図のペイロードにある項目の意味は、次のとおりです。",
        },
        {
          type: "table",
          headers: ["クレーム", "意味"],
          rows: [
            ["`sub`", "誰のトークンか。この例ではユーザ ID の 7"],
            ["`iat`", "発行した時刻"],
            ["`exp`", "有効期限。検証では、この時刻を過ぎたトークンは無効になる"],
          ],
        },
        {
          type: "p",
          text: "`iat` と `exp` は、1970 年 1 月 1 日（UTC）からの秒数です。この例の `exp` は、日本時間で 2026 年 10 月 13 日 11:00 です。`sub` や `exp` は仕様で決まった名前ですが、`role` のような項目はアプリが独自に加えたものです。",
        },
        {
          type: "p",
          text: "ペイロードは、ブラウザの Console で読めます。1 行目に、Network タブからコピーしたトークンを入れて実行しましょう。",
        },
        {
          type: "code",
          title: "ペイロードと有効期限を読む（Console）",
          lang: "javascript",
          code: `const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI3Iiwicm9sZSI6IlVTRVIiLCJpYXQiOjE3OTE4NTMyMDAsImV4cCI6MTc5MTg1NjgwMH0.pzp9uFZZNZsp1kiulMHPPaxz1wkLa-YyfyQfbti_wJM";
const payload = token.split(".")[1];
const claims = JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/")));
console.log(claims, new Date(claims.exp * 1000));`,
        },
        {
          type: "callout",
          kind: "warn",
          title: "トークンはパスワードと同じように扱う",
          text: "中身を確かめるときは、JWT を読める外部のサイトへ貼り付けず、手元の Console で読みましょう。チケットやチャットに通信を貼るときも、トークンの値は伏せましょう。",
        },
        {
          type: "h2",
          text: "サーバ側で検証する",
        },
        {
          type: "p",
          text: "サーバは、届いたリクエストの `Authorization` ヘッダからトークンを取り出し、署名と期限を確かめます。Spring Security を使うアプリでは、この検証を自分で書かず、設定で有効にすることが多いです。",
        },
        {
          type: "code",
          title: "JWT の検証を有効にする（例）",
          lang: "java",
          highlightLines: [9, 15, 16],
          code: `@Bean
SecurityFilterChain apiFilterChain(HttpSecurity http) throws Exception {
  http.authorizeHttpRequests(auth -> auth
      .antMatchers("/api/login").permitAll()  // Spring Boot 3.x では antMatchers ではなく requestMatchers を使う
      .anyRequest().authenticated()
    )
    .sessionManagement(session -> session
      .sessionCreationPolicy(SessionCreationPolicy.STATELESS))
    .oauth2ResourceServer(oauth2 -> oauth2.jwt(Customizer.withDefaults()));
  return http.build();
}

@Bean
JwtDecoder jwtDecoder(@Value("\${app.jwt.secret}") String secret) {
  SecretKey key = new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256");
  return NimbusJwtDecoder.withSecretKey(key).build();
}`,
        },
        {
          type: "p",
          text: "`oauth2ResourceServer` の行で、JWT の検証が有効になります。Spring Security の Filter が `Authorization: Bearer ...` を読み、`JwtDecoder` で署名と `exp` を確かめます。この設定では、検証に通らないリクエストは Controller に入る前に 401 になります。",
        },
        {
          type: "p",
          text: "`SessionCreationPolicy.STATELESS` を指定すると、Spring Security はログイン状態をセッションに残しません。サーバが複数台でもセッションを共有せずに済む代わりに、どのリクエストにもトークンが要ります。付け忘れると、前のリクエストが通っていても 401 になります。",
        },
        {
          type: "p",
          text: "`JwtDecoder` に渡している鍵が、最初の図でサーバに保存している鍵です。この例のトークンはヘッダの `alg` が `HS256` なので、発行するサーバと検証するサーバが同じ鍵を使います。鍵が食い違うと、改ざんされていないトークンでも検証に失敗します。",
        },
        {
          type: "code",
          title: "トークンから取り出す（例）",
          lang: "java",
          highlightLines: [2, 3],
          code: `@GetMapping("/api/requests")
public List<RequestSummary> list(@AuthenticationPrincipal Jwt jwt) {
  Long userId = Long.valueOf(jwt.getSubject());
  return requestService.findMine(userId);
}`,
        },
        {
          type: "p",
          text: "`@AuthenticationPrincipal` は、「Cookie とセッション」の Controller と同じアノテーションです。ここで渡るのは、検証済みのトークンの中身（`Jwt`）です。`jwt.getSubject()` が返す `\"7\"` は、サーバに保管したセッションではなく、ペイロードの `sub` から来ています。",
          link: {
            label: "Cookie とセッション",
            to: "/tracks/web/session",
          },
        },
        {
          type: "h2",
          text: "Web API が認証エラーを返したとき",
        },
        {
          type: "p",
          text: "トークンが無いときや期限切れのときは 401 を返すアプリが多いですが、ステータスコードや本文はアプリによって違います。認証エラーらしい応答が返ったら、Network タブで次を順に確認しましょう。",
        },
        {
          type: "ol",
          items: [
            "Request Headers に `Authorization: Bearer ...` が付いているか。無ければ、JavaScript が付けていない",
            "付いていれば、ペイロードの `exp` が現在時刻を過ぎていないか。過ぎていれば、トークンの期限切れ",
            "期限内なら、ログイン API が最後に返したトークンと、送っているトークンが同じか。古いトークンを送り続けていないか",
          ],
        },
        {
          type: "p",
          text: "応答に `WWW-Authenticate` ヘッダがあれば、`error=\"invalid_token\"` のように理由が書かれていることがあります。",
        },
        {
          type: "p",
          text: "3 つとも問題が無いのに認証エラーになるなら、サーバ側を疑いましょう。上の例のように Spring Security で検証しているアプリなら、`oauth2ResourceServer` や `JwtDecoder` の設定と、検証に使う鍵が発行側と同じかを確認しましょう。",
        },
        {
          type: "p",
          text: "期限が切れたときに、新しいトークンを取り直す仕組み（リフレッシュトークンなど）を持つアプリもあります。その場合は、取り直しのリクエストが Network タブに出ているかも確認しましょう。",
        },
        { type: "quiz", id: "web-jwt" },
      ],
    },
  ],
};
