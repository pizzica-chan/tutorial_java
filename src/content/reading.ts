import type { Track } from "../types";
import { requestListEntryPointReadingSnippet } from "../data/entryPoint";
import { requestServiceSample, shinseiAppJsSnippet, shinseiFormJsSnippet } from "../data/project";

export const readingTrack: Track = {
  id: "reading",
  no: "05",
  title: "ソースの読み方",
  kicker: "READING",
  description: "画面と URL を手がかりに処理の入口を特定し、キーワード検索や呼び出しの追跡、変更履歴、デバッガなどでコードを読み解きます。",
  accent: "#4fb0a5",
  lessons: [
    {
      id: "where-start",
      title: "この章の読み方",
      minutes: 5,
      blocks: [
        {
          type: "p",
          text: "ソースの読み方には、いくつかの手法があります。いま分かっていることを下の表で探し、最初に読むレッスンを決めましょう。",
        },
        {
          type: "table",
          headers: ["知りたいこと・分かっていること", "先に読むレッスン"],
          rows: [
            [
              "特定の画面や API の処理の流れを追いたい。URL やパスが分かる",
              "URL から処理の入口を探す",
            ],
            [
              "文言やログ名の出どころを知りたい。入口の場所はまだ分からない",
              "キーワードで探す",
            ],
            [
              "文字列検索のヒットが多すぎる。正規表現で絞りたい",
              "正規表現で探す",
            ],
            [
              "入口は分かった。誰が呼び、何に渡すかを追いたい",
              "呼び出し元と呼び出し先",
            ],
            [
              "ボタンを押したときに、どの JavaScript が動くかを知りたい",
              "ブラウザの JavaScript を辿る",
            ],
            [
              "探したい SQL が先にある。テーブル名や文の一部から発行元のソースを知りたい",
              "次章「SQL からソースを探す」",
            ],
          ],
        },
        {
          type: "callout",
          kind: "note",
          title: "入口の手順の中でも検索する",
          text: "「URL から処理の入口を探す」でも、ソース検索は使います。違うのは手がかりです。URL が分かっていればパスで入口を探しましょう。文言しかなければ「キーワードで探す」を使いましょう。",
        },
      ],
    },
    {
      id: "dont-read-all",
      title: "URL から処理の入口を探す",
      minutes: 10,
      tags: ["Spring"],
      blocks: [
        {
          type: "p",
          text: "リポジトリを上から読む必要はありません。操作が特定できているときは、画面の URL から処理の入口を探しましょう。",
        },
        {
          type: "p",
          text: "処理の入口とは、サーバ側でその操作の処理が始まる場所です。画面なら URL と HTTP メソッドに対応する Controller の Java メソッドが多いです。",
        },
        {
          type: "p",
          text: "Spring では、どの URL をどの Java メソッドが受けるか（マッピング）を、アノテーションで書きます。このレッスンでは、URL からそのアノテーションを探して、処理の入口を決めます。",
        },
        {
          type: "h2",
          text: "手順",
        },
        {
          type: "ol",
          items: [
            "対象の URL と HTTP メソッドを確認する（画面を開いたときはアドレスバー、ボタンの送信や Web API は Network タブ）",
            "URL の先頭のコンテキストパス（`/shinsei`）を除き、残りの特徴的な部分（`requests` など）でソースを検索する",
            "ヒットした Controller で、クラスのパスと Java メソッドのパスをつなげ、URL と HTTP メソッドに合うか確認する",
            "一致した Java メソッドを、処理の入口とする",
          ],
        },
        {
          type: "h2",
          text: "申請くんの例：一覧",
        },
        {
          type: "p",
          text: "申請一覧を開くと、ブラウザは `GET /shinsei/requests` を送ります。",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-list.jpg",
          alt: "申請くんの申請一覧画面",
          caption: "申請一覧のアドレスバーは `/shinsei/requests` です。この URL を手がかりにします。",
        },
        {
          type: "p",
          text: "先頭の `/shinsei` はコンテキストパスです。コンテキストパスは省いて、`requests` で検索しましょう。ほかのアプリでは `server.servlet.context-path` の設定か WAR のファイル名で、どこまでがコンテキストパスかを確かめましょう。",
        },
        {
          type: "code",
          title: "RequestController.java（抜粋）",
          lang: "java",
          highlightLines: [3, 9, 10],
          code: requestListEntryPointReadingSnippet,
        },
        {
          type: "p",
          text: "アドレスバーの `/shinsei/requests` から `/shinsei` を除くと、`/requests` が残ります。これはクラスの `@RequestMapping(\"/requests\")` と一致します。Java メソッドの `@GetMapping` にはパスが書かれていないので、クラスのパスがそのまま使われます。HTTP メソッドも GET で合うので、処理の入口は `RequestController.list` です。",
        },
        {
          type: "h2",
          text: "申請くんの例：詳細",
        },
        {
          type: "p",
          text: "一覧から申請を 1 件開くと、URL は `/shinsei/requests/12` になります。末尾の `12` は申請の ID です。",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-detail.jpg",
          alt: "申請くんの申請詳細画面（交通費申請）",
          caption: "申請詳細。アドレスバーは `/shinsei/requests/12` です。",
        },
        {
          type: "code",
          title: "RequestController.java（詳細・抜粋）",
          lang: "java",
          highlightLines: [2, 4, 5],
          code: `@Controller
@RequestMapping("/requests")
public class RequestController {
  @GetMapping("/{id:[0-9]+}")
  public String detail(@PathVariable Long id, Model model, @AuthenticationPrincipal LoginUser user) {
    model.addAttribute("requestItem", requestService.findById(id, user.getId()));
    return "request/detail";
  }
}`,
        },
        {
          type: "p",
          text: "`{id:[0-9]+}` と書くと、URL の `/requests/` に続く部分を、`id` という名前の値として受け取れます。`:[0-9]+` は、受け取る値を数字だけに限る指定です。`/requests/12` の `12` は数字なので、この Java メソッドが受けます。",
        },
        {
          type: "p",
          text: "引数に付けるアノテーション（`@PathVariable` や `@RequestParam` など）と、リクエストのどこから値を取るかの対応は、Web の基礎の「リクエストのパラメータ」にある「Java 側で受け取る（Spring の例）」に一覧があります。",
          link: {
            label: "Java 側で受け取る（Spring の例）",
            to: "/tracks/web/params#h-5",
          },
        },
        { type: "diagram", name: "mapping", caption: "コンテキストパス、クラスのパス、Java メソッドのパスをつなげると、アドレスバーの URL になります。" },
        {
          type: "p",
          text: "処理の入口は `RequestController.detail` です。一覧と同じクラスですが、受ける Java メソッドは別です。",
        },
        {
          type: "p",
          text: "申請履歴の `/shinsei/requests/history` も、パスの形は `/requests/12` と同じです。ただ、`history` は数字ではないので、`detail` の `{id:[0-9]+}` には当てはまりません。受けるのは `@GetMapping(\"/history\")` の `history` です。",
        },
        {
          type: "h2",
          text: "検索で Controller が 2 つヒットしたとき",
        },
        {
          type: "p",
          text: "`requests` で検索すると、`RequestController` のほかに `RequestApiController` もヒットします。API 用のクラスのパス `@RequestMapping(\"/api/requests\")` にも、`requests` が含まれているからです。どちらのクラスにも `list` という Java メソッドがあるので、名前では選べません。パスをつなげて確かめましょう。API 用は `/shinsei/api/requests` になり、アドレスバーの `/shinsei/requests` とは一致しません。",
        },
        {
          type: "code",
          title: "RequestApiController.java（抜粋）",
          lang: "java",
          highlightLines: [1, 2, 4, 5],
          code: `@RestController
@RequestMapping("/api/requests")
public class RequestApiController {
  @GetMapping
  public List<RequestResponse> list(@AuthenticationPrincipal LoginUser user) {
    return requestService.findMine(user.getId()).stream()
        .map(RequestResponse::from)
        .toList();
  }
}`,
        },
        {
          type: "p",
          text: "API 用の Controller は、返すものも画面用と違います。`@RestController` の Java メソッドは、戻り値をレスポンスの本文として返します。申請くんでは JSON です。画面のテンプレートは使いません。",
        },
        {
          type: "h2",
          text: "マッピングのほかの書き方",
        },
        {
          type: "p",
          text: "ほかのアプリでは、次のような書き方にも出会います。URL をそのまま検索しても見つからないことがあるので、書き方ごとの読み方を押さえておきましょう。表の URL の例は、クラスに `@RequestMapping(\"/requests\")` が付いている場合です。コンテキストパスは省いています。",
        },
        {
          type: "table",
          headers: ["書き方", "受ける URL の例", "読み方"],
          rows: [
            [
              "`@RequestMapping(value = \"/{id}\", method = RequestMethod.GET)`",
              "`GET /requests/12`",
              "`@GetMapping(\"/{id}\")` と同じ。`@GetMapping` が無かった Spring 4.3 より前のコードに多い",
            ],
            [
              "`@RequestMapping(\"/{id}\")`（Java メソッドに付けて、`method` を書かない）",
              "`GET /requests/12`、`POST /requests/12` など",
              "HTTP メソッドを限らないので、GET でも POST でも受ける",
            ],
            [
              "`@PutMapping(\"/{id}\")`、`@DeleteMapping(\"/{id}\")`",
              "`PUT /requests/12`、`DELETE /requests/12`",
              "更新や削除をする Web API に多い。パスが同じでも、HTTP メソッドで Java メソッドが分かれる",
            ],
            [
              "`@GetMapping(path = \"/{id}\", produces = \"application/json\")`",
              "`GET /requests/12`",
              "`path` は `value` と同じ意味。`produces` は返す形式の指定で、パスには関係しない",
            ],
            [
              "`@GetMapping({\"/\", \"/list\"})`",
              "`GET /requests/`、`GET /requests/list`",
              "1 つの Java メソッドで、複数のパスを受ける",
            ],
            [
              "`@GetMapping(\"/*\")`",
              "`GET /requests/list`",
              "`*` はワイルドカード（どんな値にも当てはまる記号）。当てはまるのは `/` で区切った 1 つ分だけで、`/requests/a/b` は受けない",
            ],
            [
              "`@GetMapping(\"/files/**\")`",
              "`GET /requests/files/2026/a.pdf`",
              "`**` もワイルドカード。`/` をまたいで、その下のパスをまとめて受ける",
            ],
            [
              "`@PostMapping(value = \"/{id}\", params = \"action=approve\")`",
              "`POST /requests/12`（`action=approve` を送ったとき）",
              "パスが同じでも、リクエストパラメータの値で Java メソッドが分かれる",
            ],
          ],
        },
        { type: "diagram", name: "read-entry", caption: "URL から Controller へ。ここが処理の入口です。" },
        {
          type: "p",
          text: "ここでは入口の特定までです。次の項目からは、入口からどこを見るかを順に押さえます。",
        },
        {
          type: "h2",
          text: "そのほかのヒント",
        },
        {
          type: "ul",
          items: [
            "テストコードがあれば、呼び出し方の例として読む",
            "Spring 以外のフレームワークでは、URL と処理の対応を設定ファイルに書くことがある（Struts の `struts-config.xml` など）",
          ],
        },
        { type: "quiz", id: "ori-goal" },
      ],
    },
    {
      id: "order",
      title: "処理の入口のあとに読む順番",
      minutes: 6,
      blocks: [
        {
          type: "p",
          text: "全体の流れは、現象 → 処理の入口 → 分岐 → 永続化・外部呼び出し → 出口 です。",
        },
        {
          type: "steps",
          items: [
            { title: "現象", text: "誰が、どの画面で、何をすると、何が起きるか。" },
            { title: "処理の入口", text: "URL と HTTP メソッド。Controller またはバッチから読み始める。" },
            { title: "分岐", text: "権限、ステータス、null。該当する if を特定。止められるならデバッガで値を見る。" },
            { title: "永続化・外部呼び出し", text: "DB への SQL 実行やファイルの書き込みなど永続化のほか、外部 API の呼び出しもここに含みます。" },
            { title: "出口", text: "画面メッセージ、リダイレクト。メール送信のように、応答とは別にあとで動く処理（非同期の後処理）もここに入る。" },
          ],
        },
        {
          type: "p",
          text: "次の項目「Service から Mapper へ」では、処理の入口の Controller から Service の分岐へ進む流れを、申請くんの例で辿ります。SQL と応答は、次章「SQL からソースを探す」で扱います。",
        },
      ],
    },
    {
      id: "down",
      title: "Service から Mapper へ",
      minutes: 9,
      blocks: [
        {
          type: "p",
          text: "Controller の次に、ビジネスロジックを扱う Java メソッドを見ましょう。ここでは、枝分かれ（if / throw / 他クラス呼び出し）が分かりやすい例として、`list` ではなく承認（`approve`）の処理を見ます。Service のメソッドでよく出てくる処理は、次の 4 種類です。",
        },
        {
          type: "ul",
          items: [
            "if / switch … ステータスや権限で早期 return",
            "throw … 業務例外。画面メッセージと対応することが多い",
            "save / update / insert … 永続化",
            "他クラスの呼び出し … メール、ワークフロー、履歴",
          ],
        },
        {
          type: "p",
          text: "申請くんの例には無いですが、ファイルの入出力やデータの加工が中心の Service もあります。",
        },
        {
          type: "code",
          title: "ファイル入出力とデータの加工（例）",
          lang: "java",
          code: `public void exportCsv(List<Order> orders) throws IOException {
  List<String> lines = orders.stream()
      .map(o -> o.getId() + "," + o.getAmount())
      .collect(Collectors.toList());
  Files.write(Paths.get("orders.csv"), lines);
}`,
        },
        {
          type: "p",
          text: "次のコード例では、強調した行に注目します。",
        },
        {
          type: "code",
          title: "承認処理（申請くん）",
          lang: "java",
          highlightLines: [7],
          code: `if (request == null) throw new NotFoundException(...);
if (!request.getApproverId().equals(approverId))
  throw new ForbiddenException(...);
if (!"PENDING".equals(request.getStatus()))
  throw new ConflictException(...);
request.setStatus("APPROVED");
requestMapper.update(request);
mailService.notifyApplicant(request);`,
        },
        {
          type: "p",
          text: "永続化を担っているのは `requestMapper.update` です。呼び出し先のインタフェースを見ると、SQL の実行そのものは Mapper に任せていると分かります。",
        },
        {
          type: "code",
          title: "RequestMapper.java（update の宣言）",
          lang: "java",
          code: `public interface RequestMapper {
  int update(RequestEntity request);
}`,
        },
        {
          type: "p",
          text: "この宣言だけでは、実際に発行される SQL は分かりません。次章「SQL からソースを探す」で確認します。",
        },
      ],
    },
    {
      id: "search",
      title: "キーワードで探す",
      minutes: 8,
      blocks: [
        {
          type: "p",
          text: "処理の入口がまだ分からないときは、画面やログに出ている言葉でソースを検索しましょう。",
        },
        {
          type: "p",
          text: "URL が分かっているときは、「URL から処理の入口を探す」の方が早く見つかります。",
        },
        {
          type: "p",
          text: "1 つの言葉では見つからないことがあります。下の表のように、手がかりを変えて検索しましょう。画面の文言は、Java のソースには無く、プロパティファイルや DB のマスタにあることもあります。",
        },
        {
          type: "table",
          headers: ["手がかり", "検索の例"],
          rows: [
            ["画面の見出し", "承認待ち"],
            ["ボタン", "承認 / approve"],
            ["URL", "requests"],
            ["エラー文", "権限がありません"],
            ["テーブル", "t_request / REQUEST"],
            ["ログ", "RequestService"],
            ["実行された SQL", "テーブル名や特徴のある文の一部。SQL 全体では見つかりにくい"],
          ],
        },
        {
          type: "callout",
          kind: "note",
          title: "ソースが検索に出てこないとき",
          text: "画面の文言やログのクラス名で検索しても、プロジェクト内に無いことがあります。自作ライブラリを jar で取り込んでいると、IDE の検索対象にそのソースが含まれないことがあります。`pom.xml` や `build.gradle` の依存を見て、社内ライブラリかどうかを確認しましょう。ライブラリ側のソースが手元に無ければ、呼び出し元とスタックトレースを追い、必要なら別リポジトリを探すか、担当者に確認しましょう。",
        },
        {
          type: "p",
          text: "IDE では、文字列の検索と、型やメソッドの参照検索は別です。",
        },
        {
          type: "ul",
          items: [
            "文言を探すときは文字列検索",
            "ヒットが多すぎるときは、次のレッスン「正規表現で探す」",
            "呼び出し元を知るときは参照検索。手順はこのあとのレッスン「呼び出し元と呼び出し先」",
          ],
        },
        {
          type: "p",
          text: "実行された SQL からソースを探す手順は、次章「SQL からソースを探す」にあります。MyBatis と JPA では探し方が違います。",
        },
        { type: "quiz", id: "read-name" },
      ],
    },
    {
      id: "search-regex",
      title: "正規表現で探す",
      minutes: 10,
      blocks: [
        {
          type: "p",
          text: "前のレッスンのように approve や request だけで探すと、ヒットが多すぎることがあります。正規表現を使うと、文字の並び方を条件にして絞り込めます。",
        },
        {
          type: "p",
          text: "正規表現では、どんな文字がどう並んでいるかを、決まった書き方で表します。まずは下の例をそのまま貼って試しましょう。必要になった記法だけ覚えればよいです。",
        },
        {
          type: "link",
          href: "https://regex-builder.kitchen1217.workers.dev/",
          label: "正規表現ビルダーを開く",
          note: "部品を選んで正規表現を組み立てると、意味を日本語で表示します。Java や JavaScript、`grep -E` などの書き方に切り替えて、手元の文字列にヒットするかも試せます。",
        },
        {
          type: "h2",
          text: "IDE で使う",
        },
        {
          type: "table",
          headers: ["操作", "IntelliJ IDEA（日本語 UI）", "Eclipse（日本語 UI）"],
          rows: [
            [
              "ファイル内検索",
              "「編集」→「検索」→「検索...」（Ctrl+F）。検索バー右の「.*」（正規表現）をオンにする",
              "「編集」→「検索/置換...」（Ctrl+F）。「正規表現」にチェックを入れる",
            ],
            [
              "プロジェクト全体",
              "「編集」→「検索」→「ファイル内を検索...」（Ctrl+Shift+F）。「正規表現」にチェックを入れる",
              "「検索」→「検索...」（Ctrl+H）→「ファイルの検索」タブ。「正規表現」にチェックを入れる",
            ],
            [
              "検索語の入力",
              "検索欄に正規表現を入力して Enter。ファイル内なら次の一致へは F3",
              "検索欄に正規表現を入力して「検索」。次の一致へは Ctrl+. など（キー割り当ては環境次第）",
            ],
            [
              "大文字・小文字を区別",
              "検索バーの「Aa」アイコンで切り替える",
              "「検索/置換...」ダイアログの「大文字と小文字を区別」チェックボックスで切り替える",
            ],
          ],
        },
        {
          type: "h2",
          text: "よくある正規表現の例",
        },
        {
          type: "table",
          headers: ["やりたいこと", "正規表現", "ヒットする行の例"],
          rows: [
            [
              "`approve` を含む行（広め）",
              "`approve`",
              "「`requestService.approve`」はヒットする。「`disapprove`」も `approve` を含むのでヒットする",
            ],
            [
              "`approve` という単語だけ。`\\b` は単語の区切り（英数字とそれ以外の境目）",
              "`\\bapprove\\b`",
              "「`requestService.approve`」はヒットする。「`disapprove`」は、`approve` の直前が単語の区切りではないのでヒットしない",
            ],
            [
              "`@RequestMapping` と `requests` が同じ行",
              "`@RequestMapping.*requests`",
              "「`@RequestMapping(\"/requests\")`」はヒットする",
            ],
            [
              "承認の POST マッピング",
              "`@PostMapping.*approve`",
              "「`@PostMapping(\"/{id}/approve\")`」はヒットする",
            ],
            [
              "`findMine` の呼び出し",
              "`\\bfindMine\\s*\\(`",
              "「`requestService.findMine(user.getId())`」はヒットする",
            ],
            [
              "`import Request` の行",
              "`^import .+Request`",
              "「`import jp.co.example.shinsei.entity.RequestEntity;`」は行頭の import でヒットする",
            ],
            [
              "`NotFoundException` か `ForbiddenException` を投げている行",
              "`throw new (NotFoundException|ForbiddenException)`",
              "「`throw new ForbiddenException(\"承認権限がありません\")`」はヒットする。「`throw new NotFoundException(...)`」もヒットする",
            ],
          ],
        },
        {
          type: "p",
          text: "ここまでは、そのまま貼って使える組み合わせ済みの正規表現でした。ここからは、その中の記号を 1 つずつ見ていきます。自分の探したいものに合わせて正規表現を書き換えたいときに使います。",
        },
        {
          type: "h2",
          text: "記号の読み方（チートシート）",
        },
        {
          type: "h3",
          text: "つなげて書く",
        },
        {
          type: "p",
          text: "request と approve のあいだに任意の文字があってもヒットさせる書き方です。",
        },
        {
          type: "table",
          headers: ["書き方", "意味", "ヒットする例"],
          rows: [
            [
              "`approve`",
              "そのままの文字",
              "行内の「`approve`」にヒットする。「`disapprove`」も `approve` を含むのでヒットする",
            ],
            [
              "`request.*approve`",
              "`request` のあとに `approve`",
              "「`requestService.approve`」は同じ行ならヒットする",
            ],
            ["`a.c`", "`.` は任意の 1 文字", "「`abc`」はヒットする。「`a1c`」もヒットする"],
            [
              "`request.*`",
              "`request` のあとなら何でもよい",
              "「`requestMapper`」はヒットする。「`requests`」もヒットする",
            ],
          ],
        },
        {
          type: "h3",
          text: "単語と行の位置",
        },
        {
          type: "p",
          text: "approve という単語だけを探すときや、行頭の import、行末の ; で行を絞るときの書き方です。",
        },
        {
          type: "table",
          headers: ["書き方", "意味", "ヒットする例"],
          rows: [
            [
              "`\\bapprove\\b`",
              "単語としての `approve`",
              "「`approve`」はヒットする。「`disapprove`」は単語としてはヒットしない",
            ],
            [
              "`^import`",
              "行の先頭が `import`",
              "「`import org.springframework...`」は行頭ならヒットする",
            ],
            [
              "`^\\s*@`",
              "行頭の空白のあとに `@`",
              "「  `@GetMapping`」は、インデントのあとの `@` でヒットする",
            ],
            [
              "`;\\s*$`",
              "行の末尾が `;`（そのあと空白のみ可）",
              "「`return \"request/list\";`」は、行末の `;` でヒットする",
            ],
            [
              "`approve\\(id, user\\.getId\\(\\)\\);\\s*$`",
              "行末まで含めて一致",
              "「`requestService.approve(id, user.getId());`」の 1 行だけに絞れる",
            ],
            [
              "`\\blist\\s*\\(`",
              "`list` のあと `(`",
              "「`list(`」はヒットする",
            ],
          ],
        },
        {
          type: "h3",
          text: "ドット・空白・数字を表す",
        },
        {
          type: "p",
          text: "ドットを文字として探すときや、どの空白・どの数字にもヒットさせたいときの書き方です。",
        },
        {
          type: "table",
          headers: ["書き方", "意味", "ヒットする例"],
          rows: [
            [
              "`application\\.yml`",
              "`\\.` でドットをそのまま",
              "「`application.yml`」はヒットする。エスケープせず `.` だけで探すと、「`application-yml`」のような文字列にも誤ってヒットしてしまう",
            ],
            [
              "`\\s`",
              "空白 1 つ分",
              "「`public void`」では、public と void のあいだの空白にヒットする",
            ],
            [
              "`\\d+`",
              "数字が 1 つ以上",
              "「`/requests/12/approve`」では、12 の部分にヒットする",
            ],
          ],
        },
        {
          type: "h3",
          text: "候補を挙げる",
        },
        {
          type: "p",
          text: "`NotFoundException` でも `ForbiddenException` でもヒットさせたい、大文字小文字のゆれを両方拾いたいときの書き方です。",
        },
        {
          type: "table",
          headers: ["書き方", "意味", "ヒットする例"],
          rows: [
            [
              "`(NotFoundException|ForbiddenException)`",
              "`|` は「または」。まとめる `( )` も必要",
              "「`ForbiddenException`」はヒットする。「`NotFoundException`」もヒットする",
            ],
            [
              "`[Ee]xception`",
              "`[ ]` は、その中のどれか 1 文字",
              "「`Exception`」はヒットする。「`exception`」もヒットする",
            ],
          ],
        },
        {
          type: "callout",
          kind: "trap",
          title: "`grep` に貼ると 0 件になることがある",
          text: "このレッスンの正規表現は IDE の検索で使う前提です。`grep` にそのまま貼ると、結果が変わることがあります。オプションを付けない `grep` では、`( )` と `|` がただの文字として扱われます。そのため `throw new (NotFoundException|ForbiddenException)` は、エラーも出ずに 0 件になります。`grep -E` を付けましょう。`\\d` は `grep -E` でも数字として扱われないので、`[0-9]` と書きましょう。",
        },
        { type: "quiz", id: "read-regex" },
      ],
    },
    {
      id: "call-chain",
      title: "呼び出し元と呼び出し先",
      minutes: 11,
      tags: ["Java 全般", "Spring", "MyBatis"],
      blocks: [
        {
          type: "p",
          text: "今開いている Java メソッドを起点に、前後を見ましょう。誰が呼んでいるかが呼び出し元、次に呼ぶ先が呼び出し先です。",
        },
        { type: "diagram", name: "call-chain", caption: "今のメソッドを真ん中に、誰から来て誰へ行くか。" },
        {
          type: "h2",
          text: "申請くんの例",
        },
        {
          type: "p",
          text: "承認ボタンを押すと `POST /shinsei/requests/12/approve` が飛びます。処理の入口は `RequestController.approve` で、そこから `RequestService.approve` へ降ります。",
        },
        {
          type: "code",
          title: "RequestController.java（呼び出し元・抜粋）",
          lang: "java",
          highlightLines: [19],
          code: `@Controller
@RequestMapping("/requests")
@RequiredArgsConstructor
public class RequestController {
  private final RequestService requestService;

  @PostMapping("/{id}/approve")
  public String approve(
      @PathVariable Long id,
      @AuthenticationPrincipal LoginUser user,
      RedirectAttributes redirectAttributes) {
    var request = requestService.findById(id, user.getId());
    if (!"PENDING".equals(request.getStatus())) {
      redirectAttributes.addFlashAttribute(
          "errorMessage", "この申請は承認できません");
      return "redirect:/requests/" + id;
    }
    // → この approve にカーソルを置いて定義へジャンプすると、RequestService.approve へ着く
    requestService.approve(id, user.getId());
    return "redirect:/requests";
  }
}`,
        },
        {
          type: "code",
          title: "RequestService.java（呼び出し先）",
          lang: "java",
          highlightLines: [25],
          code: requestServiceSample,
        },
        {
          type: "p",
          text: "今どのファイルを開いているかで、向きが変わります。",
        },
        {
          type: "ul",
          items: [
            "Controller の approve から見ると、Service の approve が呼び出し先",
            "Service から見ると、Controller が呼び出し元、Mapper と MailService が呼び出し先",
          ],
        },
        {
          type: "h2",
          text: "呼び出し先へ降りる",
        },
        {
          type: "p",
          text: "呼ばれている側の中身を開くときは、定義へジャンプです。文字列検索ではありません。",
        },
        {
          type: "ol",
          items: [
            "呼び出しのメソッド名にカーソルを置く。上の例なら `requestService.approve` の `approve`。クラス名ではない",
            "定義へジャンプする。IntelliJ では「宣言または使用箇所に移動」、Eclipse では「宣言を開く」。メソッド名を Ctrl+クリックしても同じことが多い",
            "着いた先で、また次の呼び出しに同じ操作をする。Service の `requestMapper.findById` なら、Mapper の宣言へ着く",
          ],
        },
        {
          type: "callout",
          kind: "note",
          title: "キーはキーマップで違う",
          text: "ショートカットは、IDE の種類やキーマップの設定で変わります。メニューの名前で覚えましょう。ここでの名前は、日本語化した IDE での表記です。IntelliJ の「宣言または使用箇所に移動」は、カーソルが呼び出しなら宣言へ、宣言なら使用箇所の一覧です。先にカーソル位置を合わせましょう。",
        },
        {
          type: "callout",
          kind: "note",
          title: "Mapper はインタフェース",
          text: "定義へジャンプで開くのは、Java の宣言です。RequestMapper はインタフェースなので、開くのはメソッドの宣言です。SQL の文は XML 側に書かれています。SQL を探す手順は、次章「SQL からソースを探す」で扱います。",
        },
        {
          type: "h2",
          text: "呼び出し元を一覧する",
        },
        {
          type: "p",
          text: "今のメソッドを誰が呼んでいるかを知るときは、参照検索です。「キーワードで探す」で使った文字列検索とは別です。",
        },
        {
          type: "ol",
          items: [
            "メソッドの宣言の名前にカーソルを置く。上の例なら public void approve の approve",
            "参照検索する。IntelliJ では「使用箇所の検索」、Eclipse では「ワークスペース内の参照」（右クリックなら「参照」）",
            "一覧の行を開いて、引数に何を渡しているかを見る",
          ],
        },
        {
          type: "p",
          text: "申請くんでは、画面用の RequestController と、JSON 用の RequestApiController の両方が、同じ `RequestService.approve` を呼びます。文字列検索で approve を拾うと、URL のパスや別クラスの同名メソッドも混ざります。参照検索は、この Java メソッドを呼んでいる箇所に絞れます。",
        },
        {
          type: "code",
          title: "同じ Service を呼ぶ箇所（例）",
          lang: "java",
          highlightLines: [2, 5],
          code: `// RequestController（画面）
requestService.approve(id, user.getId());

// RequestApiController（JSON）
requestService.approve(id, user.getId());`,
        },
        {
          type: "p",
          text: "一覧にバッチやテストが出ることがあります。メソッドの中身は正しく見えるのに、期待した動きと実際の結果が違うときは、今調べている処理の入口とは別の呼び出し元を疑いましょう。同じ承認処理を、画面だけでなくバッチからも呼んでいる、などです。",
        },
        {
          type: "h2",
          text: "呼び出しを階層で見る",
        },
        {
          type: "p",
          text: "呼び出し元や呼び出し先が複数あるときは、呼び出し階層が使えます。今のメソッドを起点に、呼び出し元と呼び出し先が、まとめて階層（ツリー）になります。1 段だけなら、参照検索と定義へジャンプで十分です。",
        },
        {
          type: "table",
          headers: ["やりたいこと", "IntelliJ", "Eclipse"],
          rows: [
            ["呼ばれている側の中身を開く", "宣言または使用箇所に移動", "宣言を開く"],
            ["誰が呼んでいるかを一覧する", "使用箇所の検索", "ワークスペース内の参照"],
            ["呼び出しを階層で見る", "呼び出し階層", "呼び出し階層を開く"],
          ],
        },
        {
          type: "h2",
          text: "メソッド本体を読む前に確認すること",
        },
        {
          type: "p",
          text: "メソッド本体だけを読むと見落とすことがあります。辿れるようになったら、中身の前に次を見ましょう。",
        },
        {
          type: "ul",
          items: [
            "クラスとメソッドのアノテーション",
            "引数は誰が渡しているか（Controller、別 Service、バッチ）",
            "戻り値は画面に出るか、次の更新に使われるか",
            "例外はどこで catch され、どのメッセージになるか（`@ControllerAdvice` のこともある）",
            "同じ型（インタフェース）の別実装が無いか（モックなど、プロファイルで切り替わることがある）",
          ],
        },
        {
          type: "callout",
          kind: "trap",
          title: "アノテーションを読み飛ばす",
          text: "アノテーションが付いていると、Java メソッド本体に書いていない処理が動くことがあります。`@Transactional` のトランザクションや、`@PreAuthorize` の権限確認が例です。知らないアノテーションは飛ばさず、用語や検索で確認しましょう。",
        },
        {
          type: "h3",
          text: "実装へジャンプ",
        },
        {
          type: "p",
          text: "最後の「同じ型の別実装が無いか」を確認する操作が、実装へジャンプです。同じインタフェースの実体クラスを開きます。モックや、プロファイルで切り替わる実装を見るときに使います。一覧に出た実装クラスのうち、実行時に使われるものの確かめ方は「DI とインタフェース」で扱います。",
          link: {
            label: "DI とインタフェース",
            to: "/tracks/java-map/di",
          },
        },
        {
          type: "ul",
          items: [
            "IntelliJ … 「実装に移動」",
            "Eclipse … 「実装を開く」",
          ],
        },
        {
          type: "p",
          text: "MyBatis の Mapper は Java の実装クラスが無いことが多いので、ここでは使いません。SQL は XML 側です。",
        },
        {
          type: "callout",
          kind: "note",
          title: "ソースに呼び出しが無いもの",
          text: "Filter、Interceptor、AOP は、このメソッドのソースに呼び出しが無く、参照検索の一覧にも出ません。`@Transactional` や `@PreAuthorize` のように、アノテーションとして付いていることがあります。探し方は「Java アプリの構成」の「Filter / Interceptor / AOP / @ControllerAdvice」です。",
        },
        {
          type: "p",
          text: "ブラウザの JavaScript にも、呼び出し元と呼び出し先があります。IDE の参照検索は使えませんが、手順は「ブラウザの JavaScript を辿る」にあります。",
          link: {
            label: "ブラウザの JavaScript を辿る",
            to: "/tracks/reading/js-trace",
          },
        },
        { type: "quiz", id: "read-call" },
      ],
    },
    {
      id: "history",
      title: "変更履歴を追う",
      minutes: 7,
      tags: ["Git", "SVN"],
      blocks: [
        {
          type: "p",
          text: "ここまでの読み方は、今のソースが何をしているかを追う方法でした。なぜ今の形になっているかは、ソースの中には書かれていないことがあります。変更履歴を見ると、いつ・誰が・何のために変えたかが分かることがあります。",
        },
        {
          type: "callout",
          kind: "tip",
          title: "GUI ツールでも同じことができます",
          text: "ここではコマンドで説明しますが、GitKraken や SourceTree、TortoiseGit のような GUI ツールでも、blame・コミットの説明・差分を同じように確認できます。SVN にも TortoiseSVN などがあります。使い慣れたものがあれば、そちらで構いません。",
        },
        {
          type: "h2",
          text: "Git で調べる",
        },
        {
          type: "p",
          text: "git blame は、ファイルの各行を、最後に変更した人・日時とともに示すコマンドです。IDE にも同等の機能があります（IntelliJ の Annotate、VS Code の拡張機能など）。",
        },
        {
          type: "code",
          title: "git blame（例。申請くんの実履歴ではありません）",
          lang: "shell",
          code: `$ git blame -L 51,52 RequestService.java
a1b2c3d4 (Sato Taro 2026-03-12 10:14:22 +0900 51) if (!"PENDING".equals(request.getStatus())) {
a1b2c3d4 (Sato Taro 2026-03-12 10:14:22 +0900 52)   throw new ConflictException("この申請は承認できません");`,
        },
        {
          type: "p",
          text: "行の左にある `a1b2c3d4` は、その変更を指すハッシュ値です。git log -1 に渡すと、コミットメッセージ（なぜ変えたかの説明）を読めます。",
        },
        {
          type: "code",
          title: "git log -1（例）",
          lang: "shell",
          highlightLines: [6, 8],
          code: `$ git log -1 a1b2c3d4
commit a1b2c3d4f9e2b6c1...
Author: Sato Taro
Date:   2026-03-12 10:14:22 +0900

    承認済みの申請を二重承認できてしまう不具合を修正 (#482)

    ステータスが PENDING 以外なら ConflictException を投げるようにした。`,
        },
        {
          type: "p",
          text: "`#482` のようなチケット番号があれば、課題管理システム側にもっと詳しい経緯が残っていることがあります。",
        },
        {
          type: "p",
          text: "`git log -1` で分かるのはコミットメッセージまでです。実際に何を変えたか（差分）まで見たいときは、`git show` を使います。",
        },
        {
          type: "code",
          title: "git show（例）",
          lang: "shell",
          highlightLines: [17, 18, 19],
          code: `$ git show a1b2c3d4
commit a1b2c3d4f9e2b6c1...
Author: Sato Taro
Date:   2026-03-12 10:14:22 +0900

    承認済みの申請を二重承認できてしまう不具合を修正 (#482)

    ステータスが PENDING 以外なら ConflictException を投げるようにした。

diff --git a/RequestService.java b/RequestService.java
--- a/RequestService.java
+++ b/RequestService.java
@@ -48,6 +48,9 @@ public void approve(Long requestId, Long approverId) {
   if (!request.getApproverId().equals(approverId)) {
     throw new ForbiddenException("承認権限がありません");
   }
+  if (!"PENDING".equals(request.getStatus())) {
+    throw new ConflictException("この申請は承認できません");
+  }
   request.setStatus("APPROVED");`,
        },
        {
          type: "p",
          text: "先頭が `-` の行は削除、`+` の行は追加です。1 つのファイルだけに絞りたいときは `git show a1b2c3d4 -- RequestService.java` のように、`--` のあとにファイル名を指定します。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "blame の変更者は、意図を書いた人とは限らない",
          text: "行の整形やリファクタだけの変更でも、blame の表示は書き換わります。表示された変更が意図と関係なさそうなら、git log -p でそのファイルの履歴をさらに遡りましょう。",
        },
        {
          type: "p",
          text: "特定の文字列がいつ入ったかを探したいときは、git log -S が使えます。",
        },
        {
          type: "code",
          title: "文字列がいつ入ったかを探す（例）",
          lang: "shell",
          code: `$ git log -S"ConflictException" --oneline -- RequestService.java
a1b2c3d 承認済みの申請を二重承認できてしまう不具合を修正 (#482)`,
        },
        {
          type: "h2",
          text: "SVN で調べる",
        },
        {
          type: "p",
          text: "Git より古くからある SVN（Subversion）を使っている現場もあります。考え方は同じで、Git の commit にあたる単位を「リビジョン」と呼びます。",
        },
        {
          type: "code",
          title: "svn blame（例）",
          lang: "shell",
          code: `$ svn blame -r 1200 RequestService.java
1187   sato-t   if (!"PENDING".equals(request.getStatus())) {
1187   sato-t     throw new ConflictException("この申請は承認できません");`,
        },
        {
          type: "p",
          text: "`-r 1200` は、リビジョン 1200 の時点のファイルを見るという指定です。行頭の 1187 は、その行を最後に変更したリビジョン番号なので、指定した番号とは限りません。",
        },
        {
          type: "code",
          title: "svn log -r（例）",
          lang: "shell",
          highlightLines: [5],
          code: `$ svn log -r 1187 RequestService.java
------------------------------------------------------------------
r1187 | sato-t | 2026-03-12 10:14:22 +0900 | 1 line

承認済みの申請を二重承認できてしまう不具合を修正 (#482)
------------------------------------------------------------------`,
        },
        {
          type: "p",
          text: "そのリビジョンでの差分は `svn diff -c` で見ます。",
        },
        {
          type: "code",
          title: "svn diff -c（例）",
          lang: "shell",
          code: `$ svn diff -c 1187 RequestService.java
--- RequestService.java (revision 1186)
+++ RequestService.java (revision 1187)
@@ -48,6 +48,9 @@
   if (!request.getApproverId().equals(approverId)) {
     throw new ForbiddenException("承認権限がありません");
   }
+  if (!"PENDING".equals(request.getStatus())) {
+    throw new ConflictException("この申請は承認できません");
+  }
   request.setStatus("APPROVED");`,
        },
        {
          type: "table",
          headers: ["調べたいこと", "Git", "SVN"],
          rows: [
            ["行ごとの変更者と日時", "`git blame ファイル名`", "`svn blame -v ファイル名`（`-v` 無しだとリビジョンと変更者だけ）"],
            ["コミットメッセージを読む", "`git log -1 コミットハッシュ`", "`svn log -r リビジョン番号 ファイル名`"],
            ["実際の差分（コード変更）を見る", "`git show コミットハッシュ`", "`svn diff -c リビジョン番号 ファイル名`"],
            ["特定の文字列がいつ入ったかを探す", "`git log -S\"文字列\" -- ファイル名`", "専用の機能は無く、ログを遡るか外部ツールを使うことが多い"],
          ],
        },
        {
          type: "p",
          text: "自分のプロジェクトが Git か SVN か、履歴にどれくらいの情報が残っているかを、先に確認しておきましょう。",
        },
        { type: "quiz", id: "read-history" },
      ],
    },
    {
      id: "where-from",
      title: "値がどこで入ったかを辿る",
      minutes: 12,
      tags: ["Spring", "MyBatis"],
      blocks: [
        {
          type: "p",
          text: "`NullPointerException` や表示不正の多くは、問題になっている変数がセットされた場所に原因があります。",
        },
        { type: "diagram", name: "value-origin" },
        {
          type: "ol",
          items: [
            "変数の宣言と代入を見る",
            "DB から来ているなら、カラムの null 許容と、データが欠ける条件を見る",
            "画面から来ているなら、name 属性とバインドを見る",
            "セッションや ThreadLocal なら、セットするフィルタを見る",
          ],
        },
        {
          type: "p",
          text: "まずは、1 回のリクエストの中で完結する、基本のパターンを見ましょう。値は、呼び出し先へ引数として渡り、Setter で代入されます。",
        },
        {
          type: "code",
          title: "RequestController.create（申請くん・抜粋）",
          lang: "java",
          highlightLines: [2, 6],
          code: `public String create(
    @RequestParam String title,
    @RequestParam Long approverId,
    @AuthenticationPrincipal LoginUser user
) {
  requestService.create(user.getId(), title, approverId);
  return "redirect:/requests";
}`,
        },
        {
          type: "code",
          title: "RequestService.create（申請くん・抜粋）",
          lang: "java",
          highlightLines: [1, 3, 7],
          code: `public RequestEntity create(Long applicantId, String title, Long approverId) {
  RequestEntity request = new RequestEntity();
  request.setTitle(title);
  request.setApplicantId(applicantId);
  request.setApproverId(approverId);
  request.setStatus("PENDING");
  requestMapper.insert(request);
  return requestMapper.findById(request.getId(), applicantId);
}`,
        },
        {
          type: "p",
          text: "`title` は Controller のリクエストパラメータとして始まり、そのまま `RequestService.create` の引数として渡り、`request.setTitle(title)` で Entity に代入されます。この `request` は `requestMapper.insert(request)` へそのまま渡り、Mapper の XML では `#{title}` として SQL に埋め込まれます。",
        },
        {
          type: "code",
          title: "RequestMapper.xml の insert（申請くん・抜粋）",
          lang: "xml",
          highlightLines: [3],
          code: `<insert id="insert" useGeneratedKeys="true" keyProperty="id">
  INSERT INTO t_request (title, status, applicant_id, approver_id, applicant_email, created_at)
  VALUES (#{title}, #{status}, #{applicantId}, #{approverId},
          (SELECT email FROM t_user WHERE id = #{applicantId}), NOW())
</insert>`,
        },
        {
          type: "p",
          text: "`#{title}` は、渡されたオブジェクト（ここでは `request`）の `getTitle()` を呼び、その値を SQL のプレースホルダに埋め込む書き方です。宣言・引数・代入・SQL のバインドをひとつずつ辿れば、値の流れは追えます。",
        },
        {
          type: "p",
          text: "ここまでは、代入も、それを使う処理も、同じリクエストの中で完結していました。代入した箇所と、それが原因で例外になる箇所が、別のタイミングで動く別のコードにあることもあります。たとえば、申請の登録時に承認者を未選択のまま登録すると、承認者の ID は `null` のまま保存されます。この値を後日の承認処理で使おうとすると、NPE になります。",
        },
        {
          type: "code",
          title: "登録時は未設定、承認時に NPE になる例",
          lang: "java",
          highlightLines: [2, 5],
          code: `// 申請の登録時
request.setApproverId(form.getApproverId()); // 承認者が未選択なら null のまま保存

// 後日、承認処理で
request.getApproverId().equals(userId); // NPE`,
        },
        {
          type: "h2",
          text: "参照検索だけでは追えないパターン",
        },
        {
          type: "p",
          text: "変数への代入をソースで検索しても、呼び出し元が見つからないことがあります。よくある 2 パターンです。",
        },
        {
          type: "h3",
          text: "フレームワークが値を入れる",
        },
        {
          type: "p",
          text: "Setter を参照検索しても、呼び出し元が 1 件も無いことがあります。",
        },
        {
          type: "code",
          title: "OrderForm（例。申請くんではありません）",
          lang: "java",
          code: `public class OrderForm {
  private String customerName;

  public void setCustomerName(String customerName) {
    this.customerName = customerName;
  }
}`,
        },
        {
          type: "p",
          text: "`@ModelAttribute OrderForm form` のように受け取る Controller のメソッドでは、Spring がリクエストのパラメータ名（`customerName`）と Setter 名を対応づけて、リフレクションで呼び出します。JSON なら Jackson が同じことをします。ソースには `setCustomerName(...)` という呼び出しの行がありません。",
        },
        {
          type: "p",
          text: "こういうときは、Setter の呼び出し元ではなく、フォームの `name` 属性や JSON のキー名と、フィールド名が一致しているかを見ましょう。",
        },
        {
          type: "h3",
          text: "DB 側で決まる値",
        },
        {
          type: "p",
          text: "`created_at` のような値が、Java のソースのどこにも代入されていないことがあります。DB のカラムの `DEFAULT CURRENT_TIMESTAMP` で INSERT 時に DB 側が値を入れることもあれば、INSERT 文自体に `NOW()` のような関数が直接書かれていることもあります。トリガーで別のテーブルから値を補っていることもあります。",
        },
        {
          type: "code",
          title: "RequestMapper.xml の insert（申請くん・抜粋）",
          lang: "xml",
          highlightLines: [4],
          code: `<insert id="insert" useGeneratedKeys="true" keyProperty="id">
  INSERT INTO t_request (title, status, applicant_id, approver_id, applicant_email, created_at)
  VALUES (#{title}, #{status}, #{applicantId}, #{approverId},
          (SELECT email FROM t_user WHERE id = #{applicantId}), NOW())
</insert>`,
        },
        {
          type: "p",
          text: "申請くんの `created_at` は、`schema.sql` に `DEFAULT` が無く、この INSERT 文の `NOW()` で入っています。Java のソースにも `schema.sql` の `DEFAULT` にも見つからないときは、`TRIGGER` や、実行される SQL 文自体（`NOW()` などの関数呼び出し）も見ましょう。",
        },
        {
          type: "p",
          text: "ソース上の代入を辿ったあと、今のリクエストで変数に何が入っているかを見たいときは、次の項目のデバッガです。",
        },
      ],
    },
    {
      id: "debug",
      title: "デバッガで止めて見る",
      minutes: 10,
      tags: ["Java 全般", "JavaScript"],
      blocks: [
        {
          type: "p",
          text: "デバッガは、動いているプログラムを指定した行で一時停止する道具です。止まった時点の変数の値と、次にどの if に入るかが見えます。",
        },
        {
          type: "p",
          text: "見るだけでなく、書き換えることもできます。特定の条件でしか通らない `if` のように、その状況を毎回用意するのが大変な分岐でも、止めた場所で変数を狙った値に書き換えれば、実際にその分岐を通して確認できます。",
        },
        {
          type: "p",
          text: "申請くんには「PENDING 以外は承認できない」という分岐があります。山田でログインし、申請履歴から申請 ID 11「備品購入」の詳細を開き、承認を送信します。`findById` の直後にある if で止めると、`status` が `APPROVED` だと確認できます。",
        },
        {
          type: "code",
          title: "RequestController.java（申請くん）",
          lang: "java",
          highlightLines: [2],
          code: `var request = requestService.findById(id, user.getId());
if (!"PENDING".equals(request.getStatus())) {
  redirectAttributes.addFlashAttribute(
      "errorMessage", "この申請は承認できません");
  return "redirect:/requests/" + id;
}`,
        },
        {
          type: "h2",
          text: "向いているとき",
        },
        {
          type: "p",
          text: "同じ操作を自分で再現できて、そのプロセスを止めてよいときです。ローカル環境が主です。",
        },
        {
          type: "table",
          headers: ["場面", "デバッガで見ること"],
          rows: [
            ["「この申請は承認できません」と出る", "if の直前で、status が何か"],
            ["NPE の行が分かっている", "その行の変数が null か"],
            ["同じメソッドが画面とバッチの両方から呼ばれる", "今の呼び出しの引数が何か"],
            ["JSON は正しいのに画面の数字が違う", "ブラウザで、画面に出す直前の JS の値"],
            ["ボタンを押してもリクエストが飛ばない", "ブラウザで、click の処理が走るか"],
            ["件数や中身がおかしい", "Mapper に渡す引数。実行される SQL の条件になる"],
          ],
        },
        {
          type: "p",
          text: "SQL ログが出ていれば、実行された文はログでも見えます。出ていないときや、バインドした値が知りたいときは、Mapper の呼び出しで止めましょう。",
        },
        {
          type: "h2",
          text: "向かないとき",
        },
        {
          type: "ul",
          items: [
            "再現できない、すでに終わった障害 → ログ",
            "本番や、止めると他の人が待たされる検証用環境 → ログ",
            "遅さの調査 → 止めると時間が変わる",
          ],
        },
        {
          type: "diagram",
          name: "debug-two",
          caption: "Java は IDE、JS はブラウザ。止める場所が違います。",
        },
        {
          type: "h2",
          text: "バックエンド（IDE）",
        },
        {
          type: "p",
          text: "IntelliJ や Eclipse のデバッガです。見たい Java の行にブレークポイントを置き、デバッグ実行でアプリを起動しましょう。通常の起動とは別です。デバッグ実行していないと、印を置いても止まりません。",
        },
        {
          type: "ol",
          items: [
            "処理の入口のメソッド（申請くんなら Controller の approve など）にブレークポイントを置く",
            "デバッグ実行でアプリを起動する",
            "ブラウザで、調べたい操作をする",
            "止まったら引数と変数を見る。1 行ずつ進める",
          ],
        },
        {
          type: "ul",
          items: [
            "止まらないときは、その行に処理が来ていないとは限らない。デバッグ実行になっているか、Filter や別メソッド、別プロセスで処理されているかを疑う",
            "次の行へ進むか、呼び出しの中へ入るか。操作名は IDE によって違う",
            "検証用環境のサーバへリモートでつなぐことがある。本番では通常使わない",
          ],
        },
        {
          type: "h2",
          text: "フロントエンド（ブラウザ）",
        },
        {
          type: "p",
          text: "ブラウザの開発者ツールです。Java の IDE は使いません。",
        },
        {
          type: "ul",
          items: [
            "Console … JS の例外。赤い行が、ボタンを押しても何も起きないときの手がかりになる",
            "Sources（ソース）… JS にブレークポイント。click や fetch の直前で止める",
            "Elements（要素）… いま画面にある HTML と CSS。サーバが返した HTML のあと、JS が書き換えていることがある",
            "Network タブ … 通信。デバッガではないが、同じ開発者ツール。リクエストが飛んだかを先に見る",
          ],
        },
        {
          type: "p",
          text: "どの JavaScript が動いているかを見つけ、そこから別の関数へ辿る手順は、次の項目「ブラウザの JavaScript を辿る」にあります。",
          link: {
            label: "ブラウザの JavaScript を辿る",
            to: "/tracks/reading/js-trace",
          },
        },
        {
          type: "callout",
          kind: "note",
          title: "申請くんと JS",
          text: "申請くんのようにサーバが HTML を組み立てるアプリでは、表示の多くはテンプレートです。JS のデバッガが主役になるのは、その画面が JavaScript で fetch しているとき、ボタンを押しても Network タブに行が無いとき、JSON は正しいのに画面の数字が違うときです。",
        },
        {
          type: "h2",
          text: "どちらを使うか",
        },
        {
          type: "table",
          headers: ["見たいもの", "先に使うもの"],
          rows: [
            ["ボタンを押しても Network タブにリクエストが無い。Console に例外", "ブラウザ"],
            ["JSON や HTML の本文が期待と違う", "まず Network タブ。そのあと IDE でサーバ側"],
            ["Service の変数、if の条件、DB に渡す値", "IDE"],
            ["色や位置だけ", "Elements。デバッガではない"],
          ],
        },
        {
          type: "callout",
          kind: "warn",
          title: "止めているあいだは処理が進まない",
          text: "デバッガで止めたスレッドは、再開するまで先へ進みません。外部 API のタイムアウトや、検証用環境の他の利用者に影響することがあります。",
        },
        { type: "quiz", id: "read-debug" },
      ],
    },
    {
      id: "js-trace",
      title: "ブラウザの JavaScript を辿る",
      minutes: 10,
      tags: ["JavaScript"],
      blocks: [
        {
          type: "p",
          text: "ボタンを押したときに動く JavaScript を探します。Java 側で URL から Controller を特定したのと同じで、ここでも手がかりから、動いている関数まで一本で辿ります。",
        },
        {
          type: "p",
          text: "申請くんのように、サーバが HTML を組み立てるアプリでは、JavaScript は画面の補助として使われることが多いです。ボタンを押しても新しいリクエストが飛んでいないときは、JavaScript を読むことになります。「押しても何も起きない」「押した瞬間に画面だけ変わる」は、その典型です。",
        },
        {
          type: "p",
          text: "この項目では、次の 4 つを順に見ます。",
        },
        {
          type: "ol",
          items: [
            "押したときに動く JavaScript を見つける方法",
            "名前で見つからないときの代わりの方法",
            "見つけた JavaScript が呼んでいる別の JavaScript を辿る方法",
            "バンドル・難読化された JavaScript の読み方",
          ],
        },
        {
          type: "h2",
          text: "押したときに動く JavaScript を見つける",
        },
        {
          type: "p",
          text: "新しいリクエストが飛ばない操作では、URL は手がかりになりません。代わりに、押した要素の HTML を見ましょう。",
        },
        {
          type: "ol",
          items: [
            "開発者ツールの Elements タブで、押したボタンと、それを囲む `<form>` や `<div>` を見る",
            "`class` や `id` に、見た目と関係の無さそうな名前が付いていないかを確認する（JavaScript 用の目印のことがある）",
            "その名前で、JavaScript の置き場（申請くんなら `static/js`）を検索する",
            "ヒットしたファイルの `addEventListener` を見る。そこに登録されている関数が、押したときに動く",
          ],
        },
        {
          type: "callout",
          kind: "note",
          title: "jQuery を使っているとき",
          text: "`addEventListener` の代わりに `.on(...)` や `.click(...)` のような書き方をしていることがあります。クラス名や `id` で検索する手順は同じで、最後に見る関数名だけが変わります。",
        },
        {
          type: "h3",
          text: "申請くんの例",
        },
        {
          type: "p",
          text: "新規申請の画面で「提出」を押すと、確認ダイアログが出ます。まず、この画面の HTML を見ましょう。",
        },
        {
          type: "code",
          title: "request/form.html（申請くん・抜粋）",
          lang: "html",
          highlightLines: [1, 5],
          code: `<form class="stack js-submit-confirm" th:action="@{/requests}" method="post">
  ...
  <input type="hidden" th:name="\${_csrf.parameterName}" th:value="\${_csrf.token}" />
</form>
<script th:src="@{/js/form.js}"></script>`,
        },
        {
          type: "p",
          text: "`<form>` には `stack` と `js-submit-confirm` の 2 つのクラスが付いています。`stack` は見た目のクラスです。`js-submit-confirm` の方は、この画面の JavaScript が目印にしている名前です。この名前で `static/js` を検索しましょう。",
        },
        {
          type: "code",
          title: "static/js/form.js（申請くん）",
          lang: "javascript",
          highlightLines: [1, 2],
          code: shinseiFormJsSnippet,
        },
        {
          type: "p",
          text: "1 行目で `js-submit-confirm` が付いたフォームを集め、2 行目の `addEventListener` で、送信のときに動く関数を登録しています。押したときに動くのは、この関数の中です。",
        },
        {
          type: "callout",
          kind: "note",
          title: "`js-` が付いたクラス名",
          text: "見た目の CSS と、JavaScript が探すための目印を、クラス名で分けている書き方があります。`js-` で始まるクラスがそれです。プロジェクトごとの決まりなので、付いていないこともあります。そのときは `id` や、`th:action` の値のような別の字面でも検索しましょう。",
        },
        {
          type: "p",
          text: "同じやり方で、申請詳細の承認ボタンは `js-approve-confirm` から `app.js` に着きます。シナリオ「承認すると、申請者に確認メールが 2 通届く」で辿ったのと同じ手順です。",
          link: {
            label: "承認すると、申請者に確認メールが 2 通届く",
            to: "/tracks/scenario/duplicate-mail",
          },
        },
        {
          type: "h2",
          text: "名前で見つからないとき",
        },
        {
          type: "p",
          text: "手がかりになるクラス名も `id` も無いときや、検索してもヒットしないときは、デバッガで止めて確かめましょう。",
        },
        {
          type: "ol",
          items: [
            "開発者ツールの Sources タブを開き、その画面が読み込んだ JavaScript のファイルを開く",
            "`addEventListener` に渡している関数の中の行に、ブレークポイントを置く",
            "申請くんの画面に戻って、調べたいボタンを押す",
            "止まれば、その関数が動いている。止まらなければ、別の JavaScript が動いているか、そもそも登録されていない",
          ],
        },
        {
          type: "callout",
          kind: "note",
          title: "要素に付いたイベントの一覧",
          text: "ブラウザによっては、Elements タブで要素を選ぶと、その要素と親に登録されているイベントの一覧を見られます。Chrome の Event Listeners がこれにあたります。ファイル名と行が出るので、そこから JavaScript を開けます。表示や名前はブラウザによって違います。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "JavaScript は static だけにあるとは限らない",
          text: "テンプレートの `<script>` の中や、`onclick` 属性に直接書かれていることもあります。`static/js` で見つからないときは、`templates` 配下も同じ言葉で検索しましょう。置き場所は「テンプレートと静的ファイル」にあります。",
        },
        {
          type: "h2",
          text: "JavaScript から JavaScript へ辿る",
        },
        {
          type: "p",
          text: "見つけた関数の中に、別の関数の呼び出しがあることがあります。上の `form.js` では `confirmAction(\"提出\")` です。この関数の定義は、`form.js` の中にはありません。",
        },
        {
          type: "p",
          text: "Java なら `import` の行を見れば、そのクラスがどこにあるかが分かります。JavaScript の `<script>` で読み込む書き方には、それにあたるものがありません。呼んでいる関数がどのファイルにあるかは、ソースを読むだけでは分かりません。関数名で、JavaScript の置き場をまとめて検索しましょう。",
        },
        {
          type: "p",
          text: "`confirmAction` だけで検索すると、呼んでいる側も定義も出ます。定義に絞るなら `function confirmAction` で検索しましょう。正規表現なら `function\\s+confirmAction` です。",
        },
        {
          type: "code",
          title: "static/js/app.js（申請くん）",
          lang: "javascript",
          highlightLines: [2, 3, 8],
          code: shinseiAppJsSnippet,
        },
        {
          type: "p",
          text: "`app.js` に `confirmAction` の定義がありました。新規申請の「提出」も、申請詳細の「承認」も、同じ関数を呼んでいます。ダイアログの文言は、渡した言葉で変わります。",
        },
        {
          type: "p",
          text: "申請くんのように `<script>` で読み込んだ JavaScript は、同じページの中で名前を共有します。`function` で定義した名前は、別のファイルからも呼べます。`<script type=\"module\">` で読み込むモジュールは名前を共有しないので、`import` の行で呼び出し元を確かめましょう。",
        },
        {
          type: "p",
          text: "必要なのは、呼ぶ時点でその定義が読み込み済みであることです。`form.js` が先に動いていても、送信のときにはもう `app.js` が読み込まれているので、`confirmAction` が使えます。読み込みの順番は「HTML / CSS / JavaScript の役割」の「ページを開いたときの順番」にあります。",
          link: {
            label: "HTML / CSS / JavaScript の役割",
            to: "/tracks/web/front-roles",
          },
        },
        {
          type: "h3",
          text: "デバッガで辿る",
        },
        {
          type: "p",
          text: "検索の代わりに、デバッガでも辿れます。Java の IDE でやったことと同じです。",
        },
        {
          type: "ol",
          items: [
            "Sources タブで `form.js` を開き、`confirmAction` を呼んでいる行にブレークポイントを置く",
            "申請くんの画面で「提出」を押す。その行で止まる",
            "呼び出しの中へ入る操作（ステップイン）を選ぶ。`app.js` の `confirmAction` に着く",
            "Call Stack を見る。上が今動いている関数、下が呼び出し元。`form.js` の行が呼び出し元として残っている",
          ],
        },
        {
          type: "table",
          headers: ["やりたいこと", "Java（IDE）", "ブラウザの JavaScript"],
          rows: [
            ["呼ばれている側の中身を開く", "定義へジャンプ", "関数名で検索する。または止めてステップインする"],
            ["誰が呼んでいるかを知る", "参照検索", "関数名で検索する。または止めて Call Stack を見る"],
            ["止めて変数を見る", "IDE のデバッガ", "開発者ツールの Sources タブ"],
          ],
        },
        {
          type: "callout",
          kind: "trap",
          title: "同じ名前の関数が複数ある",
          text: "JavaScript では、同じ名前の関数が別のファイルにもあると、あとから読み込んだ方で上書きされることがあります。エラーは出ず、思っていない方が動きます。検索で複数ヒットしたら、その画面がどの JavaScript を読み込んでいるかを Network タブで確認しましょう。",
        },
        {
          type: "h2",
          text: "バンドル・難読化された JavaScript",
        },
        {
          type: "p",
          text: "申請くんの `app.js` は、書いたままの形で配布されています。プロジェクトによっては、フロント部分だけ webpack や vite でビルドしており、配布される JavaScript は 1 つの大きなファイルにバンドルされ、変数名も短く書き換えられています。",
        },
        {
          type: "code",
          title: "難読化された JavaScript の例",
          lang: "javascript",
          code: `function n(o){return confirm(o)}document.querySelectorAll(".js-submit-confirm").forEach(function(e){e.addEventListener("submit",function(t){n("提出")||t.preventDefault()})});`,
        },
        {
          type: "p",
          text: "ファイル名にハッシュが付いている（`main.3f2a1c.js` など）、1 行が異常に長い、変数名が 1〜2 文字ばかり、コメントが無いといった見た目が目印です。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "関数名で検索してもヒットしない",
          text: "`confirmAction` のような関数名は、ビルド時に `n` のような短い名前へ書き換えられます。もとの名前で検索しても、この JavaScript の中にはヒットしません。一方、`.js-submit-confirm` のような HTML の `class` や `id` は、実行時に画面の HTML の要素と一致させる必要があるため、文字列としてそのまま残ります。名前がヒットしないときは、関数名ではなくクラス名や `id`、画面の文言で検索し直しましょう。",
        },
        {
          type: "p",
          text: "検索で見つからない、または見つけたコードが読みにくいときは、「名前で見つからないとき」で見たデバッガでの追い方がそのまま使えます。Sources タブの `{}`（Pretty print）ボタンで改行を復元すると、変数名は元に戻りませんが、構造は読みやすくなります。プロジェクトが `.map` ファイル（ソースマップ）を配布していれば、開発者ツールが元のファイル名・行番号・変数名を復元して表示することもあります。",
        },
        { type: "quiz", id: "read-js" },
      ],
    },
    {
      id: "spec-gap",
      title: "仕様とコードの差",
      minutes: 7,
      blocks: [
        {
          type: "p",
          text: "設計書の日付がコードより古いことはよくあります。差があるときは次の順です。",
        },
        {
          type: "ol",
          items: [
            "求められているのが「文書どおりの動作」か「今の動きの不具合修正」かを、依頼者に確認する",
            "コードと、検証用環境の実挙動を見る",
            "どちらを正とするか、依頼者や仕様書の作成者など、判断できる人に確認する",
            "影響範囲を見ずに仕様を書き換えない",
          ],
        },
      ],
    },
  ],
};
