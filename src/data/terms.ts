export type TermDef = {
  term: string;
  /** 漢字で始まる見出し語だけに付ける読み（五十音の索引・並び替え用） */
  kana?: string;
  aliases: string[];
  body: string;
};

export const terms: TermDef[] = [
  {
    term: "申請くん",
    kana: "しんせいくん",
    aliases: ["申請くん"],
    body: "この教材で使う社内申請アプリのサンプル。社員が申請を出し、承認者が承認する想定です。Spring Boot、Thymeleaf、MyBatis、MySQL、Spring Security で作られています。実際の業務で使われているシステムではありません。",
  },
  {
    term: "HTTP",
    aliases: ["HTTP"],
    body: "ブラウザとサーバがデータをやり取りするための通信プロトコルです。TCP の上で動きます。1 回の会話はリクエストとレスポンスで完結します。",
  },
  {
    term: "HTTPS",
    aliases: ["HTTPS"],
    body: "HTTP を TLS で暗号化した通信プロトコルです。通信の途中で中身を読まれにくくします。アドレスは https:// で始まります。",
  },
  {
    term: "GET / POST",
    aliases: ["GET", "POST"],
    body: "HTTP メソッドの代表例。GET は取得、POST は登録や状態を変える操作に使われることが多いです。PUT / PATCH / DELETE も API でよく使います。約束事と実装がずれることもあります。",
  },
  {
    term: "HTTPステータスコード",
    aliases: ["HTTPステータスコード", "HTTP ステータスコード", "ステータスコード", "2xx", "3xx", "4xx", "5xx"],
    body: "応答の結果を表す 3 桁の数字です。2xx は成功、3xx は別 URL へ、4xx はクライアント側、5xx はサーバ側の問題です。",
  },
  {
    term: "404",
    aliases: ["404"],
    body: "Not Found。その URL に対応する処理やファイルが無いことを示す応答です。",
  },
  {
    term: "401 / 403",
    aliases: ["401", "403"],
    body: "ステータスコードとしては、401 を未ログイン、403 を権限が無いと読みます。ただしこの 2 つが実際に返るとは限らず、遷移先やエラー画面もアプリ次第です。",
  },
  {
    term: "400",
    aliases: ["400"],
    body: "Bad Request。クライアントから送られたリクエストの送り方やパラメータが、サーバの期待と合わないことを示す応答です。",
  },
  {
    term: "500",
    aliases: ["500"],
    body: "Internal Server Error。サーバ側の失敗を示す応答です。",
  },
  {
    term: "502 / 503",
    aliases: ["502", "503"],
    body: "502 は Bad Gateway、503 は Service Unavailable。502 は、手前の HTTP サーバやロードバランサから、後ろのアプリにリクエストが届かないときに多いステータスコードです。503 は、502 と同じ原因に加えて、アプリ自身が過負荷やメンテナンスで返すこともあります。アプリより前のレイヤのログだけでなく、アプリのログも確認しましょう。",
  },
  {
    term: "302 / 303",
    aliases: ["302", "303"],
    body: "リダイレクト。別の URL へ誘導する応答です。ログイン画面へ飛ばすときや、POST 後の画面遷移でよく使います。",
  },
  {
    term: "200",
    aliases: ["200"],
    body: "OK。HTTP としては正常に返せた印です。期待どおりのデータや画面かどうかは、ステータスコードだけでは分かりません。",
  },
  {
    term: "ヘッダ",
    aliases: ["レスポンスヘッダ", "リクエストヘッダ", "ヘッダ"],
    body: "HTTP の本文の前に付く付加情報。`Content-Type`、Cookie、`Location` などがあります。",
  },
  {
    term: "Cookie",
    aliases: ["Set-Cookie", "Cookie"],
    body: "サーバがブラウザに預ける小さなデータ。ログイン状態の識別子（セッション ID）を載せるのに使います。",
  },
  {
    term: "セッション",
    aliases: ["セッションタイムアウト", "セッション ID", "セッションID", "JSESSIONID", "セッション"],
    body: "サーバ側に置く「この人の状態」。ブラウザは Cookie で ID だけ持ち、サーバはその ID で、ログインユーザなどの情報を取り出します。",
  },
  {
    term: "HttpSession",
    aliases: ["HttpSession"],
    body: "サーバ側でリクエストをまたいで値を保持する入れ物です。`setAttribute` / `getAttribute` で読み書きします。Servlet API のクラスで、ログインユーザ以外の値も持てます。",
  },
  {
    term: "リダイレクト",
    aliases: ["リダイレクト"],
    body: "サーバが「別の URL を開き直して」と返すこと。302 と `Location` ヘッダの組み合わせが典型です。",
  },
  {
    term: "コンテキストパス",
    aliases: ["コンテキストパス", "context-path"],
    body: "アプリを区別する、パスの先頭部分。例: `/shinsei`。Controller のパスの手前に付きます。Spring Boot では `server.servlet.context-path` に書きます。",
  },
  {
    term: "クエリ",
    aliases: ["クエリパラメータ", "クエリ"],
    body: "URL の ? 以降。同じ資源の見え方や検索条件を渡すのに使います。",
  },
  {
    term: "Query String Parameters",
    aliases: ["Query String Parameters"],
    body: "ブラウザの開発者ツールで、URL の `?` 以降にあるクエリパラメータを表示する欄です。Network タブの Payload で、送信したパラメータの名前と値を確認できます。",
  },
  {
    term: "Payload",
    aliases: ["Payload"],
    body: "Network タブでリクエストの行を選んだときに開けるタブのひとつです。送ったクエリやフォームの値、JSON の本文を表示します。Chrome では、表示がデコードされています。",
  },
  {
    term: "CSRF",
    aliases: ["CSRFトークン", "CSRF"],
    body: "Cross-Site Request Forgery。ログイン中の利用者に、別サイトから意図しない POST をさせる攻撃。トークンで防ぎます。",
  },
  {
    term: "JWT",
    aliases: ["JSON Web Token", "JWT"],
    body: "JSON Web Token。ログインユーザの ID や有効期限などを JSON で書き、署名を付けた文字列です。ドットで区切った 3 つの部分（ヘッダ、ペイロード、署名）でできています。ペイロードは暗号化されておらず、Base64URL を戻せば読めます。",
  },
  {
    term: "Bearer トークン",
    aliases: ["Bearer トークン", "Bearer"],
    body: "`Authorization: Bearer <トークン>` の形でリクエストに付けて送るトークンです。サーバはトークンが有効か（JWT なら署名や期限）を確かめますが、送ってきた人がトークンの持ち主本人かどうかは確かめません。有効なトークンが付いていれば、それだけで、トークンが表す利用者のリクエストとして処理します。形式は JWT が多いですが、ほかの形式もあります。",
  },
  {
    term: "クレーム",
    aliases: ["クレーム"],
    body: "JWT のペイロードに入る、1 つ 1 つの項目です。`sub`（誰のトークンか）、`iat`（発行時刻）、`exp`（有効期限）などは仕様で名前が決まっています。アプリが独自の項目を加えることもあります。",
  },
  {
    term: "Controller",
    aliases: ["Controller"],
    body: "URL と HTTP メソッドを受けて、次の処理へ渡す層。画面処理を追うときの起点です。Spring ではこの名前が多いです。",
  },
  {
    term: "処理の入口",
    kana: "しょりのいりぐち",
    aliases: ["処理の入口"],
    body: "調べたい画面や機能で、サーバ側の処理が始まる場所です。多くは、URL に対応する Controller の Java メソッドです。Spring MVC では、この Java メソッドをハンドラメソッドと呼びます。",
  },
  {
    term: "RestController",
    aliases: ["@RestController", "RestController"],
    body: "Controller の一種。戻り値を JSON などの本文にします。テンプレートは使いません。Spring のアノテーションです。",
  },
  {
    term: "@ResponseBody",
    aliases: ["@ResponseBody", "ResponseBody"],
    body: "戻り値をテンプレート名ではなく、JSON などの本文にする印です。`@RestController` はクラス全体にこれを付けたものと考えてよいです。Spring のアノテーションです。",
  },
  {
    term: "Service",
    aliases: ["Service"],
    body: "ビジネスロジックを置く層です。業務として何をするかを書きます。その操作を進めてよいかの判定、状態の更新、メールなどの通知が、ここにまとまることが多いです。Spring ではこの名前が多いです。",
  },
  {
    term: "ビジネスロジック",
    aliases: ["ビジネスロジック", "業務ロジック"],
    body: "アプリのうち、業務の決まりごとを処理する部分です。その操作をしてよいかの判定、状態の変更、料金や期限の計算などです。画面の表示や、DB への読み書きの仕方とは分けて考えます。Spring のアプリでは、Service に置くことが多いです。",
  },
  {
    term: "Repository",
    aliases: ["Repository"],
    body: "DB アクセスを担当する層。JPA ではこの名前が多いです。Mapper と役割が同じことも、Mapper の手前に置くこともあります。",
  },
  {
    term: "Mapper",
    aliases: ["Mapper"],
    body: "MyBatis などで、Java メソッドと SQL を対応づける部品です。データアクセス層として単体で置くことも、Repository から呼ばれることもあります。",
  },
  {
    term: "DataSource",
    aliases: ["DataSource"],
    body: "アプリが DB への接続を受け取る窓口になる部品です。多くの場合、実体はコネクションプールで、そこから接続を借りて使います。`application.yml` の設定から作られることも、サーブレットコンテナ側の設定（JNDI）から受け取ることもあります。",
  },
  {
    term: "JNDI",
    aliases: ["JNDI"],
    body: "Java Naming and Directory Interface。名前を指定して、サーブレットコンテナが用意した DataSource などのリソースを取得する仕組みです。接続情報をアプリではなくサーブレットコンテナ側に持たせる構成で使われます。",
  },
  {
    term: "Entity",
    aliases: ["Entity"],
    body: "テーブルのレコード 1 件に相当する Java のオブジェクトです。",
  },
  {
    term: "@Table",
    aliases: ["@Table"],
    body: "Entity がどのテーブルに対応するかを示す印です。name にテーブル名を書きます。JPA のアノテーションです。",
  },
  {
    term: "Spring Framework",
    aliases: ["Spring Framework", "Spring"],
    body: "Java のアプリを作るための枠組みです。略して Spring と呼ぶことが多いです。起動の土台になる Spring Boot、URL と Controller を結びつける Spring MVC、ログインと権限を担う Spring Security など、役割ごとの部品に分かれています。",
  },
  {
    term: "Spring Boot",
    aliases: ["Spring Boot"],
    body: "Java の Web アプリを作るための土台。設定や内蔵サーバがまとまっています。",
  },
  {
    term: "Bean（Spring）",
    aliases: ["Spring Bean", "Bean"],
    body: "Spring のコンテナが生成・管理するオブジェクトです。`@Service` などを付けたクラスや、`@Bean` を付けた Java メソッドの戻り値を登録します。JavaBeans とは別の概念です。JavaBeans は、getter・setter によるプロパティの読み書きなど、Java の部品を扱うための規約です。Spring の Bean は、その規約に従う必要はありません。",
  },
  {
    term: "DI（依存性の注入）",
    aliases: ["DI", "依存性の注入", "Dependency Injection"],
    body: "クラスが使う別のオブジェクトを、そのクラスの中で `new` せずに、外から渡す作り方です。Dependency Injection の略です。Spring では、起動時に作った Bean を、コンストラクタの引数やフィールドに渡します。",
  },
  {
    term: "コンポーネントスキャン",
    aliases: ["コンポーネントスキャン", "component-scan"],
    body: "`@Component` などの印が付いたクラスを、指定したパッケージの配下から探して、Bean として登録する Spring の仕組みです。Spring Boot の既定では、`@SpringBootApplication` を付けたクラスのパッケージと、その配下が対象です。",
  },
  {
    term: "インタフェース（Java）",
    aliases: ["インタフェース", "インターフェース", "インターフェイス"],
    body: "Java で、Java メソッドの名前・引数・戻り値を決めた型です。処理の中身はふつう `implements` でそのインタフェースを実装したクラス（実装クラス）に書きます。Java 8 以降は、default メソッドとしてインタフェースに処理の中身を書くこともできます。1 つのインタフェースに、実装クラスが複数あることもあります。",
  },
  {
    term: "コンストラクタ",
    aliases: ["コンストラクタ"],
    body: "クラスからインスタンスを作るときに実行される処理です。クラスと同じ名前で書きます。引数で受け取った値を、フィールドに入れることが多いです。",
  },
  {
    term: "シングルトン",
    aliases: ["シングルトン", "singleton"],
    body: "1 つのインスタンスを共有して使う形です。Spring の singleton は既定のスコープで、同じ Spring のコンテナ内では、Bean の定義ごとに 1 つのインスタンスを使います。リクエストごとに作られるわけではなく、複数のスレッドから同時に使われることがあります。シングルトンであるだけでは、スレッドセーフにはなりません。",
  },
  {
    term: "スコープ（Spring）",
    aliases: ["スコープ"],
    body: "Spring で、Bean のインスタンスをどの範囲で共有し、いつまで使うかを決める設定です。singleton は同じコンテナの同じ Bean 定義で共有し、request は HTTP リクエストごと、session はセッションごとにインスタンスを分けます。",
  },
  {
    term: "Spring MVC",
    aliases: ["Spring MVC"],
    body: "URL と Controller を結びつける、Spring の Web の仕組みです。",
  },
  {
    term: "Spring Security",
    aliases: ["Spring Security", "SecurityConfig"],
    body: "ログイン、権限、CSRF などを担う、Spring のセキュリティフレームワークです。",
  },
  {
    term: "Thymeleaf",
    aliases: ["Thymeleaf"],
    body: "サーバ側で HTML を組み立てるテンプレートエンジンです。Spring でよく使います。共通の部品はフラグメントに分けます。",
  },
  {
    term: "フラグメント",
    aliases: ["フラグメント", "th:fragment", "th:replace"],
    body: "Thymeleaf で、テンプレートの一部に名前を付け、ほかのテンプレートから差し込んで使う仕組みです。共通のヘッダや CSS の読み込みなど、複数画面で同じ HTML を 1 か所にまとめられます。名前を付ける側が `th:fragment`、差し込む側が `th:replace` です。",
  },
  {
    term: "JSP",
    aliases: ["JSP"],
    body: "JavaServer Pages。サーバ側で HTML を組み立てる、古くからある方式です。",
  },
  {
    term: "SQL",
    aliases: ["SQL"],
    body: "データベースに問い合わせる言語。SELECT や UPDATE など。",
  },
  {
    term: "MyBatis",
    aliases: ["MyBatis"],
    body: "SQL を XML やアノテーションで書き、Java から実行するライブラリです。ログに出た文に近い SQL が、プロジェクト内のファイルにあることが多いです。",
  },
  {
    term: "型エイリアス",
    kana: "かたエイリアス",
    aliases: ["型エイリアス", "type alias"],
    body: "MyBatis の設定で、パッケージ配下のクラスをクラス名だけで参照できるようにする仕組みです。`type-aliases-package` で指定したパッケージのクラスは、`resultType=\"RequestEntity\"` のように完全なパッケージ名を省略できます。",
  },
  {
    term: "JPA",
    aliases: ["JPA", "JPQL"],
    body: "Java Persistence API。オブジェクトとテーブルを対応づけて DB アクセスします。実行される SQL はライブラリが組み立てることが多く、ソースに書いてないことがあります。JPQL はテーブルではなく Entity を対象に書く、JPA の問い合わせの言語です。",
  },
  {
    term: "JDBC",
    aliases: ["JDBC"],
    body: "Java から DB へ接続するための標準 API です。",
  },
  {
    term: "JdbcTemplate",
    aliases: ["JdbcTemplate"],
    body: "Spring が JDBC を使いやすくしたクラスです。SQL を Java の文字列として書き、実行します。ログに出た文に近い SQL が、ソースにあることが多いです。",
  },
  {
    term: "Maven",
    aliases: ["Maven", "pom.xml"],
    body: "Java のビルドと依存関係の管理の仕組み。`pom.xml` にフレームワークやライブラリを書きます。",
  },
  {
    term: "Gradle",
    aliases: ["Gradle", "build.gradle", "settings.gradle"],
    body: "Java のビルドと依存関係の管理の仕組みのひとつです。`build.gradle` にフレームワークやライブラリを書きます。",
  },
  {
    term: "application.yml",
    aliases: [
      "application.yml",
      "application.yaml",
      "application.properties",
      "application-dev.yml",
      "application-*.yml",
      "application-dev.properties",
      "application-*.properties",
    ],
    body: "接続先、ポート、ログ、プロファイルなど、起動時の設定ファイルです。Spring Boot 用です。yml でも properties でも、書き方が異なるだけで同じ意味です。",
  },
  {
    term: "プロファイル",
    aliases: ["プロファイル"],
    body: "dev / stg / prod など、設定の切り替え単位。今どれで起動しているかで接続先が変わります。Spring Boot では `application-dev.yml` や `application-dev.properties` のように使います。",
  },
  {
    term: "スタックトレース",
    aliases: ["スタックトレース"],
    body: "例外が起きたときの呼び出し履歴です。上が例外の発生した場所、下へ行くほど呼び出し元になります。各行の右端にある `(File.java:行番号)` が、その行に対応するソースの位置です。",
  },
  {
    term: "自作クラス",
    kana: "じさくクラス",
    aliases: ["自作クラス", "自作パッケージ"],
    body: "そのプロジェクトで書いたコードです。フレームワークやライブラリのクラスとは、パッケージ名の先頭で見分けられます。",
  },
  {
    term: "NullPointerException",
    aliases: ["NullPointerException", "NPE"],
    body: "null の参照に対してメソッドやフィールドにアクセスしたときに出る例外です。",
  },
  {
    term: "IllegalArgumentException",
    aliases: ["IllegalArgumentException"],
    body: "Java メソッドへ渡された引数が、不正または適切でないことを示す例外です。実行時例外の一種です。どの値を不正と判断したかは、例外メッセージと、例外を投げたコードで確認します。",
  },
  {
    term: "ResponseStatusException",
    aliases: ["ResponseStatusException"],
    body: "HTTP のステータスコードと理由を指定できる、Spring の例外です。Spring MVC は、この例外に指定されたステータスコードを応答に使います。理由が画面やレスポンス本文にどう出るかは、アプリの設定や例外処理によって違います。",
  },
  {
    term: "SQLException",
    aliases: ["SQLException", "BadSqlGrammarException", "SQLSyntaxErrorException"],
    body: "SQL の失敗や、DB 接続の失敗で出る例外です。",
  },
  {
    term: "例外",
    kana: "れいがい",
    aliases: ["例外", "Exception"],
    body: "プログラムが通常どおり進めなくなったときに投げられるオブジェクトです。Java では `Exception` と `Error` に分かれ、まとめて `Throwable` と呼びます。`OutOfMemoryError` のように回復が難しい深刻な問題は `Error` です。",
  },
  {
    term: "検査例外 / 非検査例外",
    kana: "けんされいがい",
    aliases: ["検査例外", "非検査例外", "チェック例外", "非チェック例外"],
    body: "`throws` 宣言か `try-catch` を書かないとコンパイルが通らない例外を検査例外（チェック例外）と呼びます。`RuntimeException` と `Error`、およびそのサブクラスは非検査例外（非チェック例外）で、この強制がありません。`@Transactional` が既定でロールバックするのは非検査例外だけです。",
  },
  {
    term: "実行時例外",
    kana: "じっこうじれいがい",
    aliases: ["実行時例外", "RuntimeException"],
    body: "Java の `RuntimeException` と、そのサブクラスの例外です。`IllegalArgumentException` や `NullPointerException` などがあります。非検査例外の一種で、呼び出し元に `throws` 宣言や `try-catch` を強制しません。実行中に発生する例外すべてを指す言葉ではありません。",
  },
  {
    term: "SqlSession",
    aliases: ["SqlSession"],
    body: "MyBatis で、SQL の実行や取得結果の管理を行うオブジェクトです。同じ SqlSession 内で、一度取得した結果をキャッシュして再利用する仕組みがあります。",
  },
  {
    term: "N+1",
    aliases: ["N+1"],
    body: "一覧の件数と同じ回数だけ、追加の SQL が飛ぶパターン。画面は動きますが、遅くなります。",
  },
  {
    term: "Filter",
    aliases: ["フィルタ", "フィルター", "Filter"],
    body: "サーブレットコンテナが Servlet（Spring MVC では DispatcherServlet）より手前で呼ぶ処理。URL のパターンで対象のリクエストを絞れます。ログイン確認や CSRF 検査がここにあります。Spring Security も、実体は Filter の連鎖です。Controller のソースからは呼ばれません。",
  },
  {
    term: "Interceptor",
    aliases: ["Interceptor", "HandlerInterceptor", "addInterceptors"],
    body: "Spring MVC で、Controller の Java メソッドの直前・直後に動く処理。`preHandle` / `postHandle`。WebMvcConfigurer の `addInterceptors` で登録します。Controller のソースに呼び出しは出ません。",
  },
  {
    term: "AOP",
    aliases: ["AOP", "@Aspect", "アスペクト"],
    body: "メソッド呼び出しの手前やあとに、別処理を挟む仕組み。トランザクションや独自ログがここに載ります。ソース上は `service.approve()` に見えて、実行時はプロキシが先に動きます。",
  },
  {
    term: "@Transactional",
    aliases: ["@Transactional", "Transactional"],
    body: "その Java メソッドをトランザクションで囲む印です。Spring の AOP プロキシが先に動くので、Java メソッド本体の 1 行目より前に処理が動きます。",
  },
  {
    term: "TransactionTemplate",
    aliases: ["TransactionTemplate"],
    body: "コードの中で、トランザクションにする範囲を明示的に囲むためのクラスです。`@Transactional` がメソッド全体を対象にするのに対し、こちらはメソッドの一部分だけをトランザクションにできます。",
  },
  {
    term: "@ControllerAdvice",
    aliases: ["@ControllerAdvice", "ControllerAdvice"],
    body: "複数の Controller の例外や共通処理をまとめる印です。例外が throw されると、throw したメソッドの return まで届かず、こちらが返す画面や JSON がレスポンスになることがあります。",
  },
  {
    term: "@Controller",
    aliases: ["@Controller"],
    body: "このクラスが画面用の Controller だと Spring に伝える印です。戻り値はテンプレート名として解釈されます。Spring のアノテーションです。",
  },
  {
    term: "@Service",
    aliases: ["@Service"],
    body: "このクラスが Service 層だと Spring に伝える印です。Spring のアノテーションです。",
  },
  {
    term: "@Async",
    aliases: ["@Async"],
    body: "別スレッドで非同期実行する印です。ログの続きが別のスレッド名になることがあります。Spring のアノテーションです。",
  },
  {
    term: "@PreAuthorize",
    aliases: ["@PreAuthorize"],
    body: "メソッドやクラスに必要な権限を書く印です。Spring Security のアノテーションです。実行時は AOP プロキシが先に判定します。",
  },
  {
    term: "@SpringBootApplication",
    aliases: ["@SpringBootApplication"],
    body: "Spring Boot アプリの起動の入口クラスに付ける印です。コンポーネントスキャンと自動設定がまとめて有効になります。",
  },
  {
    term: "@RequiredArgsConstructor",
    aliases: ["@RequiredArgsConstructor"],
    body: "final フィールドだけを引数に取るコンストラクタを自動生成する印です。Lombok のアノテーションです。",
  },
  {
    term: "@Bean",
    aliases: ["@Bean"],
    body: "メソッドの戻り値を Spring のコンテナに登録する印です。SecurityConfig の `filterChain` などで使います。Spring のアノテーションです。",
  },
  {
    term: "@Autowired",
    aliases: ["@Autowired"],
    body: "Bean を渡してほしい場所を Spring に示す印です。フィールド、コンストラクタ、setter に付けます。コンストラクタが 1 つだけのクラスでは、付けなくてもそのコンストラクタに Bean が渡されます。Spring のアノテーションです。",
  },
  {
    term: "@Component",
    aliases: ["@Component"],
    body: "このクラスを Bean として登録するよう Spring に伝える印です。`@Controller`、`@Service`、`@Repository` も、この印の一種です。Spring のアノテーションです。",
  },
  {
    term: "@Configuration",
    aliases: ["@Configuration"],
    body: "Bean の定義を書くクラスに付ける印です。中の `@Bean` を付けた Java メソッドの戻り値が、Bean として登録されます。Spring のアノテーションです。",
  },
  {
    term: "@Primary",
    aliases: ["@Primary"],
    body: "同じ型の Bean が複数あるとき、この印の付いた Bean を優先して渡すよう Spring に伝える印です。Spring のアノテーションです。",
  },
  {
    term: "@Qualifier",
    aliases: ["@Qualifier"],
    body: "受け取る側で、渡してほしい Bean の名前を指定する印です。同じ型の Bean が複数あるときに使います。Spring のアノテーションです。",
  },
  {
    term: "@Profile",
    aliases: ["@Profile"],
    body: "指定したプロファイルで起動したときだけ、そのクラスや `@Bean` の戻り値を Bean として登録する印です。`@Profile(\"!prod\")` のように `!` を付けると、そのプロファイル以外で登録します。Spring のアノテーションです。",
  },
  {
    term: "@MapperScan",
    aliases: ["@MapperScan"],
    body: "指定したパッケージにある MyBatis の Mapper インタフェースを、まとめて Bean として登録する印です。実装クラスは MyBatis が実行時に作ります。MyBatis（mybatis-spring）のアノテーションです。",
  },
  {
    term: "@Value",
    aliases: ["@Value"],
    body: "設定ファイルの値を 1 つ、フィールドや引数に読み込む印です。`@Value(\"${app.mail.from}\")` のようにキー名を書きます。対応するキーが無いと、既定値（`:` のあとの値）を書いていない限り起動に失敗します。Spring のアノテーションです。",
  },
  {
    term: "@ConfigurationProperties",
    aliases: ["@ConfigurationProperties"],
    body: "`prefix` に続くキーをまとめてクラスのフィールドへ読み込む印です。ハイフン区切りのキー（`retry-count`）は、キャメルケースのフィールド名（`retryCount`）に対応します。`@Value` と違い、キーが無くても起動には失敗しません。Spring Boot のアノテーションです。",
  },
  {
    term: "@PropertySource",
    aliases: ["@PropertySource"],
    body: "`application.yml` とは別の `.properties` ファイルを、追加の設定として読み込む印です。クラスに付けます。標準では `.yml` の書き方に対応していません。`.yml` を指定しても読み込みはエラーになりませんが、入れ子のキーは期待した名前で登録されません。Spring のアノテーションです。",
  },
  {
    term: "property-placeholder",
    aliases: ["property-placeholder", "context:property-placeholder"],
    body: "Spring の設定を XML で書いていたころの書き方で、`.properties` ファイルを読み込み、`${...}` や `@Value` に反映させます。`<context:property-placeholder location=\"...\"/>` のように書きます。`@PropertySource` の XML 版にあたります。",
  },
  {
    term: "アノテーション",
    aliases: ["アノテーション"],
    body: "クラスやメソッドに付けます。Spring では URL の対応づけなどに使います。種類によっては、本体に書いていない処理が動きます。読み飛ばさず確認しましょう。",
  },
  {
    term: "@GetMapping",
    aliases: ["@GetMapping"],
    body: "指定した URL への GET を、この Java メソッドが受け取るという印です。画面の表示や一覧の取得など、データを読むときに使います。Spring のアノテーションです。",
  },
  {
    term: "@PostMapping",
    aliases: ["@PostMapping"],
    body: "指定した URL への POST を、この Java メソッドが受け取るという印です。登録・更新・承認など、状態を変える操作で使うことが多いです。参照だけの操作にも POST を使うアプリもあります。Spring のアノテーションです。",
  },
  {
    term: "@RequestMapping",
    aliases: ["@RequestMapping"],
    body: "クラスや Java メソッドに付けて、受け持つ URL のパスを書く印です。クラスに `/requests` と書くと、配下のメソッドのパスと合成されます。Spring のアノテーションです。",
  },
  {
    term: "@RequestParam",
    aliases: ["@RequestParam"],
    body: "URL のクエリやフォームの `name` を、Java メソッドの引数に取り出す印です。Spring のアノテーションです。",
  },
  {
    term: "@RequestBody",
    aliases: ["@RequestBody"],
    body: "HTTP リクエストの本文を、Java メソッドの引数として受け取る印です。Spring MVC では、JSON などの本文を対応する Java のオブジェクトに変換します。この印だけで、件名必須などの業務上の入力チェックが行われるわけではありません。",
  },
  {
    term: "マッピング",
    aliases: ["URLマッピング", "マッピング"],
    body: "どの URL と HTTP メソッド（GET など）を、どの Java メソッドが処理するかの対応づけです。Spring では `@GetMapping` などで書きます。",
  },
  {
    term: "バリデーション",
    aliases: ["バリデーション"],
    body: "入力値が規則どおりかの検査。不足や形式不正は 400 になりやすいです。",
  },
  {
    term: "トランザクション",
    aliases: ["トランザクション"],
    body: "DB 更新をまとめて確定（または取り消す）単位。途中で失敗したときは、ロールバックして、まとめて取り消せます。",
  },
  {
    term: "コミット",
    aliases: ["コミット"],
    body: "「コミット」は DB と Git のどちらの文脈でも使われます。DB では、トランザクションを確定する操作です。自動コミットの設定では SQL を 1 文実行するたびに自動でコミットされます。Git では、変更を 1 つの単位として記録する操作です（`git commit` やコミットハッシュなど）。",
  },
  {
    term: "ロールバック",
    aliases: ["ロールバック"],
    body: "トランザクションの取り消し。そのトランザクション内で行った更新が、すべて無かったことになります。途中で例外が起きたときなどに起こります。",
  },
  {
    term: "永続化",
    kana: "えいぞくか",
    aliases: ["永続化"],
    body: "メモリ上の値を、DB やファイルへ残すことです。画面を閉じても残るデータの書き込みがこれです。",
  },
  {
    term: "バインド",
    aliases: ["バインド値", "バインド"],
    body: "画面の入力値を Java のオブジェクトに入れること、または SQL の `?` に値を対応づけて渡すことです。SQL では、渡した値は SQL の構文ではなく値として扱われます。",
  },
  {
    term: "プレースホルダ",
    aliases: ["プレースホルダ"],
    body: "SQL の値の穴です。ログでは `?` 、MyBatis の XML では `#{userId}` のように書きます。実行時に値が渡され、その値は SQL の構文ではなく値として扱われます。",
  },
  {
    term: "PreparedStatement",
    aliases: ["PreparedStatement"],
    body: "SQL の雛形をあらかじめ用意し、値をあとから安全にバインドする JDBC の仕組みです。値を文字列として直接 SQL に組み込まないため、SQL インジェクションを防げます。MyBatis の `#{}` は、この仕組みを使います。",
  },
  {
    term: "SQL インジェクション",
    aliases: ["SQLインジェクション", "SQL インジェクション"],
    body: "利用者からの入力を SQL の文字列にそのまま組み込んでしまい、意図しない SQL が実行されてしまう脆弱性です。MyBatis の `#{}` は値を安全にバインドしますが、`${}` は文字列としてそのまま埋め込むため、入力をそのまま渡すと危険です。",
  },
  {
    term: "スロークエリ",
    aliases: ["スロークエリ", "スロークエリログ"],
    body: "実行に時間がかかった SQL です。DB のスロークエリログに残ることがあります。何秒から記録するかは設定次第です。",
  },
  {
    term: "論理削除",
    kana: "ろんりさくじょ",
    aliases: ["論理削除"],
    body: "レコードを物理的に消さず、削除フラグで「無いもの」として扱う方式です。",
  },
  {
    term: "NOT NULL",
    aliases: ["NOT NULL"],
    body: "DB のカラムに NULL（値が無いことを表すもの）を保存できないようにする制約です。MySQL では、空文字は NULL と異なるため、NOT NULL だけでは拒否されません。",
  },
  {
    term: "主キー",
    kana: "しゅキー",
    aliases: ["主キー", "PRIMARY KEY"],
    body: "テーブル内で、それぞれのレコードを一意に識別するカラム、または複数のカラムの組み合わせです。値は重複できず、NULL にもできません。",
  },
  {
    term: "DDL",
    aliases: ["DDL"],
    body: "テーブル定義を変える SQL（CREATE / ALTER など）。コードと DB 定義がずれる原因になります。",
  },
  {
    term: "マイグレーション",
    aliases: ["マイグレーション", "マイグレーションツール"],
    body: "DB のテーブル定義などの変更に順番を付けて管理し、その順に適用することです。そのためのツールをマイグレーションツールと呼びます。また、システムやデータの移行を指して使うこともあります。",
  },
  {
    term: "Flyway",
    aliases: ["Flyway"],
    body: "Java でよく使われるマイグレーションツールです。`V1__create_tables.sql` のように番号を付けた SQL ファイルを、番号順に DB へ適用します。どこまで適用したかは、既定では DB の `flyway_schema_history` テーブルに記録されます。",
  },
  {
    term: "Liquibase",
    aliases: ["Liquibase"],
    body: "Java でよく使われるマイグレーションツールです。変更を changeset という単位で、XML・YAML・JSON・SQL のファイルに書きます。どの changeset を適用したかは、DB の `DATABASECHANGELOG` テーブルに記録されます。",
  },
  {
    term: "トリガー",
    aliases: ["トリガー", "TRIGGER"],
    body: "特定の操作（INSERT や UPDATE など）をきっかけに、DB が自動で実行する処理です。Java のソースには現れません。",
  },
  {
    term: "DEFAULT",
    aliases: ["DEFAULT"],
    body: "カラムに値が指定されなかったときに使う、DB 側の初期値の定義です。`DEFAULT CURRENT_TIMESTAMP` なら、INSERT した時刻が自動で入ります。",
  },
  {
    term: "正規化",
    kana: "せいきか",
    aliases: ["正規化"],
    body: "同じ情報を複数のテーブルに重複させず、意味のまとまりごとに分けて持つ設計です。更新は楽になりますが、取得時に複数テーブルの結合が必要になることがあります。",
  },
  {
    term: "結合",
    kana: "けつごう",
    aliases: ["結合", "JOIN"],
    body: "複数のテーブルを、共通のカラムで紐付けて 1 つの結果にまとめる SQL の操作です。SQL では JOIN と書きます。",
  },
  {
    term: "LEFT JOIN",
    aliases: ["LEFT JOIN", "左外部結合"],
    body: "結合先に一致するレコードが無くても、結合元のレコードを残す JOIN です（結合先のカラムは `NULL` になります）。ただの `JOIN`（内部結合）は、両方に一致するレコードが無いと消えます。`LEFT JOIN` したカラムに `WHERE` や `LIKE` の条件を足すと、そのカラムが `NULL` のレコードは条件に一致せず、一覧から消えることがあります。",
  },
  {
    term: "インデックス",
    aliases: ["インデックス"],
    body: "検索を速くするための DB の索引。無いとフルスキャンになりやすいです。",
  },
  {
    term: "フルスキャン",
    aliases: ["フルスキャン", "全件スキャン"],
    body: "テーブルを先頭から全部読む実行の仕方です。インデックスが無いとこうなりやすいです。",
  },
  {
    term: "EXPLAIN",
    aliases: ["EXPLAIN"],
    body: "SQL の実行計画を見るコマンドです。MySQL では type が ALL だと、フルスキャンであることが多いです。rows は実測ではなく、オプティマイザの推定です。",
  },
  {
    term: "実行計画",
    kana: "じっこうけいかく",
    aliases: ["実行計画"],
    body: "DB が SQL をどう実行するかの手順です。どのテーブルをどう読むか、インデックスを使うかを含みます。MySQL では EXPLAIN で見ます。",
  },
  {
    term: "オプティマイザ",
    aliases: ["オプティマイザ"],
    body: "SQL の実行計画を決める DB の処理です。どのインデックスを使うか、テーブルをどう読むかを選びます。",
  },
  {
    term: "コネクションプール",
    aliases: ["コネクションプール", "接続プール"],
    body: "DB 接続を使い回す仕組み。枯渇すると待ちやタイムアウトが起きます。",
  },
  {
    term: "SSL / TLS",
    aliases: ["SSL", "TLS"],
    body: "HTTP など、上位のプロトコルを暗号化する通信プロトコルです。SSL は古い呼び名で、現在の規格は TLS ですが、SSL という呼び方も現場でよく使われます。",
  },
  {
    term: "SSL 終端",
    aliases: ["SSL終端", "SSL 終端", "SSLオフロード", "SSL オフロード"],
    body: "暗号化された通信を復号する場所のことです。ロードバランサや CDN、手前の HTTP サーバなど、アプリより前のレイヤで行われることが多く、その場合はアプリのログに証明書エラーが出ません。「SSL オフロード」も同じ意味で使われます。",
  },
  {
    term: "証明書",
    kana: "しょうめいしょ",
    aliases: ["証明書"],
    body: "SSL / TLS で使う、サーバの身元を保証するファイルです。期限切れや設定ミスがあると、ブラウザと SSL 終端のあいだの接続でエラーになり、リクエストはアプリまで届きません。",
  },
  {
    term: "NAT",
    aliases: ["NAT"],
    body: "複数の端末が、外向きには 1 つ（または少数）の IP アドレスに見えるよう変換する仕組みです。社内ネットワークやルータでよく使われます。`access.log` の接続元 IP に、利用者本人ではなくこの NAT のアドレスが残ることがあります。",
  },
  {
    term: "リバースプロキシ",
    aliases: ["リバースプロキシ"],
    body: "利用者の手前で受け、後ろのアプリへ中継するサーバ。ブラウザとの HTTPS をここで解き、パスの振り分けもここで決まることが多いです。",
  },
  {
    term: "ロードバランサ",
    aliases: ["ロードバランサ", "LB"],
    body: "複数サーバへリクエストを振り分ける装置。ログが別インスタンスに出ることがあります。",
  },
  {
    term: "CDN",
    aliases: ["CDN"],
    body: "Content Delivery Network。静的ファイルをキャッシュして近くから配る仕組み。SSL 終端やキャッシュの都合で、ブラウザのリクエストが届く先がアプリ本体とずれることがあります。",
  },
  {
    term: "WAF",
    aliases: ["WAF"],
    body: "Web Application Firewall。HTTP リクエストを検査し、攻撃と判定したものを遮断する装置。ブロックされたリクエストはアプリまで届かないことが多いです。",
  },
  {
    term: "ファイアウォール",
    aliases: ["ファイアウォール", "FW"],
    body: "通信の許可・拒否を制御する壁。接続タイムアウトの原因になることがあります。",
  },
  {
    term: "セキュリティグループ",
    aliases: ["セキュリティグループ"],
    body: "クラウド（AWS など）でインスタンスやサービスに設定する、仮想的な通信制御です。許可した通信だけを通すのが基本で、オンプレの FW やルータの ACL と役割は近いですが、対象やかけ方が違います。",
  },
  {
    term: "ポリシーベースルーティング",
    aliases: ["ポリシーベースルーティング", "PBR"],
    body: "宛先だけでなく、プロトコルやポートなどの条件で通す道を変える経路制御です。ICMP と TCP で道が分かれることがあります。",
  },
  {
    term: "DNS",
    aliases: ["DNS"],
    body: "名前（ホスト名）を IP アドレスに変換する（名前解決する）プロトコルです。",
  },
  {
    term: "名前解決",
    kana: "なまえかいけつ",
    aliases: ["名前解決"],
    body: "ホスト名を IP アドレスに変換すること。多くの環境では DNS が担当します。名前解決に失敗すると、そのホストへの通信は始まりません。",
  },
  {
    term: "TCP/IP",
    aliases: ["TCP/IP", "TCP"],
    body: "インターネットでデータを届けるプロトコルの組み合わせです。IP がホストまで、TCP がポートまで届ける役割を持ちます。HTTP はその上で動きます。",
  },
  {
    term: "ICMP",
    aliases: ["ICMP"],
    body: "ホストの到達確認や、届かないときの通知に使うプロトコルです。ping や Windows の tracert でよく使います。HTTP とは別です。",
  },
  {
    term: "UDP",
    aliases: ["UDP"],
    body: "事前の接続を張らずにデータを送るプロトコルです。TCP のように届いたかの確認を待ちません。",
  },
  {
    term: "ping",
    aliases: ["ping"],
    body: "ICMP で相手ホストが応答するかを見るコマンド。名前解決やホスト到達の手がかりになります。ping が通らなくても HTTP は通ることもあります。",
  },
  {
    term: "traceroute",
    aliases: ["traceroute", "tracert", "tracepath"],
    body: "パケットが途中のどの機器を通るかを見るコマンド。ICMP、UDP、TCP などプロトコルを選べることがあります。プロトコルやポートが違うと、見える経路も変わることがあります。",
  },
  {
    term: "curl",
    aliases: ["curl"],
    body: "コマンドから HTTP リクエストを送るツール。ステータスコードとヘッダを確認できます。Windows 10 以降にも入っていることが多いです。",
  },
  {
    term: "SSH",
    aliases: ["SSH"],
    body: "通信を暗号化し、ネットワーク越しにサーバのターミナルを安全に操作するプロトコルです。GUI の無いサーバでは、SSH でログインしてコマンドを打って調べます。",
  },
  {
    term: "tail",
    aliases: ["tail"],
    body: "ファイルの末尾を表示するコマンドです。`tail -n 20 ファイル名` で末尾の 20 行を表示し、`tail -f ファイル名` で追記された行を表示し続けます。",
  },
  {
    term: "パイプ",
    aliases: ["パイプ"],
    body: "シェルで、左側のコマンドの標準出力を右側のコマンドに入力として渡す仕組みです。コマンドの間に `|` を書き、複数のコマンドを組み合わせて使います。",
  },
  {
    term: "grep",
    aliases: ["grep"],
    body: "指定した文字列を含む行だけを取り出すコマンドです。`grep 文字列 ファイル名` のように使い、大きなログファイルから必要な行だけを絞り込めます。",
  },
  {
    term: "パーミッション",
    aliases: ["パーミッション", "アクセス権限"],
    body: "ファイルやディレクトリに対する、読み取り・書き込み・実行の権限です。`ls -l` の先頭の `-rwxr-xr-x` のような文字列で見えます。所有者・グループ・それ以外で別々に設定されます。",
  },
  {
    term: "SELinux",
    aliases: ["SELinux"],
    body: "Linux のセキュリティ機能の 1 つです。`ls -l` で見える通常のパーミッションとは別の仕組みで、ファイルやプロセスにセキュリティコンテキストというラベルを付けて制御します。RHEL 系でよく有効です。通常のパーミッションが正しくても、SELinux で拒否されることがあります。",
  },
  {
    term: "プロセス",
    aliases: ["プロセス"],
    body: "実行中のプログラムの単位です。Java アプリなら、起動すると 1 つの Java プロセスとして動きます。`ps` コマンドで、起動しているプロセスの一覧を見られます。",
  },
  {
    term: "システムコール",
    aliases: ["システムコール", "syscall"],
    body: "ファイルを開く、ネットワークにつなぐなど、プロセスが OS に依頼する処理です。",
  },
  {
    term: "kill",
    aliases: ["kill", "SIGTERM", "SIGKILL"],
    body: "プロセスへシグナルを送るコマンドです。`kill -TERM PID`（既定）は正常終了を促し、後始末の猶予があります。`kill -9`（`SIGKILL`）は後始末なしの強制終了です。Java プロセスに `kill -3` を送ると、終了させずにスレッドダンプだけを書き出します。",
  },
  {
    term: "systemd",
    aliases: ["systemd"],
    body: "多くの Linux ディストリビューションで使われる、サービスの起動・停止を管理する仕組みです。`nginx` や `tomcat9` のようなサービスをユニットという単位で管理し、`systemctl` コマンドで操作します。",
  },
  {
    term: "ヒープ",
    aliases: ["ヒープ", "Java ヒープ", "heap"],
    body: "Java がオブジェクトを置くメモリ領域です。起動時に `-Xmx` などで上限を設定します。ここが足りなくなると `OutOfMemoryError` になることがあります。",
  },
  {
    term: "Metaspace",
    aliases: ["Metaspace", "メタスペース"],
    body: "JVM が読み込んだクラスの情報を置くメモリ領域です。ヒープとは別で、`-Xmx` では大きさが変わりません。既定では上限が無く、`-XX:MaxMetaspaceSize` で上限を指定できます。足りなくなると `OutOfMemoryError: Metaspace` になります。",
  },
  {
    term: "ヒープダンプ",
    aliases: ["ヒープダンプ", "heap dump"],
    body: "ある時点のヒープの中身を、ファイルに書き出したものです。拡張子は `.hprof` が多く、Eclipse Memory Analyzer（MAT）や VisualVM で開くと、どのオブジェクトがメモリを占めているかを調べられます。書き出す間、アプリの処理が止まることがあります。",
  },
  {
    term: "ガベージコレクション",
    aliases: ["ガベージコレクション", "GC", "Full GC"],
    body: "もう使われなくなったオブジェクトを、JVM が自動でヒープから回収する仕組みです。回収中は処理が一時的に止まることがあります。`Full GC` はヒープ全体を対象にした回収で、時間がかかりやすいです。",
  },
  {
    term: "OutOfMemoryError",
    aliases: ["OutOfMemoryError", "OOM"],
    body: "JVM がメモリを確保できなくなったときに投げられる `Error`（`Exception` ではありません）です。`Java heap space` はヒープ不足、`Metaspace` はクラス情報の領域不足など、メッセージによって疑う場所が変わります。",
  },
  {
    term: "CPU",
    aliases: ["CPU"],
    body: "プログラムの命令を実行し、計算や判断を行う装置です。CPU 使用率は、一定の時間のうち、CPU が処理に使われた割合を表します。",
  },
  {
    term: "16 進数",
    kana: "じゅうろくしんすう",
    aliases: ["16 進数", "16 進"],
    body: "0〜9 と a〜f の 16 種類の数字で数を表す方法です。10 進数の 10 は a、16 は 10、54 は 36 になります。`0x36` のように、先頭の `0x` で 16 進数だと示す書き方があります。",
  },
  {
    term: "jstack",
    aliases: ["jstack"],
    body: "実行中の Java プロセスからスレッドダンプを取る、JDK 付属のコマンドです。`jstack PID` で、各スレッドの状態とスタックを表示します。`-l` を付けると、ReentrantLock などのロックを誰が持っているかという情報も表示します。",
  },
  {
    term: "jcmd",
    aliases: ["jcmd"],
    body: "実行中の JVM に診断用の命令を送る、JDK 付属のコマンドです。`jcmd PID Thread.print` でスレッドダンプを表示できます。使える命令は、`jcmd PID help` で確認できます。",
  },
  {
    term: "top -H",
    aliases: ["top -H"],
    body: "Linux の top コマンドで、プロセス単位ではなくスレッド単位の CPU 使用率などを表示する指定です。`top -H -p PID` で、対象のプロセスに絞れます。",
  },
  {
    term: "ps -L",
    aliases: ["ps -L"],
    body: "Linux の ps コマンドで、プロセス内のスレッドも表示する指定です。`ps -L -p PID` で対象のプロセスに絞り、`-o` で表示する項目を選べます。",
  },
  {
    term: "elapsed=",
    aliases: ["elapsed="],
    body: "OpenJDK 系のスレッドダンプの見出しで、そのスレッドが作られてからの経過時間を表す項目です。同じスレッドが複数のリクエストを処理するため、個々のリクエストの処理時間を表すものではありません。",
  },
  {
    term: "nid=",
    aliases: ["nid="],
    body: "OpenJDK 系のスレッドダンプの見出しで、OS が付けたスレッドの ID を表す項目です。JDK 17 の Linux 版では、`nid=0x36` のように 16 進数で表示されます。JDK 18 以降では、同じ ID が `nid=54` のように 10 進数で表示されます。",
  },
  {
    term: "tid=",
    aliases: ["tid="],
    body: "OpenJDK 系のスレッドダンプの見出しで、JVM 内部のスレッドのデータのアドレスを表す項目です。OS が付けたスレッドの ID とは異なります。",
  },
  {
    term: "RUNNABLE",
    aliases: ["RUNNABLE"],
    body: "Java のスレッドの状態の 1 つです。JVM 上で実行中の状態ですが、OS の資源やネットワークの応答を待っている場合も含まれます。この状態だけで、CPU を使い続けているとは判断できません。",
  },
  {
    term: "BLOCKED",
    aliases: ["BLOCKED"],
    body: "Java のスレッドが、synchronized の処理に入るためのロックの解放を待っている状態です。通信や DB の応答を待つ状態とは区別されます。",
  },
  {
    term: "WAITING",
    aliases: ["WAITING"],
    body: "Java のスレッドが、待つ時間の上限を指定せず、ほかのスレッドの動作を待っている状態です。通知やロックの解放を待つ場合などがあり、何を待っているかはスタックの行と合わせて読みます。",
  },
  {
    term: "TIMED_WAITING",
    aliases: ["TIMED_WAITING"],
    body: "Java のスレッドが、待つ時間の上限を指定して待っている状態です。Thread.sleep による待機や、時間の上限を付けたロック待ちなどが含まれます。",
  },
  {
    term: "parking",
    aliases: ["parking"],
    body: "Java のスレッドが、LockSupport.park などの仕組みで実行を休止していることを示す表記です。ロックの解放や、キューに仕事が入るのを待つ場合などに現れます。これだけでは、何を待っているかは分かりません。",
  },
  {
    term: "on object monitor",
    aliases: ["on object monitor"],
    body: "Java のスレッドの待ちが synchronized のロック（モニタ）に関わることを示す表記です。BLOCKED なら、ロックを取るために待っています。WAITING と TIMED_WAITING なら、Object.wait() でほかのスレッドからの通知を待っていて、その間ロックは手放しています。",
  },
  {
    term: "synchronized",
    aliases: ["synchronized"],
    body: "Java で、同じロックを使う処理を複数のスレッドが同時に実行しないようにするキーワードです。処理に入るときにロックを取り、抜けるときに解放します。",
  },
  {
    term: "ReentrantLock",
    aliases: ["ReentrantLock"],
    body: "Java で、ロックの取得と解放を明示的に行うためのクラスです。同じロックを使う処理の同時実行を防ぎます。ロックを取ったスレッド自身は、同じロックを重ねて取得できます。",
  },
  {
    term: "Locked ownable synchronizers",
    aliases: ["Locked ownable synchronizers"],
    body: "OpenJDK 系のスレッドダンプで、そのスレッドが持つ ReentrantLock などのロックを列挙する欄です。synchronized で持っているロックは、この欄とは別にスタックの途中に表示されます。",
  },
  {
    term: "スレッドダンプ",
    aliases: ["スレッドダンプ", "thread dump"],
    body: "ある瞬間に、動いている各スレッドが何をしているかを書き出した記録です。`jstack` などで取得します。処理が返ってこないときに、どこで止まっているかを確認する手がかりになります。CPU を使い続けているスレッドを探すときにも使います。",
  },
  {
    term: "sudo",
    aliases: ["sudo"],
    body: "コマンドを別のユーザの権限で実行する仕組みです。`sudo -u ユーザ名 コマンド` で、そのユーザとして実行できます。自分に sudo の権限があることと、アプリの実行ユーザに権限があることは別です。",
  },
  {
    term: "systemctl",
    aliases: ["systemctl"],
    body: "Linux でサービス（nginx や Tomcat など）を起動・停止・状態確認するコマンドです。`systemctl status サービス名` で、動いているか（`active (running)`）、止まっているか（`inactive` / `failed`）を確認できます。サービス名は環境によって違い、間違っていると `could not be found` のように出ます。",
  },
  {
    term: "journalctl",
    aliases: ["journalctl"],
    body: "systemd が管理するサービスのログをまとめて見るコマンドです。`journalctl -u tomcat9 --since \"10 min ago\"` のように、ユニット名と期間を指定して絞り込めます。",
  },
  {
    term: "lsof",
    aliases: ["lsof"],
    body: "開いているファイルを一覧するコマンドです。`lsof -i :ポート番号` でそのポートを使っているプロセス、`lsof ファイル名` でそのファイルを開いているプロセスが分かります。",
  },
  {
    term: "ss",
    aliases: ["ss"],
    body: "ネットワークの接続やポートの待ち受け状況を見るコマンドです。`ss -ltnp` で、待ち受けているポートと、そのプロセスの一覧が出ます。`lsof` が入っていない環境でも使えることが多いです。",
  },
  {
    term: "netstat",
    aliases: ["netstat"],
    body: "接続や待ち受けポートの一覧を見る、`ss` より古いコマンドです。`netstat -tnlp`（Linux）のように使います。多くの環境で今も使えますが、無ければ `ss` を使いましょう。",
  },
  {
    term: "tcpdump",
    aliases: ["tcpdump"],
    body: "実際に流れているパケットをキャプチャするコマンドです。`tcpdump -i any port 8080` のように、ネットワークインタフェースや条件を指定します（`-i any` は、すべてのネットワークインタフェースが対象）。root 権限が要ることが多いです。通信の中身やタイミングまで分かりますが、暗号化された HTTPS の本文までは読めません。",
  },
  {
    term: "strace",
    aliases: ["strace"],
    body: "プロセスが呼んでいるシステムコールを追跡する Linux のコマンドです。`strace -f -p PID` で、実行中のプロセスに付けます。root 権限が要ることが多く、`strace` を付けているあいだはプロセスが遅くなります。どのファイルを開こうとしているか、どのホストやポートへつなごうとしているかを確認するのに使います。",
  },
  {
    term: "ENOENT",
    aliases: ["ENOENT"],
    body: "指定したパスに、ファイルやディレクトリが無いときに OS が返すエラーです。",
  },
  {
    term: "ECONNREFUSED",
    aliases: ["ECONNREFUSED"],
    body: "相手のホストまでは届いたが、そのポートで待ち受けが無いときに OS が返すエラーです。",
  },
  {
    term: "iptables",
    aliases: ["iptables", "firewalld", "firewall-cmd"],
    body: "Linux のファイアウォール機能です。`iptables`（`iptables -L -n -v`）や、RHEL 系で多い `firewalld`（`firewall-cmd --list-all`）で、現在のルールを確認できます。",
  },
  {
    term: "ip route",
    aliases: ["ip route", "ルーティングテーブル"],
    body: "宛先ごとに、どのゲートウェイ・ネットワークインタフェースへ送るかを決める表です。`ip route` や、より古い `route -n` で見られます。意図しない経路になっていると、疎通確認の結果もおかしくなります。",
  },
  {
    term: "nc",
    aliases: ["nc", "netcat", "telnet"],
    body: "指定したホスト・ポートへ TCP で接続を試すコマンドです。`nc -zv ホスト名 ポート番号` で、そのポートが開いているかだけを手早く確認できます。`telnet` でも同じ確認ができます。",
  },
  {
    term: "nslookup",
    aliases: ["nslookup", "dig"],
    body: "指定したホスト名が、どの IP アドレスに解決されるかを調べるコマンドです。`dig ホスト名` でも同じ確認ができます。名前解決できない、想定と違う IP が返るといった DNS まわりの切り分けに使います。",
  },
  {
    term: "ミドルウェア",
    aliases: ["ミドルウェア"],
    body: "アプリと OS の間で動く、共通の土台になるソフトウェアです。DB、メッセージキュー、外部の Tomcat や HTTP サーバなどが含まれます。アプリのコードに問題が無くても、ミドルウェア自体が停止していたり、処理が詰まっていたりすると、同じような症状になります。",
  },
  {
    term: "access.log",
    aliases: ["access.log", "access_log", "アクセスログ"],
    body: "HTTP サーバが受けたリクエストの記録。URL、ステータスコード、時刻が並びます。静的ファイルの 404 もここに残ることが多いです。",
  },
  {
    term: "error.log",
    aliases: ["error.log", "error_log"],
    body: "HTTP サーバ側のエラー記録。設定ミス、後ろのアプリへの接続失敗、SSL の問題など。",
  },
  {
    term: "ブレークポイント",
    aliases: ["ブレークポイント"],
    body: "デバッガで実行を止める印。止まらないときは、処理がその行まで来ていないことが多いです。別の分岐に進んだ、別のサーバ（インスタンス）が処理した、実行中のコードとソースが違う、といった場合もあります。",
  },
  {
    term: "静的ファイル",
    kana: "せいてきファイル",
    aliases: ["静的ファイル"],
    body: "CSS / JS / 画像など、サーバが組み立てないファイルです。",
  },
  {
    term: "テンプレート",
    aliases: ["テンプレート"],
    body: "HTML の雛形。サーバがデータを流し込んで画面を作ります。",
  },
  {
    term: "JSON",
    aliases: ["JSON"],
    body: "名前と値のペアを波括弧で書いたデータ形式です。例: {\"status\":\"APPROVED\"}。Network タブの Response や Request Payload に載ります。HTML と違い、そのままでは見た目のある画面にはなりません。",
  },
  {
    term: "Jackson",
    aliases: ["Jackson"],
    body: "Java のオブジェクトと JSON を相互に変換するライブラリです。Spring Boot に標準で組み込まれています。フィールド名と JSON のキー名を対応づけて変換します。",
  },
  {
    term: "Web API",
    aliases: ["Web API", "WebAPI"],
    body: "データを HTTP で提供する窓口。本文は JSON が多く、ブラウザの画面、モバイルアプリ、ほかのサーバなどから使われます。",
  },
  {
    term: "Webhook",
    aliases: ["Webhook", "webhook"],
    body: "何かが起きたタイミングで、登録しておいた URL へアプリ側から自動で HTTP リクエストを送る仕組みです。Slack への通知などに使われます。呼び出し先の応答が遅いと、呼び出し元の処理もその分待たされます。",
  },
  {
    term: "Slack",
    aliases: ["Slack"],
    body: "社内のチャットツールのひとつです。Incoming Webhook という仕組みを使うと、登録した URL へ決まった形式（JSON）でリクエストを送るだけで、指定したチャンネルに通知を投稿できます。",
  },
  {
    term: "Content-Type",
    aliases: ["Content-Type"],
    body: "本文の種類を示すヘッダ。`text/html` は画面、`application/json` は API のデータ、`application/x-www-form-urlencoded` は HTML のフォームから送った値です。",
  },
  {
    term: "URL エンコード",
    aliases: ["URL エンコード", "パーセントエンコーディング"],
    body: "URL やフォームの本文に入れられない文字を、`%` と 16 進数の並びに置き換えることです。UTF-8 なら「交」は `%E4%BA%A4` になります。フォームの本文では、空白が `+` になることがあります。",
  },
  {
    term: "正規表現",
    kana: "せいきひょうげん",
    aliases: ["正規表現"],
    body: "文字列を探すときに、どんな文字がどう並んでいるかという条件を、決まった書き方で表したものです。例えば `.` は任意の 1 文字、`|` は「または」を表します。この書き方は、言語やツールによって少しずつ違います。Java と JavaScript ではほぼ同じですが、ツールによっては同じ書き方でも結果が変わることがあります。",
  },
  {
    term: "エスケープ",
    aliases: ["エスケープ", "escape"],
    body: "特別な意味を持つ記号を、ただの文字として扱わせるために書き換えることです。正規表現では、記号の前に `\\` を付けます（`\\.` はドットそのもの）。HTML では、`<` を `&lt;` のように書き換えます。",
  },
  {
    term: "Ajax",
    aliases: ["Ajax"],
    body: "Asynchronous JavaScript and XML。ページ全体を読み直さず、JavaScript から HTTP 通信する方法です。名前に XML とありますが、JSON も扱えます。",
  },
  {
    term: "fetch",
    aliases: ["fetch"],
    body: "ブラウザの JavaScript から HTTP 通信するための API です。XMLHttpRequest より新しい書き方としてよく使われます。Network タブでは、XMLHttpRequest とまとめて Fetch/XHR に表示されます。",
  },
  {
    term: "XMLHttpRequest",
    aliases: ["XMLHttpRequest", "XHR"],
    body: "ブラウザの JavaScript から HTTP 通信するための API です。XHR は XMLHttpRequest の略です。名前に XML とありますが、JSON も扱えます。Network タブでは、fetch とまとめて Fetch/XHR に表示されます。",
  },
  {
    term: "Fetch/XHR",
    aliases: ["Fetch/XHR"],
    body: "ブラウザ開発者ツールの Network タブにある絞り込み項目。fetch または XMLHttpRequest で始まった通信だけを表示します。対象の通信を選ぶと、送信先、ステータスコード、応答の本文などを確認できます。",
  },
  {
    term: "SPA",
    aliases: ["SPA", "シングルページアプリケーション"],
    body: "Single Page Application。ページ全体の読み直しを減らし、JavaScript で画面を切り替えるアプリの形です。Web API の JSON を使う構成が多く、React などで作れます。",
  },
  {
    term: "React",
    aliases: ["React"],
    body: "ブラウザで画面を組むための JavaScript のライブラリです。Web API から受け取った JSON を一覧などにすることが多いです。",
  },
  {
    term: "React の state",
    aliases: ["React の state"],
    body: "React が画面の表示に使う、変化する値です。useState で作った state を更新すると、React がその値に合わせて画面を描画し直します。",
  },
  {
    term: "PRG",
    aliases: ["PRG"],
    body: "Post/Redirect/Get。POST のあとリダイレクトし、再読込で二重送信しにくくする型です。",
  },
  {
    term: "WAR",
    aliases: ["war", "WAR"],
    body: "Java Web アプリの配布形式。外部の Tomcat などに載せるときに使います。",
  },
  {
    term: "jar",
    aliases: ["jar", "JAR"],
    body: "Java のクラスファイルや設定ファイルなどを、1 つにまとめたファイルです。ライブラリの配布に使われ、Maven や Gradle が依存関係として取り込みます。Spring Boot では、アプリ全体を 1 つの jar にまとめ、`java -jar` で起動することが多いです。",
  },
  {
    term: "HTTP サーバ",
    aliases: ["HTTP サーバ", "HTTPサーバ"],
    body: "ブラウザの手前でリクエストを受けるサーバ。Apache や nginx。静的ファイルの配信や後ろへの中継を担うことが多く、`access.log` と `error.log` を持ちます。",
  },
  {
    term: "Apache",
    aliases: ["Apache", "httpd"],
    body: "HTTP サーバのひとつです。Tomcat とは別物です。",
  },
  {
    term: "AJP",
    aliases: ["AJP"],
    body: "Apache JServ Protocol。手前の HTTP サーバ（Apache など）から Tomcat へ、リクエストを中継するための通信方式です。Tomcat では、ポート 8009 で受ける設定が多いです。",
  },
  {
    term: "nginx",
    aliases: ["nginx", "Nginx"],
    body: "HTTP サーバのひとつです。リバースプロキシや静的ファイルの配信でよく使います。",
  },
  {
    term: "サーブレットコンテナ",
    aliases: ["サーブレットコンテナ"],
    body: "Java の画面や API を動かす実行基盤です。Tomcat や Jetty。Controller が動く場所です。いわゆる Docker などのコンテナとは別物です。",
  },
  {
    term: "Tomcat",
    aliases: ["Tomcat"],
    body: "Java の Web アプリを動かすサーバ（サーブレットコンテナ）です。",
  },
  {
    term: "Jetty",
    aliases: ["Jetty"],
    body: "サーブレットコンテナのひとつです。Spring Boot の内蔵サーバとして使うこともあります。",
  },
  {
    term: "内蔵サーバ",
    kana: "ないぞうサーバ",
    aliases: ["内蔵サーバ", "内蔵 Tomcat", "embedded"],
    body: "Spring Boot が jar の中で起動する Tomcat や Jetty です。別プロセスの Tomcat は不要です。",
  },
  {
    term: "catalina.out",
    aliases: ["catalina.out"],
    body: "Tomcat の標準出力を書き出すログファイルです。外部 Tomcat に載せているとき、アプリのログがここに出ることがあります。",
  },
  {
    term: "JDK",
    aliases: ["JDK"],
    body: "Java の開発・実行環境。バージョンが違うと起動できないことがあります。",
  },
  {
    term: "JVM",
    aliases: ["JVM"],
    body: "Java Virtual Machine（Java 仮想マシン）の略です。Java のソースをコンパイルしてできるバイトコードを実行します。メモリの管理やガベージコレクションも担います。",
  },
  {
    term: "JRE",
    aliases: ["JRE"],
    body: "Java Runtime Environment の略で、Java アプリを実行するための環境です。JVM と標準ライブラリなどを含みます。JDK に含まれるコンパイラや診断用のコマンドは、JRE だけの環境には含まれません。",
  },
  {
    term: "AP サーバ",
    aliases: ["AP サーバ", "APサーバ"],
    body: "アプリケーションサーバ。アプリを動かす実行基盤です。",
  },
  {
    term: "logback",
    aliases: ["logback", "logback-spring.xml", "logback.xml"],
    body: "Java でよく使うログ出力のライブラリです。出力先は `logback-spring.xml` や `logback.xml` に書くことが多いです。`logback-spring.xml` は Spring Boot 用です。",
  },
  {
    term: "MDC",
    aliases: ["MDC"],
    body: "ログの各行に userId やセッション ID を載せる仕組み。アプリがセットし、パターンに %X があるときだけ出ます。",
  },
  {
    term: "スレッド",
    aliases: ["スレッド名", "スレッド"],
    body: "プロセスの中で処理を進める単位です。1 つのプロセスに複数のスレッドが動くことがあります。スレッドごとに実行位置やローカル変数は分かれますが、オブジェクトを共有することがあります。スレッド名は、そのスレッドを識別するための名前です。",
  },
  {
    term: "CPU 時間",
    aliases: ["CPU 時間", "CPU時間", "cpu="],
    body: "プロセスやスレッドが、CPU を使って実際に処理を実行した時間です。通信の応答やロックを待ち、処理を実行していない時間は含みません。そのため、処理の開始から終了までにかかった時間とは異なります。",
  },
  {
    term: "ソケット",
    aliases: ["ソケット"],
    body: "プログラムがデータを送受信するために使う、通信の端点です。TCP 通信では、IP アドレスとポート番号で相手を指定して接続します。ソケットから読み込む処理は、相手からデータが届くまで待つことがあります。",
  },
  {
    term: "スレッドセーフ",
    aliases: ["スレッドセーフ", "thread-safe"],
    body: "複数のスレッドから同時に使われても、処理の順序によってデータの整合性や処理の正しさが失われない性質です。共有する値を書き換えない設計や、読み書きする範囲を同期する方法などで実現します。",
  },
  {
    term: "非同期処理",
    aliases: ["非同期処理", "非同期"],
    body: "ある処理の完了を待たずに、次の処理へ進む書き方です。待っていた処理の結果は、終わったあとで受け取ります。別のスレッドに処理を任せる方法のほか、1 つのスレッドのまま、通信やファイル読み込みの完了を待つあいだに別の処理を進める方法もあります。後者は JavaScript のイベントループなどで使われます。",
  },
  {
    term: "フィールド",
    aliases: ["フィールド"],
    body: "Java で、クラスに宣言する変数です。インスタンスのフィールドは、そのインスタンスが持つ値です。同じインスタンスを複数のスレッドが使うと、その値も共有します。`static` フィールドはクラスに属し、インスタンスごとには分かれません。",
  },
  {
    term: "ローカル変数",
    aliases: ["ローカル変数"],
    body: "Java メソッドやブロックの中で宣言する変数です。Java メソッドの呼び出しごとに分かれ、変数そのものは他の呼び出しと共有しません。ただし、変数が参照するオブジェクトは、他のスレッドと共有している場合があります。",
  },
  {
    term: "volatile",
    aliases: ["volatile"],
    body: "Java のフィールドに付ける修飾子です。あるスレッドが書いた値を、他のスレッドが読み取れるようにする保証があります。値をスレッドごとに分けたり、代入から読み取りまでの間に他のスレッドが書き換えることを防いだりする指定ではありません。",
  },
  {
    term: "ThreadLocal",
    aliases: ["ThreadLocal"],
    body: "スレッドごとに値を持つ入れ物。フィルタでセットし、後段で読む使い方があります。",
  },
  {
    term: "Optional",
    aliases: ["Optional"],
    body: "値が無いかもしれないことを表す入れ物。中身が空なら get で例外になります。",
  },
  {
    term: "Struts",
    aliases: ["Struts"],
    body: "Spring 以前からある Java の Web フレームワークです。",
  },
  {
    term: "SameSite",
    aliases: ["SameSite"],
    body: "Cookie のクロスサイト送信を制限する属性です。緩い設定では CSRF のリスクが上がることがあり、厳しい設定では外部サイト経由の遷移などに影響することがあります。",
  },
  {
    term: "参照検索",
    kana: "さんしょうけんさく",
    aliases: ["参照検索", "使用箇所の検索", "ワークスペース内の参照", "Find Usages", "References", "Find References"],
    body: "IDE の機能。その Java メソッドや型がどこから呼ばれているかを一覧します。日本語化した IntelliJ では「使用箇所の検索」、Eclipse では「ワークスペース内の参照」という名前です。",
  },
  {
    term: "定義へジャンプ",
    kana: "ていぎへジャンプ",
    aliases: ["定義へジャンプ", "宣言または使用箇所に移動", "宣言を開く", "宣言へジャンプ", "Go to Declaration", "Open Declaration"],
    body: "IDE の機能。呼び出している Java メソッドの名前から、その宣言（呼ばれている側）を開きます。日本語化した IntelliJ では「宣言または使用箇所に移動」、Eclipse では「宣言を開く」という名前です。",
  },
  {
    term: "呼び出し階層",
    kana: "よびだしかいそう",
    aliases: ["呼び出し階層", "呼び出し階層を開く", "Call Hierarchy"],
    body: "IDE の機能。今の Java メソッドを起点に、呼び出し元と呼び出し先を階層（ツリー）で出します。日本語化した IntelliJ では「呼び出し階層」、Eclipse では「呼び出し階層を開く」です。1 段だけなら参照検索と定義へジャンプで十分です。",
  },
  {
    term: "実装へジャンプ",
    kana: "じっそうへジャンプ",
    aliases: ["実装へジャンプ", "実装に移動", "実装を開く", "Go to Implementation"],
    body: "IDE の機能。インタフェースの宣言から、実体のクラスを開きます。日本語化した IntelliJ では「実装に移動」、Eclipse では「実装を開く」という名前です。MyBatis の Mapper は Java の実装クラスが無いことが多いです。",
  },
  {
    term: "リポジトリ",
    aliases: ["リポジトリ"],
    body: "ソースコードと、その変更履歴を保存する場所です。Git や SVN で管理します。Spring の Repository（DB アクセス層）とは別物です。",
  },
  {
    term: "Git",
    aliases: ["Git"],
    body: "分散型のバージョン管理システムです。ファイルの変更履歴を、ひとまとまりの単位（commit）ごとに記録します。GitHub や GitLab などでリポジトリを共有することが多いです。",
  },
  {
    term: "git blame",
    aliases: ["git blame"],
    body: "指定したファイルの各行を、最後に変更した人・日時とともに示すコマンドです。IDE にも同等の機能があります。行の意図を知る手がかりになりますが、整形やリファクタだけの変更が表示されることもあります。",
  },
  {
    term: "git bisect",
    aliases: ["git bisect"],
    body: "正常だった時点と異常な時点を指定すると、Git が残りのコミットを自動で二分探索し、原因のコミットを絞り込んでくれる機能です。あいだのコミット数が多くて 1 件ずつ確認できないときに使います。",
  },
  {
    term: "SVN",
    aliases: ["SVN", "Subversion"],
    body: "Apache Subversion。Git より古くからある、集中型のバージョン管理システムです。今も使っている現場があります。Git の commit にあたる単位を「リビジョン」と呼びます。",
  },
  {
    term: "リビジョン",
    aliases: ["リビジョン"],
    body: "SVN で、ある時点までの変更のまとまりを指す番号です。Git の commit にあたります。`svn log` や `svn blame` の結果に出ます。",
  },
  {
    term: "Network タブ",
    aliases: ["Network タブ", "Networkタブ", "Network"],
    body: "ブラウザ開発者ツールの画面。実際に飛んだ HTTP リクエストを見られます。見られるのは、開発者ツールを開いているウィンドウの通信です。別ウィンドウで送ったリクエストは、元のウィンドウには出ません。",
  },
  {
    term: "HAR",
    aliases: ["HAR"],
    body: "HTTP Archive の略。ブラウザが送ったリクエストと受け取ったレスポンスを、ヘッダや本文ごと保存するファイルの形式です。中身は JSON で、拡張子は `.har` です。開発者ツールの Network タブから書き出せます。別の PC の Network タブに読み込むと、書き出したときと同じ一覧を確認できます。",
  },
  {
    term: "Elements タブ",
    aliases: ["Elements タブ", "Elementsタブ", "Elements（要素）", "Elements"],
    body: "ブラウザ開発者ツールの画面。現在のページにある HTML 要素と、適用されている CSS を確認できます。サーバが返した後に JavaScript が書き換えた内容も反映されます。",
  },
  {
    term: "スキーム",
    aliases: ["スキーム", "scheme"],
    body: "URL の先頭にある、通信方式の種類。`mailto:` や `file:` などもありますが、Web アプリでは `http` か `https` がほとんどです。`https` は通信が暗号化されていることを表します。",
  },
  {
    term: "ホスト",
    aliases: ["ホスト名", "ホスト"],
    body: "URL のサーバ名の部分。どのサーバに届くかを表します。",
  },
  {
    term: "タイムアウト",
    aliases: ["タイムアウト"],
    body: "決められた時間を過ぎると、処理や接続を切ること。応答の無い接続を切る場合と、操作の無いセッションを切る場合があります。",
  },
  {
    term: "ロック",
    aliases: ["行ロック", "レコードロック", "ロック"],
    body: "同時に進めないよう、一時的に専有すること。待ちの原因になります。DB のレコードやテーブルのロックのほか、Java の `synchronized` などスレッドが持つロックもあります。",
  },
  {
    term: "分離レベル",
    kana: "ぶんりレベル",
    aliases: ["分離レベル", "アイソレーションレベル"],
    body: "同時に動いている複数のトランザクションが、お互いの変更をどこまで見えるようにするかという設定です。DB によって既定値は違います。上げるほど他のトランザクションの影響を受けにくくなりますが、待たされることも増えます。",
  },
  {
    term: "REPEATABLE READ",
    aliases: ["REPEATABLE READ"],
    body: "分離レベルの 1 つです。同じトランザクションの中で同じ SELECT を繰り返すと、他のトランザクションが確定した変更を挟んでも、同じ結果が読めます。ただし MySQL（InnoDB）では、`SELECT ... FOR UPDATE` のようなロックを取る読み取りや UPDATE は、最新の確定した値を読みます。MySQL（InnoDB）の既定の分離レベルです。",
  },
  {
    term: "楽観ロック",
    kana: "らっかんロック",
    aliases: ["楽観ロック", "楽観的ロック"],
    body: "読んでから更新するまでのあいだ、レコードをロックしない方法です。UPDATE の WHERE に、読んだときの状態やバージョン番号を条件として入れ、更新件数が 0 なら、他の処理が先に更新（または削除）したと判断します。",
  },
  {
    term: "悲観ロック",
    kana: "ひかんロック",
    aliases: ["悲観ロック", "悲観的ロック"],
    body: "`SELECT ... FOR UPDATE` などで、読む時点から実際にレコードをロックする方法です。あとから来たトランザクションは、先のトランザクションが確定するまで待たされます。",
  },
  {
    term: "デッドロック",
    aliases: ["デッドロック"],
    body: "複数の処理が、お互いが持つロックの解放を待ち合い、どちらも先に進めなくなることです。DB のレコードロックでも、Java のスレッドが持つロックでも起こります。ロックする順番をそろえると防げることが多いです。",
  },
  {
    term: "Java-level deadlock",
    aliases: ["Java-level deadlock"],
    body: "スレッドダンプの中で、Java のスレッド同士がロックを待ち合っているのを JVM が見つけたときに出る見出しです。「Found one Java-level deadlock」のように出て、その下に、どのスレッドがどのロックを待ち、そのロックをどのスレッドが持っているかが並びます。対象は `synchronized` などの Java のロックです。DB のレコードロックの待ち合いは、ここには出ません。",
  },
  {
    term: "モック",
    aliases: ["モック"],
    body: "外部サービスなどの代わりに用意する偽物。ローカルではメール送信しない、など。",
  },
  {
    term: "環境変数",
    kana: "かんきょうへんすう",
    aliases: ["環境変数"],
    body: "OS や起動元が渡す設定値。パスワードをファイルに書かないときに使います。",
  },
  {
    term: "javax / jakarta",
    aliases: ["jakarta", "javax"],
    body: "Java の標準 API のパッケージ名。Spring Boot 2 系は javax、3 系は jakarta です。",
  },
  {
    term: "URL",
    aliases: ["URL"],
    body: "資源の住所。ホスト、パス、クエリなどが並びます。",
  },
  {
    term: "オリジン",
    aliases: ["オリジン"],
    body: "Web で通信元を区別する単位。URL のスキーム（http または https）、ホスト、ポートの組み合わせです。どれか 1 つでも違えば、別のオリジンです。",
  },
  {
    term: "同一オリジンポリシー",
    kana: "どういつおりじんぽりしー",
    aliases: ["Same-Origin Policy", "同一オリジンポリシー"],
    body: "別のオリジンから返った応答を、ページの JavaScript に原則として読ませない、ブラウザの決まりです。開いたページが利用者のブラウザを使ってほかのサイトのデータを読み取ることを防ぎます。",
  },
  {
    term: "CORS",
    aliases: ["Cross-Origin Resource Sharing", "プリフライト", "CORS"],
    body: "Cross-Origin Resource Sharing。別のオリジンへ送ったリクエストの応答を、JavaScript が読んでよいかをブラウザが確かめる仕組みです。許可は、サーバが `Access-Control-Allow-Origin` などの応答ヘッダで示します。許可が無ければ、ブラウザは応答を JavaScript に渡しません。PUT や独自のヘッダを付けたリクエストなどでは、ブラウザは本来のリクエストの前に、OPTIONS メソッドで許可を問い合わせます（プリフライト）。",
  },
  {
    term: "リクエスト",
    aliases: ["リクエスト"],
    body: "ブラウザや API クライアントからサーバへ送る要求です。",
  },
  {
    term: "レスポンス",
    aliases: ["レスポンス"],
    body: "サーバから返る応答。ステータスコード、ヘッダ、本文がセットです。",
  },
  {
    term: "ブラウザ",
    aliases: ["ブラウザ"],
    body: "利用者が画面を見るソフト。Chrome など。開発者ツールの Network タブもここにあります。",
  },
  {
    term: "サーバ",
    aliases: ["サーバ"],
    body: "リクエストを受けて処理し、レスポンスを返す側です。",
  },
  {
    term: "フロントエンド",
    aliases: ["フロントエンド"],
    body: "ブラウザ側。画面を出し、操作を受けてリクエストを送ります。HTML / CSS / JS がここにあります。",
  },
  {
    term: "バックエンド",
    aliases: ["バックエンド"],
    body: "サーバ側。リクエストを受け、業務と DB を扱い、HTML や JSON を返します。Java の Controller 以降がここにあります。",
  },
  {
    term: "HTML",
    aliases: ["HTML"],
    body: "画面の骨組み。ブラウザがこれを描画します。タグに付けた `class` や `id`、`name` を、CSS や JavaScript、フォーム送信が目印として使います。",
  },
  {
    term: "CSS",
    aliases: ["CSS"],
    body: "HTML の見た目（色、余白、レイアウトなど）を指定するファイルです。",
  },
  {
    term: "JavaScript",
    aliases: ["JavaScript", "JS"],
    body: "ブラウザ上で動くプログラム。ボタンを押したときの確認ダイアログや画面の書き換え、fetch で Web API を呼ぶ処理などに使われます。",
  },
  {
    term: "Uncaught TypeError",
    aliases: ["Uncaught TypeError", "TypeError"],
    body: "JavaScript の例外の一種です。型が合わない操作（null のプロパティを読むなど）で出ます。Uncaught は、例外を catch しなかったことを表します。",
  },
  {
    term: "要素",
    kana: "ようそ",
    aliases: ["要素"],
    body: "同じ種類のものが集まっているときの、その 1 つ 1 つを指す言葉です。HTML では `<button>` や `<div>` のようなタグのまとまりを、配列やリストでは、その中の 1 件のデータを指します。",
  },
  {
    term: "required（HTML）",
    aliases: ["required"],
    body: "HTML のフォームで、その入力欄を必須にする属性です。対応する入力欄に付けると、ブラウザは値が無い状態での通常のフォーム送信を止めます。サーバ側の入力チェックや、API への直接送信を制限するものではありません。",
  },
  {
    term: "getElementById",
    aliases: ["getElementById"],
    body: "id 属性が一致する HTML 要素を返す JavaScript の関数です。見つからないと null です。",
  },
  {
    term: "querySelectorAll",
    aliases: ["querySelectorAll"],
    body: "条件に合う HTML 要素をすべて返す JavaScript の関数です。条件は CSS と同じ書き方で指定します。見つからないときは null ではなく、0 件で返ります。",
  },
  {
    term: "preventDefault",
    aliases: ["preventDefault"],
    body: "イベントのあとブラウザが本来する動きを止める関数です。フォームの submit なら、送信を止めます。",
  },
  {
    term: "defer",
    aliases: ["defer"],
    body: "`<script>` に付ける属性です。付けると、HTML を最後まで読み終えてから JavaScript を実行します。`src` で外部ファイルを読み込む `<script>` のときだけ有効です。似た属性の `async` は、読み込みが終わり次第に実行されるので、順番が決まりません。",
  },
  {
    term: "DOMContentLoaded",
    aliases: ["DOMContentLoaded"],
    body: "ブラウザが HTML を最後まで読み終えたときに出るイベントです。これを待ってから処理を始めると、画面の要素がそろった状態で動かせます。画像などの読み込み完了は待ちません。",
  },
  {
    term: "addEventListener",
    aliases: ["addEventListener", "イベントリスナー"],
    body: "クリックや送信などの操作が起きたときに動く関数を、HTML の要素に登録する JavaScript の関数です。登録しただけでは動かず、その操作が起きたときに呼ばれます。",
  },
  {
    term: "jQuery",
    aliases: ["jQuery"],
    body: "DOM 操作やイベント登録を簡単に書けるようにする JavaScript のライブラリです。`addEventListener` の代わりに `.on(...)` のような書き方をします。",
  },
  {
    term: "バンドル",
    aliases: ["バンドル", "bundle"],
    body: "複数の JavaScript ファイルを 1 つ（または少数）にまとめること。webpack や vite が行います。まとめる際に、変数名を短くする最適化（難読化）も一緒に行われることが多いです。",
  },
  {
    term: "ハッシュ",
    aliases: ["ハッシュ", "hash"],
    body: "元のデータから計算する、短い固定長の値。データが変われば値も変わるので、変わったかどうかの目印に使われます。バンドルされた JavaScript のファイル名（`main.3f2a1c.js` など）や、Git のコミットハッシュなど、いろいろな場面で使われます。",
  },
  {
    term: "webpack",
    aliases: ["webpack", "Webpack"],
    body: "JavaScript をビルドする代表的なツールの 1 つ。複数のファイルを 1 つにまとめ（バンドル）、変数名を短くする最適化（難読化）もします。",
  },
  {
    term: "vite",
    aliases: ["vite", "Vite"],
    body: "JavaScript をビルドする、比較的新しいツール。webpack と同じくバンドルと最適化を行います。開発中の起動が速いのが特徴です。",
  },
  {
    term: "ソースマップ",
    aliases: ["ソースマップ", "source map", "sourcemap"],
    body: "バンドル・難読化される前の、元のファイル名・行番号・変数名との対応表（`.map` ファイル）。あれば、開発者ツールが配布された JavaScript の代わりに元のソースを表示してくれます。",
  },
  {
    term: "Event Listeners",
    aliases: ["Event Listeners"],
    body: "開発者ツールの Elements タブにあるパネルです。選んだ要素と、その親に登録されているイベントの一覧を見られます。ファイル名と行が出るので、そこから JavaScript を開けます。表示や名前はブラウザによって違います。",
  },
  {
    term: "Sources タブ",
    aliases: ["Sources タブ", "Sourcesタブ", "Sources（ソース）", "Sources"],
    body: "ブラウザ開発者ツールの画面です。そのページが読み込んだ JavaScript を開き、行にブレークポイントを置けます。止まったときは、変数の値と Call Stack を確認できます。",
  },
  {
    term: "Call Stack",
    aliases: ["Call Stack", "コールスタック"],
    body: "デバッガで止まったときに出る、今の関数までの呼び出しの並びです。上が今動いている関数、下が呼び出し元です。Java の例外のスタックトレースと同じ読み方をします。",
  },
  {
    term: "ステップイン",
    aliases: ["ステップイン"],
    body: "デバッガで止まっているとき、次の行へ進むのではなく、その行が呼んでいる関数の中へ入る操作です。ブラウザでも IDE でも考え方は同じですが、ボタンの名前は環境によって違います。",
  },
  {
    term: "DB",
    aliases: ["データベース", "DB"],
    body: "データを保存し、SQL で検索・更新する仕組みです。MySQL など。一覧の件数や更新結果はここにあります。",
  },
  {
    term: "MySQL",
    aliases: ["MySQL"],
    body: "よく使われるリレーショナルデータベースの一種です。",
  },
  {
    term: "テーブル",
    aliases: ["テーブル"],
    body: "レコードをまとめた単位です。レコードが 1 件のデータ、カラムが項目です。",
  },
  {
    term: "レコード",
    aliases: ["レコード"],
    body: "テーブルの 1 件のデータです。Java では、1 件分を Entity というオブジェクトで表すことが多いです。",
  },
  {
    term: "カラム",
    aliases: ["カラム", "カラム名", "列名"],
    body: "テーブルの項目。コードのカラム名と DB の定義がずれると SQL エラーになります。",
  },
  {
    term: "XML",
    aliases: ["XML"],
    body: "タグで構造を書く文書。MyBatis の SQL や古い設定ファイルで使います。",
  },
  {
    term: "Hibernate",
    aliases: ["Hibernate"],
    body: "JPA の実装としてよく使われる、オブジェクトとテーブルを対応づけるライブラリです。",
  },
  {
    term: "FreeMarker",
    aliases: ["FreeMarker", "freemarker"],
    body: "サーバ側で HTML を組み立てるテンプレートエンジンのひとつです。",
  },
  {
    term: "PUT / PATCH / DELETE",
    aliases: ["PUT", "PATCH", "DELETE"],
    body: "HTTP メソッド。PUT は置き換え、PATCH は一部更新、DELETE は削除です。POST にまとめている実装もあります。",
  },
  {
    term: "Location",
    aliases: ["Location"],
    body: "リダイレクト先の URL を示すレスポンスヘッダです。ブラウザは、この URL を開き直します。",
  },
  {
    term: "Referer",
    aliases: ["Referer"],
    body: "どの画面から来たかを示すリクエストヘッダです。正しい綴りは Referer です。",
  },
  {
    term: "Secure",
    aliases: ["Secure"],
    body: "Cookie の属性。HTTPS で通信するときだけ、ブラウザがその Cookie を送ります。http で開くと、ログインが切れて見えることがあります。",
  },
  {
    term: "Expires / Max-Age",
    aliases: ["Expires / Max-Age", "Expires", "Max-Age"],
    body: "Cookie の有効期限を決める属性です。無ければセッション Cookie として扱われ、ブラウザを閉じると消えます。",
  },
  {
    term: "ドメイン",
    aliases: ["ドメイン"],
    body: "example.co.jp のようなサイトの範囲。ブラウザが Cookie を送る先も、ここで決まります。",
  },
  {
    term: "ドメイン知識",
    aliases: ["ドメイン知識"],
    body: "その業務の決まりや慣習についての知識です。ソースを読んだだけでは分からないことがあります。",
  },
  {
    term: "ポート",
    aliases: ["ポート"],
    body: "同じマシンでサービスを区別する番号。例: 8080。設定と実際が違うとつながりません。",
  },
  {
    term: "フォーム",
    aliases: ["フォーム", "form"],
    body: "画面で値を書いて送る部分です。入力欄と送信ボタンがセットになっています。どこへ送るか、GET か POST かも、ここに書いてあります。",
  },
  {
    term: "hidden",
    aliases: ["hidden"],
    body: "画面には出さない入力欄。ID や CSRF トークンを載せるのに使います。",
  },
  {
    term: "th:action",
    aliases: ["th:action", "th:href", "th:if", "c:if"],
    body: "Thymeleaf などの属性。送信先、リンク先、表示条件をテンプレート側に書きます。",
  },
  {
    term: "name 属性",
    aliases: ["name 属性", "name属性"],
    body: "フォーム項目の名前。サーバの `@RequestParam` の名前や、`@ModelAttribute` で受け取るクラスの Setter と対応づきます。名前が違うと、値はサーバ側に渡りません。`@RequestParam` は既定で必須なので、400 になります。`required = false` なら、引数は null になります。`@RequestParam` は Spring のアノテーションです。",
  },
  {
    term: "@PathVariable",
    aliases: ["@PathVariable"],
    body: "URL の `/requests/12` の 12 のように、パスの一部を引数に取る印です。Spring のアノテーションです。",
  },
  {
    term: "@Query",
    aliases: ["@Query"],
    body: "JPA で SQL や JPQL をメソッドに直接書く印です。Spring Data JPA のアノテーションです。",
  },
  {
    term: "ModelAndView",
    aliases: ["ModelAndView"],
    body: "画面名と Model の中身をまとめて返す型です。addObject で載せた名前が、テンプレートの ${...} になります。Spring MVC のものです。",
  },
  {
    term: "Model",
    aliases: ["Model", "addAttribute"],
    body: "画面へ渡すデータの入れ物。ここに載せた名前がテンプレートから参照されます。Spring MVC のものです。",
  },
  {
    term: "@ModelAttribute",
    aliases: ["@ModelAttribute"],
    body: "クエリやフォームの値を、Java のオブジェクトへ自動で詰め替える印です。パラメータ名と同じ名前のフィールドへ、Setter をリフレクションで呼んで値を入れるので、ソースには呼び出しの行がありません。Spring のアノテーションです。",
  },
  {
    term: "@RequestHeader",
    aliases: ["@RequestHeader"],
    body: "リクエストヘッダの値を、Java メソッドの引数に取り出す印です。`@RequestHeader(\"User-Agent\")` のようにヘッダ名を書きます。Spring のアノテーションです。",
  },
  {
    term: "@CookieValue",
    aliases: ["@CookieValue"],
    body: "リクエストの Cookie の値を、Java メソッドの引数に取り出す印です。`@CookieValue(\"lang\")` のように Cookie 名を書きます。Spring のアノテーションです。",
  },
  {
    term: "BindingResult",
    aliases: ["BindingResult"],
    body: "リクエストの値をオブジェクトへ詰め替えたときの、型の変換や入力チェックの失敗を受け取る Spring のインタフェースです。詰め替える引数のすぐ後ろに置くと、失敗しても例外にならず、Java メソッドが動きます。",
  },
  {
    term: "@AuthenticationPrincipal",
    aliases: ["@AuthenticationPrincipal"],
    body: "今ログインしているユーザを、メソッド引数として受け取る印です。Spring Security のアノテーションです。",
  },
  {
    term: "パッケージ",
    aliases: ["パッケージ"],
    body: "クラスの住所。`jp.co.example.shinsei` のようにドットで区切り、フォルダと対応します。",
  },
  {
    term: "クラス",
    aliases: ["クラス"],
    body: "データと処理をまとめた設計図。`RequestService` などがクラスです。",
  },
  {
    term: "メソッド",
    aliases: ["メソッド"],
    body: "「メソッド」は HTTP と Java のどちらの文脈でも使われます。HTTP では、GET / POST / PUT などのやり取りの種類です（Network タブや URL の話で出てきます）。Java では、クラスの中の処理のまとまりです（`list()` などのメソッド名や、クラス名の話で出てきます）。",
  },
  {
    term: "オブジェクト",
    aliases: ["オブジェクト"],
    body: "クラスをもとに実体化した値。null だと、その実体が無い状態です。",
  },
  {
    term: "引数",
    kana: "ひきすう",
    aliases: ["引数"],
    body: "メソッドに渡す値です。誰が渡しているかを見ると、呼び出し元が分かります。",
  },
  {
    term: "戻り値",
    kana: "もどりち",
    aliases: ["戻り値"],
    body: "メソッドが返す値。画面のテンプレート名や、JSON の中身になります。",
  },
  {
    term: "リフレクション",
    aliases: ["リフレクション", "reflection"],
    body: "実行時に、クラスやメソッドの名前を文字列などから調べて操作する仕組みです。Setter の名前を対応づけて呼ぶといったことができます。フレームワークが裏側でよく使い、ソースには呼び出しの行が現れません。",
  },
  {
    term: "空文字",
    kana: "からもじ",
    aliases: ["空文字", "空文字列"],
    body: "文字が 1 つも無い、長さ 0 の文字列です。Java や JavaScript では `\"\"` と書きます。スペースを含む文字列とは異なります。文字列の値そのものが無い null とも異なります。",
  },
  {
    term: "isBlank",
    aliases: ["isBlank"],
    body: "Java の String のメソッドです。文字列が空文字か、スペースや改行などの空白文字だけなら true を返します。Java 11 以降で使えます。null に対して呼ぶと、NullPointerException になります。",
  },
  {
    term: "null",
    aliases: ["null"],
    body: "値が無いことです。null の参照でメソッドを呼ぶと、Java では NullPointerException になります。",
  },
  {
    term: "Caused by",
    aliases: ["Caused by"],
    body: "例外が別の例外を包んでいる印。いちばん下が最初に起きた例外で、原因を探すときはまずここから読みます。",
  },
  {
    term: "Unknown Source",
    aliases: ["Unknown Source"],
    body: "スタックのその行に対応するソースが無い印です。",
  },
  {
    term: "groupId",
    aliases: ["groupId"],
    body: "Maven で組織を表す識別子です。`jp.co.example` のように、パッケージ名の先頭と揃えることが多いです。",
  },
  {
    term: "artifactId",
    aliases: ["artifactId"],
    body: "Maven で、その部品の名前です。",
  },
  {
    term: "$Proxy / CGLIB",
    aliases: ["$Proxy", "CGLIB", "generated"],
    body: "フレームワークが実行時に作るクラスです。プロジェクトのソースには、対応するファイルがありません。Spring ではよく出てきます。",
  },
  {
    term: "org.springframework",
    aliases: ["org.springframework"],
    body: "Spring Framework のパッケージです。このパッケージ名で始まるクラスは、フレームワーク側のコードです。",
  },
  {
    term: "permitAll",
    aliases: ["permitAll", "authenticated", "hasRole"],
    body: "Spring Security の許可設定。誰でも可、ログイン必須、特定ロールのみといった設定を並べます。",
  },
  {
    term: "認証",
    kana: "にんしょう",
    aliases: ["認証"],
    body: "誰であるかを確認すること。ログインがこれです。失敗したときの応答は、401 やログイン画面など、アプリによって違います。",
  },
  {
    term: "未ログイン",
    kana: "みログイン",
    aliases: ["未ログイン"],
    body: "ログインしていない状態です。401 やログイン画面へ飛ばす実装が多いですが、決まりではありません。",
  },
  {
    term: "認可",
    kana: "にんか",
    aliases: ["認可"],
    body: "権限を確かめることです。認証（誰であるか）のあとで、その操作をしてよいかを見ます。",
  },
  {
    term: "ロール",
    aliases: ["ロール"],
    body: "権限のまとまり。ADMIN や USER など。hasRole や DB のマスタで見ます。",
  },
  {
    term: "WHERE",
    aliases: ["WHERE"],
    body: "SQL で、対象のレコードを絞り込む条件です。ここに書いた条件に合うレコードだけが、取得や更新の対象になります。",
  },
  {
    term: "SELECT",
    aliases: ["SELECT"],
    body: "DB からレコードを読む SQL です。",
  },
  {
    term: "UPDATE",
    aliases: ["UPDATE", "INSERT"],
    body: "DB のデータを変える SQL です。`UPDATE` は既存のレコードの更新、`INSERT` は新しいレコードの追加です。",
  },
  {
    term: "ORDER BY",
    aliases: ["ORDER BY"],
    body: "SQL の並び順。件数が多いと遅さの原因になります。",
  },
  {
    term: "キャッシュ",
    aliases: ["キャッシュ"],
    body: "一度読んだ結果を保持し、次からはそれを再利用する仕組みです。元のデータが変わっても、古い結果が返ることがあります。",
  },
  {
    term: "タイムゾーン",
    aliases: ["タイムゾーン"],
    body: "時刻の基準。環境でずれると、日付の見え方が変わります。",
  },
  {
    term: "文字コード",
    kana: "もじコード",
    aliases: ["文字コード"],
    body: "文字の表し方。UTF-8 と Shift_JIS が混ざると文字化けします。",
  },
  {
    term: "ログ",
    aliases: ["ログ"],
    body: "何が起きたかを残した記録です。アプリ、HTTP サーバ、コンテナの標準出力など、出る場所は環境ごとに違います。",
  },
  {
    term: "ログレベル",
    aliases: ["ログレベル"],
    body: "重大さの段階。ERROR / WARN / INFO / DEBUG など。設定で、どこから出すかを変えます。",
  },
  {
    term: "ERROR",
    aliases: ["ERROR"],
    body: "処理が失敗したことを示す記録です。",
  },
  {
    term: "WARN",
    aliases: ["WARN"],
    body: "処理は続いているものの、何かがおかしいことを示す記録です。",
  },
  {
    term: "INFO",
    aliases: ["INFO"],
    body: "処理の通過点。そこにリクエストが届いたかの確認に使います。",
  },
  {
    term: "Preparing / Parameters / Total",
    aliases: ["Preparing", "Parameters", "Total"],
    body: "MyBatis の SQL ログに出る表示です。Preparing は準備する SQL 文、Parameters は SQL に渡す値と型、Total は検索で取得したレコードの件数を示します。Total は、テーブル全体の件数ではありません。",
  },
  {
    term: "DEBUG",
    aliases: ["DEBUG"],
    body: "詳細な記録。量が多いので、普段は出していないことが多いです。",
  },
  {
    term: "標準出力",
    kana: "ひょうじゅんしゅつりょく",
    aliases: ["標準出力"],
    body: "プロセスが画面や起動元へ流す出力です。コンテナでは、これを集めてログにすることが多いです。",
  },
  {
    term: "標準エラー出力",
    kana: "ひょうじゅんエラーしゅつりょく",
    aliases: ["標準エラー出力"],
    body: "プロセスがエラーメッセージなどを出すための出力です。標準出力とは別に扱えるため、通常の結果とエラーメッセージを別々のファイルへ保存できます。どの情報を出すかは、プログラムによって違います。",
  },
  {
    term: "コンテナ",
    aliases: ["コンテナ"],
    body: "アプリを、ホスト OS から切り離して動かす単位です。Docker とは限りません。中の標準出力を集めてログにすることが多いです。サーブレットコンテナとは別物です。",
  },
  {
    term: "Docker",
    aliases: ["Docker", "docker"],
    body: "コンテナを動かす仕組みのひとつです。コンテナそのものではありません。ログはコンテナの標準出力に出ることが多く、docker logs で見ることがあります。",
  },
  {
    term: "Docker Desktop",
    aliases: ["Docker Desktop"],
    body: "PC でコンテナを作成・実行・管理するためのアプリです。Docker Engine、Docker コマンド、Docker Compose などを含み、画面からもコンテナやイメージを管理できます。Windows や macOS で Linux のコンテナを動かす場合は、Linux の仮想環境を使います。",
  },
  {
    term: "docker ps",
    aliases: ["docker ps", "docker container ls", "docker container ps", "docker container list"],
    body: "Docker が管理するコンテナの一覧を表示するコマンドです。既定では稼働中のコンテナだけを表示し、`docker ps -a` では停止中のものも表示します。名前、状態、使っているイメージ、ポートなどを確認できます。",
  },
  {
    term: "docker inspect",
    aliases: ["docker inspect", "docker container inspect"],
    body: "コンテナやイメージなど、Docker が管理する対象の詳細情報を表示するコマンドです。`docker inspect コンテナ名` では、状態、環境変数、マウント、ネットワークなどの情報を JSON 形式で表示します。`--format` で必要な項目だけを取り出せます。",
  },
  {
    term: "docker logs",
    aliases: ["docker logs", "docker container logs"],
    body: "コンテナの標準出力と標準エラー出力に出たログを読むコマンドです。`docker logs コンテナ名` の形で使います。`--tail` で末尾の行数を指定し、`-f` で新しい出力を表示し続けられます。読めるログは、Docker のログ保存設定によって異なります。",
  },
  {
    term: "docker restart",
    aliases: ["docker restart", "docker container restart"],
    body: "コンテナを再起動するコマンドです。同じコンテナを停止して起動するため、イメージから作り直す操作とは異なります。コンテナ内に書き込んだファイルの変更も残ります。",
  },
  {
    term: "docker stop",
    aliases: ["docker stop", "docker container stop"],
    body: "コンテナの主なプロセスに終了を促すシグナルを送り、コンテナを停止するコマンドです。指定された待ち時間を過ぎても終了しない場合は、強制停止します。コンテナ自体は削除しません。",
  },
  {
    term: "docker kill",
    aliases: ["docker kill", "docker container kill"],
    body: "コンテナの主なプロセスにシグナルを送るコマンドです。既定では SIGKILL を送り、強制停止します。`--signal` で送るシグナルを変更できます。",
  },
  {
    term: "docker exec",
    aliases: ["docker exec", "docker container exec"],
    body: "稼働中のコンテナ内で、新しいコマンドを実行する Docker のコマンドです。`docker exec コンテナ名 コマンド` の形で使います。`docker exec -it コンテナ名 bash` では、コンテナ内でシェルを起動し、対話的に操作できます。実行するコマンドは、コンテナ内に用意されている必要があります。",
  },
  {
    term: "docker-compose.yml",
    aliases: ["docker-compose.yml", "Compose のファイル"],
    body: "複数のコンテナ（アプリ、DB など）をまとめて起動するための設定ファイルです。各コンテナのイメージ、ポート、環境変数などを書きます。`docker compose up` で起動します。",
  },
  {
    term: "コンテナイメージ",
    aliases: ["コンテナイメージ", "Docker イメージ"],
    body: "アプリを動かすのに必要なファイルと、起動するコマンドをまとめたものです。コンテナは、イメージから作って動かします。同じイメージから、コンテナをいくつでも作れます。",
  },
  {
    term: "ホスト OS",
    aliases: ["ホスト OS"],
    body: "コンテナや仮想マシンを動かしている側のマシンの OS です。コンテナの中のファイルやコマンドは、ホスト OS とは分かれています。",
  },
  {
    term: "Docker Compose",
    aliases: ["Docker Compose", "docker-compose", "docker compose", "Compose"],
    body: "複数のコンテナの構成を `docker-compose.yml` などのファイルに書き、まとめて起動する仕組みです。既定では、各サービスのコンテナが同じネットワークに参加します。共通のネットワークに参加しているコンテナどうしは、サービス名で相手につながります。",
  },
  {
    term: "docker compose up",
    aliases: ["docker compose up", "docker-compose up"],
    body: "Compose の設定に従って、サービスのコンテナを作成・起動するコマンドです。すでにあるコンテナは、設定やイメージの変更に応じて作り直されます。`--build` は起動前にイメージをビルドする指定です。",
  },
  {
    term: "docker compose logs",
    aliases: ["docker compose logs", "docker-compose logs"],
    body: "Compose で管理するサービスのログを表示するコマンドです。`docker compose logs サービス名` で対象を絞り込めます。`-f` を付けると、新しい出力を表示し続けます。",
  },
  {
    term: "docker compose stop",
    aliases: ["docker compose stop", "docker-compose stop"],
    body: "Compose で管理するサービスのコンテナを、削除せずに停止するコマンドです。`docker compose stop サービス名` で対象を指定できます。",
  },
  {
    term: "docker compose run",
    aliases: ["docker compose run", "docker-compose run"],
    body: "Compose のサービス設定を使い、一度の実行のために新しいコンテナを作って動かすコマンドです。稼働中のコンテナにコマンドを追加する操作とは異なります。既定ではサービスに設定したポートを公開せず、`--service-ports` を付けると公開します。",
  },
  {
    term: "Unix ソケット",
    aliases: ["Unix ソケット", "Unixソケット"],
    body: "同じ OS 上のプロセスどうしが通信するための仕組みです。TCP の IP アドレスやポートを使う接続とは異なります。MySQL では、ソケットファイルのパスを使ってサーバに接続する方法があります。",
  },
  {
    term: "Dockerfile",
    aliases: ["Dockerfile"],
    body: "Docker のコンテナイメージを作るための手順を書くファイルです。元にするイメージ（ベースイメージ）、コピーするファイル、コンテナ起動時に実行するコマンドなどを指定します。",
  },
  {
    term: "ステージ（Dockerfile）",
    aliases: ["ステージ"],
    body: "Dockerfile の中を、`FROM` ごとに区切った段階です。ソースからアプリを作るビルド用の段階と、できたアプリを動かす実行用の段階のように分けて書けます。`FROM ... AS 名前` で段階に名前を付け、前の段階で作ったファイルを `COPY --from=名前` で次の段階へ持ち込みます。実行用のイメージに、ビルドの道具を含めずに済みます。",
  },
  {
    term: "宣言的",
    kana: "せんげんてき",
    aliases: ["宣言的"],
    body: "実現したい状態や構成を指定し、そこに至る操作を仕組みに任せる書き方です。操作の手順を順番に指示する書き方と区別します。",
  },
  {
    term: "カーネル",
    aliases: ["カーネル"],
    body: "OS の中心となる部分です。プロセスの実行、メモリ、ファイル、ネットワークなどを管理し、プログラムがハードウェアを使うための機能を提供します。",
  },
  {
    term: "名前空間",
    kana: "なまえくうかん",
    aliases: ["名前空間", "namespaces", "namespace"],
    body: "名前や識別子を区別する範囲です。Linux では、プロセスから見えるプロセスの一覧やネットワーク、マウントなどの範囲を分けます。Kubernetes では、Pod などをまとめて区別する範囲を指します。両者は別の仕組みです。",
  },
  {
    term: "Docker context",
    aliases: ["Docker context", "docker context"],
    body: "Docker コマンドの接続先や接続に必要な情報をまとめた設定です。切り替えることで、手元の Docker とサーバの Docker を使い分けられます。環境変数やコマンドのオプションで、接続先を上書きすることもできます。",
  },
  {
    term: "docker context show",
    aliases: ["docker context show"],
    body: "現在選択されている Docker context の名前を表示するコマンドです。接続先の URL そのものを表示するコマンドではありません。",
  },
  {
    term: "docker context inspect",
    aliases: ["docker context inspect"],
    body: "Docker context の接続先などの詳細情報を JSON 形式で表示するコマンドです。context 名を指定しない場合は、現在選択されているものを表示します。",
  },
  {
    term: "DOCKER_HOST",
    aliases: ["DOCKER_HOST"],
    body: "Docker コマンドの接続先を指定する環境変数です。手元の Docker だけでなく、サーバ上の Docker に接続する場合にも使われます。`DOCKER_CONTEXT` やコマンドのオプションによって、別の接続先が優先されることがあります。",
  },
  {
    term: "DOCKER_CONTEXT",
    aliases: ["DOCKER_CONTEXT"],
    body: "Docker コマンドで使う context の名前を指定する環境変数です。保存されている現在の context の選択と、`DOCKER_HOST` による接続先の指定より優先されます。コマンドの `--context` で上書きできます。",
  },
  {
    term: "マウント",
    aliases: ["マウント"],
    body: "ファイルシステムや保存場所を、指定したパスから使えるようにすることです。コンテナでは、ボリュームやホスト OS のディレクトリをコンテナ内のパスで使うために行います。",
  },
  {
    term: "bind mount",
    aliases: ["bind mount", "バインドマウント"],
    body: "ホスト OS のファイルやディレクトリを、コンテナ内のパスで使えるようにする方法です。書き込み可能な場合、コンテナからの変更はホスト OS のファイルにも反映されます。コンテナを削除しても、ホスト OS のファイルは残ります。",
  },
  {
    term: "ボリューム",
    aliases: ["ボリューム"],
    body: "コンテナの外にデータを置く仕組みです。置き場所は Docker が管理します（ホスト OS の決まったパスを使う bind mount とは別です）。コンテナを削除して作り直しても、ボリュームに置いたデータは残ります。DB のデータやログの保存によく使います。",
  },
  {
    term: "Kubernetes",
    aliases: ["Kubernetes", "K8s", "k8s"],
    body: "コンテナの配置や稼働状態を管理する仕組みです。指定した構成に近づくように、コンテナを動かす Pod の作成や配置などを行います。K8s と略されます。",
  },
  {
    term: "Pod",
    aliases: ["Pod", "Pods", "pods"],
    body: "Kubernetes でコンテナを動かす基本単位です。1 つ以上のコンテナを含み、同じ Pod 内のコンテナはネットワークを共有します。作り直すと別の Pod になるため、必要なデータは外部の保存場所で管理します。",
  },
  {
    term: "サーバレス",
    aliases: ["サーバレス", "serverless"],
    body: "サーバの用意や管理をサービスの提供者に任せて、アプリを実行する形態です。実際に処理するサーバは存在します。アプリのコードや設定、データは、利用する側でも管理します。",
  },
  {
    term: "Cloud Run",
    aliases: ["Cloud Run"],
    body: "Google Cloud が提供する、アプリをコンテナで動かすためのサービスです。基盤となるサーバの管理を Google Cloud に任せられます。コンテナイメージを渡す方法のほか、ソースコードからイメージを作る方法もあります。",
  },
  {
    term: "kubectl",
    aliases: ["kubectl"],
    body: "Kubernetes を操作するコマンドです。クラスタに接続し、Pod の状態を調べたり、ログを読んだりできます。操作対象は、接続先の設定やコマンドのオプションで決まります。",
  },
  {
    term: "kubectl get pods",
    aliases: ["kubectl get pods"],
    body: "対象の名前空間にある Pod の一覧を表示する Kubernetes のコマンドです。Pod の名前や状態、コンテナの再起動回数などを確認できます。`--namespace 名前空間名` で名前空間を指定できます。",
  },
  {
    term: "kubectl logs",
    aliases: ["kubectl logs"],
    body: "Pod 内のコンテナの標準出力と標準エラー出力に出たログを読む Kubernetes のコマンドです。`kubectl logs Pod名` の形で使い、`-c コンテナ名` でコンテナを指定できます。コンテナが再起動した場合、既定では再起動後のログを表示します。",
  },
  {
    term: "kubectl exec",
    aliases: ["kubectl exec"],
    body: "Pod 内の稼働中のコンテナでコマンドを実行する Kubernetes のコマンドです。`kubectl exec Pod名 -- コマンド` の形で使います。`-c コンテナ名` でコンテナを指定し、`-it` を付けるとシェルなどを対話的に操作できます。",
  },
  {
    term: "Kubernetes context",
    aliases: ["Kubernetes context", "Kubernetes の context"],
    body: "Kubernetes に接続するためのクラスタ、認証に使う設定、既定の名前空間をまとめた設定です。kubectl は、既定では現在選択されている context を使います。Docker context とは別の設定です。",
  },
  {
    term: "kubectl config current-context",
    aliases: ["kubectl config current-context"],
    body: "現在選択されている Kubernetes context の名前を表示するコマンドです。クラスタの接続先 URL や名前空間そのものを表示するコマンドではありません。",
  },
  {
    term: "kubectl config view",
    aliases: ["kubectl config view"],
    body: "kubectl が使う、クラスタや認証などの接続設定を表示するコマンドです。`--minify` を付けると、現在選択されている context に関係する情報だけを表示します。",
  },
  {
    term: "クラスタ",
    aliases: ["クラスタ", "クラスター"],
    body: "複数のコンピュータなどを、まとまりとして動かす構成です。Kubernetes では、コンテナを動かすノードと、それらを管理する仕組みをまとめてクラスタと呼びます。学習用などに、1 台で構成することもあります。",
  },
  {
    term: "ConfigMap",
    aliases: ["ConfigMap"],
    body: "Kubernetes で、設定値をコンテナの外に置く仕組みです。環境変数やファイルとしてコンテナへ渡します。",
  },
  {
    term: "Secret",
    aliases: ["Secret"],
    body: "Kubernetes で、パスワードなどの機密情報をコンテナの外に置く仕組みです。ConfigMap と似ていますが、機密情報向けです。値は Base64 で表すだけで、既定では暗号化されません。読める人を権限で絞って使います。",
  },
  {
    term: "CrashLoopBackOff",
    aliases: ["CrashLoopBackOff"],
    body: "Kubernetes の Pod のステータスのひとつです。コンテナの起動に失敗し、再起動を繰り返している状態を示します。アプリのログや起動時の設定を確認しましょう。",
  },
  {
    term: "ローテート",
    aliases: ["ローテート"],
    body: "日付やサイズでログファイルを切り替えることです。昨日の障害は、昨日のファイルにあります。",
  },
  {
    term: "IDE",
    aliases: ["IDE"],
    body: "ソースを編集・検索する開発環境。IntelliJ や Eclipse など。デバッガもここにあります。",
  },
  {
    term: "GUI",
    aliases: ["GUI"],
    body: "画面上のボタンやメニューを操作する形式のことです。文字だけで操作するコマンド操作（CLI）と対になる言葉です。",
  },
  {
    term: "デバッガ",
    aliases: ["デバッガ"],
    body: "動いているプログラムを指定した行で一時停止し、そのときの変数を見る道具。バックエンドは IDE、フロントエンドはブラウザの開発者ツールです。",
  },
  {
    term: "ライブラリ",
    aliases: ["ライブラリ"],
    body: "自分たちが書いていない、再利用する部品。MyBatis や JDBC ドライバなど。アプリの土台そのものではなく、機能を足すものです。",
  },
  {
    term: "フレームワーク",
    aliases: ["フレームワーク"],
    body: "アプリの土台になる枠組み。Spring Framework など。スタックトレースのフレームワークの行は、だいたいここです。",
  },
  {
    term: "プロキシ",
    aliases: ["プロキシ"],
    body: "間に入って中継するものです。Spring が作る $Proxy も、通信のプロキシも、この言葉で呼びます。",
  },
  {
    term: "インスタンス",
    aliases: ["インスタンス"],
    body: "具体的に作られた実体です。Java では、クラスから作られたオブジェクトを指します。同じクラスから複数のインスタンスを作ることができ、それぞれがフィールドの値を持ちます。サーバの話では、起動したサーバの実体を指すこともあります。",
  },
  {
    term: "バッチ",
    aliases: ["バッチ"],
    body: "画面を使わず、決まった時刻や指示で動く処理です。画面用と処理の入口が違うことがあります。",
  },
  {
    term: "アドレスバー",
    aliases: ["アドレスバー"],
    body: "ブラウザ上部にある、今開いている URL の表示欄です。ここに URL を入力して開くこともできます。",
  },
  {
    term: "開発者ツール",
    kana: "かいはつしゃツール",
    aliases: ["開発者ツール", "DevTools"],
    body: "ブラウザに付いている調査画面。英語では DevTools と呼ばれます。Network タブで通信、Console で JS の例外、Sources で JS のブレークポイントを見ます。",
  },
  {
    term: "パース",
    aliases: ["パース", "パースエラー"],
    body: "文字列をプログラムが読める形に分解すること。JSON のつもりが HTML だと失敗します。",
  },
  {
    term: "I/O",
    aliases: ["I/O"],
    body: "入出力。DB や外部 API、ファイルの読み書き。遅さの原因になりやすいです。",
  },
  {
    term: "依存関係",
    kana: "いぞんかんけい",
    aliases: ["依存関係", "starter"],
    body: "使うフレームワークやライブラリの一覧。`pom.xml` や `build.gradle` に書きます。",
  },
  {
    term: "DTO",
    aliases: ["DTO"],
    body: "画面や API に渡すための入れ物。テーブルそのもの（Entity）とは分けて作ることがあります。",
  },
];

