export type FlowStep = {
  id: string;
  layer: string;
  title: string;
  detail: string;
  code?: string;
};

export const requestFlow: FlowStep[] = [
  {
    id: "browser",
    layer: "Browser",
    title: "一覧を開く",
    detail: "利用者が `/shinsei/requests` にアクセスします。ブラウザは Cookie に入っているセッション ID も一緒に送ります。この ID は次のフィルタで、サーバ側のセッションを取り出すキーになります。",
    code: `GET /shinsei/requests HTTP/1.1
Host: intranet.example.co.jp:8080
Cookie: JSESSIONID=AB12CD34
Accept: text/html`,
  },
  {
    id: "filter",
    layer: "Filter",
    title: "セキュリティフィルタ",
    detail: "Spring Security が、Cookie のセッション ID でサーバ側のセッションを取り出します。そこにログインユーザがいれば「ログイン済み」です。この URL へのアクセスが許可されているかも、ここで判定します。弾かれると Controller まで届きません。ステータスコードや遷移先は実装次第です。",
    code: `Cookie: JSESSIONID=AB12CD34
  -> セッションを取り出す
  -> ログインユーザあり?  このURLはアクセス許可?
no  -> 例: 302 /login（401 や HTML のことも）
yes -> ログインユーザを次へ渡す`,
  },
  {
    id: "controller",
    layer: "Controller",
    title: "RequestController#list",
    detail: "引数の LoginUser は、フィルタがセッションから復元したログインユーザです。その ID を Service に渡し、未承認の申請を取ります。画面用のデータを Model に載せ、テンプレート名を返します。",
    code: `@GetMapping
public String list(Model model, @AuthenticationPrincipal LoginUser user) {
  model.addAttribute("applications", requestService.findMine(user.getId()));
  return "request/list";
}`,
  },
  {
    id: "service",
    layer: "Service",
    title: "RequestService#findMine",
    detail: "渡された userId は、Cookie から辿ったログインユーザの ID です。自分に関係する申請だけ返すといった判定は Service に置かれることが多いです。Controller に書かれている構成もあります。",
    code: `public List<RequestEntity> findMine(Long userId) {
  return requestMapper.findMine(userId);
}`,
  },
  {
    id: "mapper",
    layer: "MyBatis",
    title: "RequestMapper#findMine",
    detail: "SQL の ? に、その userId が入ります。申請者または承認者である、未承認のレコードだけが対象です。件数がおかしい、遅い、エラーになるといった症状は、この SQL の実体を見ます。",
    code: `SELECT ... FROM t_request r
  JOIN t_user a ON a.id = r.applicant_id
  LEFT JOIN t_user v ON v.id = r.approver_id
 WHERE (r.applicant_id = ?
    OR r.approver_id = ?)
   AND r.status = 'PENDING'
 ORDER BY r.created_at DESC`,
  },
  {
    id: "db",
    layer: "MySQL",
    title: "テーブル t_request",
    detail: "実データは DB にあります。検証用環境に該当データが無い、権限用のマスタが違うといったことは、コードではなくデータの問題です。",
  },
  {
    id: "view",
    layer: "Thymeleaf",
    title: "request/list.html",
    detail: "Model の中身を HTML に流し込みます。ボタンの表示条件や `th:action` は、サーバのマッピングと対で確認します。",
  },
  {
    id: "response",
    layer: "HTTP",
    title: "200 OK と HTML",
    detail: "完成した HTML がブラウザに戻り、画面が描画されます。CSS/JS は別リクエストです。画面が崩れていてもサーバの 500 とは限りません。",
    code: `HTTP/1.1 200 OK
Content-Type: text/html;charset=UTF-8`,
  },
];

export type StackLineKind = "exception" | "app" | "framework" | "jdk" | "hint";

export type StackCase = {
  id: string;
  title: string;
  symptom: string;
  lines: { text: string; note: string; kind: StackLineKind }[];
};

export const stackKindLabel: Record<StackLineKind, string> = {
  exception: "例外",
  app: "自作",
  framework: "FW",
  jdk: "JDK",
  hint: "補足",
};

