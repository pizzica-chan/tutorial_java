import type { Track } from "../types";
import { requestControllerSample } from "../data/entryPoint";
import {
  shinseiAppCssSnippet,
  shinseiAppJsSnippet,
  shinseiGradleSnippet,
  shinseiLayoutStaticSnippet,
  shinseiListRenderedSnippet,
  shinseiListTemplateSnippet,
  shinseiPomSnippet,
} from "../data/project";

export const javaMapTrack: Track = {
  id: "java-map",
  no: "03",
  title: "Java アプリの構成",
  kicker: "STRUCTURE",
  description: "リポジトリを開いたとき、ファイルと層の役割に加え、設定ファイル、DI とインタフェース、プロセスとスレッド、トランザクション、共通処理の仕組みまで見渡せるようにします。",
  accent: "#f5cf4d",
  lessons: [
    {
      id: "tree",
      title: "ディレクトリ構成",
      minutes: 8,
      tags: ["Maven", "Spring"],
      blocks: [
        {
          type: "p",
          text: "Maven + Spring Boot では、おおむね次の並びです。左のツリーが申請くんの例です。ファイル名をクリックすると、右に役割と抜粋が出ます。",
        },
        { type: "widget", name: "explorer" },
        {
          type: "p",
          text: "java 配下の jp/co/example/shinsei は、IDE でパッケージを折りたたんだ表示と同じです。実体のフォルダは jp、co、example、shinsei に分かれます。",
        },
      ],
    },
    {
      id: "build",
      title: "Maven / Gradle",
      minutes: 9,
      tags: ["Maven", "Gradle"],
      blocks: [
        {
          type: "p",
          text: "Java プロジェクトには、依存ライブラリとビルド方法をまとめた設定ファイルがあります。Maven なら `pom.xml`、Gradle なら `build.gradle`（と `settings.gradle`）です。",
        },
        {
          type: "p",
          text: "多くのプロジェクトは、Maven か Gradle のどちらかを使っています。",
        },
        {
          type: "p",
          text: "どのフレームワークを使っているか、DB アクセスが MyBatis / JPA / JDBC のどれかを先に確認しましょう。",
        },
        {
          type: "h2",
          text: "何を見るか",
        },
        {
          type: "ul",
          items: [
            "Java の version（8 / 11 / 17 で起動方法が違う）",
            "`spring-boot-starter-web` … Web アプリ",
            "Thymeleaf（`spring-boot-starter-thymeleaf`） / JSP（`tomcat-embed-jasper` など） / FreeMarker（`spring-boot-starter-freemarker`） … 画面の種類",
            "MyBatis（`mybatis-spring-boot-starter`） / JPA（`spring-boot-starter-data-jpa`） / JDBC（`spring-boot-starter-jdbc`） … DB アクセスの種類",
            "Spring Security（`spring-boot-starter-security`） … 認証・認可の有無",
            "社内の自作ライブラリ … jar だけだとソース検索に出ないことがある",
            "WAR パッケージ（`pom.xml` の `<packaging>war</packaging>`） … 外部 Tomcat に載せる構成",
          ],
        },
        {
          type: "p",
          text: "Spring Boot 2.7 と 3.x では、Servlet などの import パッケージ名が `javax` か `jakarta` かで変わります。参照するサンプルは、対象プロジェクトの Spring Boot バージョンに合わせましょう。",
        },
        {
          type: "h2",
          text: "申請くんの例",
        },
        {
          type: "p",
          text: "申請くんは Maven を使っています。いま挙げた項目は、`pom.xml` の dependencies では次のとおりです。",
        },
        {
          type: "code",
          title: "pom.xml（抜粋）",
          lang: "xml",
          code: shinseiPomSnippet,
        },
        {
          type: "p",
          text: "Gradle のプロジェクトなら、同じフレームワークやライブラリが `build.gradle` の dependencies に書かれています。書き方は違いますが、見る目的は同じです。",
        },
        {
          type: "code",
          title: "build.gradle（同じ依存の例）",
          lang: "gradle",
          code: shinseiGradleSnippet,
        },
      ],
    },
    {
      id: "yml",
      title: "application.yml / application.properties",
      minutes: 18,
      tags: ["Spring"],
      blocks: [
        {
          type: "p",
          text: "Spring Boot 用の設定ファイルです。接続先、ポート、プロファイル、コンテキストパスは、Spring Boot ならここに書くことが多いです。",
        },
        {
          type: "p",
          text: "接続先やポートのように Spring Boot 自身が読み込むものと、アプリが独自に定義したものが、同じファイルに混ざって書かれます。",
        },
        {
          type: "p",
          text: "外の Tomcat に載せるときは、ポートやコンテキストパスは Tomcat 側で決まることが多いです。",
        },
        {
          type: "callout",
          kind: "note",
          title: "接続情報をサーブレットコンテナが持つこともある",
          text: "外部の Tomcat に載せる構成では、DB の接続情報が `application.yml` に無く、Tomcat 側の設定（`context.xml` など）にあることがあります。アプリは JNDI（`java:comp/env/jdbc/...`）経由で DataSource を受け取るだけで、接続情報そのものは持ちません。`application.yml` に `spring.datasource` が無いときは、この構成を疑いましょう。同様に、DB ドライバなどの jar を Tomcat の共有ライブラリ（`$CATALINA_BASE/lib` など）に置く構成もあります。`pom.xml` に無い jar で動いていたら、この構成を疑いましょう。",
        },
        {
          type: "h2",
          text: "申請くんの例",
        },
        {
          type: "code",
          title: "application.yml（抜粋）",
          lang: "yaml",
          highlightLines: [3],
          code: `spring:
  profiles:
    active: dev
  datasource:
    url: jdbc:mysql://localhost:3306/shinsei
server:
  servlet:
    context-path: /shinsei`,
        },
        {
          type: "p",
          text: "`active: dev` があるので、`application-dev.yml` の設定が `application.yml` の設定に重なります。",
        },
        {
          type: "code",
          title: "application-dev.yml（抜粋）",
          lang: "yaml",
          highlightLines: [3],
          code: `spring:
  datasource:
    url: jdbc:mysql://localhost:3306/shinsei_dev?characterEncoding=UTF-8
logging:
  level:
    jp.co.example.shinsei: DEBUG
    org.mybatis: DEBUG
    jp.co.example.shinsei.mapper: DEBUG`,
        },
        {
          type: "p",
          text: "`application-dev.yml` は接続先とログの出力レベルを上書きしています。`application.yml` 側の `shinsei` と `application-dev.yml` 側の `shinsei_dev` を重ねると、後から読み込む方の値が使われるので、実際に接続する DB 名は `shinsei_dev` です。設定は複数ファイルに分かれることがあるので、1 ファイルだけ見て判断しないようにしましょう。",
        },
        {
          type: "p",
          text: "Docker で動かすときは、さらに環境変数で上書きされることがあります。申請くんの `docker-compose.yml` も、環境変数で `application-dev.yml` の接続先を上書きしています。",
        },
        {
          type: "code",
          title: "docker-compose.yml（申請くん・抜粋）",
          lang: "yaml",
          highlightLines: [3],
          code: `app:
  environment:
    SPRING_DATASOURCE_URL: jdbc:mysql://db:3306/shinsei_dev?characterEncoding=UTF-8
    SPRING_DATASOURCE_USERNAME: app
    SPRING_DATASOURCE_PASSWORD: app`,
        },
        {
          type: "p",
          text: "Spring Boot は `SPRING_DATASOURCE_URL` のような環境変数名を、`spring.datasource.url` に自動で対応づけます。ホスト名も `localhost` ではなく `db`（docker-compose のサービス名）に変わっています。イメージ自体には接続情報を含めず、起動時に環境変数で渡すのが一般的です。Kubernetes でも、ConfigMap や Secret から環境変数を渡す考え方は同じです。ファイルだけでなく環境変数まで見ないと、実際に接続している先を勘違いします。",
        },
        {
          type: "h2",
          text: "設定値を読む Java コード",
        },
        {
          type: "p",
          text: "ここまでの `spring.datasource` や `server.servlet.context-path` は、Spring Boot 自身が読んで使う設定です。プロジェクト独自の設定キーは、誰かが書いた Java コードが明示的に読み込んで初めて使われます。読み方は主に 2 つです。",
        },
        {
          type: "code",
          title: "application.yml（独自設定の例。申請くんではありません）",
          lang: "yaml",
          code: `app:
  mail:
    from: no-reply@example.com
    retry-count: 3`,
        },
        {
          type: "code",
          title: "@Value（1 つの値を読む。例）",
          lang: "java",
          highlightLines: [3],
          code: `@Service
public class MailService {
  @Value("\${app.mail.from}")
  private String fromAddress;

  public void sendApprovalMail(String to) {
    // fromAddress を使ってメールを組み立てる
  }
}`,
        },
        {
          type: "code",
          title: "@ConfigurationProperties（まとまった設定をクラスに読み込む。例）",
          lang: "java",
          highlightLines: [1, 2],
          code: `@Component
@ConfigurationProperties(prefix = "app.mail")
public class MailProperties {
  private String from; // app.mail.from の値が自動でセットされる
  private int retryCount; // app.mail.retry-count の値が自動でセットされる

  public String getFrom() { return from; }
  public void setFrom(String from) { this.from = from; }
  public int getRetryCount() { return retryCount; }
  public void setRetryCount(int retryCount) { this.retryCount = retryCount; }
}`,
        },
        {
          type: "p",
          text: "画面やログの文言を辿って設定ファイルに着いたら、次はキー名で Java ソースを検索しましょう。`@Value` はキー全体（`app.mail.from`）がそのまま引数に書かれているので、キー全体で見つかります。`@ConfigurationProperties` は `prefix`（`app.mail`）までしか引数に書かれていません。残りの `retry-count` の部分は、ハイフンを取ってキャメルケースにした `retryCount` という Java 側のフィールド名に対応します。キー全体で見つからないときは、`.` で区切った手前の部分（`app.mail` など）で探し直しましょう。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "キーが無いときの動きが違う",
          text: "`@Value(\"\${app.mail.from}\")` のように既定値を書かないと、対応するキーが 1 つも無い場合に、起動時に例外になり、アプリが起動しません。設定漏れにすぐ気づけます（`\${app.mail.from:no-reply@example.com}` のように既定値を書けば起動できます）。一方 `@ConfigurationProperties` は、キーが無ければそのフィールドが `null` や初期値のままになるだけで、起動は失敗しません。設定を変えたのに反映されないときは、キー名の綴りや `prefix` のずれを疑いましょう。",
        },
        {
          type: "h2",
          text: "application.yml 以外の設定ファイルもある",
        },
        {
          type: "p",
          text: "設定は `application.yml`（や `.properties`）だけとは限りません。見慣れないキーで検索しても `application.yml` に無いときは、他の `.properties` / `.yml` ファイルも探しましょう。別ファイルを使う方法は主に 4 つです。",
        },
        {
          type: "h3",
          text: "@PropertySource で読み込む",
        },
        {
          type: "p",
          text: "クラスに付けると、指定したファイルを追加の設定として読み込みます。ファイル名が分かれば、`@PropertySource` の引数に同じファイル名がそのまま書かれているので、それで検索すると読み込んでいる Java クラスが見つかります。標準では `.properties` 用で、`.yml` の書き方には対応していません。`.yml` を指定しても読み込みはエラーになりませんが、入れ子のキーが `app.feature.beta-enabled` のような名前で登録されません。そのため、下の例のように既定値の無い `@Value` で読むと、キーが無いときと同じく、起動時に例外になります。`.yml` を読みたいときは、専用の `PropertySourceFactory` を自作する必要があります。",
        },
        {
          type: "code",
          title: "custom.properties（別ファイルの例）",
          lang: "properties",
          code: `app.feature.beta-enabled=true`,
        },
        {
          type: "code",
          title: "@PropertySource で読み込む（例）",
          lang: "java",
          highlightLines: [2],
          code: `@Configuration
@PropertySource("classpath:custom.properties")
public class FeatureConfig {
  @Value("\${app.feature.beta-enabled}")
  private boolean betaEnabled; // custom.properties の値が自動でセットされる
}`,
        },
        {
          type: "h3",
          text: "spring.config.import で取り込む",
        },
        {
          type: "p",
          text: "クラスを介さず、`application.yml` 自身に書くだけで、指定した別の yml ファイルの中身をそのまま取り込みます。",
        },
        {
          type: "code",
          title: "application.yml で別ファイルを取り込む（例）",
          lang: "yaml",
          code: `spring:
  config:
    import: classpath:extra.yml`,
        },
        {
          type: "code",
          title: "extra.yml（取り込まれる側の例）",
          lang: "yaml",
          code: `app:
  notice:
    message: メンテナンス予定があります`,
        },
        {
          type: "code",
          title: "呼び出し側（例）",
          lang: "java",
          highlightLines: [3],
          code: `@Component
public class NoticeService {
  @Value("\${app.notice.message}")
  private String message; // extra.yml の値が自動でセットされる
}`,
        },
        {
          type: "h3",
          text: "spring.config.additional-location で指定する",
        },
        {
          type: "p",
          text: "起動時の引数や環境変数で、追加の設定ファイルの置き場所を指定する方法です。ソースにも `application.yml` にも痕跡が残らないので、見つからないときは Dockerfile や起動スクリプト、`docker-compose.yml` の環境変数も確認しましょう。",
        },
        {
          type: "code",
          title: "docker-compose.yml で指定する（例）",
          lang: "yaml",
          code: `app:
  environment:
    SPRING_CONFIG_ADDITIONAL_LOCATION: file:/etc/myapp/`,
        },
        {
          type: "code",
          title: "/etc/myapp/application.properties（指定先に置く側の例）",
          lang: "properties",
          code: `app.region=ap-northeast-1`,
        },
        {
          type: "code",
          title: "呼び出し側（例）",
          lang: "java",
          highlightLines: [3],
          code: `@Component
public class RegionInfo {
  @Value("\${app.region}")
  private String region; // /etc/myapp/application.properties の値が自動でセットされる
}`,
        },
        {
          type: "h3",
          text: "XML の property-placeholder で読み込む（古い書き方）",
        },
        {
          type: "p",
          text: "Spring の設定を XML で書いていたころのアプリでは、`<context:property-placeholder>` で `.properties` ファイルを読み込み、`${...}` や `@Value` に反映させる書き方をします。`applicationContext.xml` には、Bean の配線と設定値の読み込みの両方を書くことがあります。Bean の配線の例は、後の項目「トランザクションと同時実行」で扱います。",
          link: {
            label: "トランザクションと同時実行",
            to: "/tracks/java-map/transaction",
          },
        },
        {
          type: "code",
          title: "applicationContext.xml（例。申請くんではありません）",
          lang: "xml",
          highlightLines: [2],
          code: `<context:annotation-config/>
<context:property-placeholder location="classpath:app.properties"/>`,
        },
        {
          type: "callout",
          kind: "trap",
          title: "annotation-config が無いと @Value に値が入らない",
          text: "`<context:property-placeholder>` は `${...}` をファイルの値に置き換える仕組みを登録するだけで、`@Value` アノテーション自体を読む仕組みは別です。XML だけの設定で `<context:annotation-config/>`（または `<context:component-scan>`）が無いと、`@Value` を付けても値は入らず、フィールドは `null` のままになります。",
        },
        {
          type: "p",
          text: "この 4 つは、値がどこから来るかが違うだけです。読み込んだあとの値を Java 側で使う方法は、どれも変わらず `@Value` か `@ConfigurationProperties` です。ただし `@ConfigurationProperties` は Spring Boot のアノテーションなので、Spring Boot を使わない XML だけのアプリでは登場せず、`@Value` だけのことが多いです。",
        },
        {
          type: "h2",
          text: "設定差を疑うとき",
        },
        {
          type: "p",
          text: "ローカルでは動き、別環境ではうまく動かない場合、まず設定差を見ましょう。",
        },
        {
          type: "ul",
          items: [
            "URL",
            "接続ユーザ",
            "プロファイル",
            "コンテキストパス",
            "ファイルパス",
            "メールサーバ",
          ],
        },
        {
          type: "p",
          text: "特に見落としやすいのは次の点です。",
        },
        {
          type: "ul",
          items: [
            "active プロファイルは起動引数で上書きされることがある",
            "`application-dev.yml`（または .properties）用と、本番環境用（`prod`）の設定でログ量が違う。出力先は `logging.file` や、Spring Boot 用の `logback-spring.xml` に書いてあることが多い",
            "`context-path` が違うと CSS が 404 になり、画面だけ崩れる",
            "パスワードは環境変数や別ファイルのことがある",
          ],
        },
      ],
    },
    {
      id: "layers",
      title: "Controller / Service / Repository / Mapper",
      minutes: 9,
      tags: ["Spring"],
      blocks: [
        {
          type: "p",
          text: "画面や API の URL からソースを追うときは、Controller → Service → DB アクセスの層の順で開きます。",
        },
        {
          type: "h2",
          text: "層の役割と辿り方",
        },
        {
          type: "p",
          text: "DB アクセスのクラスは、JPA では Repository、MyBatis では Mapper と呼ぶことが多いです。",
        },
        {
          type: "ul",
          items: [
            "Controller … リクエストの受付と応答",
            "Service … ビジネスロジック（業務として何をするか）",
            "Repository / Mapper … データベースとのやり取り",
          ],
        },
        {
          type: "p",
          text: "申請くんの一覧を例にすると、Service の `findMine` は Mapper を呼ぶだけで、ログインユーザが申請者か承認者になっている未承認の申請だけに絞り込む処理は、Mapper の SQL にあります。",
        },
        { type: "diagram", name: "layers", caption: "探す順番。クラス名が違っても、受付 → ビジネスロジック → DB の流れは同じです。" },
        {
          type: "ol",
          items: [
            "URL を受ける Java メソッド（Spring の `@GetMapping` など）",
            "それが呼ぶ Java メソッド（ビジネスロジック）",
            "DB または外部 API",
          ],
        },
        {
          type: "p",
          text: "ここまでは、Controller → Service → Mapper と分かれている想定です。実際には Service を飛ばして Controller から Mapper を呼ぶなど、並びがずれることがあります。ずれていても、上の順番（受付 → ビジネスロジック → DB）で、今の Java メソッドから呼ばれている先を開いていけば追えます。",
        },
        {
          type: "h2",
          text: "Controller の返し方（出口の 2 パターン）",
        },
        {
          type: "p",
          text: "画面用はテンプレート名（文字列）を返します。Web API 用はオブジェクトを返し、JSON になります。",
        },
        {
          type: "code",
          title: "パターン 1: テンプレート名を返す（画面）",
          lang: "java",
          highlightLines: [9, 10],
          code: `@Controller
@RequestMapping("/requests")
@RequiredArgsConstructor
public class RequestController {
  private final RequestService requestService;

  @GetMapping
  public String list(Model model, @AuthenticationPrincipal LoginUser user) {
    model.addAttribute("applications", requestService.findMine(user.getId()));
    return "request/list";
  }
}`,
        },
        {
          type: "p",
          text: "URL を受ける Java メソッドは `list` です。その中で呼んでいる `requestService.findMine` が、次に開く Java メソッドです。`return \"request/list\"` は、HTML テンプレートの場所を指します。",
        },
        {
          type: "ul",
          items: [
            "サーバが `templates/request/list.html` を組み立てて、ブラウザへ HTML を届ける",
            "表示がおかしいときは templates も見ましょう",
          ],
        },
        {
          type: "code",
          title: "パターン 2: オブジェクトを返す（Web API）",
          lang: "java",
          highlightLines: [9, 10, 11],
          code: `@RestController
@RequestMapping("/api/requests")
@RequiredArgsConstructor
public class RequestApiController {
  private final RequestService requestService;

  @GetMapping
  public List<RequestResponse> list(@AuthenticationPrincipal LoginUser user) {
    return requestService.findMine(user.getId()).stream()
        .map(RequestResponse::from)
        .toList();
  }
}`,
        },
        {
          type: "ul",
          items: [
            "return のオブジェクトが JSON に変換されて届く",
            "templates は使わない",
            "データの中身だけおかしいときは Network タブの JSON を確認しましょう",
          ],
        },
        {
          type: "p",
          text: "同じ RequestService を呼んでも、出口が HTML か JSON かで、クライアントが受け取るものが変わります。辿る順番は同じです。最後に見る場所だけ切り替えましょう。",
        },
        {
          type: "p",
          text: "ブラウザが JSON から画面を組む例は、Web の基礎の「Web API から JSON を受け取る」から順に説明します。",
          link: {
            label: "Web API から JSON を受け取る",
            to: "/tracks/web/api-json",
          },
        },
        {
          type: "p",
          text: "上の 2 つの例の `requestService` フィールドには、値を代入する行がありません。値を入れているのは Spring です。仕組みは次の項目「DI とインタフェース」で扱います。",
          link: {
            label: "DI とインタフェース",
            to: "/tracks/java-map/di",
          },
        },
        { type: "quiz", id: "java-layer" },
      ],
    },
    {
      id: "di",
      title: "DI とインタフェース",
      minutes: 8,
      tags: ["Java 全般", "Spring", "MyBatis"],
      blocks: [
        {
          type: "p",
          text: "Controller や Service のソースを読むと、別のクラスを使うためのフィールドに、値を代入する行が無いことがよくあります。この項目では、その値の入り方と、フィールドの型がインタフェースのときに実際に動くクラスの探し方を説明します。",
        },
        {
          type: "h2",
          text: "代入が無いのに、フィールドに値が入っている",
        },
        {
          type: "code",
          title: "RequestService.java（申請くん・抜粋）",
          lang: "java",
          highlightLines: [4, 5],
          code: `@Service
@RequiredArgsConstructor
public class RequestService {
  private final RequestMapper requestMapper;
  private final MailService mailService;

  public List<RequestEntity> findMine(Long userId) {
    return requestMapper.findMine(userId);
  }
}`,
        },
        {
          type: "p",
          text: "ソースに代入が無いので、`requestMapper` には値が入っていないように見えます。それなら `findMine` は `NullPointerException` になるはずですが、実際には動きます。値を入れているのは Spring です。アプリの起動時にインスタンスを作り、それを使うクラスに渡します。自分で `new` する場合と比べると、次のようになります。",
        },
        { type: "diagram", name: "di-flow" },
        {
          type: "p",
          text: "Spring が作って管理するオブジェクトを Bean と呼びます。使うオブジェクトをこのように外から渡す作り方を、DI（依存性の注入）と呼びます。",
        },
        {
          type: "p",
          text: "Bean は、特に指定しなければ 1 つだけ作られます。図のとおり、使うクラスすべてに同じインスタンスが入り、どのリクエストでもそれが使われます。このように、1 つのインスタンスを共有する作り方をシングルトンと呼びます。",
        },
        {
          type: "p",
          text: "では、`RequestService` のフィールドにはどこで値が代入されているのでしょうか。代入しているのはコンストラクタです。このコンストラクタは、`@RequiredArgsConstructor`（Lombok というライブラリのアノテーション）がコンパイル時に作ります。そのため、コンストラクタも代入もソースには書かれていません。Spring はこのコンストラクタを呼ぶときに Bean を渡します。",
        },
        {
          type: "p",
          text: "古いアプリには、コンストラクタを使わずに、フィールドに直接 `@Autowired` を付けて Bean を受け取る書き方も多いです。この書き方では、Spring はインスタンスを作ったあとで、フィールドに Bean を入れます。",
        },
        {
          type: "code",
          title: "例（申請くんではありません）",
          lang: "java",
          highlightLines: [3, 6],
          code: `@Service
public class RequestService {
  @Autowired
  private RequestMapper requestMapper;

  @Autowired
  private MailService mailService;
}`,
        },
        {
          type: "h2",
          text: "どのクラスが Bean になるか",
        },
        {
          type: "p",
          text: "Bean として登録する印のうち、よく使うのは次の 4 つです。",
        },
        {
          type: "table",
          headers: ["印", "登録されるもの", "申請くんの例"],
          rows: [
            ["`@Controller` / `@Service` / `@Component` など", "印の付いたクラス（コンポーネントスキャンで探す）", "`RequestService`、`LoggingJavaMailSender`"],
            ["`@Configuration` のクラスの中の `@Bean`", "`@Bean` を付けた Java メソッドの戻り値", "`SecurityConfig` の `passwordEncoder`"],
            ["`@MapperScan`", "指定したパッケージの Mapper インタフェース。実装は MyBatis が作る", "`RequestMapper`"],
            ["XML の `<bean>`", "XML に書いたクラス", "無い"],
          ],
        },
        {
          type: "p",
          text: "Bean のはずのクラスに印が見つからないときは、XML で登録していることがあります。クラス名で XML のファイルも検索しましょう。",
        },
        {
          type: "h2",
          text: "呼び出し先がインタフェースのとき",
        },
        {
          type: "p",
          text: "インタフェースは Java メソッドの名前と引数、戻り値を決めた型です。処理の中身はふつう実装クラスに書きます。フィールドの型がインタフェースなら、実際に動くのは実装クラスのどれかです。申請くんの `MailService` で辿ってみましょう。",
        },
        {
          type: "code",
          title: "MailService.java（申請くん・抜粋）",
          lang: "java",
          highlightLines: [4, 8],
          code: `@Service
@RequiredArgsConstructor
public class MailService {
  private final JavaMailSender mailSender;

  public void notifyApplicant(RequestEntity request) {
    // （件名や本文の組み立てと、例外の処理は省略）
    mailSender.send(message);
  }
}`,
        },
        {
          type: "steps",
          items: [
            {
              title: "定義へジャンプする",
              text: "`JavaMailSender` で定義へジャンプすると、Spring のインタフェースに着きます。処理の中身はありません。",
            },
            {
              title: "実装クラスを一覧する",
              text: "`JavaMailSender` にカーソルを置いたまま、実装へジャンプしましょう。一覧には、申請くんの `LoggingJavaMailSender` と、Spring が用意している `JavaMailSenderImpl` の 2 つが出ます。どちらが使われるかは、一覧だけでは分かりません。",
            },
            {
              title: "Bean になっているものを選ぶ",
              text: "Bean になっているのは、`@Component` が付いた `LoggingJavaMailSender` だけです。`JavaMailSenderImpl` は使われません。`LoggingJavaMailSender` のソースには `@Primary` も付いていますが、`JavaMailSender` の Bean はほかに無いので、使われるクラスは変わりません。",
            },
          ],
        },
        {
          type: "p",
          text: "つまり、`mailSender` に入っているのは `LoggingJavaMailSender` です。開いてみると、メールは送らずに、送信内容をログに出しているだけでした。",
        },
        {
          type: "h2",
          text: "実装クラスが複数あるとき",
        },
        {
          type: "p",
          text: "同じ型の Bean が 2 つ以上あるときは、次の印で使うものが決まります。",
        },
        {
          type: "table",
          headers: ["印", "決まり方"],
          rows: [
            ["`@Primary`", "候補が複数あるとき、この印の付いた Bean を渡す"],
            ["`@Qualifier(\"名前\")`", "受け取る側で、渡してほしい Bean の名前を指定する"],
            ["`@Profile(\"名前\")`", "指定したプロファイルで起動したときだけ、Bean として登録する"],
          ],
        },
        {
          type: "p",
          text: "`@Profile` を使って、本番環境と検証用環境で実装を切り替えているアプリもあります。どのプロファイルで起動しているかは、起動ログの `The following 1 profile is active` のような行で確認しましょう。",
        },
        {
          type: "p",
          text: "どの実装が使われているかをソースから決めきれないときは、デバッガで止めて、フィールドに入っているオブジェクトのクラス名を確認しましょう。",
        },
        {
          type: "h2",
          text: "Bean が見つからないとき",
        },
        {
          type: "p",
          text: "コンストラクタに渡す Bean が無いと、アプリは起動しません。起動ログの末尾には次のように出ます。",
        },
        {
          type: "code",
          title: "例（申請くんの LoggingJavaMailSender を、一時的に Bean にしないで起動したとき）",
          lang: "text",
          highlightLines: [7],
          code: `***************************
APPLICATION FAILED TO START
***************************

Description:

Parameter 0 of constructor in jp.co.example.shinsei.service.MailService required a bean of type 'org.springframework.mail.javamail.JavaMailSender' that could not be found.`,
        },
        {
          type: "p",
          text: "`MailService` のコンストラクタの最初の引数（`JavaMailSender`）に渡す Bean が無いという意味です。まず、Bean にしたいクラス（ここでは `LoggingJavaMailSender`）に登録の印が付いているかを確認しましょう。印が付いていても、`@Profile` の指定で、今のプロファイルでは登録されないことがあります。コンポーネントスキャンの対象のパッケージの外にあるクラスも登録されません。反対に、候補が 2 つ以上あって 1 つに決まらないときは、`required a single bean, but 2 were found` と出ます。",
        },
        { type: "quiz", id: "java-di" },
      ],
    },
    {
      id: "threads",
      title: "プロセスとスレッド",
      minutes: 6,
      tags: ["Java 全般"],
      blocks: [
        {
          type: "p",
          text: "同じアプリに、複数の利用者からリクエストが届くことがあります。アプリは、1 件の応答が終わるのを待たずに、ほかのリクエストの処理も進められます。ここでは、複数の処理を進める仕組みを見ます。",
        },
        { type: "h2", text: "プロセスの中でスレッドが動く" },
        {
          type: "p",
          text: "プロセスは、実行中のプログラムの単位です。申請くんを 1 回起動すると、1 つの Java プロセスが動きます。",
        },
        {
          type: "p",
          text: "スレッドは、プロセスの中で処理を進める単位です。1 つのプロセスの中に、複数のスレッドが動くことがあります。それぞれが、Java メソッドを呼び、計算や DB への問い合わせなどを進めます。",
        },
        {
          type: "p",
          text: "CPU（中央処理装置）は、プログラムの命令を実行する装置です。CPU は、実行するスレッドを切り替えながら、複数のスレッドを少しずつ進めます。CPU のコア（命令を実行する部分）が複数あれば、同じ瞬間に別のスレッドが実行されることもあります。",
        },
        { type: "h2", text: "別のリクエストを同時に処理する" },
        {
          type: "p",
          text: "申請くんで、山田が一覧を開き、佐藤が申請を登録する場面を考えます。Tomcat は、リクエストを処理するスレッドを複数用意し、それぞれに処理を割り当てます。",
        },
        {
          type: "diagram",
          name: "process-threads",
          caption: "申請くんの構成の例です。1 つの Java プロセスの中で、別々のスレッドがリクエストを処理します。",
        },
        {
          type: "p",
          text: "この例では、1 つのスレッドが Controller → Service → Mapper の順に Java メソッドを呼びます。呼び出した Java メソッドが終わるのを待って、次へ進みます。クラスごとに別のスレッドが動くわけではありません。",
        },
        {
          type: "p",
          text: "山田の処理が DB の応答を待っていても、佐藤の処理は別のスレッドで進められます。ただし、リクエストを処理するスレッドがすべて使用中なら、新しいリクエストは待たされることがあります。",
        },
        {
          type: "diagram",
          name: "thread-pool",
          caption: "スレッドの数は例です。実際の数や、待てる件数は Tomcat の設定で決まります。",
        },
        {
          type: "p",
          text: "別のスレッドへ処理を渡し、完了を待たずに先へ進む書き方もあります。これは非同期処理の書き方の 1 つです。その場合、1 つのリクエストでも、途中から別のスレッドが処理することがあります。",
        },
        { type: "h2", text: "スレッド間で共有される値" },
        {
          type: "p",
          text: "スレッドごとに、呼び出している Java メソッドの位置や、ローカル変数は分かれます。一方、同じプロセスの中のオブジェクトは、複数のスレッドから使われることがあります。ローカル変数そのものはスレッドごとでも、その変数が参照するオブジェクトは、ほかのスレッドと同じものの場合があります。",
        },
        {
          type: "p",
          text: "Spring の Controller や Service は、通常、同じインスタンスを複数のリクエストで使います。そのフィールドに山田の検索条件を保存すると、山田の処理が終わる前に、佐藤の処理が別の条件で上書きすることがあります。スレッドが分かれていても、共有する値は別々にはなりません。",
        },
        {
          type: "diagram",
          name: "shared-field",
          caption: "山田の処理の途中で、佐藤の処理がフィールドを上書きする例です。クラス名やフィールド名は説明用です。",
        },
        {
          type: "p",
          text: "複数のスレッドから同時に使われても、正しく動く性質をスレッドセーフと呼びます。具体例は、後のシナリオ「[障害調査] 同時に検索すると、別の利用者の検索条件で結果が出る」で扱います。",
          link: {
            label: "[障害調査] 同時に検索すると、別の利用者の検索条件で結果が出る",
            to: "/tracks/scenario/shared-state",
          },
        },
        { type: "h2", text: "スレッド名の使い回し" },
        {
          type: "p",
          text: "アプリログには、`[nio-8080-exec-3]` のようなスレッド名が出ることがあります。その行を出力したスレッドの名前で、同じ処理のログを揃える手がかりになります。",
        },
        {
          type: "code",
          title: "例（1 回目の検索が終わったあとに、同じスレッドで別の検索を処理した場合）",
          lang: "text",
          code: `04:12:03.100 DEBUG [nio-8080-exec-3] j.c.e.s.service.InvestigationService : search user=7 title=休暇
04:12:05.100 DEBUG [nio-8080-exec-3] j.c.e.s.service.InvestigationService : search user=3 title=交通費`,
        },
        {
          type: "p",
          text: "角括弧の中の `nio-8080-exec-3` がスレッド名です。2 行とも同じ名前ですが、1 行目の `user=7` は山田、2 行目の `user=3` は佐藤です。1 つのスレッドは、リクエストを 1 件ずつ処理します。そのため、山田の検索が終わったあと、同じスレッドが佐藤の検索に使われたと分かります。",
        },
        {
          type: "diagram",
          name: "thread-reuse",
          caption: "上のログ例の 2 行を、時間の順に並べた図です。",
        },
        {
          type: "p",
          text: "スレッド名だけでログを集めると、このように別の利用者の操作が混ざります。反対に、非同期処理を使っている箇所では、同じリクエストのログが途中から別のスレッド名で出ることがあります。ログを追うときは、操作した時刻と、利用者や申請の ID も合わせて確認しましょう。詳しい手順は「アプリのログで処理を追う」で扱います。",
          link: { label: "アプリのログで処理を追う", to: "/tracks/troubleshoot/log-follow" },
        },
      ],
    },
    {
      id: "transaction",
      title: "トランザクションと同時実行",
      minutes: 13,
      tags: ["Spring", "MySQL"],
      blocks: [
        {
          type: "p",
          text: "トランザクションの基本を押さえたうえで、Service のメソッドに付いている `@Transactional` や、DB の分離レベルが、具体的に何を保証していて、何を保証していないかを見ます。",
        },
        {
          type: "h2",
          text: "トランザクションとは",
        },
        {
          type: "p",
          text: "DB のトランザクションは、複数の SQL による変更をひとまとまりとして扱う仕組みです。ひとまとまりにした変更は、すべて DB に反映されるか、1 つも反映されないかのどちらかになります。途中の SQL まで反映された状態のまま残ることはありません。",
        },
        {
          type: "p",
          text: "すべての変更を確定することをコミットと呼びます。途中で失敗したときなどに、そのトランザクションで行った変更をすべて取り消すことをロールバックと呼びます。申請の状態更新と承認履歴の追加を、同じトランザクションで行う説明用の例を見ましょう。",
        },
        { type: "diagram", name: "db-transaction" },
        {
          type: "h2",
          text: "@Transactional が保証すること",
        },
        {
          type: "p",
          text: "`@Transactional` は、そのメソッドの処理を 1 つのトランザクションにする印です。途中で `RuntimeException` や `Error` のような非検査例外が起き、メソッドの外へ投げられると、既定でロールバックされます。検査例外では `rollbackFor` を指定しない限りロールバックされません。",
        },
        {
          type: "p",
          text: "次のコードは、図とは別の例です。申請の状態を更新したあとに、申請者へメールを送ります。",
        },
        {
          type: "code",
          highlightLines: [7],
          title: "例（承認処理）",
          lang: "java",
          code: `@Transactional
public void approve(Long requestId, Long approverId) {
  RequestEntity request = requestMapper.findById(requestId, approverId);
  // 権限・状態のチェック（省略）
  request.setStatus("APPROVED");
  requestMapper.update(request);
  mailService.notifyApplicant(request);
}`,
        },
        {
          type: "callout",
          kind: "note",
          title: "DB 以外は取り消せない",
          text: "メール送信のような DB 以外への操作は、`@Transactional` の対象外です。ロールバックしても、送ってしまったメールは戻りません。",
        },
        {
          type: "p",
          text: "ここで保証されているのは「1 つのリクエストの中の一貫性」だけです。別のリクエストが同時に来ることは、`@Transactional` の範囲外です。",
        },
        {
          type: "h2",
          text: "アノテーションが無いこともある",
        },
        {
          type: "p",
          text: "ここまでは `@Transactional` を前提にしましたが、同じことを別の書き方で行っているアプリもあります。`@Transactional` で検索してもヒットしないときは、次のような書き方を疑いましょう。",
        },
        {
          type: "h3",
          text: "XML でのトランザクション宣言",
        },
        {
          type: "p",
          text: "Spring の設定を XML で書いていたころからのアプリでは、Java のクラスにアノテーションを付けず、XML 側でトランザクションの対象メソッドを指定していることがあります。",
        },
        {
          type: "code",
          title: "例（applicationContext.xml。申請くんではありません）",
          lang: "xml",
          code: `<tx:advice id="txAdvice" transaction-manager="transactionManager">
  <tx:attributes>
    <tx:method name="approve*" propagation="REQUIRED"/>
    <tx:method name="find*" read-only="true"/>
  </tx:attributes>
</tx:advice>
<aop:config>
  <aop:pointcut id="serviceMethods"
      expression="execution(* jp.co.example.shinsei.service.*.*(..))"/>
  <aop:advisor advice-ref="txAdvice" pointcut-ref="serviceMethods"/>
</aop:config>`,
        },
        {
          type: "p",
          text: "`<tx:method name=\"approve*\" .../>` のように、メソッド名のパターンで対象を指定します。Java のソースだけを検索しても見つからないので、`applicationContext.xml` のような設定ファイルも確認しましょう。",
        },
        {
          type: "h3",
          text: "プログラムでのトランザクション管理",
        },
        {
          type: "p",
          text: "メソッド全体ではなく、一部分だけをトランザクションにしたいときは、`TransactionTemplate` を使って明示的に範囲を書くこともあります。",
        },
        {
          type: "code",
          highlightLines: [2, 3, 4, 5, 6, 7],
          title: "例",
          lang: "java",
          code: `public void approve(Long requestId, Long approverId) {
  RequestEntity request = transactionTemplate.execute(status -> {
    RequestEntity found = requestMapper.findById(requestId, approverId);
    found.setStatus("APPROVED");
    requestMapper.update(found);
    return found;
  });
  mailService.notifyApplicant(request);
}`,
        },
        {
          type: "p",
          text: "`transactionTemplate.execute(...)` の中だけがトランザクションです。メソッド全体ではなく、必要な範囲だけをトランザクションにできます。",
        },
        {
          type: "h2",
          text: "分離レベル（アイソレーションレベル）",
        },
        {
          type: "p",
          text: "同時に動いている複数のトランザクションが、お互いの変更をどこまで見えるようにするかを決める設定です。DB によって既定値は違います。MySQL（InnoDB）の既定は `REPEATABLE READ` です。",
        },
        {
          type: "p",
          text: "分離レベルを上げるほど、他のトランザクションの影響を受けにくくなりますが、待たされることも増えます。ここでは分離レベルの細かい違いより、「読んでから書く」処理がなぜ危ういかを見ます。",
        },
        {
          type: "h2",
          text: "既定の分離レベルと「読んでから書く」処理",
        },
        {
          type: "p",
          text: "承認処理を例にします。読んで判定し、それから更新するという順番自体に隙があります。`findById` の SELECT は、`update` より前に終わっており、その後の `update` には状態の条件が付いていません。ほぼ同時刻に来た 2 つのリクエストは、どちらも同じ `PENDING` を読み、どちらも判定を通過してしまいます。",
        },
        {
          type: "p",
          text: "既定の `REPEATABLE READ` では、この隙は埋まりません。普通の SELECT はレコードをロックしないからです。あとから来た側の `update` は、先に来た側がまだ確定していなければ、確定するまで待たされます。ただし `WHERE` に状態の条件が無いので、待ったあとにそのまま更新します。実際にこれが起きた例は、「実務のシナリオ」の「承認すると、申請者に確認メールが 2 通届く」で扱います。",
          link: {
            label: "承認すると、申請者に確認メールが 2 通届く",
            to: "/tracks/scenario/duplicate-mail",
          },
        },
        {
          type: "p",
          text: "MySQL で `SERIALIZABLE` まで上げれば、二重の承認は防げます。ただし、片方がデッドロックで失敗するので、その失敗をエラーとして返すか、やり直す処理が要ります。ほかの処理の待ちも増えます。この隙を埋めるためだけに分離レベルを上げるより、次の 2 つの書き方で守ることが多いです。",
        },
        {
          type: "h2",
          text: "同時実行から守る 2 つの書き方",
        },
        {
          type: "h3",
          text: "楽観ロック：更新の条件に前提を含める",
        },
        {
          type: "p",
          text: "`UPDATE` の `WHERE` に、更新前提の状態を含める方法です。実際に更新できた件数（0 件か 1 件か）で、他の処理が先に進んでいなかったかを判定します。DB 側で実際にレコードを専有するわけではないので「楽観」と呼びます。",
        },
        {
          type: "code",
          title: "対処例（RequestMapper.xml）",
          lang: "xml",
          code: `<update id="update">
  UPDATE t_request
     SET status = 'APPROVED', updated_at = NOW()
   WHERE id = #{id}
     AND status = 'PENDING'
</update>`,
        },
        {
          type: "code",
          title: "対処例（Service 側の判定）",
          lang: "java",
          code: `int updated = requestMapper.update(request);
if (updated == 0) {
  throw new ConflictException("この申請は承認できません");
}`,
        },
        {
          type: "p",
          text: "先に `update` した側だけが 1 件更新でき、あとから来た側は 0 件になります。0 件なら、他の処理がすでに状態を変えていたと分かります。",
        },
        {
          type: "h3",
          text: "悲観ロック：先にレコードをロックする",
        },
        {
          type: "p",
          text: "`SELECT ... FOR UPDATE` で、読む時点からレコードをロックする方法です。あとから来たトランザクションは、先のトランザクションが確定するまで待たされます。",
        },
        {
          type: "code",
          title: "例",
          lang: "sql",
          code: `SELECT * FROM t_request WHERE id = ? FOR UPDATE;`,
        },
        {
          type: "p",
          text: "待たされたトランザクションは、先の変更が確定したあとに読むことになるので、`status` がもう `PENDING` ではないと判定できます。待ちが増える分、ロックする範囲と時間は短くしましょう。",
        },
        {
          type: "callout",
          kind: "warn",
          title: "デッドロック",
          text: "複数のレコードを別々の順番でロックすると、お互いが相手の解放を待ち続けるデッドロックが起きることがあります。ロックする順番はそろえましょう。",
        },
        {
          type: "p",
          text: "どちらを選ぶかは、競合の起きやすさと、待たされてよいかで判断します。競合が稀なら楽観ロック、確実に守りたいなら悲観ロックを使うことが多いです。",
        },
        { type: "quiz", id: "java-transaction" },
      ],
    },
    {
      id: "view-static",
      title: "テンプレートと静的ファイル",
      minutes: 8,
      tags: ["Spring", "Thymeleaf"],
      blocks: [
        {
          type: "p",
          text: "申請くんの一覧を例に、置き場所と読み込み方を見ます。",
        },
        {
          type: "h2",
          text: "テンプレート（templates）",
        },
        {
          type: "p",
          text: "HTML は `src/main/resources/templates` 配下に置きます。Controller が名前で指定したテンプレートを組み立てて、その HTML をブラウザへ届けます。たとえば `return \"request/list\"` なら `templates/request/list.html` を組み立てます。",
        },
        {
          type: "code",
          title: "RequestController.java（抜粋）",
          lang: "java",
          highlightLines: [11],
          code: requestControllerSample,
        },
        { type: "diagram", name: "view-file", caption: "`return \"request/list\"` が `templates/request/list.html` を指します。" },
        {
          type: "p",
          text: "`@RestController` は templates を使いません。「Controller / Service / Repository / Mapper」で説明したように、JSON を返す Web API では出口が JSON になることが多いです。",
          link: {
            label: "Controller / Service / Repository / Mapper",
            to: "/tracks/java-map/layers",
          },
        },
        {
          type: "h2",
          text: "静的ファイル（static）",
        },
        {
          type: "p",
          text: "CSS や JS は Java ではなく `src/main/resources/static` 配下に置きます。テンプレートの head から読み込みます。",
        },
        {
          type: "code",
          title: "fragments/layout.html（抜粋）",
          lang: "html",
          highlightLines: [2, 3],
          code: shinseiLayoutStaticSnippet,
        },
        {
          type: "p",
          text: "`th:href=\"@{/css/app.css}\"` は、`context-path` を含めた URL に変換されます。申請くんでは `/shinsei/css/app.css` のように見えます。",
        },
        {
          type: "p",
          text: "同じ head の `<script>` に付いている `defer` は、HTML を最後まで読み終えてから JavaScript を実行する指定です。「HTML / CSS / JavaScript の役割」の「ページを開いたときの順番」で扱いました。",
          link: {
            label: "HTML / CSS / JavaScript の役割",
            to: "/tracks/web/front-roles",
          },
        },
        {
          type: "code",
          title: "static/css/app.css（抜粋）",
          lang: "css",
          code: shinseiAppCssSnippet,
        },
        {
          type: "code",
          title: "static/js/app.js（抜粋）",
          lang: "javascript",
          code: shinseiAppJsSnippet,
        },
        {
          type: "p",
          text: "`static/js` には `app.js` のほかに `list.js` と `form.js` もあります。今見た `app.js` の確認ダイアログは申請詳細画面の承認ボタン用で、一覧画面の承認ボタンを押したときに動く JavaScript は `list.js` の方です。1 つの画面が複数の JS ファイルを読み込むことは珍しくありません。",
        },
        {
          type: "p",
          text: "ブラウザは HTML のあと、CSS と JS を別リクエストで取りに行きます。これらの静的ファイルは、Controller や Service を通りません。ただし Filter や、内蔵のサーブレットコンテナ自体は通ることがあります。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "見た目だけ崩れる",
          text: "画面は出るのに CSS だけ適用されないときは、Network タブで `/shinsei/css/app.css` が 404 になっていないかを見ましょう。ファイルの有無と URL のずれが多いです。崩れた画面の例は、シナリオ章の「一覧は出るが、画面だけ崩れている」にあります。",
        },
        {
          type: "h3",
          text: "HTML に直接書く CSS と JS",
        },
        {
          type: "p",
          text: "CSS や JS をテンプレートや HTML に直接書いている画面もあります。申請くんは static に分けて置いていますが、見た目や動きを直すときは templates 内も見ましょう。",
        },
        {
          type: "ul",
          items: [
            "<style>",
            "<script>",
            "onclick などの属性",
          ],
        },
        {
          type: "code",
          title: "HTML に直接書く例",
          lang: "html",
          code: `<style>
  .warn { color: #c00; }
</style>
<button type="button" onclick="return confirm('本当に削除しますか？')">削除</button>
<script>
  function confirmDelete() { /* ... */ }
</script>`,
        },
      ],
    },
    {
      id: "template-read",
      title: "テンプレートの読み方",
      minutes: 12,
      tags: ["Spring", "Thymeleaf"],
      blocks: [
        {
          type: "p",
          text: "サーバが HTML を組み立てるアプリでは、画面の文言、ボタンの有無、送信先は、その多くがテンプレートに書かれています。",
        },
        {
          type: "p",
          text: "申請くんは Thymeleaf を使っています。JSP や FreeMarker など別のテンプレートエンジンでも、Model に載せた名前と HTML 側の参照、form の action、表示条件を突き合わせるという読み方は同じです。",
        },
        {
          type: "h2",
          text: "テンプレートファイルの特定",
        },
        {
          type: "p",
          text: "Controller の return が返す文字列が、templates 配下のパスになります。前の項目の図のとおりです。",
        },
        {
          type: "h2",
          text: "共通部分（フラグメント）",
        },
        {
          type: "p",
          text: "フラグメントは、テンプレートの一部に名前を付け、ほかのテンプレートから差し込んで使う仕組みです。複数の画面で共通する HTML を、1 か所にまとめて共有できます。",
        },
        {
          type: "p",
          text: "申請くんの画面は、共通部分と個別部分に分かれています。ヘッダと CSS は全画面で共通なので、`fragments/layout.html` にまとめています。一覧の表や詳細の項目など、画面ごとに変わる部分は、`request/list.html` や `request/detail.html` のように、画面ごとのファイルに書きます。",
        },
        {
          type: "p",
          text: "画面ごとのファイルは `th:replace` で共通の `layout.html` を読み込みます。そのため `list.html` を開くと、その画面固有の <main> だけが見えます。共通のヘッダや CSS を追うときは `layout.html` も開きましょう。",
        },
        {
          type: "diagram",
          name: "template-fragment",
        },
        {
          type: "code",
          title: "fragments/layout.html（抜粋）",
          lang: "html",
          codeScope: "fragment-common",
          highlightLines: [19],
          code: `<!-- ① ヘッダ（共通） -->
<html th:fragment="layout (title, content)">
<head>
  <title th:text="\${title} + ' | 申請くん'">申請くん</title>
  <!-- ② CSS（共通） -->
  <link rel="stylesheet" th:href="@{/css/app.css}" />
</head>
<body>
  <header class="app-header">
    <a class="app-logo" th:href="@{/requests}">申請くん</a>
    <nav>
      <a th:href="@{/requests}">申請一覧</a>
      <a th:href="@{/requests/history}">申請履歴</a>
      ...
    </nav>
    <button type="submit" class="btn-text">ログアウト</button>
  </header>
  <!-- ③ main の枠。list.html などの <main> が入る -->
  <main class="app-main" th:insert="\${content}"></main>
</body>
</html>`,
        },
        {
          type: "code",
          title: "request/list.html（先頭）",
          lang: "html",
          codeScope: "fragment-individual",
          highlightLines: [1],
          code: `<html th:replace="fragments/layout :: layout(title='申請一覧', content=~{::main})">
<!-- ③ 個別（この画面の <main>） -->
<main>
  <h1>申請一覧</h1>
  <table class="data">
    <thead>
      <tr><th>件名</th><th>ステータス</th><th>操作</th></tr>
    </thead>
    <tbody>
      ...
    </tbody>
  </table>
</main>`,
        },
        {
          type: "p",
          text: "`fragments/layout :: layout` は、共通の `layout.html` を指します。`list.html` の <main>（一覧固有の部分）が、`layout.html` の <main> に入ります。",
        },
        {
          type: "h2",
          text: "Controller からテンプレートへの値の渡し方",
        },
        {
          type: "p",
          text: "テンプレートが参照する名前は、Controller が Model に載せたキーです。書き方はいくつかありますが、いずれもテンプレートに出ているキー名を、Controller 側で探せばよいです。",
        },
        {
          type: "table",
          headers: ["Controller の書き方", "テンプレートでの名前", "補足"],
          rows: [
            ["`model.addAttribute(\"applications\", list)`", "`${applications}`", "いちばん多い。申請くんはこの形"],
            ["`mav.addObject(\"applications\", list)` と `ModelAndView`", "`${applications}`", "`addAttribute` と同じ。戻り値が `ModelAndView`"],
            ["`model.put(\"applications\", list)` と Map", "`${applications}`", "引数が Map のとき。Model と同じ役割"],
            ["`@ModelAttribute(\"form\") RequestForm form`", "`${form}`", "フォーム表示・送信の両方で使うことがある"],
            ["`@ModelAttribute` メソッド（Controller 内）", "メソッドが返すキー名", "全画面に共通の値を載せる。各メソッドの前に実行される"],
            ["`redirectAttributes.addFlashAttribute(\"msg\", ...)`", "`${msg}`", "リダイレクト後の 1 回だけ。登録完了メッセージなど"],
          ],
        },
        {
          type: "p",
          text: "値は、リストやオブジェクト 1 件、文字列など何でも載せられます。テンプレートでは `${applications}` のようにキー名で取り出し、オブジェクトなら `${item.title}` のようにプロパティを辿ります。",
        },
        {
          type: "code",
          title: "書き方 A: Model に載せて、テンプレート名を return（申請くん）",
          lang: "java",
          highlightLines: [9],
          code: `@Controller
@RequestMapping("/requests")
@RequiredArgsConstructor
public class RequestController {
  private final RequestService requestService;

  @GetMapping
  public String list(Model model, @AuthenticationPrincipal LoginUser user) {
    model.addAttribute("applications", requestService.findMine(user.getId()));
    return "request/list";
  }
}`,
        },
        {
          type: "code",
          title: "書き方 B: テンプレート名も値も ModelAndView に載せて return",
          lang: "java",
          highlightLines: [4],
          code: `@GetMapping("/requests")
public ModelAndView list(@AuthenticationPrincipal LoginUser user) {
  ModelAndView mav = new ModelAndView("request/list");
  mav.addObject("applications", requestMapper.findMine(user.getId()));
  return mav;
}`,
        },
        {
          type: "p",
          text: "ここでは Service を飛ばして Mapper を直接呼んでいます。「Controller / Service / Repository / Mapper」で触れた「並びがずれる」例です。",
        },
        {
          type: "callout",
          kind: "note",
          title: "@ModelAttribute は向きが 2 つ",
          text: "`@ModelAttribute` は、書く場所で意味が変わります。\n① 引数に付けると、送られてきたフォームの値をオブジェクトへ詰め、その同じオブジェクトを画面にも渡します。\n② メソッド自体に付けると（引数ではなく）、そのメソッドの戻り値を、Controller 内のどのリクエストでも毎回 Model に足します。\n同じ名前でも別の仕組みなので、混同しないでください。テンプレートを読むときは `${...}` のキー名だけ見れば十分です。",
        },
        {
          type: "p",
          text: "`Model` は、Spring がリクエストごとに作ります。Spring は Java メソッドを呼ぶ前に、この `Model` に値を入れておくことがあります。`@ModelAttribute` メソッドの戻り値や、リダイレクトの前に `addFlashAttribute` で載せた値です。",
        },
        {
          type: "p",
          text: "申請くんの `detail.html` は `${errorMessage}` を参照しています。",
        },
        {
          type: "code",
          title: "request/detail.html（抜粋）",
          lang: "html",
          code: `<p th:if="\${errorMessage}" class="flash error" th:text="\${errorMessage}">この申請は承認できません</p>`,
        },
        {
          type: "p",
          text: "ところが、`detail` の中に `errorMessage` を載せる行はありません。載せているのは承認の `approve` です。ステータスが PENDING ではない申請を承認しようとしたときに、`addFlashAttribute` で `errorMessage` を載せてから詳細へリダイレクトします。",
        },
        {
          type: "code",
          title: "RequestController.java（詳細と承認・抜粋）",
          lang: "java",
          highlightLines: [14, 15, 16],
          code: `@GetMapping("/{id:[0-9]+}")
public String detail(@PathVariable Long id, Model model, @AuthenticationPrincipal LoginUser user) {
  model.addAttribute("requestItem", requestService.findById(id, user.getId()));
  return "request/detail";
}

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
  requestService.approve(id, user.getId());
  return "redirect:/requests";
}`,
        },
        {
          type: "diagram",
          name: "model-flash",
          caption: "例：承認済みの申請（ID 11）を承認しようとしたとき。",
        },
        {
          type: "p",
          text: "テンプレートのキー名が開いている Java メソッドの中に見つからないときは、同じ Controller の `@ModelAttribute` メソッドと、リダイレクト元の `addFlashAttribute` を探しましょう。",
        },
        {
          type: "h2",
          text: "よく見る Thymeleaf の属性",
        },
        {
          type: "table",
          headers: ["属性", "意味", "例"],
          rows: [
            ["`th:each`", "リストの繰り返し。要素ごとに内側のタグを出す", "`th:each=\"item : ${applications}\"`\n申請の件数だけ行が増える"],
            ["`th:text`", "画面に出す文字", "`th:text=\"${item.title}\"`\n画面に「交通費申請」などが出る"],
            ["`th:if` / `th:unless`", "条件が true のときだけタグを出す。ボタンが無い原因になりやすい", "`th:if=\"${item.status == 'PENDING'}\"`\nPENDING の行だけ承認ボタンが出る"],
            ["`th:action` / `th:href`", "form の送信先、リンク先。`@{...}` に書いたパスの前に、`context-path`（申請くんなら `/shinsei`）が付く", "`th:action=\"@{/requests/{id}/approve(id=${item.id})}\"`\n承認ボタンの送信先になる"],
            ["`th:name` / `name`", "フォームの項目名。Controller の `@RequestParam` と対応", "`name=\"title\"`\n送信時の項目名が title になる"],
            ["`th:fragment` / `th:replace`", "共通の HTML を、個別の画面から読み込む", "`layout.html` が共通、`list.html` が個別"],
          ],
        },
        {
          type: "p",
          text: "タグの中にある「交通費申請」「PENDING」などは、プレビュー用のダミーです。実行時は `th:text` の `${...}` が使われます。",
        },
        {
          type: "code",
          title: "templates/request/list.html（抜粋）",
          lang: "html",
          highlightLines: [5, 6],
          code: shinseiListTemplateSnippet,
        },
        {
          type: "p",
          text: "サーバが組み立てたあとは、th: 属性は消え、値だけが残ります。申請くんの一覧は、Mapper の SQL で未承認（`PENDING`）だけに絞り込まれています。テンプレートの `th:if` は、その一覧の各行について、`PENDING` のときだけボタンを出す条件です。この一覧では SQL 側ですでに `PENDING` だけに絞っているため、`th:if` は一覧内では常に true になります。",
        },
        {
          type: "code",
          title: "組み立て後の HTML（ブラウザが受け取る抜粋）",
          lang: "html",
          highlightLines: [5, 15],
          code: shinseiListRenderedSnippet,
        },
        {
          type: "diagram",
          name: "template-rendered",
          caption: "組み立て後の HTML をブラウザが描画したイメージ。申請くんの一覧は未承認だけなので、各行に承認ボタンが出る。",
        },
        {
          type: "h2",
          text: "読む順番",
        },
        {
          type: "ol",
          items: [
            "Controller の return から HTML ファイルを開く",
            "共通のヘッダや CSS は `fragments/layout.html` にある",
            "Model に載せた名前と、`th:each` / `th:text` の `${...}` が一致するか見る",
            "ボタンやリンクが無いときは `th:if` の条件を読む",
            "form の `th:action` と method で指定した送信先と HTTP メソッドが、想定の Controller のマッピングと一致するか見る",
            "POST なのに CSRF エラーなら、hidden の `_csrf` や `th:action` の有無を見る",
            "テンプレートと違う HTML がブラウザに出ているなら、別テンプレートか JS の書き換えを疑う（Elements タブで確認）",
          ],
        },
        {
          type: "callout",
          kind: "note",
          title: "ソースと画面の見比べ",
          text: "テンプレートはサーバ側のファイルです。ブラウザの Elements タブは、組み立て後の HTML です。`th:if` で消えたボタンは、テンプレートにはあっても画面には出ません。実務では、両方を見ましょう。",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-list.jpg",
          alt: "組み立て後の申請一覧画面",
          caption: "一覧は未承認だけです。各行に承認ボタンがあります。承認済みは申請履歴で探します。",
        },
        { type: "quiz", id: "java-template" },
      ],
    },
    {
      id: "mapper-xml",
      title: "mapper.xml の読み方",
      minutes: 13,
      tags: ["MyBatis"],
      blocks: [
        {
          type: "p",
          text: "MyBatis の Mapper は、メソッド宣言だけの Java インタフェースと、SQL を書いた XML ファイルの組であることが多いです。アノテーションだけで SQL を書く方法もありますが、申請くんは XML を使っています。置き場所や細かい動きは、`application.yml` の `mybatis:` に書いてあります。",
        },
        {
          type: "code",
          title: "application.yml の mybatis 設定（申請くん・抜粋）",
          lang: "yaml",
          code: `mybatis:
  mapper-locations: classpath:mapper/*.xml
  type-aliases-package: jp.co.example.shinsei.entity
  configuration:
    map-underscore-to-camel-case: true`,
        },
        {
          type: "h2",
          text: "インタフェースと XML の対応",
        },
        {
          type: "p",
          text: "Java 側は、メソッド宣言だけのインタフェースです。実装クラスはソースに無く、MyBatis が実行時に作ります。XML の `id` と Java のメソッド名が対応しています。",
        },
        {
          type: "code",
          title: "RequestMapper.java（申請くん・抜粋）",
          lang: "java",
          highlightLines: [2],
          code: `public interface RequestMapper {
  List<RequestEntity> findMine(@Param("userId") Long userId);
}`,
        },
        {
          type: "code",
          title: "RequestMapper.xml（申請くん・抜粋）",
          lang: "xml",
          highlightLines: [1],
          code: `<select id="findMine" resultType="RequestEntity">
  SELECT r.id, r.title, r.status, r.applicant_id, r.approver_id, r.applicant_email, r.created_at,
         a.display_name AS applicant_name,
         v.display_name AS approver_name
  FROM t_request r
  JOIN t_user a ON a.id = r.applicant_id
  LEFT JOIN t_user v ON v.id = r.approver_id
  WHERE (r.applicant_id = #{userId}
     OR r.approver_id = #{userId})
    AND r.status = 'PENDING'
  ORDER BY r.created_at DESC
</select>`,
        },
        {
          type: "p",
          text: "`@Param(\"userId\")` が付いた引数の値が、SQL 側の `#{userId}` に渡ります。呼び出し元は、この Java のメソッド名（`findMine`）で参照検索すれば見つかります。",
        },
        {
          type: "h2",
          text: "resultType とカラムの対応",
        },
        {
          type: "p",
          text: "`resultType=\"RequestEntity\"` と書くだけで、SELECT の各カラムが `RequestEntity` のフィールドへ自動で入ります。完全なパッケージ名を書かなくてよいことと、`applicant_id` が `applicantId` というフィールドに対応することには、それぞれ理由があります。さきほどの `application.yml` の 2 行がその答えです。",
        },
        {
          type: "ul",
          items: [
            "`type-aliases-package` … このパッケージ配下のクラスは、クラス名だけで参照できる。`RequestEntity` は `jp.co.example.shinsei.entity.RequestEntity` の型エイリアス",
            "`map-underscore-to-camel-case` … カラム名のスネークケースを、フィールド名のキャメルケースへ自動変換する。`applicant_id` → `applicantId`",
          ],
        },
        {
          type: "callout",
          kind: "note",
          title: "自動変換されないとき",
          text: "この設定が無いプロジェクトでは、SQL 側に `applicant_id AS applicantId` のように別名を付けるか、`resultMap` で対応を書きます。件数は合っているのに一部のフィールドだけ null なら、カラム名とフィールド名の対応がずれていないか疑いましょう。",
        },
        {
          type: "p",
          text: "実際にこれが起きた例は、「実務のシナリオ」の「申請履歴の『承認日時』が、承認済みでも空欄になる」で扱います。",
          link: {
            label: "申請履歴の『承認日時』が、承認済みでも空欄になる",
            to: "/tracks/scenario/history-approved-at",
          },
        },
        {
          type: "h2",
          text: "#{} でパラメータを渡す",
        },
        {
          type: "p",
          text: "`#{userId}` は、実行時に安全な仕組みでバインドされるプレースホルダです。渡す値をそのまま文字列として組み込むわけではなく、`PreparedStatement` の `?` に変換されてから実行されます。",
        },
        {
          type: "callout",
          kind: "warn",
          title: "${} との違い",
          text: "`${}` という書き方もありますが、こちらは値をそのまま SQL の文字列に埋め込みます。渡す値によっては SQL インジェクションの原因になるため、利用者からの入力をそのまま `${}` に渡すのは避けます。`ORDER BY` のカラム名を可変にしたいときなど、値を限られた候補からしか選べない場面で使うことはあります。",
        },
        {
          type: "h2",
          text: "条件によって SQL を変える（動的 SQL）",
        },
        {
          type: "p",
          text: "「検索条件が空なら絞り込まない」のような作りは `<if test=\"...\">` で書きます。申請履歴検索の例です。",
        },
        {
          type: "code",
          title: "RequestMapper.xml の searchHistory（申請くん・抜粋）",
          lang: "xml",
          highlightLines: [2, 3, 4, 5, 6, 7],
          code: `WHERE (r.applicant_id = #{userId} OR r.approver_id = #{userId})
<if test="title != null and title != ''">
  AND r.title LIKE CONCAT('%', #{title}, '%')
</if>
<if test="requestStatus != null and requestStatus != ''">
  AND r.status = #{requestStatus}
</if>`,
        },
        {
          type: "p",
          text: "`test` に書いた条件が true のときだけ、そのタグの中の SQL が組み込まれます。件名が空なら、件名の絞り込み自体が無い SQL になります。この実例は、シナリオの「申請履歴検索の結果が不正」でも使っています。",
          link: {
            label: "申請履歴検索の結果が不正",
            to: "/tracks/scenario/history",
          },
        },
        {
          type: "h2",
          text: "共通の SQL をまとめる（<sql> と <include>）",
        },
        {
          type: "p",
          text: "申請くんの `findMine`・`findById`・`searchHistory` は、FROM・JOIN が同じです。SELECT するカラムも `searchHistory` に `r.updated_at` があるほかは同じです。共通化されておらず、同じ書き方が 3 か所に散らばっています。1 か所だけ直すと、残り 2 か所とずれることがあります。",
        },
        {
          type: "p",
          text: "この重複をまとめる書き方もあります。`<sql>` に 1 つだけ書き、各 `<select>` から `<include>` で差し込む方法です。テンプレートの共通部分を `th:fragment` にまとめたのと同じ考え方です。前の項目「テンプレートの読み方」で見ました。申請くんの実際の XML はこの形ではありませんが、まとめるとしたら次のようになります。",
        },
        {
          type: "code",
          title: "リファクタリング例（申請くんの実際の XML ではありません）",
          lang: "xml",
          highlightLines: [1, 11],
          code: `<sql id="requestSelect">
  SELECT r.id, r.title, r.status, r.applicant_id, r.approver_id, r.applicant_email, r.created_at,
         a.display_name AS applicant_name,
         v.display_name AS approver_name
  FROM t_request r
  JOIN t_user a ON a.id = r.applicant_id
  LEFT JOIN t_user v ON v.id = r.approver_id
</sql>

<select id="findMine" resultType="RequestEntity">
  <include refid="requestSelect" />
  WHERE (r.applicant_id = #{userId}
     OR r.approver_id = #{userId})
    AND r.status = 'PENDING'
  ORDER BY r.created_at DESC
</select>`,
        },
        {
          type: "p",
          text: "`<sql id=\"requestSelect\">` が断片の名前で、`<include refid=\"requestSelect\" />` はその中身をそのまま差し込むという意味です。`findById` も同じ断片を `<include>` すれば、`findMine` との重複は無くなります。`searchHistory` は `r.updated_at` も読むので、この断片をそのまま差し込むと、そのカラムが SELECT から抜けます。",
        },
        {
          type: "callout",
          kind: "note",
          title: "<sql> を使っているプロジェクトでは",
          text: "`<sql>` と `<include>` を使っているプロジェクトでは、`applicant_id` のようなカラム名で検索すると、断片の `<sql>` にもヒットします。断片自体は `<select>` でも `<insert>` でもないので、実行されるカラムや条件を追うときは、それを `<include>` している `<select id=\"...\">` の方を見ましょう。",
        },
        {
          type: "p",
          text: "ログに出た SQL からこの XML を逆に探す手順は、「SQL からソースを探す」の「MyBatis で探す」です。",
          link: {
            label: "MyBatis で探す",
            to: "/tracks/trace/mybatis",
          },
        },
        { type: "quiz", id: "java-mapper-xml" },
      ],
    },
    {
      id: "security-filter",
      title: "Filter / Interceptor / AOP / @ControllerAdvice",
      minutes: 11,
      tags: ["Java 全般", "Spring"],
      blocks: [
        {
          type: "p",
          text: "Controller から Service を追うとき、ソースに書いてある Java メソッド呼び出しだけを見るのでは足りないことがあります。リクエストの前後や、メソッド呼び出しの手前に、別クラスが挟まることがあるためです。呼び出し元のコードには、こうした処理が直接書かれていないことがあります。",
        },
        { type: "diagram", name: "cross-cut", caption: "リクエストの前後と、メソッド呼び出しの手前に挟まります。" },
        {
          type: "table",
          headers: ["種類", "動く位置", "ソースでの見え方"],
          rows: [
            ["Filter", "サーブレットコンテナ。Controller の前（静的ファイルも通ることがある）", "Controller からは呼ばれない。Filter の実装や Spring Security の設定を探す。検索語は `SecurityFilterChain`、`@EnableWebSecurity`。古いアプリでは `WebSecurityConfigurerAdapter`"],
            ["Interceptor", "Spring MVC。Controller の Java メソッドの直前・直後", "`HandlerInterceptor` と `WebMvcConfigurer` の `addInterceptors`。Controller に呼び出しは無い"],
            ["AOP / プロキシ", "Service などの Java メソッド呼び出しの手前", "見た目は `requestService.approve()`。実行時は `$Proxy` や CGLIB を経由する"],
            ["`@ControllerAdvice`", "例外のあと。レスポンスの画面や JSON を別クラスが決める", "throw したメソッドの return を追っても、レスポンスはここで決まる"],
          ],
        },
        {
          type: "callout",
          kind: "tip",
          title: "見逃さないために",
          text: "実際の動きと、ソースから読める処理が食い違うときは、もっと深く探すのではなく、この 4 種類（Filter / Interceptor / AOP / `@ControllerAdvice`）のどれかを疑いましょう。",
        },
        {
          type: "h2",
          text: "Filter と Spring Security",
        },
        {
          type: "p",
          text: "リクエストは Controller の前にフィルタを通ります。ここに原因があると、Controller のブレークポイントで止まりません。Spring Security も、実体は Filter の連鎖です。",
        },
        {
          type: "p",
          text: "代表的な処理には次のようなものがあります。",
        },
        {
          type: "ul",
          items: [
            "ログイン必須",
            "CSRF",
            "文字コード",
          ],
        },
        {
          type: "diagram",
          name: "filters",
          caption: "既定の並びの例。どこで止まるか、何を返すかは設定によって変わります。",
        },
        {
          type: "p",
          text: "Controller の Java メソッドに入らないときは、Spring Security の設定とリクエストの内容を順に確認しましょう。",
        },
        {
          type: "ol",
          items: [
            "対象のパスへのアクセスが許可されているか",
            "POST などのリクエストで、必要な CSRF トークンが送られているか",
            "ログイン時のセッションが有効で、そのセッションの Cookie が送られているか",
            "アプリのコンテキストパスと、アクセス先の URL が合っているか",
          ],
        },
        {
          type: "p",
          text: "未ログインのとき、画面は 302 でログイン画面へ転送し、Web API は 401 で JSON を返すことがよくあります。",
        },
        {
          type: "code",
          title: "静的ファイルの許可漏れの例（申請くんではありません）",
          lang: "java",
          highlightLines: [1],
          code: `.antMatchers("/login", "/css/**").permitAll()
.anyRequest().authenticated();
// /images を許可し忘れると、画像だけ 302 でログインへ
// Spring Boot 3.x では antMatchers ではなく requestMatchers を使う`,
        },
        {
          type: "h2",
          text: "Interceptor",
        },
        {
          type: "p",
          text: "Spring MVC の `HandlerInterceptor` は、Controller の Java メソッドの直前（`preHandle`）と直後（`postHandle` / `afterCompletion`）に動きます。ログ、共通の権限、アクセス記録などで使います。",
        },
        {
          type: "code",
          title: "登録場所（呼び出し元ではない）",
          lang: "java",
          code: `@Override
public void addInterceptors(InterceptorRegistry registry) {
  registry.addInterceptor(accessLogInterceptor)
    .addPathPatterns("/requests/**");
}`,
        },
        {
          type: "p",
          text: "探すときは次の語で検索しましょう。",
        },
        {
          type: "ul",
          items: [
            "`HandlerInterceptor`",
            "`addInterceptors`",
            "`WebMvcConfigurer`",
          ],
        },
        {
          type: "p",
          text: "`preHandle` が false を返すと、Controller に届きません。",
        },
        {
          type: "h2",
          text: "AOP とプロキシ",
        },
        {
          type: "p",
          text: "Spring は `@Transactional` などが付いた Bean を、プロキシ（本体の手前に立つ中継のオブジェクト）で包みます。ほかのクラスに注入されるのはこのプロキシで、呼ばれるとトランザクションの開始などを済ませてから、本体の Java メソッドを呼びます。Service のメソッドを直接呼んでいるように見えても、実行時はプロキシが先に動きます。スタックトレースに出る `$Proxy` や CGLIB は、この経由を通った跡です。",
        },
        {
          type: "ul",
          items: [
            "`@Transactional`",
            "独自の `@Aspect`",
            "メソッドの `@PreAuthorize`",
          ],
        },
        {
          type: "p",
          text: "これらの処理は、Spring の設定とプロキシを通る呼び出しによって動きます。Java メソッドの本体だけでなく、アノテーションと設定も確認しましょう。",
        },
        {
          type: "p",
          text: "同じクラスの中で別の Java メソッドを呼ぶ場合は、プロキシを通りません。そのメソッドの `@Transactional` は適用されないことがあります。実例は、実務のシナリオ「一括登録が失敗したのに、最初の申請だけ残る」で扱います。",
          link: {
            label: "一括登録が失敗したのに、最初の申請だけ残る",
            to: "/tracks/scenario/self-invocation",
          },
        },
        {
          type: "code",
          title: "Controller に書かれている呼び出し",
          lang: "java",
          code: `requestService.approve(id, userId);
// この1行の手前で、トランザクション開始や @Aspect が動くことがある
// 本体の1行目で止まった時点では、トランザクションが始まっていることがある`,
        },
        {
          type: "p",
          text: "このうち、よく出会うのは `@Transactional` です。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "Java メソッド本体より前",
          text: "`@Transactional` が付いていても、通常はトランザクションを開始したあとに Java メソッド本体へ進むため、本体のブレークポイントで止まります。止まらないときは、メソッド認可や独自の `@Aspect` が本体を呼ばずに終了していないか、トランザクション開始時に失敗していないかを確認しましょう。",
        },
        {
          type: "h2",
          text: "例外の出口",
        },
        {
          type: "p",
          text: "`@ControllerAdvice` や `HandlerExceptionResolver` があると、throw したあとの応答はこれらのクラスが決めます。業務例外を投げたメソッドの return を追っても、画面メッセージや JSON の形は見つかりません。",
        },
        {
          type: "h2",
          text: "症状から確認する場所を選ぶ",
        },
        {
          type: "table",
          headers: ["症状", "確認する場所", "検索の手がかり"],
          rows: [
            ["Controller の Java メソッドに入らない", "Filter、Interceptor、Spring Security の設定", "`OncePerRequestFilter`、`HandlerInterceptor`、`addInterceptors`、`SecurityFilterChain`、`@EnableWebSecurity`。古いアプリでは `WebSecurityConfigurerAdapter` も検索する"],
            ["Controller には入るが、Service の Java メソッド本体に入らない", "メソッド認可、独自の AOP、トランザクション開始時の失敗", "`@PreAuthorize`、`@Aspect`、`@Transactional`"],
            ["例外が起きたときの画面や JSON を、例外を投げた Java メソッドから見つけられない", "例外処理のクラス", "`@ControllerAdvice`、`@ExceptionHandler`、`HandlerExceptionResolver`"],
          ],
        },
        { type: "quiz", id: "java-crosscut" },
      ],
    },
  ],
};