/** `%` を使うと hash が復号され id とずれるので、`.` に置き換える */
export function glossaryAnchor(term: string) {
  return `g-${encodeURIComponent(term).replace(/%/g, ".")}`;
}

export type GlossaryItem = {
  term: string;
  kana?: string;
  body: string;
};

/** 五十音の行。読みの先頭がここに載っている文字なら、その行に属する（濁音・半濁音は清音の行と同じ扱い） */
const GOJUON_ROWS: Array<[string, string]> = [
  ["ア", "あいうえおぁぃぅぇぉアイウエオァィゥェォヴ"],
  ["カ", "かきくけこがぎぐげごカキクケコガギグゲゴ"],
  ["サ", "さしすせそざじずぜぞサシスセソザジズゼゾ"],
  ["タ", "たちつてとだぢづでどっタチツテトダヂヅデドッ"],
  ["ナ", "なにぬねのナニヌネノ"],
  ["ハ", "はひふへほばびぶべぼぱぴぷぺぽハヒフヘホバビブベボパピプペポ"],
  ["マ", "まみむめもマミムメモ"],
  ["ヤ", "やゆよゃゅょヤユヨャュョ"],
  ["ラ", "らりるれろラリルレロ"],
  ["ワ", "わをんゎワヲンヮ"],
];