export function firstAppLine(item: StackCase): number {
  const index = item.lines.findIndex((line) => line.kind === "app");
  return index >= 0 ? index : 0;
}

export const stackCases: StackCase[] = [
  {
    id: "npe",
    title: "承認ボタンでステータスコード 500",
    symptom: "山田で申請 ID 16「研修参加」の詳細を開き、「承認」を押すと画面がエラーになる。",
    lines: [
      {
        kind: "exception",
        text: 'java.lang.NullPointerException: Cannot invoke "java.lang.Long.equals(Object)" because the return value of "jp.co.example.shinsei.entity.RequestEntity.getApproverId()" is null',
        note: "例外の型とメッセージが本体です。`getApproverId()` の戻り値が null で、その null に `equals` を呼んだと読めます。",
      },
      {
        kind: "app",
        text: "    at jp.co.example.shinsei.service.RequestService.approve(RequestService.java:48)",
        note: "自分たちが書いたコードのパッケージ名で始まり、.java がある、上から最初の行。実ファイルの 48 行目を最初に調べます。",
      },
      {
        kind: "framework",
        text: "    at jp.co.example.shinsei.service.RequestService$$FastClassBySpringCGLIB$$a554d8ee.invoke(<generated>)",
        note: "パッケージ名は自作コードと同じでも、`$$FastClassBySpringCGLIB$$` は Spring が作った生成コードです。`<generated>` の行は飛ばします。",
      },
      {
        kind: "hint",
        text: "    …（中略：Spring の AOP の行）",
        note: "AOP プロキシが、本物の Service のメソッドを呼び出す行です。",
      },
      {
        kind: "app",
        text: "    at jp.co.example.shinsei.aspect.ServiceLoggingAspect.log(ServiceLoggingAspect.java:20)",
        note: "自分たちが書いたコードですが、Service の前後でログを出す共通処理（AOP）です。業務の呼び出し元ではないので、ここは飛ばして次の自作行へ進みます。",
      },
      {
        kind: "hint",
        text: "    …（中略：JDK の反射と、@Transactional を含む Spring の AOP の行）",
        note: "`@Transactional` のトランザクションを始める `TransactionInterceptor` の行も、この中にあります。",
      },
      {
        kind: "framework",
        text: "    at org.springframework.aop.framework.CglibAopProxy$DynamicAdvisedInterceptor.intercept(CglibAopProxy.java:707)",
        note: "AOP プロキシの入口です。",
      },
      {
        kind: "framework",
        text: "    at jp.co.example.shinsei.service.RequestService$$EnhancerBySpringCGLIB$$1b34f52.approve(<generated>)",
        note: "Controller が実際に呼んでいるのは、この生成されたプロキシです。これも生成コードなので飛ばし、次の自作の .java 行へ進みます。",
      },
      {
        kind: "app",
        text: "    at jp.co.example.shinsei.controller.RequestController.approve(RequestController.java:102)",
        note: "業務の呼び出し元は、この Controller の行です。画面のどの操作から来たか（`POST /requests/{id}/approve`）を特定できます。",
      },
      {
        kind: "hint",
        text: "    …（中略：JDK の反射と Spring MVC の行）",
        note: "Controller の Java メソッドを呼び出す、JDK と Spring MVC の行です。",
      },
      {
        kind: "framework",
        text: "    at org.springframework.web.servlet.DispatcherServlet.doDispatch(DispatcherServlet.java:1072)",
        note: "リクエストを振り分ける枠組みです。直すファイルではありません。",
      },
      {
        kind: "hint",
        text: "    …（このあと Tomcat の行が続き、最後は Thread.run）",
        note: "ここより下に自作の行はありません。",
      },
    ],
  },
  {
    id: "sql",
    title: "一覧でステータスコード 500",
    symptom: "申請一覧に行くとステータスコード 500（サーバエラー）になる。昨日まで動いていた。カラムを足す変更が入ったという話がある。",
    lines: [
      {
        kind: "exception",
        text: "org.springframework.jdbc.BadSqlGrammarException: Error querying database. Cause: java.sql.SQLSyntaxErrorException: Unknown column 'priority' in 'field list'",
        note: "例外の型は Spring でも、中身は SQL のカラム名エラーです。フレームワーク名に引っ張られず、メッセージを先に読みます。",
      },
      {
        kind: "framework",
        text: "    at org.springframework.jdbc.support.SQLErrorCodeSQLExceptionTranslator.doTranslate(SQLErrorCodeSQLExceptionTranslator.java:172)",
        note: "Spring が SQLException を包んでいる途中です。ここで止まっても直すファイルではありません。",
      },
      {
        kind: "framework",
        text: "    at org.apache.ibatis.session.defaults.DefaultSqlSession.selectList(DefaultSqlSession.java:154)",
        note: "MyBatis 内部です。自作の Mapper を探します。",
      },
      {
        kind: "jdk",
        text: "    at jdk.proxy2.$Proxy84.findMine(Unknown Source)",
        note: "MyBatis の Mapper はインタフェースなので、実行時はプロキシです。Unknown Source なら飛ばして、隣の自作クラスへ戻ります。",
      },
      {
        kind: "app",
        text: "    at jp.co.example.shinsei.service.RequestService.findMine(RequestService.java:21)",
        note: "呼び出し元の Service。SQL の中身は Mapper の XML（`findMine`）にあります。",
      },
      {
        kind: "app",
        text: "    at jp.co.example.shinsei.controller.RequestController.list(RequestController.java:32)",
        note: "画面の処理の入口。一覧を開いた操作から来ていると確認できます。",
      },
      {
        kind: "framework",
        text: "    at org.springframework.web.servlet.DispatcherServlet.doDispatch(DispatcherServlet.java:1072)",
        note: "フレームワーク内部。飛ばします。",
      },
      {
        kind: "exception",
        text: "Caused by: java.sql.SQLSyntaxErrorException: Unknown column 'priority' in 'field list'",
        note: "いちばん下の Caused by が最初に起きた例外です。Mapper の SQL に `priority` を足したのに、接続している DB に、そのカラムがまだ無いことを示しています。この環境で ALTER を実行していないか、接続先の DB が違うことが考えられます。",
      },
    ],
  },
  {
    id: "csrf",
    title: "承認するとログイン画面に戻る",
    symptom: "ボタンを押すと一覧ではなくログインへ。ログに例外は少ない。Network タブのステータスコードも確認しましょう。",
    lines: [
      {
        kind: "framework",
        text: "o.s.security.web.csrf.CsrfFilter: Invalid CSRF token found for http://.../shinsei/requests/12/approve",
        note: "Spring Security のログです。スタックが少なくても、クラス名 `CsrfFilter` から「自作の Service ではなくフィルタ手前」と分かります。",
      },
      {
        kind: "hint",
        text: "フォームに CSRF 用 hidden が無い / Ajax でヘッダを付け忘れ（Thymeleaf なら `th:action` で自動挿入されることが多い）",
        note: "トークン不正の応答は 403 が多いですが、設定によっては 302 でログイン画面へ戻されます。この例は後者です。500 ではないので「エラーになっていない」と誤解しがちです。",
      },
    ],
  },
];

export const httpSample = {
  request: `GET /shinsei/requests HTTP/1.1
Host: intranet.example.co.jp:8080
Cookie: JSESSIONID=AB12CD34
Accept: text/html`,
  response: `HTTP/1.1 200 OK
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
  notes: [
    {
      label: "GET",
      text: "GET は、サーバからデータを取る操作です。申請一覧を開くときも GET です。",
    },
    {
      label: "Cookie",
      text: "リクエストに Cookie を載せることで、サーバは `JSESSIONID` をもとに、どのセッションのログイン情報を取り出せばよいか判断できます。",
    },
    {
      label: "200",
      text: "サーバは応答を返せたという意味です。本文に HTML が載っていれば、ブラウザはそれを画面にします。",
    },
    {
      label: "Content-Type",
      text: "`Content-Type` は、レスポンス本文の種類を表すヘッダです。`text/html` なら画面用の HTML です。`application/json` ならデータで、Web API の応答に多いです。",
    },
  ],
};