const KANA_TO_ROW = new Map<string, string>();
for (const [row, chars] of GOJUON_ROWS) {
  for (const ch of chars) KANA_TO_ROW.set(ch, row);
}

/** 索引の並び順。記号・数字 → A〜Z → 五十音（ア行〜ワ行） */
export const GLOSSARY_INDEX_ORDER = ["#", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""), ...GOJUON_ROWS.map(([row]) => row)];

export function glossaryIndexKey(item: GlossaryItem): { bucket: string; sortKey: string } {
  const reading = item.kana ?? item.term;
  const first = reading[0] ?? "";
  if (/[A-Za-z]/.test(first)) {
    return { bucket: first.toUpperCase(), sortKey: reading.toLowerCase() };
  }
  const row = KANA_TO_ROW.get(first);
  if (row) {
    return { bucket: row, sortKey: reading };
  }
  return { bucket: "#", sortKey: reading };
}

export type GlossaryGroup = {
  key: string;
  label: string;
  items: GlossaryItem[];
};

function groupLabel(key: string): string {
  if (key === "#") return "記号・数字";
  if (GOJUON_ROWS.some(([row]) => row === key)) return `${key}行`;
  return key;
}

export function groupGlossary(items: GlossaryItem[]): GlossaryGroup[] {
  const byBucket = new Map<string, GlossaryItem[]>();
  for (const item of items) {
    const { bucket } = glossaryIndexKey(item);
    const list = byBucket.get(bucket) ?? [];
    list.push(item);
    byBucket.set(bucket, list);
  }
  const groups: GlossaryGroup[] = [];
  for (const key of GLOSSARY_INDEX_ORDER) {
    const list = byBucket.get(key);
    if (!list || list.length === 0) continue;
    groups.push({ key, label: groupLabel(key), items: list });
  }
  return groups;
}

export const glossary: GlossaryItem[] = uniqueTerms(terms);
export const glossaryGroups: GlossaryGroup[] = groupGlossary(glossary);

function uniqueTerms(list: TermDef[]): GlossaryItem[] {
  const seen = new Set<string>();
  const result: GlossaryItem[] = [];
  for (const item of list) {
    if (seen.has(item.term)) continue;
    seen.add(item.term);
    result.push({ term: item.term, kana: item.kana, body: item.body });
  }
  return result.sort((a, b) => {
    const ka = glossaryIndexKey(a);
    const kb = glossaryIndexKey(b);
    const orderA = GLOSSARY_INDEX_ORDER.indexOf(ka.bucket);
    const orderB = GLOSSARY_INDEX_ORDER.indexOf(kb.bucket);
    if (orderA !== orderB) return orderA - orderB;
    return ka.sortKey.localeCompare(kb.sortKey, "ja");
  });
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function isAsciiTerm(alias: string): boolean {
  return /^[\x00-\x7F]+$/.test(alias);
}

function isKatakanaTerm(alias: string): boolean {
  return /^[\u30A0-\u30FFー]+$/.test(alias);
}

type Matcher = {
  alias: string;
  pattern: string;
  def: TermDef;
};

const matchers: Matcher[] = terms
  .flatMap((def) => def.aliases.map((alias) => ({ alias, def })))
  .sort((a, b) => b.alias.length - a.alias.length)
  .map(({ alias, def }) => {
    const escaped = escapeRegex(alias);
    let pattern = escaped;
    if (isAsciiTerm(alias)) {
      // cpu= などの項目名は、直後に値が続く。単語で終わる語だけ末尾の境界を付ける。
      const endBoundary = /[A-Za-z0-9_]$/.test(alias) ? "(?![A-Za-z0-9_])" : "";
      pattern = `(?<![A-Za-z0-9_])${escaped}${endBoundary}`;
    } else if (isKatakanaTerm(alias)) {
      pattern = `(?<![\\u30A0-\\u30FFー])${escaped}(?![\\u30A0-\\u30FFー])`;
    }
    return { alias, pattern, def };
  });

const termRegex = new RegExp(matchers.map((item) => item.pattern).join("|"), "g");

const aliasLookup = new Map<string, TermDef>();
for (const item of matchers) {
  aliasLookup.set(item.alias.toLowerCase(), item.def);
}

export function lookupTerm(alias: string): TermDef | undefined {
  return aliasLookup.get(alias.toLowerCase());
}

export type TextPart =
  | { type: "text"; value: string }
  | { type: "term"; value: string; def: TermDef };

export function splitByTerms(text: string): TextPart[] {
  const parts: TextPart[] = [];
  termRegex.lastIndex = 0;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = termRegex.exec(text)) !== null) {
    if (match.index > last) {
      parts.push({ type: "text", value: text.slice(last, match.index) });
    }
    const raw = match[0];
    const def = aliasLookup.get(raw.toLowerCase());
    if (def) {
      parts.push({ type: "term", value: raw, def });
    } else {
      parts.push({ type: "text", value: raw });
    }
    last = match.index + raw.length;
  }
  if (last < text.length) {
    parts.push({ type: "text", value: text.slice(last) });
  }
  termRegex.lastIndex = 0;
  return parts;
}
