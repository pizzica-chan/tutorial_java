import type { Track } from "../types";

export const troubleshootTrack: Track = {
  id: "troubleshoot",
  no: "07",
  title: "トラブルシューティング手法",
  kicker: "TROUBLESHOOT",
  description: "いきなりソースを読まず、リクエストがどこまで届いたかと症状から当たりをつけます。",
  accent: "#f5cf4d",
  lessons: [
    {
      id: "map",
      title: "症状から探す",
      minutes: 3,
      blocks: [
        {
          type: "p",
          text: "この章の入口です。今の症状に近いものを選ぶと、最初に確認することと、詳しく見るレッスンに辿り着けます。じっくり読みたいときは、次の「調査手順」から順に読んでも構いません。",
        },
        { type: "widget", name: "troubleshoot-map" },
        {
          type: "p",
          text: "ここに近い症状が無いときは「調査手順」を順に読みましょう。症状を一覧で見比べたいときは、そこにある表も見ましょう。",
        },
        {
          type: "p",
          text: "当たりをつけたあと、Network タブや Console のどの機能で確かめるかは「開発者ツールの Tips」の逆引きにまとめています。",
          link: {
            label: "開発者ツールの Tips",
            to: "/devtools",
          },
        },
      ],
    },
    {
      id: "loop",
      title: "調査手順",
      minutes: 14,
      blocks: [
        {
          type: "p",
          text: "いきなりソースは見ません。次の順で進めましょう。",
        },
        {
          type: "h2",
          text: "調査の手順",
        },
        {
          type: "steps",
          items: [
            {
              title: "再現する",
              text: "問題が起きた操作を、同じ条件と同じ手順でもう一度試しましょう。決済や外部通知など、実行すると影響が残る操作は、再現してよいかを先に確認しましょう。再現できないなら、障害が起きたときと自分で試したときで、権限・データ・発生時刻の違いを控えておきましょう。",
            },
            {
              title: "当たりをつける",
              text: "原因がクライアント、ネットワーク、サーバのどれにあるかを推測しましょう。",
            },
            {
              title: "どこまで届いているか見る",
              text: "Network タブとログで、リクエストが出ているか、サーバに届いているか、DB まで進んでいるかを確認しましょう。この切り分け方は、次の「どこまで届いたか」で詳しく見ます。",
            },
            {
              title: "詳細を追う",
              text: "原因の見当と、どこまで届いたかが分かったら、その範囲のログとソースを読みましょう。",
            },
          ],
        },
        {
          type: "p",
          text: "報告にエラーログやスタックトレースが付いていれば、先にそれを読みましょう。どこで何が起きたかの手がかりになるので、当たりをつけるところから始められます。",
        },
        {
          type: "h3",
          text: "報告者の通信を HAR で受け取る",
        },
        {
          type: "p",
          text: "自分の PC では再現しないときは、報告者の PC での通信の記録を HAR ファイルで送ってもらう方法があります。HAR は Network タブに並んだリクエストとレスポンスを、ヘッダや本文ごと保存するファイルの形式です。画面が切り替わる操作なら、先に Keep log（Chrome のバージョンによっては Preserve log）にチェックを入れてもらいましょう。そのうえで、Network タブを開いたまま問題の操作をしてもらい、一覧を HAR ファイルに書き出してもらいましょう。受け取った HAR を自分の Network タブに読み込むと、報告者の PC で送られたリクエストと、返ってきたステータスコードや本文を確認できます。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "HAR にはパスワードが入ることがある",
          text: "Chrome 130 以降は `Cookie`、`Set-Cookie`、`Authorization` のヘッダを除いて HAR を書き出します。除かれるのはこれらのヘッダだけで、フォームで送った値とレスポンスの本文は残ります。ログインの操作まで記録すると、パスワードも入ります。ログインを済ませてから記録を始めてもらいましょう。古い Chrome やほかのブラウザでは、Cookie も入ることがあります。HAR は調査する人だけが読める場所でやり取りしましょう。",
        },
        {
          type: "h2",
          text: "当たりのつけ方",
        },
        {
          type: "p",
          text: "原因はクライアント、ネットワーク、サーバのどれかに大別できることが多いです。",
        },
        { type: "diagram", name: "cause-sides" },
        {
          type: "ul",
          items: [
            "クライアント … ブラウザや PC 側。リクエストが送られていない、見た目だけおかしい、自分の PC だけ失敗する、など",
            "ネットワーク … 途中の経路。タイムアウト、接続できない、アプリのログにリクエストが無い、など",
            "サーバ … リクエストが届いている側。5xx やエラーログ、件数だけおかしい、など。DB もここに含めます",
          ],
        },
        {
          type: "h2",
          text: "どこを先に確認するか",
        },
        {
          type: "p",
          text: "症状から、最初に見るものの例です。",
        },
        {
          type: "table",
          headers: ["症状の例", "最初に確認すること", "それで分かること"],
          rows: [
            [
              "画面にエラー、または真っ白",
              "Network タブに、操作した瞬間のリクエストがあるか。無ければ Console。あればステータスコード",
              "新しいリクエストが無ければサーバには届いていない。5xx なら、原因は同時刻のサーバ側のエラーログに出ていることが多い。2xx でも本文がエラーなら、レスポンスの中身かアプリのログを確認する",
            ],
            [
              "見た目だけおかしい（色、レイアウト）",
              "HTML とは別の、CSS / JS のリクエスト。404 になっていないか",
              "色やレイアウトは CSS / JS が担当する。HTML が 200 でも、別リクエストが失敗していることがある",
            ],
            [
              "指定の画面が開かない",
              "Network タブにリクエストがあるか。あるなら URL とステータスコード",
              "画面が出ない原因を、リクエストが無い・URL のずれ・サーバ側の失敗に分けられる",
            ],
            [
              "操作のあとログイン画面に戻される、または権限エラーのメッセージ",
              "Network タブのステータスコードと Location、Cookie",
              "ステータスコードと Location で飛ばされた先が分かる。Cookie でセッション ID を送っているかが分かる",
            ],
            [
              "200 でエラーログも無く、件数や中身だけおかしい",
              "実行された SQL と、その条件の DB のレコード",
              "エラーログが無く 200 なら、処理は応答まで終わっている。おかしいのは読んだレコードか条件のどちらかだ",
            ],
            [
              "ボタンを押しても画面が変わらない",
              "Network タブに新しいリクエストがあるか",
              "画面が変わらなくても、アプリは呼ばれていないことがある",
            ],
            [
              "遅い",
              "Network タブの待ち時間。アプリに届いているなら、ログの時刻の空き",
              "遅さの原因は、Network の待ちならアプリの前、ログの時刻差ならアプリの中にある",
            ],
            [
              "操作したのにアプリログが無い、待ち続ける",
              "リクエストがアプリまで届いたか。手前の HTTP サーバ、別インスタンス、ネットワーク",
              "ログが無ければアプリに届いていないか、見ているログが違う。Controller の中はまだ関係ない",
            ],
            [
              "ある環境だけで再現する",
              "設定、データ、権限の差",
              "同じコードでも、接続先やマスタ、ログインユーザが違うと結果が変わる",
            ],
            [
              "更新はできたが、メールや通知だけ来ない",
              "アプリのログの外部呼び出し",
              "画面の更新とメール・通知は別処理。後者の成否は画面には出ない",
            ],
          ],
        },
        { type: "quiz", id: "ts-symptom-start" },
      ],
    },
    {
      id: "recent-change",
      title: "直近の変更を疑う",
      minutes: 7,
      tags: ["Git", "Linux"],
      blocks: [
        {
          type: "p",
          text: "昨日までは動いていたのに、今日から症状が出る。そういうときは、原因を「直近に変わったもの」に絞れることが多いです。何も変わっていないように見えても、まず変化を疑いましょう。",
        },
        {
          type: "h2",
          text: "何が変わったかを洗い出す",
        },
        {
          type: "table",
          headers: ["変わるもの", "確認する場所"],
          rows: [
            ["コード", "デプロイ履歴、`git log`"],
            ["設定", "`application.yml` / `.properties`、環境変数、コンテナのイメージタグ"],
            ["データ", "件数やマスタの増減。その条件に当てはまるレコードが初めて入っただけのこともある"],
            ["外部要因", "証明書の期限、外部 API の仕様変更、依存ライブラリの更新"],
          ],
        },
        {
          type: "h2",
          text: "コードの変更を確認する",
        },
        {
          type: "p",
          text: "`git log` で、症状が報告された時刻より前に、関係しそうな変更が無いかを確認しましょう。`--until` に報告時刻を指定すると、それより後のコミットを除けます。`--oneline` はコミット日時が出ないので、`--pretty` と `--date` で日時も一緒に出しましょう。",
        },
        {
          type: "code",
          title: "例（架空のログです。症状の報告は 2026-08-30 09:00）",
          lang: "shell",
          code: `$ git log --until="2026-08-30 09:00" -3 --pretty=format:"%h %ad %s" --date=format:"%Y-%m-%d %H:%M"
7b2e8f4 2026-08-29 15:40 依存ライブラリのバージョンを更新
1d4a6c0 2026-08-29 09:05 ログ出力の書式を変更
9e0f2a1 2026-08-27 18:20 承認一覧のページングを追加`,
        },
        {
          type: "h2",
          text: "設定やデプロイのタイミングを確認する",
        },
        {
          type: "p",
          text: "自分でデプロイしていない共有環境でも、設定ファイルの更新時刻や、コンテナが作られた時刻を見れば、いつ変わったかが分かります。ここから先のコマンドは、共有サーバに入って実行するものです。サーバへの入り方は「Linux の基本操作」にあります。",
          link: {
            label: "Linux の基本操作",
            to: "/tracks/server-network/linux-basics",
          },
        },
        {
          type: "h3",
          text: "設定ファイルの更新時刻",
        },
        {
          type: "p",
          text: "更新時刻は `ls -l` でも出ますが、`stat` の方が詳しく分かります。",
        },
        {
          type: "code",
          title: "例（架空のログです）",
          lang: "shell",
          code: `$ stat application.yml
  File: application.yml
  Size: 842        Blocks: 8          IO Block: 4096   regular file
Access: (0644/-rw-r--r--)  Uid: ( 1000/deploy)   Gid: ( 1000/deploy)
Access: 2026-08-30 10:15:03.000000000 +0900
Modify: 2026-08-27 18:05:00.000000000 +0900
Change: 2026-08-30 09:58:11.000000000 +0900`,
        },
        {
          type: "table",
          headers: ["項目", "意味", "分かること"],
          rows: [
            ["Modify（mtime）", "ファイルの中身が最後に変更された時刻。`ls -l` が出すのもこの時刻", "設定の中身がいつ書き換わったかが分かる"],
            ["Change（ctime）", "パーミッションや所有者、中身などのメタデータが変わった時刻。`touch` などで任意の値に変えることはできない", "コピーや配置でも更新されるので、Modify より配置のタイミングに近いことが多い"],
          ],
        },
        {
          type: "p",
          text: "この例では、Modify が 8/27 の編集時刻のまま、Change だけが配置した 8/30 の時刻になっています。`rsync -a` や `cp -p` のように元の Modify（mtime）を保つデプロイだと、こうなります。ここで主に見るのは Change です。コピーや配置でも更新されるので、このサーバに配置された時刻に近いことが多いです。Change が症状の報告時刻の直前にあれば、その配置が原因の候補です。Modify は中身がいつ書かれたか（開発時の編集時刻など）の参考程度に留めましょう。",
        },
        {
          type: "callout",
          kind: "note",
          title: "WAR や JAR の展開でも同じ",
          text: "WAR や JAR はアーカイブの中に元のタイムスタンプ（ビルド時刻）を持っていて、展開時にそれを復元します。復元そのものもメタデータの変更なので、Modify はビルド時刻のまま、Change は展開した時刻になります。`application.yml` を jar の外部に置く構成（外だし設定）もよく使われます。そのときはそのファイルの Change を見ましょう。jar に同梱している構成なら、`application.yml` は単体のファイルとしては存在しないので、WAR や JAR ファイルそのものの Change を見ましょう。",
        },
        {
          type: "h3",
          text: "コンテナの作成時刻",
        },
        {
          type: "p",
          text: "コンテナで動いているアプリでは、`application.yml` に直接アクセスできなかったり、設定がイメージに焼き込まれていたりします。そのときは、コンテナ自体がいつ作られたかを見ましょう。",
        },
        {
          type: "code",
          title: "例（架空のログです）",
          lang: "shell",
          code: `$ docker inspect --format='{{.Created}}' shinsei-kun-app-1
2026-08-30T00:58:22.104512Z  # UTC。日本時間では 09:58:22`,
        },
        {
          type: "p",
          text: "これがコンテナの作成時刻です。ファイルの Change と同じように、症状の報告時刻の直前であれば、そのデプロイが原因の候補です。",
        },
        {
          type: "h2",
          text: "データの変化を確認する",
        },
        {
          type: "p",
          text: "レコードに更新日時のカラムがあれば、それも手がかりになります。",
        },
        {
          type: "code",
          title: "例（申請くんの t_request）",
          lang: "sql",
          code: `SELECT id, title, status, created_at, updated_at FROM t_request WHERE id = 11;`,
        },
        {
          type: "table",
          headers: ["id", "title", "status", "created_at", "updated_at"],
          rows: [["11", "備品購入", "APPROVED", "2026-04-08 14:00:00", "2026-04-12 10:03:00"]],
        },
        {
          type: "p",
          text: "`created_at` は申請された時刻、`updated_at` はレコードが最後に更新された時刻です。申請くんでは、承認の `UPDATE` 文（`RequestMapper.xml` の `update`）が `status` と一緒に `updated_at` を書き換えています。この `updated_at` が症状の報告時刻に近ければ、その更新が関係している候補になります。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "更新日時カラムを信用する前に",
          text: "更新日時カラムは、必ずしもすべての更新経路で書き換えられているとは限りません。一部の `UPDATE` 文だけがこのカラムを書き換えている、そもそもこのカラムが無いということもあります。実際にどの処理が書き換えているかは、Mapper の `UPDATE` 文を確認しましょう。",
        },
        { type: "quiz", id: "ts-recent-change" },
      ],
    },
    {
      id: "divide",
      title: "どこまで届いたか",
      minutes: 7,
      blocks: [
        {
          type: "p",
          text: "Java の分岐を読む前に、リクエストがどこまで届いたかを確認しましょう。アプリログの場所と読み方は、このあとの項目で扱います。ping や curl の打ち方は、「サーバ＆ネットワーク」の「ネットワークの疎通確認」にあります。",
          link: {
            label: "ネットワークの疎通確認",
            to: "/tracks/server-network/net-check",
          },
        },
        { type: "diagram", name: "divide", caption: "ブラウザ、サーバ、DB のどこまで進んだかで、疑う範囲が変わります。" },
        {
          type: "table",
          headers: ["分かっていること", "次に確認すること"],
          rows: [
            ["Network タブにリクエストが表示されない", "リクエストが送信されていなければ、サーバには届いていません。ボタンを押したときの JavaScript や、二重送信を防ぐ処理を確認しましょう。JavaScript などで新しいウィンドウを開き、そこでリクエストを送る実装の場合は、新しく開いたウィンドウの Network タブを確認しましょう。"],
            ["リクエストは送信されているが、サーバのログに記録が無い", "ログに記録が無いだけでは、サーバに届いていないとは判断できません。操作した時刻のログと、対象のインスタンスを確認しましょう。リクエストの送信先やパス、ロードバランサの振り分け先も確認しましょう。"],
            ["サーバのログに SQLException が出ている", "アプリの処理には入っています。例外のメッセージから、DB 接続、SQL、ロック、DB 接続ユーザの権限など、原因の候補を絞りましょう。"],
            ["接続がタイムアウトしている", "どこからどこへ接続しようとしたかを確認しましょう。その接続元から、名前解決、ホストとポートへの疎通、接続先の設定を調べましょう。"],
            ["外部 API の呼び出しに失敗している（例：ResourceAccessException）", "外部 API を呼び出すところまでは、アプリの処理が進んでいます。例外のメッセージで失敗の内容を確認しましょう。接続の問題なら、アプリが動く環境から外部 API への疎通を調べましょう。"],
          ],
        },
      ],
    },
    {
      id: "logs",
      title: "アプリログの場所と読み方",
      minutes: 8,
      tags: ["Java 全般", "Spring"],
      blocks: [
        {
          type: "p",
          text: "先に、ログの出力先を確認しましょう。そのあと、操作した時刻の行を読みましょう。",
        },
        {
          type: "h2",
          text: "出力先を確認する",
        },
        {
          type: "p",
          text: "出力先はアプリと環境で違います。次の順で探しましょう。",
        },
        {
          type: "ol",
          items: [
            "手順書、README、聞ける人に「今の環境のログはどこか」を確認する",
            "`application.yml` や `application.properties` の `logging.file` や `logging.path`、`logging.level` を見る",
            "`logback-spring.xml` や `log4j2.xml` があれば、file のパスを見る",
            "ローカル環境なら、起動したコンソールに同じ内容が出ていることが多い",
          ],
        },
        { type: "diagram", name: "log-where", caption: "中身は同じ記録です。出力先が違うだけです。" },
        {
          type: "table",
          headers: ["よくある出力先", "見るとき"],
          rows: [
            ["起動コンソール", "ローカルで `java -jar` や IDE から起動している"],
            ["Tomcat の logs/、catalina.out", "外部 Tomcat に WAR を載せている"],
            ["日付で分かれた .log ファイル", "logback などでローテートしている"],
            ["コンテナの標準出力", "Docker や Kubernetes。docker logs や同等のコマンド"],
          ],
        },
        {
          type: "h2",
          text: "アプリのログの 1 行を読む",
        },
        {
          type: "p",
          text: "書式は設定次第ですが、次の要素が並ぶことが多いです。",
        },
        { type: "diagram", name: "log-line", caption: "ログの名前は、原因のクラスとは限りません。原因は下の at 行で見ます。" },
        {
          type: "code",
          title: "例外が出たとき（申請くん・ID 16。抜粋）",
          lang: "text",
          highlightLines: [3],
          highlightKind: "error",
          code: `04:12:03.512 ERROR [nio-8080-exec-3] o.a.c.c.C.[.[.[.[dispatcherServlet] : Servlet.service() for servlet [dispatcherServlet] in context with path [/shinsei] threw exception [Request processing failed; nested exception is java.lang.NullPointerException: Cannot invoke "java.lang.Long.equals(Object)" because the return value of "jp.co.example.shinsei.entity.RequestEntity.getApproverId()" is null] with root cause
java.lang.NullPointerException: Cannot invoke "java.lang.Long.equals(Object)" because the return value of "jp.co.example.shinsei.entity.RequestEntity.getApproverId()" is null
    at jp.co.example.shinsei.service.RequestService.approve(RequestService.java:48)
    （中略）
    at jp.co.example.shinsei.controller.RequestController.approve(RequestController.java:102)
    （中略）`,
        },
        {
          type: "ol",
          items: [
            "操作した時刻と、ログの時刻を合わせる。日付が違うファイルなら、まず日付を合わせる",
            "ERROR と WARN を先に見る。INFO は「処理がそこに届いたか」の確認に使う",
            "メッセージで何が起きたかを読む。その下に at 行が続けばスタックトレース",
            "自分たちが書いたコードのパッケージ名なら、そのソースの行番号を調べる",
          ],
        },
        {
          type: "p",
          text: "DEBUG は量が多いので、普段は出していないことが多いです。必要なときだけログレベルを上げましょう。",
        },
        {
          type: "p",
          text: "角括弧 [ ] のなかの `nio-8080-exec-3` はスレッド名です。申請くんのログは、スレッド名を後ろから 15 文字だけ出しています（Spring Boot の既定の書式と同じ）。スレッドダンプでは `http-nio-8080-exec-3` と出ます。同じ操作の行を揃える手順は「アプリのログで処理を追う」です。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "ログが無い",
          text: "操作時刻にアプリログが無いこと自体が情報です。別インスタンス、別ファイル、リクエストが Java まで届いていないことを疑いましょう。手前に HTTP サーバがあるなら、「サーバ＆ネットワーク」の「HTTP サーバのログを見る」を参考に、`access.log` も確認しましょう。",
        },
        {
          type: "h2",
          text: "ログが足りないときだけ一時的に足す",
        },
        {
          type: "p",
          text: "ログ自体はあるのに、到達したかも原因も分からないときは、疑わしい箇所に、ID と通過点を出すログ出力を一時的に足しましょう。動かして確認したら、その行は戻しましょう。値を今の行で見たいだけなら、ログを足すよりデバッガが有効です。共有環境など、処理を止めるのが難しいときは、ログで対応しましょう。",
        },
        {
          type: "callout",
          kind: "warn",
          title: "共有環境",
          text: "検証用環境など他人と使っている場合、ログレベルの変更や調査用の出力は、他の人のログを読みにくくし、ディスクの容量も使います。足す前に、その環境でよいか確認しましょう。",
        },
        {
          type: "code",
          title: "調査用（あとで戻す）",
          lang: "java",
          code: `log.info("approve start requestId={} userId={}", id, userId);`,
        },
        { type: "quiz", id: "ts-log" },
      ],
    },
    {
      id: "log-follow",
      title: "アプリのログで処理を追う",
      minutes: 12,
      tags: ["Spring", "MyBatis"],
      blocks: [
        {
          type: "p",
          text: "出力先と 1 行の読み方は「アプリログの場所と読み方」です。ここでは、並んだ行から今の操作だけを取り出し、通った Java メソッドの順を見ましょう。ログ例は申請くんです。",
        },
        {
          type: "h2",
          text: "Java メソッドの順番",
        },
        {
          type: "p",
          text: "同じリクエストの行を時刻順に並べると、通ったクラスの順が見えます。行のクラス名は Logger で出力したクラスです。",
        },
        {
          type: "code",
          title: "同じスレッドの通過点（申請くん・MyBatis）",
          code: `04:12:03.100 INFO  [nio-8080-exec-3] j.c.e.s.i.AccessLogInterceptor : GET /shinsei/requests
04:12:03.105 DEBUG [nio-8080-exec-3] j.c.e.s.aspect.ServiceLoggingAspect : start RequestService.findMine(..)
04:12:03.110 DEBUG [nio-8080-exec-3] j.c.e.s.m.RequestMapper.findMine : ==>  Preparing: SELECT r.id, r.title, r.status, r.applicant_id, r.approver_id, r.applicant_email, r.created_at, a.display_name AS applicant_name, v.display_name AS approver_name FROM t_request r JOIN t_user a ON a.id = r.applicant_id LEFT JOIN t_user v ON v.id = r.approver_id WHERE (r.applicant_id = ? OR r.approver_id = ?) AND r.status = 'PENDING' ORDER BY r.created_at DESC
04:12:03.112 DEBUG [nio-8080-exec-3] j.c.e.s.m.RequestMapper.findMine : ==> Parameters: 7(Long), 7(Long)
04:12:03.115 DEBUG [nio-8080-exec-3] j.c.e.s.m.RequestMapper.findMine : <==      Total: 4
04:12:03.118 DEBUG [nio-8080-exec-3] j.c.e.s.aspect.ServiceLoggingAspect : end RequestService.findMine(..)`,
        },
        {
          type: "p",
          text: "申請くんでは `AccessLogInterceptor` の GET、`ServiceLoggingAspect` の start、Mapper、`ServiceLoggingAspect` の end の順です。Mapper の 3 行（Preparing / Parameters / Total）は MyBatis の DEBUG の書き方で、JPA や JDBC なら文言は違います。Java のメソッド名は、メッセージに書いてあるときだけ分かります。",
        },
        {
          type: "ul",
          items: [
            "同じクラスの別の Java メソッドは、メッセージで見分ける",
            "`@Async` やキューに渡すと、続きは別のスレッド名になる。メール送信の行が exec-3 に無い、など",
            "start と end が対になっていれば、そのあいだがその Java メソッドの中",
          ],
        },
        {
          type: "h2",
          text: "混在した本番ログから 1 つのリクエストの行を拾う",
        },
        {
          type: "p",
          text: "本番は同時に何本もリクエストが動きます。時刻だけで拾うと、他人の行が混ざります。",
        },
        {
          type: "code",
          title: "同じ秒に混ざった行（MyBatis の Parameters 例）",
          highlightLines: [1, 5],
          code: `04:12:03.100 INFO  [nio-8080-exec-3] j.c.e.s.i.AccessLogInterceptor : GET /shinsei/requests
04:12:03.102 INFO  [nio-8080-exec-5] j.c.e.s.i.AccessLogInterceptor : GET /shinsei/requests/12
04:12:03.105 DEBUG [nio-8080-exec-3] j.c.e.s.aspect.ServiceLoggingAspect : start RequestService.findMine(..)
04:12:03.108 DEBUG [nio-8080-exec-5] j.c.e.s.aspect.ServiceLoggingAspect : start RequestService.findById(..)
04:12:03.110 DEBUG [nio-8080-exec-3] j.c.e.s.m.RequestMapper.findMine : ==> Parameters: 7(Long), 7(Long)`,
        },
        {
          type: "p",
          text: "山田の一覧なら、まず Parameters の 7(Long) や URL で検索しましょう。ヒットした行のスレッド名は `nio-8080-exec-3` です。その名前と、操作の前後数秒で再検索すると、GET → `findMine` → Mapper の行が揃います。exec-5 は別の詳細表示です。",
        },
        {
          type: "ol",
          items: [
            "操作した時刻を決める。サーバログのタイムゾーンと、画面を見た側の時計がずれていないか",
            "複数台なら、操作を処理したインスタンスのファイルを開く",
            "メッセージや MDC に userId、申請 ID、セッション ID があれば、それで絞る",
            "ヒットした行のスレッド名（[nio-8080-exec-3]）を控える",
            "そのスレッド名と、操作の前後の時刻で再検索する",
          ],
        },
        {
          type: "callout",
          kind: "trap",
          title: "スレッド名は使い回される",
          text: "Tomcat の exec-3 は、前のリクエストが終わったあと、別のリクエストに使われます。スレッド名だけで日付を問わず拾うと、別操作が混ざります。時刻の幅を付けましょう。逆に、時刻が近いだけでは別の利用者の操作と区別できません。userId や申請 ID などの識別子で、同じ操作かを確認しましょう。同じ利用者の次の操作が、別のスレッド名になることもあります。",
        },
        {
          type: "ul",
          items: [
            "アプリが userId をログに出していないこともある。そのときは申請 ID、画面の固有メッセージ、URL",
            "セッション ID は、MDC やメッセージに出ているときだけ使える。Cookie の値そのものがログに無いことも多い",
            "申請くんなら `AccessLogInterceptor` の URL 行とアプリログの時刻を合わせると、処理の入口の特定に使える",
          ],
        },
        {
          type: "h2",
          text: "MyBatis の SQL",
        },
        {
          type: "p",
          text: "ここからは MyBatis の DEBUG に限った話です。Mapper の DEBUG を出すと、実行された SQL が見えます。必要なときだけレベルを上げ、終わったら戻しましょう。",
        },
        {
          type: "code",
          title: "MyBatis の DEBUG（申請くんの findMine）",
          code: `==>  Preparing: SELECT r.id, r.title, r.status, r.applicant_id, r.approver_id, r.applicant_email, r.created_at,
       a.display_name AS applicant_name, v.display_name AS approver_name
FROM t_request r
JOIN t_user a ON a.id = r.applicant_id
LEFT JOIN t_user v ON v.id = r.approver_id
WHERE (r.applicant_id = ? OR r.approver_id = ?)
AND r.status = 'PENDING'
ORDER BY r.created_at DESC
==> Parameters: 7(Long), 7(Long)
<==      Total: 4`,
        },
        {
          type: "ul",
          items: [
            "Preparing が SQL 文。? がプレースホルダ",
            "Parameters がバインドした値。上の例なら `applicant_id` も `approver_id` も 7",
            "Total がその SQL の件数。0 なら、その条件に合うレコードが無かった",
          ],
        },
        {
          type: "p",
          text: "出す先は `logging.level` です。申請くんなら Mapper のパッケージ（`jp.co.example.shinsei.mapper` など）に DEBUG を付けましょう。XML の id と Java のメソッド名が Logger に出ることがあります。その SQL をソースで探す手順は、「SQL からソースを探す」の章で説明しています。",
        },
        { type: "quiz", id: "ts-log-pick" },
        { type: "quiz", id: "ts-log-sql" },
      ],
    },
    {
      id: "stack",
      title: "スタックトレース",
      minutes: 12,
      tags: ["Java 全般", "Spring", "MyBatis"],
      blocks: [
        {
          type: "p",
          text: "スタックトレースは、例外が起きたときの呼び出し履歴です。",
        },
        {
          type: "diagram",
          name: "stack-own",
          caption: "自分たちが書いたコードの行と、フレームワークや JDK の行が混ざって並びます。",
        },
        {
          type: "p",
          text: "申請くんなら、自分たちが書いたコードのパッケージは jp.co.example.shinsei です。org.springframework や java. はフレームワークや Java 本体なので、見る対象ではありません。",
        },
        {
          type: "h2",
          text: "1 行の読み方",
        },
        { type: "diagram", name: "stack-line", caption: "右端の括弧が、ソースのファイルと行です。" },
        {
          type: "p",
          text: "`RequestService.java:48` なら、プロジェクト内の `RequestService.java` の 48 行目です。ログの :48 は、エディタ左端の行番号と同じものです。Unknown Source とだけある行は、ソースが無いので飛ばしましょう。",
        },
        {
          type: "code",
          title: "RequestService.java（申請くん・抜粋、42〜49 行目）",
          lang: "java",
          highlightLines: [7],
          highlightKind: "error",
          code: `@Transactional
public void approve(Long requestId, Long approverId) {
  RequestEntity request = requestMapper.findById(requestId, approverId);
  if (request == null) {
    throw new NotFoundException("指定した申請は無い、または見る権限がありません。");
  }
  if (!request.getApproverId().equals(approverId)) {
    throw new ForbiddenException("承認権限がありません");
  }
  // ...
}`,
        },
        {
          type: "p",
          text: "48 行目を開くと、この `if` です。`request.getApproverId()` が `null` を返すと、続く `.equals(...)` で `NullPointerException` になります。開いたファイルの行番号を、ログの :48 と照らし合わせる。これがスタックトレースを読むということです。",
        },
        {
          type: "h2",
          text: "見る順番",
        },
        {
          type: "ol",
          items: [
            "先頭の例外クラスとメッセージを読む",
            "Caused by があれば、いちばん下の原因例外を優先する",
            "at 行を上から見て、自分たちが書いたコードのパッケージ名がある最初の行のソースを見る",
            "その下の自作クラスは、誰から呼ばれたかの手がかり",
          ],
        },
        {
          type: "h2",
          text: "Caused by の読み方",
        },
        {
          type: "p",
          text: "例外は、別の例外に包まれて投げ直されることがあります。フレームワークやライブラリがよく行います。このとき、スタックトレースには包んだ側の例外が先に出て、その下に `Caused by:` として包まれた元の例外が続きます。何段も続くこともあります。いちばん下が最初に起きた例外で、これが直接の原因です。",
        },
        {
          type: "code",
          title: "例（申請くんの Web API に、件名を付けずに登録を送った場合。抜粋）",
          lang: "text",
          highlightLines: [19, 23],
          code: `org.springframework.dao.DataIntegrityViolationException:
### Error updating database.  Cause: java.sql.SQLIntegrityConstraintViolationException: Column 'title' cannot be null
### The error may exist in URL [jar:file:/app/app.jar!/BOOT-INF/classes!/mapper/RequestMapper.xml]
### The error may involve jp.co.example.shinsei.mapper.RequestMapper.insert-Inline
### The error occurred while setting parameters
### SQL: INSERT INTO t_request (title, status, applicant_id, approver_id, applicant_email, created_at) VALUES (?, ?, ?, ?, (SELECT email FROM t_user WHERE id = ?), NOW())
### Cause: java.sql.SQLIntegrityConstraintViolationException: Column 'title' cannot be null
; Column 'title' cannot be null; nested exception is java.sql.SQLIntegrityConstraintViolationException: Column 'title' cannot be null
	at org.springframework.jdbc.support.SQLErrorCodeSQLExceptionTranslator.doTranslate(SQLErrorCodeSQLExceptionTranslator.java:247)
	at org.springframework.jdbc.support.AbstractFallbackSQLExceptionTranslator.translate(AbstractFallbackSQLExceptionTranslator.java:70)
	at org.mybatis.spring.MyBatisExceptionTranslator.translateExceptionIfPossible(MyBatisExceptionTranslator.java:91)
	at org.mybatis.spring.SqlSessionTemplate$SqlSessionInterceptor.invoke(SqlSessionTemplate.java:441)
	at jdk.proxy2/jdk.proxy2.$Proxy78.insert(Unknown Source)
	at org.mybatis.spring.SqlSessionTemplate.insert(SqlSessionTemplate.java:272)
	at org.apache.ibatis.binding.MapperMethod.execute(MapperMethod.java:62)
	at org.apache.ibatis.binding.MapperProxy$PlainMethodInvoker.invoke(MapperProxy.java:145)
	at org.apache.ibatis.binding.MapperProxy.invoke(MapperProxy.java:86)
	at jdk.proxy2/jdk.proxy2.$Proxy84.insert(Unknown Source)
	at jp.co.example.shinsei.service.RequestService.create(RequestService.java:38)
	（中略。AOP プロキシなど）
	at jp.co.example.shinsei.controller.RequestApiController.create(RequestApiController.java:38)
	（中略）
Caused by: java.sql.SQLIntegrityConstraintViolationException: Column 'title' cannot be null
	at com.mysql.cj.jdbc.exceptions.SQLError.createSQLException(SQLError.java:117)
	at com.mysql.cj.jdbc.exceptions.SQLExceptionsMapping.translateException(SQLExceptionsMapping.java:122)
	at com.mysql.cj.jdbc.ClientPreparedStatement.executeInternal(ClientPreparedStatement.java:916)
	（中略）
	at org.mybatis.spring.SqlSessionTemplate$SqlSessionInterceptor.invoke(SqlSessionTemplate.java:427)
	... 63 more`,
        },
        {
          type: "p",
          text: "先頭の `DataIntegrityViolationException` は、Spring が包んだ例外です。何が起きたかは、`Caused by` の元の例外が示しています。`Column 'title' cannot be null` なので、`title` カラムに null を入れようとして、DB の `NOT NULL` で拒まれたと分かります。MyBatis では、先頭のメッセージにも `### SQL:` や `RequestMapper.insert` のように、失敗した SQL と Mapper の id が出ます。",
        },
        {
          type: "p",
          text: "この例では、自分たちが書いたコードの行は、`Caused by` の側ではなく、先頭の（包んだ側の）例外の at 行にあります。`Caused by` の側は、先頭の例外と共通する呼び出し元を `... 63 more` のようにまとめて省略するためです。先頭の例外の at 行で最初に出てくる自作の行は `RequestService.java:38` の `requestMapper.insert` で、その呼び出し元は `RequestApiController.create` です。Web API から件名の無い登録が来たと読めます。",
        },
        {
          type: "h2",
          text: "パッケージ名で見分ける",
        },
        {
          type: "table",
          headers: ["パッケージの先頭", "扱い"],
          rows: [
            ["jp.co.example.shinsei など、自分たちが書いたコードのパッケージ", "自作。このクラスの行番号を調べる"],
            ["org.springframework / org.apache / org.mybatis / org.hibernate", "フレームワークやライブラリ。飛ばす"],
            ["java. / javax. / jakarta. / jdk. / sun.", "JDK。飛ばす"],
            ["$Proxy / CGLIB / generated", "生成コード。隣の自作クラスへ戻る"],
          ],
        },
        { type: "widget", name: "stack" },
        { type: "quiz", id: "ts-npe" },
        { type: "quiz", id: "ts-own-class" },
      ],
    },
    {
      id: "thread-dump",
      title: "スレッドダンプの読み方",
      minutes: 12,
      tags: ["Java 全般", "Linux"],
      blocks: [
        {
          type: "p",
          text: "スレッドダンプは、ある瞬間に、Java のプロセスの中の各スレッドが何をしているかを書き出した記録です。スレッドごとに、スタックトレースと同じ形の at 行が並びます。",
        },
        {
          type: "p",
          text: "スレッドダンプが役に立つのは、例外もエラーのログも出ないまま、処理がおかしくなっているときです。例外のスタックトレースは例外が起きたときにしか出ませんが、スレッドダンプは、動いているプロセスから好きなときに取れます。",
        },
        {
          type: "ul",
          items: [
            "画面の応答が返ってこない：どのスレッドが、どの行で、何を待っているか（外部 API の応答、DB のコネクション、ロックなど）が分かる",
            "CPU 使用率が高いまま下がらない：どのスレッドが、どの行を実行し続けているかが分かる",
            "遅いのか止まっているのか分からない：数回取って比べると、処理が進んでいるかどうかが分かる",
          ],
        },
        {
          type: "p",
          text: "例外のスタックトレースとのもう 1 つの違いは、最上段の意味です。例外のスタックトレースでは、最上段は例外が起きた場所でした。スレッドダンプでは、取った瞬間にそのスレッドが実行していた場所、または待っていた場所です。",
        },
        {
          type: "callout",
          kind: "note",
          title: "書式は OpenJDK 系の JVM のもの",
          text: "このページの例は、OpenJDK 系の JVM（Temurin や Oracle JDK など）が出すスレッドダンプです。ほかの JVM では、書式が違うことがあります。",
        },
        {
          type: "h2",
          text: "スレッドダンプを取る",
        },
        {
          type: "p",
          text: "JDK が使える環境では、まず `jcmd -l` で Java プロセスの一覧を表示しましょう。対象のアプリの起動コマンドを確認し、先頭に出る PID（プロセス ID）を控えましょう。アプリが動いているマシンで、アプリを起動した OS のユーザとして実行しましょう。",
        },
        {
          type: "code",
          title: "Java プロセスの PID を調べる（JDK がある環境）",
          lang: "bash",
          code: "jcmd -l",
        },
        {
          type: "p",
          text: "次の `PID` を、調べた数字に置き換えましょう。PID は Java プロセスの ID であり、ダンプの `nid=` に出るスレッドの ID とは別です。",
        },
        {
          type: "p",
          text: "`jstack` の出力を `thread-dump.txt` に保存し、エディタで開いて読みましょう。`-l` は、スレッドが持つロックの情報も表示するオプションです。",
        },
        {
          type: "code",
          title: "スレッドダンプをファイルに保存する",
          lang: "bash",
          placeholders: ["PID"],
          code: "jstack -l PID > thread-dump.txt",
        },
        {
          type: "p",
          text: "`jcmd PID Thread.print -l` でもスレッドダンプを取れます。いずれも動いている Java プロセスを終了させずに取得します。数秒おきに 2〜3 回取るときは、保存するファイル名を変えて、前の出力を残しましょう。比べ方は後の「数回取って比べる」で説明します。",
        },
        {
          type: "h3",
          text: "コンテナの中で取る",
        },
        {
          type: "p",
          text: "Docker では、対象のコンテナの中でコマンドを実行します。申請くんのイメージは JRE だけなので、`jstack` や `jcmd` が入っていません。代わりに、次のコマンドで Java プロセスに `kill -3` を送り、標準出力に書き出されたダンプを確認しましょう。",
        },
        {
          type: "p",
          text: "`コンテナ名` は `docker ps` で調べた名前に置き換えましょう。申請くんでは Java を直接起動しているため、コンテナ内の Java プロセスの PID は 1 です。",
        },
        {
          type: "code",
          title: "申請くんのコンテナでスレッドダンプを取る",
          lang: "bash",
          placeholders: ["コンテナ名"],
          code: `docker exec コンテナ名 kill -3 1
docker logs コンテナ名`,
        },
        {
          type: "p",
          text: "承認の応答が返らない場面を再現し、ログとスレッドダンプから原因を特定する手順は、「トラブル例：処理が返ってこない（スレッドダンプ）」で扱います。ここからは、取ったダンプの読み方を確認しましょう。",
          link: {
            label: "トラブル例：処理が返ってこない（スレッドダンプ）",
            to: "/tracks/troubleshoot/p-hang",
          },
        },
        {
          type: "h2",
          text: "1 スレッド分の塊",
        },
        {
          type: "p",
          text: "ここでは、申請くんで承認ボタンを押しても、画面の応答が返ってこない例を使います。申請くんは、承認したことを申請者に知らせるため、別のサーバへ HTTP リクエストを送ります。そのサーバから応答が返らず、承認の処理が待ち続けています。",
        },
        {
          type: "p",
          text: "次は、そのときのスレッドダンプです。見出し行、状態、at 行の順に並びます。",
        },
        {
          type: "code",
          title: "通知 API の応答を待っているスレッド（申請くん・抜粋）",
          lang: "text",
          highlightLines: [3, 11],
          code: `"http-nio-8080-exec-7" #30 daemon prio=5 os_prio=0 cpu=83.44ms elapsed=23.61s tid=0x000078874d1c7ab0 nid=0x34 runnable  [0x00007886d2ef9000]
   java.lang.Thread.State: RUNNABLE
	at sun.nio.ch.SocketDispatcher.read0(java.base@17.0.20/Native Method)
	at sun.nio.ch.SocketDispatcher.read(java.base@17.0.20/Unknown Source)
	at sun.nio.ch.NioSocketImpl.tryRead(java.base@17.0.20/Unknown Source)
	（中略）
	at java.io.BufferedInputStream.read(java.base@17.0.20/Unknown Source)
	- locked <0x000000070fdd4f20> (a java.io.BufferedInputStream)
	（中略）
	at org.springframework.web.client.RestTemplate.postForObject(RestTemplate.java:443)
	at jp.co.example.shinsei.client.NotificationClient.send(NotificationClient.java:25)
	at jp.co.example.shinsei.service.InvestigationService.approveAndNotify(InvestigationService.java:92)
	（中略）
	at jp.co.example.shinsei.controller.InvestigationController.approve(InvestigationController.java:69)
	（以下略）`,
        },
        {
          type: "diagram",
          name: "thread-dump-anatomy",
        },
        {
          type: "p",
          text: "見出し行には、次の項目があります。",
        },
        {
          type: "table",
          headers: ["項目", "意味"],
          rows: [
            ["`\"http-nio-8080-exec-7\"`", "スレッド名。ログの角括弧の中のスレッド名と同じもの。申請くんのログでは、後ろの 15 文字だけの `nio-8080-exec-7` になる"],
            ["`cpu=83.44ms`", "このスレッドがこれまでに使った CPU 時間（JDK 11 以降。JDK 8 には無い）"],
            ["`elapsed=23.61s`", "スレッドが作られてからの時間（JDK 11 以降。JDK 8 には無い）"],
            ["`nid=0x34`", "OS から見たスレッドの ID。この JDK 17 の例では 16 進。`top` などの OS のコマンドと突き合わせるときに使う"],
            ["末尾の `runnable` や `waiting on condition`", "状態の短い表記。詳しくは次の行の `java.lang.Thread.State` を読む"],
          ],
        },
        {
          type: "callout",
          kind: "trap",
          title: "`elapsed=` はリクエストの経過時間ではない",
          text: "Tomcat のリクエスト用のスレッドは、起動時に一定の数が作られ、リクエストのたびに使い回されます。`elapsed=` が 23 秒でも、いまのリクエストが 23 秒前に始まったとは限りません。いつ始まったかは、同じスレッド名のログの時刻で確認しましょう。",
        },
        {
          type: "p",
          text: "at 行を下から上へ読むと、Java メソッドを呼び出した順になります。",
        },
        {
          type: "diagram",
          name: "thread-dump-wait",
        },
        {
          type: "h2",
          text: "見るスレッドを絞る",
        },
        {
          type: "p",
          text: "スレッドダンプには、数十のスレッドが並びます。申請くんでも 40 を超えます。多くは、JVM や Tomcat が自分の仕事のために動かしているスレッドです。画面の操作で動いた処理は、リクエストを処理するスレッドで実行されています。",
        },
        {
          type: "table",
          headers: ["スレッド名の例", "何をするスレッドか", "扱い"],
          rows: [
            ["`http-nio-8080-exec-7`、`ajp-nio-127.0.0.1-8009-exec-7`", "Tomcat がリクエストを処理する", "最初に見る"],
            ["`http-nio-8080-Acceptor`、`http-nio-8080-Poller`", "Tomcat が接続を受け付ける", "飛ばす"],
            ["`HikariPool-1 housekeeper`、`HikariPool-1 connection adder`（HikariCP）、`Tomcat JDBC Pool Cleaner[` で始まる名前（Tomcat JDBC Pool）、`commons-pool-evictor`（Commons DBCP）", "DB のコネクションプールを管理する。名前はコネクションプールのライブラリで変わる", "飛ばす"],
            ["`mysql-cj-abandoned-connection-cleanup`（MySQL）、`OracleTimeoutPollingThread`（Oracle）", "JDBC ドライバが、閉じ忘れたコネクションの片付けや、SQL のタイムアウトの監視をする", "飛ばす"],
            ["`GC Thread#0`、`C2 CompilerThread0`、`Reference Handler`", "JVM 自身の仕事（GC、コンパイルなど）", "飛ばす"],
          ],
        },
        {
          type: "p",
          text: "手前の Apache と Tomcat を AJP という方式でつないでいる構成では、`ajp-` で始まる exec のスレッドがリクエストを処理します。待ち受けるアドレスを決めているコネクタでは、スレッド名にそのアドレスが入ります。Tomcat 9.0.31 と 8.5.51 からは、AJP はアドレスを設定しなければループバックアドレス（多くは 127.0.0.1）で待ち受けます。そのため、`ajp-nio-127.0.0.1-8009-exec-7` のような名前になります。申請くんは AJP を使っていないので、リクエストを処理するスレッドは `http-nio-8080-exec-` で始まるものだけです。",
        },
        {
          type: "p",
          text: "ログにスレッド名が出ていれば、その名前でスレッドダンプを検索しましょう。申請くんのログの `[nio-8080-exec-7]` なら、探すのは `http-nio-8080-exec-7` の塊です。",
        },
        {
          type: "p",
          text: "リクエストを処理するスレッドでも、何もしていないものがあります。リクエストが来るのを待っているだけのスレッドは、次の形です。",
        },
        {
          type: "code",
          title: "次のリクエストを待っているスレッド（申請くん・抜粋）",
          lang: "text",
          highlightLines: [5],
          code: `"http-nio-8080-exec-1" #24 daemon prio=5 os_prio=0 cpu=407.17ms elapsed=23.61s tid=0x000078874c612700 nid=0x2e waiting on condition  [0x0000788720505000]
   java.lang.Thread.State: WAITING (parking)
	at jdk.internal.misc.Unsafe.park(java.base@17.0.20/Native Method)
	（中略）
	at org.apache.tomcat.util.threads.TaskQueue.take(TaskQueue.java:141)
	（以下略）`,
        },
        {
          type: "p",
          text: "上のほうに `TaskQueue.take` があれば、リクエストが来るのを待っているだけです。飛ばしましょう。",
        },
        {
          type: "h2",
          text: "状態と最上段の数行を合わせて読む",
        },
        {
          type: "p",
          text: "状態の行（`java.lang.Thread.State`）だけでは、何を待っているかは分かりません。最上段から数行のクラス名とメソッド名も、合わせて読みましょう。スタックトレースでは JDK やライブラリの行を飛ばしましたが、スレッドダンプでは飛ばしません。この数行から、スレッドが何をしているかが分かるためです。`Unknown Source` の行でも、クラス名とメソッド名は読めます。",
        },
        {
          type: "table",
          headers: ["状態", "最上段付近の行（例）", "読み方"],
          rows: [
            ["`RUNNABLE`", "`SocketDispatcher.read0`（JDK 17）、`Net.poll`（JDK 17 で、読み取りのタイムアウトがあるとき）、`SocketInputStream.socketRead0`（JDK 8）", "ネットワークの相手（外部 API や DB）の応答を待っている"],
            ["`RUNNABLE`", "自分たちが書いたコードの行", "CPU を使って処理している。何回取っても同じ行なら、ループから抜けられていないことがある"],
            ["`TIMED_WAITING (parking)`", "`HikariPool.getConnection`", "DB のコネクションが空くのを待っている。待つ時間には上限がある"],
            ["`WAITING (parking)`", "`TaskQueue.take`", "次のリクエストを待っている"],
            ["`BLOCKED (on object monitor)`", "`- waiting to lock <0x...>`", "ほかのスレッドが持つロック（`synchronized`）の解放を待っている"],
            ["`WAITING (on object monitor)`", "`Object.wait` と、その下の `- waiting on` の行", "`synchronized` の中で `Object.wait()` を呼び、ほかのスレッドからの通知（`notify`）を待っている。待つ時間を指定した `wait` なら `TIMED_WAITING (on object monitor)` になる"],
            ["`WAITING (parking)`", "`- parking to wait for <0x...> (a java.util.concurrent.locks.ReentrantLock$NonfairSync)`", "ほかのスレッドが持つ `ReentrantLock` の解放を待っている"],
            ["`TIMED_WAITING (sleeping)`", "`Thread.sleep`", "決めた時間だけ待っている"],
          ],
        },
        {
          type: "p",
          text: "表の 1 行目と 2 行目は、どちらも `RUNNABLE` です。`RUNNABLE` は、CPU を使っているという意味ではありません。CPU を使っているかどうかは、次の節のように 2 回取って `cpu=` を比べましょう。",
        },
        {
          type: "h2",
          text: "数回取って比べる",
        },
        {
          type: "p",
          text: "1 回のスレッドダンプで分かるのは、その瞬間の様子だけです。数秒おきに 2〜3 回取り、同じスレッドを比べましょう。",
        },
        {
          type: "code",
          title: "5 秒あけて取った 2 回の見出し行（申請くん・通知 API の応答待ち）",
          lang: "text",
          code: `"http-nio-8080-exec-7" #30 daemon prio=5 os_prio=0 cpu=83.44ms elapsed=23.61s tid=0x000078874d1c7ab0 nid=0x34 runnable  [0x00007886d2ef9000]
"http-nio-8080-exec-7" #30 daemon prio=5 os_prio=0 cpu=83.44ms elapsed=28.85s tid=0x000078874d1c7ab0 nid=0x34 runnable  [0x00007886d2ef9000]`,
        },
        {
          type: "p",
          text: "`elapsed=` は 5 秒増えていますが、`cpu=` は 83.44ms のままです。2 回とも、最上段は `SocketDispatcher.read0` でした。この 5 秒間、CPU を使わず、同じ場所で応答を待っていたと読めます。",
        },
        {
          type: "table",
          headers: ["2 回を比べると", "読み方"],
          rows: [
            ["最上段が同じで、`cpu=` も変わらない", "同じ場所で待っている（応答待ち、ロック待ち）"],
            ["最上段が同じで、`cpu=` が増えている", "同じ場所で CPU を使い続けている"],
            ["最上段が変わっている", "処理は進んでいる。止まっているのではなく、遅いのかもしれない"],
          ],
        },
        {
          type: "p",
          text: "最上段が変わっているなら、「トラブル例：遅い」の調べ方に切り替えましょう。",
          link: {
            label: "トラブル例：遅い",
            to: "/tracks/troubleshoot/p-slow",
          },
        },
        {
          type: "h2",
          text: "CPU を使っているスレッドを特定する",
        },
        {
          type: "p",
          text: "CPU 使用率が高いまま下がらないときは、どのスレッドが CPU を使っているかを OS のコマンドで調べ、スレッドダンプと突き合わせましょう。",
        },
        {
          type: "p",
          text: "以下の手順は、申請くんが使う JDK 17 の例です。JDK 18 以降では `nid=` が 10 進数で表示されるため、16 進に変換せず、`nid=54` のように OS のコマンドで調べた ID をそのまま検索しましょう。",
        },
        {
          type: "ol",
          items: [
            "`top -H -p PID` で、Java のプロセスのスレッドごとに CPU 使用率を出す。`-H` はスレッドごとに表示するオプションで、PID の列にはスレッドの ID が出る",
            "CPU 使用率の高いスレッドの ID を 16 進に直す（`printf '%x\\n' 54` なら `36`）",
            "スレッドダンプで `nid=0x36` を検索する",
          ],
        },
        {
          type: "code",
          title: "申請くんのコンテナの中で top を実行した例（Java のプロセスは PID 1）",
          lang: "text",
          highlightLines: [3],
          code: `$ top -H -b -n 1 -p 1
  PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND
   54 root      20   0 9036932 352580  22076 R  90.9   2.2   0:08.44 http-nio-+
    1 root      20   0 9036932 352580  22076 S   0.0   2.2   0:00.02 java
    7 root      20   0 9036932 352580  22076 S   0.0   2.2   0:03.89 java
（以下略）`,
        },
        {
          type: "p",
          text: "`-b -n 1` は、画面を更新し続けずに 1 回だけ出力するオプションです。ID が 54 のスレッドが、CPU を 90% 使っています。54 を 16 進に直すと 36 です。スレッドダンプで `nid=0x36` を検索すると、次の塊が見つかります。",
        },
        {
          type: "code",
          title: "nid=0x36 のスレッド（申請くん・5 秒あけて取った 2 回。抜粋）",
          lang: "text",
          highlightLines: [3, 9],
          code: `"http-nio-8080-exec-7" #30 daemon prio=5 os_prio=0 cpu=8693.42ms elapsed=10.33s tid=0x00007243fce26050 nid=0x36 runnable  [0x00007243817ee000]
   java.lang.Thread.State: RUNNABLE
	at jp.co.example.shinsei.service.InvestigationService.dueDate(InvestigationService.java:100)
	（中略）
	at jp.co.example.shinsei.controller.InvestigationController.dueDate(InvestigationController.java:75)
	（以下略）
"http-nio-8080-exec-7" #30 daemon prio=5 os_prio=0 cpu=13968.34ms elapsed=15.63s tid=0x00007243fce26050 nid=0x36 runnable  [0x00007243817ee000]
   java.lang.Thread.State: RUNNABLE
	at jp.co.example.shinsei.service.InvestigationService.dueDate(InvestigationService.java:100)
	（以下略）`,
        },
        {
          type: "p",
          text: "2 回とも、最上段は自分たちが書いたコードの `InvestigationService.java:100` です。5.3 秒の間に、`cpu=` も約 5.3 秒増えています。CPU のコアを 1 つ使い切って、同じ場所を回り続けていると読めます。100 行目は、承認の期限日を求めるループの中の `due.plusDays(1);` です。",
        },
        {
          type: "code",
          title: "InvestigationService.java（申請くん・再現用、95〜103 行目）",
          lang: "java",
          highlightLines: [6],
          highlightKind: "error",
          code: `// 承認の期限は申請日の 1 週間後。土日に当たるときは、次の平日にずらす。
public LocalDate dueDate(Long requestId, Long userId) {
  RequestEntity request = requestService.findById(requestId, userId);
  LocalDate due = request.getCreatedAt().toLocalDate().plusDays(7);
  while (due.getDayOfWeek() == DayOfWeek.SATURDAY || due.getDayOfWeek() == DayOfWeek.SUNDAY) {
    due.plusDays(1);
  }
  return due;
}`,
        },
        {
          type: "p",
          text: "`plusDays` は、1 日後の新しい `LocalDate` を返すメソッドです。`due` そのものは変わりません。戻り値を捨てているので、`due` は土日の日付のままで、ループが終わりません。申請 ID 13 は申請日が 2026-04-12 で、1 週間後が日曜なので、このループから出られなくなります。正しくは `due = due.plusDays(1);` と書きます。",
        },
        {
          type: "p",
          text: "突き合わせた先が `GC Thread#0` や `G1 Conc#0` などの GC のスレッドなら、スレッドダンプには見出し行しか無く、原因の行は分かりません。GC が CPU を使い続けるのは、メモリが足りないときが多いです。GC ログを確認しましょう。読み方は「トラブル例：OutOfMemoryError が出る（GC ログ・スレッドダンプ）」で扱っています。",
          link: {
            label: "トラブル例：OutOfMemoryError が出る（GC ログ・スレッドダンプ）",
            to: "/tracks/troubleshoot/p-memory",
          },
        },
        {
          type: "callout",
          kind: "tip",
          title: "`top` が無いとき",
          text: "`ps -L -o tid,pcpu,comm -p PID` でも、スレッドごとの ID と CPU 使用率を出せます。ただし `ps` の CPU 使用率は、スレッドが作られてからの平均です。どちらのコマンドも無い環境でも、JDK 11 以降なら、2 回取ったスレッドダンプの `cpu=` の増え方を比べられます。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "コンテナの外から見ると、スレッドの ID が違う",
          text: "`nid=` は、コンテナの中から見たスレッドの ID です。同じスレッドでも、ホストから見ると別の ID になります。`top -H` は、Java と同じコンテナの中（`docker exec` など）で実行しましょう。",
        },
        {
          type: "h2",
          text: "ロックの持ち主を辿る",
        },
        {
          type: "p",
          text: "`BLOCKED` のスレッドには、`- waiting to lock <0x...>` の行があります。山括弧の中は、待っているロックのアドレスです。同じアドレスでスレッドダンプを検索し、`- locked <同じアドレス>` の行を持つスレッドを探しましょう。そのスレッドがロックを持ったまま何をしているかを見れば、待ちの原因が分かります。",
        },
        {
          type: "code",
          title: "ロックを待ち合っている 2 つのスレッド（JDK 17 の jstack の出力。申請くんの実ログではない）",
          lang: "text",
          highlightLines: [4, 11],
          code: `"worker-1" #14 prio=5 os_prio=0 cpu=0.71ms elapsed=7.87s tid=0x00007efa2c1be1e0 nid=0x3b waiting for monitor entry  [0x00007ef9fc838000]
   java.lang.Thread.State: BLOCKED (on object monitor)
	at StockService.reserve(StockService.java:12)
	- waiting to lock <0x0000000716819960> (a java.lang.Object)
	- locked <0x0000000716819950> (a java.lang.Object)
	（以下略）
"worker-2" #15 prio=5 os_prio=0 cpu=0.54ms elapsed=7.87s tid=0x00007efa2c1bf880 nid=0x3c waiting for monitor entry  [0x00007ef9fc738000]
   java.lang.Thread.State: BLOCKED (on object monitor)
	at StockService.settle(StockService.java:19)
	- waiting to lock <0x0000000716819950> (a java.lang.Object)
	- locked <0x0000000716819960> (a java.lang.Object)
	（以下略）`,
        },
        {
          type: "p",
          text: "worker-1 が待っている `<0x0000000716819960>` は、worker-2 が持っています。worker-2 が待っている `<0x0000000716819950>` は、worker-1 が持っています。互いに相手のロックを待っているので、どちらも先へ進めません。これがデッドロックです。",
        },
        {
          type: "p",
          text: "JVM は、スレッド同士のロックの待ち合いを見つけると、スレッドダンプの末尾近くに「Found one Java-level deadlock」を出します。",
        },
        {
          type: "code",
          title: "同じスレッドダンプの末尾（抜粋）",
          lang: "text",
          code: `Found one Java-level deadlock:
=============================
"worker-1":
  waiting to lock monitor 0x00007ef97c000ff0 (object 0x0000000716819960, a java.lang.Object),
  which is held by "worker-2"

"worker-2":
  waiting to lock monitor 0x00007ef970000ff0 (object 0x0000000716819950, a java.lang.Object),
  which is held by "worker-1"`,
        },
        {
          type: "callout",
          kind: "trap",
          title: "`wait` で待っているスレッドの `- locked` は、持ち主ではない",
          text: "`Object.wait()` を呼んだスレッドは待っている間、そのロックを手放しています。それでもスタックには `Object.wait` の at 行、`- waiting on` の行、`wait` を呼んだメソッドの at 行、`- locked <0x...>` の行が順に出ます。この `- locked` のロックは持っていません。`- locked` で探して見つけたスレッドがこの並びなら、ほかに同じアドレスの `- locked` を持つスレッドを探しましょう。同じスレッドでも、もっと下にある別のアドレスの `- locked` のロックは、持ったままです。申請くんでは、`Finalizer` のスレッドがこの形で出ます。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "`ReentrantLock` の持ち主は `- locked` に出ない",
          text: "`synchronized` ではなく、`ReentrantLock` などのロックを待っているスレッドは、`BLOCKED` ではなく `WAITING (parking)` になり、`- parking to wait for <0x...>` の行が出ます。このロックの持ち主は、`jstack PID` や `kill -3` の出力には出ません。`jstack -l PID` か `jcmd PID Thread.print -l` で取ると、各スレッドの `Locked ownable synchronizers` に、持っているロックのアドレスが出ます。デッドロックになっていれば、オプションを付けなくても「Found one Java-level deadlock」は出ます。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "DB のレコードロックの待ちは、ここには出ない",
          text: "DB のレコードロックを待っているスレッドは、Java から見ると DB の応答を待っているだけなので、`RUNNABLE` のソケットの読み込みに見えます。`waiting to lock` も「Found one Java-level deadlock」も出ません。DB 側で、ロックを待っているトランザクションを確認しましょう。",
        },
        {
          type: "h2",
          text: "スレッドダンプでは分からないこと",
        },
        {
          type: "p",
          text: "スレッドダンプで分かるのは、どのスレッドが、どのクラスのどの行で、何を待っているかまでです。次のことは出ないので、ほかの記録で確かめましょう。",
        },
        {
          type: "table",
          headers: ["分からないこと", "確かめる場所"],
          rows: [
            ["どのホストのどのポートへ接続しているか", "アプリのログ（送信先の URL）、`application.yml` の設定"],
            ["どの SQL を実行しているか", "MyBatis などの SQL のログ、DB 側の実行中の処理の一覧（MySQL なら `SHOW PROCESSLIST`）"],
            ["どの申請や利用者の処理か", "同じスレッド名のログ"],
          ],
        },
        { type: "quiz", id: "ts-dump-state" },
        { type: "quiz", id: "ts-dump-nid" },
        {
          type: "h2",
          text: "手元で試すには",
          aside: "hands-on",
        },
        {
          type: "p",
          text: "CPU を使い続ける例は、申請くんで試せます。「トラブル例：処理が返ってこない（スレッドダンプ）」の「手元で再現するには」と同じ方法で起動し、佐藤（`sato`）でログインしてから `http://localhost:8080/shinsei/investigation/13/due-date` を開きましょう。応答は返ってこないまま、スレッドが CPU を使い続けます。",
          link: {
            label: "トラブル例：処理が返ってこない（スレッドダンプ）",
            to: "/tracks/troubleshoot/p-hang",
          },
        },
        {
          type: "code",
          title: "別の端末で、スレッドごとの CPU 使用率とスレッドダンプを取る",
          lang: "bash",
          code: `docker exec shinsei-hang top -H -b -n 1 -p 1
docker exec shinsei-hang kill -3 1
docker logs shinsei-hang`,
        },
        {
          type: "p",
          text: "このループは終わらないので、試し終えたら `docker rm -f shinsei-hang` でコンテナを消しましょう。",
        },
      ],
    },
    {
      id: "compare-working",
      title: "正常なケースと突き合わせる",
      minutes: 8,
      blocks: [
        {
          type: "p",
          text: "同じ操作なのに、あるデータやある利用者だけ失敗する。そういうときは、うまくいくケースと失敗するケースを突き合わせるのが近道です。何が違うかが分かれば、原因の見当がつきます。",
        },
        {
          type: "h2",
          text: "何を突き合わせるか",
        },
        {
          type: "table",
          headers: ["層", "見るもの"],
          rows: [
            ["リクエスト", "パラメータ、ヘッダ、Cookie の違い"],
            ["ログインユーザ", "権限、所属、ログインしているアカウント自体の違い"],
            ["DB のレコード", "失敗する側だけ null や想定外の値になっているカラムが無いか"],
            ["設定・環境", "接続先や機能フラグが、ケースごとに違っていないか"],
          ],
        },
        {
          type: "p",
          text: "実際にこの考え方で原因を特定した例が、シナリオ「申請詳細で承認すると『エラーが発生しました』」にあります。山田（yamada）は ID 15「出張旅費」は承認できるのに、ID 16「研修参加」だけ 500 になるというケースで、DB のレコードを見比べると `approver_id` だけ ID 16 が NULL でした。",
          link: {
            label: "申請詳細で承認すると『エラーが発生しました』",
            to: "/tracks/scenario/back",
          },
        },
        {
          type: "callout",
          kind: "note",
          title: "差分を 1 つずつ戻す",
          text: "違いが複数見つかったときは、1 つずつ元に戻しながら試すと、どれが原因かを絞り込めます。全部を一度に変えると、直っても、どの変更で直ったのか分かりません。",
        },
        { type: "quiz", id: "ts-compare-working" },
      ],
    },
    {
      id: "p-500",
      title: "トラブル例：画面にエラーが出る",
      minutes: 9,
      blocks: [
        {
          type: "p",
          text: "画面にエラーが出ても、文言だけではサーバ側かフロント側かは分かりません。先に Network タブで、操作した瞬間のリクエストを確認しましょう。",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-error-500.jpg",
          alt: "エラーが発生しましたと出た申請くんの画面",
          caption: "承認を押したあとの画面。出ているのは「エラーが発生しました」だけです。",
        },
        {
          type: "h2",
          text: "新しいリクエストが無い",
        },
        {
          type: "p",
          text: "画面にエラーが出ていても、新しいリクエストが無ければサーバには届いていません。サーバ側のエラーログはまだ見ません。Console を確認しましょう。",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-network-js-error.jpg",
          alt: "画面にエラーが出ているが新しいリクエストが無く Console に TypeError が出ている Network タブ",
          caption: "例：画面にエラーが出ています。新しいリクエストは増えていません。Console に TypeError のメッセージが出ています。",
        },
        {
          type: "p",
          text: "Console にエラーがあれば、クラスとメッセージを読みましょう。その行が指す JS を見て、click や submit の手前で止まっていないかを確認しましょう。",
        },
        {
          type: "p",
          text: "Console にも何も無ければ、未捕捉の例外で処理が止まったわけではありません。開発者ツールで、いま画面にある HTML からエラーの文言を検索しましょう。クリックイベントのハンドラが付いているか、ボタンが無効になっていないかも確認しましょう。",
        },
        {
          type: "callout",
          kind: "note",
          title: "テンプレートと画面の HTML",
          text: "テンプレートは、画面に出る前のひな形です。モデルの値やメッセージ定義、JS の書き換えがあると、画面の文言はテンプレートのファイルに無いことがあります。",
        },
        {
          type: "h2",
          text: "新しいリクエストがある",
        },
        {
          type: "p",
          text: "ステータスコードを確認しましょう。5xx なら、同時刻のサーバ側のエラーログを確認しましょう。2xx でも本文がエラーなら、レスポンスの中身かアプリのログを確認しましょう。",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-network-500.jpg",
          alt: "POST が 500 の Network タブ",
          caption: "例：POST が 500。5xx と分かってから、サーバ側のエラーログを確認しましょう。",
        },
        {
          type: "callout",
          kind: "note",
          title: "パースエラーに見えるとき",
          text: "フロントが JSON を期待しているのに、500 の HTML エラーページが返ると、画面にはパースエラーとだけ出ることがあります。Network タブのステータスコードと `Content-Type` を先に見ましょう。",
        },
        {
          type: "p",
          text: "ログに例外があれば、種類ごとにまず見る場所が違います。",
        },
        {
          type: "table",
          headers: ["例外", "まず見ること"],
          rows: [
            ["`NullPointerException`", "その行のオブジェクト。DB の null、未バインド、未設定の関連"],
            ["`IllegalArgumentException` / 業務例外", "メッセージと、throw している if 条件"],
            ["TemplateInputException など", "return したビュー名と、templates 配下の実ファイル"],
            ["`BadSqlGrammarException`", "Mapper のカラム名と、DB の定義差"],
          ],
        },
        {
          type: "p",
          text: "at 行があれば、フレームワークやライブラリは飛ばし、自分たちが書いたコードのパッケージ名がある行のソースを見ましょう。原因になった値や条件が、どこでその状態になったかを上流へ辿りましょう。辿り方は「ソースの読み方」の「値がどこで入ったかを辿る」です。",
          link: {
            label: "値がどこで入ったかを辿る",
            to: "/tracks/reading/where-from",
          },
        },
      ],
    },
    {
      id: "p-404",
      title: "トラブル例：指定の画面が開かない",
      minutes: 8,
      tags: ["Spring"],
      blocks: [
        {
          type: "p",
          text: "指定した画面が開かないときは、まず Network タブに、その画面へのリクエストがあるかを確認しましょう。リクエストが無ければ、サーバには届いていません。リンクの `href` や、画面を開く JS を確認しましょう。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "リクエストが見つからないとき",
          text: "開発者ツールを表示する前の通信は、記録されません。開発者ツールを表示したまま、同じ操作をもう一度しましょう。新しいタブで開くリンクでは、リクエストは新しいタブの開発者ツールに出ます。",
        },
        {
          type: "p",
          text: "リクエストがあれば、ステータスコードを確認しましょう。404 は「その URL に対応する資源が無い」というステータスコードです。",
        },
        { type: "diagram", name: "not-found" },
        {
          type: "h2",
          text: "404 になる 2 つの場合",
        },
        {
          type: "p",
          text: "404 になる場合は、大きく分けて 2 つあります。",
        },
        {
          type: "ul",
          items: [
            "URL に対応する Java メソッドや静的ファイルが無い",
            "Controller の Java メソッドまで届いたあとで、アプリが 404 を返す（指定したデータが無いときなど）",
          ],
        },
        {
          type: "p",
          text: "アプリのログで、その操作のときに Controller に入ったかを確認しましょう。申請くんでは、Mapper の SQL がログに出ていれば Controller に入っています。`AccessLogInterceptor` の行は、マッピングの無い URL でも出るので手がかりになりません。SQL のあとの `Total: 0` の行は、条件に合うレコードが無かったことを示します。",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-not-found.jpg",
          alt: "申請がありませんと出た申請くんの画面",
          caption: "存在しない申請 ID を開いた例です。URL のマッピングは合っています。申請くんは、指定した申請が無いときや、見る権限が無いときに、404 とこの画面を返します。",
        },
        {
          type: "table",
          headers: ["状況", "確認"],
          rows: [
            ["HTML ごと 404（Controller に入っていない）", "Controller のパス、`context-path`、末尾スラッシュ"],
            ["画面・Web API が 404（Controller に入っている）", "その ID のレコードが DB にあるか。アプリが 404 を返す条件（申請くんでは、見る権限の条件も）"],
            ["Web API が 404（Controller に入っていない）", "パス、HTTP メソッド、Spring の `@RestController` のプレフィックス"],
            ["画面は出るが CSS/JS だけ 404", "static の置き場所、許可パス、`context-path`"],
            ["GET では出るが POST で 404", "HTTP メソッドのマッピング。Spring の `@GetMapping` しか無いなど"],
            ["リンク先だけ 404", "テンプレートの `th:href` / action と、実際のマッピング"],
          ],
        },
        {
          type: "h2",
          text: "ソースで URL を探すとき",
        },
        {
          type: "p",
          text: "画面の URL が `/shinsei/requests` でも、ソースにはコンテキストパスの `/shinsei` を外した `/requests` で書かれていることが多いです。そのときは、`/shinsei/requests` のまま検索してもヒットしません。`/requests` で探しましょう。",
        },
      ],
    },
    {
      id: "p-auth",
      title: "トラブル例：ログイン画面へ戻される / 権限エラー",
      minutes: 9,
      tags: ["Spring"],
      blocks: [
        {
          type: "p",
          text: "ログイン画面へ戻される、または権限エラーが出たら、まず Network タブでステータスコードを確認しましょう。多くは Controller に入る前、または入った直後の権限チェックで止まっているため、500 のようなアプリ例外のスタックトレースは出ないことがあります。",
        },
        {
          type: "h2",
          text: "ログイン失敗",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-login-error.jpg",
          alt: "ログインに失敗した申請くんの画面",
          caption: "ユーザIDまたはパスワードが違うときのログイン画面。未ログインや認証失敗のときは、ログイン画面へ戻ることが多いです。",
        },
        {
          type: "h2",
          text: "権限が無い",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-forbidden.jpg",
          alt: "権限がありませんと出た申請くんの画面",
          caption: "承認者ではない利用者が承認しようとした画面です。",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-network-403.jpg",
          alt: "承認 POST が 403 の Network タブ",
          caption: "申請くんの例。山田が承認すると POST は 403 です。",
        },
        {
          type: "table",
          headers: ["症状", "切り分け"],
          rows: [
            ["最初からログイン画面", "未ログイン、Cookie 未送信、セッション無効"],
            ["操作後にログイン画面", "セッションタイムアウト、セッション失効、Cookie 属性の不一致、CSRF 不一致"],
            ["権限がありません", "ステータスコードは 403 のことが多いが、200 のエラー画面などアプリ次第。ロール、hasRole、承認者 ID"],
            ["API が 401 の JSON", "未ログインのとき、画面ならログイン画面へ転送し、API なら 401 で返す実装が多い。形はアプリ次第"],
            ["API なのに HTML が返る", "認証リダイレクト。JSON ではなくログイン画面。Content-Type を見る"],
          ],
        },
        {
          type: "ul",
          items: [
            "Spring Security の SecurityConfig の permitAll / authenticated / hasRole",
            "フォームの CSRF トークン",
            "Cookie の Path / Secure / SameSite",
            "DB 上のロールや承認者マスタ（コードは正しくても、DB の値で権限エラーになる）",
          ],
        },
      ],
    },
    {
      id: "p-data",
      title: "トラブル例：件数・更新結果がおかしい",
      minutes: 8,
      blocks: [
        {
          type: "p",
          text: "画面は 200 で、エラーログも無いのに、データだけ期待と違うときは、SQL と、DB に入っているレコードを見ましょう。",
        },
        {
          type: "figure",
          kind: "screen",
          src: "/images/screen-list-empty.jpg",
          alt: "申請が 0 件の申請一覧",
          caption: "一覧は 200 で、表だけ空です。エラーログでは分からないので、実行された SQL とその条件のレコードを見ましょう。",
        },
        {
          type: "table",
          headers: ["症状", "確認"],
          rows: [
            ["件数が少ない", "WHERE、削除フラグ、ログインユーザ条件。その条件のレコードが無い"],
            ["他人のレコードが見える", "ログインユーザ ID 条件の漏れ"],
            ["更新したつもりで戻る", "別 ID を更新、トランザクション未コミット、読み取り別 DB"],
            ["画面の値と DB が違う", "キャッシュ、画面の別項目を見ている、タイムゾーン"],
            ["SQL の結果は画面と同じなのに、期待と違う", "レコードの値がおかしい、マスタのずれ、別の DB"],
          ],
        },
        {
          type: "p",
          text: "ログに SQL とバインド値を出せるなら、検証用環境の DB で再実行しましょう。SELECT ならそのまま試せます。UPDATE や DELETE はデータを書き換えるので、「SQL からソースを探す」の「見つけたあとの確認」の注意を見ましょう。結果が画面と同じなら、その SQL 自体は正しく動いています。それでも期待と違うなら、上の表のとおりレコードの値やマスタのずれを疑いましょう。コード上のメソッド名と、実際に飛んでいる SQL が一致しているかも確認しましょう。",
        },
      ],
    },
    {
      id: "p-env",
      title: "トラブル例：ある環境だけで再現する",
      minutes: 12,
      tags: ["Spring", "MySQL"],
      blocks: [
        {
          type: "p",
          text: "ある環境だけで再現するときは、コードよりも環境の差を先に疑いましょう。同じコードでも、設定・データ・権限・経路が違えば結果は変わります。",
        },
        { type: "diagram", name: "env-diff", caption: "コードが同じでも、設定・データ・権限は環境ごとに違います。" },
        {
          type: "h2",
          text: "同じコードが動いているかを確かめる",
        },
        {
          type: "p",
          text: "設定を見比べる前に、両方の環境で同じビルドのアプリが動いていることを確かめましょう。片方のデプロイが古いままだと、環境の差をいくら探しても答えは出ません。",
        },
        {
          type: "p",
          text: "デプロイ履歴やビルド番号が分かるなら、それを見ましょう。分からないときは、jar やコンテナがいつ配置されたかで確かめられます。手順は「直近の変更を疑う」にあります。",
          link: {
            label: "直近の変更を疑う",
            to: "/tracks/troubleshoot/recent-change",
          },
        },
        {
          type: "h2",
          text: "症状から差の種類を絞る",
        },
        {
          type: "p",
          text: "症状によって、疑う差と最初に見るものは変わります。当てはまる行から確認しましょう。",
        },
        {
          type: "table",
          headers: ["症状", "最初に確認すること", "それで分かること"],
          rows: [
            [
              "一覧や検索の件数が環境で違う",
              "アプリのログに出た SQL と、そのプロセスの接続先（`SPRING_DATASOURCE_URL` など）",
              "同じ SQL で件数が違うなら、見ている DB かレコードが違う",
            ],
            [
              "その環境だけ起動しない、起動直後に停止する",
              "起動時のログの最後に出ている例外と、そこに書かれた設定キーやパス",
              "設定の値が渡っていないのか、パスや権限で失敗しているのかが分かる",
            ],
            [
              "ファイルの読み書きだけ失敗する",
              "アプリの実行ユーザ（`ps -eo user,pid,cmd`）と、対象ファイルの所有者（`ls -l`）",
              "実行ユーザは環境で違う。自分で開けても、アプリが開けるとは限らない",
            ],
            [
              "メールや外部 API だけ失敗する",
              "その環境の接続先 URL と、アプリのサーバからその宛先への疎通",
              "向き先が違うのか、経路が閉じているのかが分かる。モックのままのこともある",
            ],
            [
              "画面だけ崩れる、CSS や JS だけ 404",
              "返ってきた HTML の中の参照パスと、手前の HTTP サーバの `access.log`",
              "コンテキストパスや HTTPS の扱いが環境で違うと、パスがずれる",
            ],
            [
              "日時がずれる、文字化けする",
              "アプリのプロセスに渡っている `TZ` と、DB のタイムゾーン・文字コード設定",
              "アプリと DB のどちらの設定が違うかが分かる",
            ],
          ],
        },
        {
          type: "p",
          text: "ネットワークの差が疑わしいときは、アプリのサーバから接続先へ届くかを確認しましょう。手順は「ネットワークの疎通確認」にあります。",
          link: {
            label: "ネットワークの疎通確認",
            to: "/tracks/server-network/net-check",
          },
        },
        {
          type: "p",
          text: "環境の差が原因だったシナリオが 4 本あります。どれも、症状から原因までを追っています。",
        },
        {
          type: "p",
          text: "[障害調査] 検証用環境だけ、申請一覧が 0 件 … データの差",
          link: {
            label: "[障害調査] 検証用環境だけ、申請一覧が 0 件",
            to: "/tracks/scenario/db",
          },
        },
        {
          type: "p",
          text: "[障害調査] 検証用環境だけ、読み込みが終わらない … 経路の差",
          link: {
            label: "[障害調査] 検証用環境だけ、読み込みが終わらない",
            to: "/tracks/scenario/net",
          },
        },
        {
          type: "p",
          text: "[障害調査] デプロイ後、検証用環境でアプリが起動しなくなった … 実行ユーザと権限の差",
          link: {
            label: "[障害調査] デプロイ後、検証用環境でアプリが起動しなくなった",
            to: "/tracks/scenario/process-user",
          },
        },
        {
          type: "p",
          text: "[障害調査] 一覧は出るが、画面だけ崩れている … 手前の HTTP サーバの差",
          link: {
            label: "[障害調査] 一覧は出るが、画面だけ崩れている",
            to: "/tracks/scenario/http-server",
          },
        },
        {
          type: "h2",
          text: "読み込まれている設定を確認する",
        },
        {
          type: "p",
          text: "設定ファイルを読むだけでは、そのファイルが実際に読み込まれたかは分かりません。どのプロファイルで起動したかは、起動時のログに出ます。",
        },
        {
          type: "code",
          title: "例（架空のログです）",
          lang: "shell",
          code: `$ grep -i profile logs/shinsei.log
2026-08-30 09:58:30.412 INFO  [main] j.c.e.shinsei.ShinseiApplication : The following 1 profile is active: "stg"`,
        },
        {
          type: "p",
          text: "この行が出ていれば、`application.yml` のあとに `application-stg.yml` が読み込まれています。文言は Spring Boot のバージョンで変わるので、`profile` で絞って探しましょう。プロファイル別のファイルの重ね方は「application.yml / application.properties」で扱っています。",
          link: {
            label: "application.yml / application.properties",
            to: "/tracks/java-map/yml",
          },
        },
        {
          type: "callout",
          kind: "note",
          title: "`No active profile set` と出ていたら",
          text: "プロファイルの指定が、そのプロセスに渡っていません。起動引数や環境変数を渡したつもりでも、サービスやコンテナの設定を経由すると抜けることがあります。この行を見れば、指定がプロセスに渡っているかどうかが分かります。",
        },
        {
          type: "p",
          text: "接続先も、設定ファイルに書いてあるとおりとは限りません。起動引数や環境変数で上書きされます。動いているプロセスが実際に受け取っている値を見ましょう。",
        },
        {
          type: "code",
          title: "例（起動引数と、プロセスに渡っている環境変数を見る）",
          lang: "shell",
          code: `$ ps -p 1842 -o args=
java -jar /opt/app/shinsei-kun.jar --spring.profiles.active=stg
$ sudo cat /proc/1842/environ | tr '\\0' '\\n' | grep SPRING
SPRING_DATASOURCE_URL=jdbc:mysql://10.0.2.31:3306/shinsei`,
        },
        {
          type: "p",
          text: "`-o args=` は、ヘッダを出さずに起動コマンド全体を出す指定です。`/proc/PID/environ` は、そのプロセスを動かしているユーザしか読めないので、`sudo` で読んでいます。中身は NUL 区切りで並んでいるので、`tr` で改行に直しています。コンテナで動いているなら、`docker exec` でコンテナに入り、その中の PID に対して同じことをしましょう。",
        },
        {
          type: "p",
          text: "申請くんも、`docker-compose.yml` の環境変数で接続先を上書きしています。`application-dev.yml` には `localhost` と書いてありますが、コンテナの中では `db` というホスト名の MySQL につないでいます。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "同じ環境の中に差があることもある",
          text: "アプリが複数のインスタンスで動いている構成では、片方だけ設定やビルドが古いことがあります。同じ URL でも、振り分けられたインスタンスによって症状が出たり出なかったりします。何度か試して結果が変わるときは、どのインスタンスのログに残っているかも確認しましょう。",
        },
        { type: "quiz", id: "ts-env-build" },
        { type: "quiz", id: "ts-env" },
      ],
    },
    {
      id: "p-slow",
      title: "トラブル例：遅い",
      minutes: 12,
      tags: ["MyBatis", "MySQL"],
      blocks: [
        {
          type: "p",
          text: "原因を考える前に、どこで時間がかかっているかを見ましょう。同じリクエストのログを時刻順に並べると、時間が空いている区間が見つかります。",
        },
        {
          type: "p",
          text: "ただし、アプリに入る前で待っていることもあります。Network タブの待ち時間と、サーバログの最初と最後の時刻を比べましょう。Network タブだけが長ければ、アプリの手前（待ち行列、LB、DNS）で時間を使っています。",
        },
        {
          type: "h2",
          text: "タイムスタンプの差",
        },
        {
          type: "p",
          text: "連続した 2 行の時刻差が、そのあいだにかかった時間です。差が大きい区間が、遅い箇所です。処理の入口のメソッドを読む前に、この差で範囲を狭めましょう。",
        },
        {
          type: "code",
          title: "例（申請くんの実ログではない）",
          lang: "text",
          highlightLines: [4, 5],
          code: `04:12:03.100 INFO  [nio-8080-exec-3] j.c.e.s.i.AccessLogInterceptor : GET /shinsei/requests/history
04:12:03.105 DEBUG [nio-8080-exec-3] j.c.e.s.aspect.ServiceLoggingAspect : start RequestService.searchByTitle(..)
04:12:03.108 DEBUG [nio-8080-exec-3] j.c.e.s.m.R.searchByTitle : ==>  Preparing: SELECT ... FROM t_request WHERE title LIKE ? ORDER BY created_at DESC
04:12:03.109 DEBUG [nio-8080-exec-3] j.c.e.s.m.R.searchByTitle : ==> Parameters: %申請%(String)
04:12:08.410 DEBUG [nio-8080-exec-3] j.c.e.s.m.R.searchByTitle : <==      Total: 36
04:12:08.413 DEBUG [nio-8080-exec-3] j.c.e.s.aspect.ServiceLoggingAspect : end RequestService.searchByTitle(..)`,
        },
        {
          type: "p",
          text: "上から順に、連続した 2 行の差を見ていきます。ほとんどは数ミリ秒ですが、`Parameters` の行と `Total` の行のあいだだけが約 5 秒です。",
        },
        {
          type: "p",
          text: "この 2 行のあいだは、SQL を DB へ投げてから結果が返るまでです。つまり、Java の処理ではなく SQL の実行に時間がかかっています。",
        },
        {
          type: "p",
          text: "時刻差で絞るときは、次の点に気をつけましょう。",
        },
        {
          type: "ul",
          items: [
            "ミリ秒まで見る。秒だけだと差が消える",
            "スレッド名（`nio-8080-exec-3` など）やリクエスト ID で、同じリクエストの行だけを揃える。別リクエストの行が混ざると差が無意味になる",
          ],
        },
        {
          type: "h2",
          text: "細かいログが出ていないとき",
        },
        {
          type: "p",
          text: "どこまで絞れるかは、出ているログの細かさで決まります。上の例で SQL の実行まで分かったのは、Mapper が 1 回の SQL につき 3 行を出していたからです。",
        },
        {
          type: "p",
          text: "申請くんは `logback-spring.xml` で、`ServiceLoggingAspect` と `jp.co.example.shinsei.mapper` をそれぞれ DEBUG にしています。Mapper 側を DEBUG にしていない環境では、同じリクエストでも次の 3 行しか出ません。",
        },
        {
          type: "code",
          title: "Mapper のログが出ていない場合（同じリクエスト）",
          lang: "text",
          highlightLines: [2, 3],
          code: `04:12:03.100 INFO  [nio-8080-exec-3] j.c.e.s.i.AccessLogInterceptor : GET /shinsei/requests/history
04:12:03.105 DEBUG [nio-8080-exec-3] j.c.e.s.aspect.ServiceLoggingAspect : start RequestService.searchByTitle(..)
04:12:08.413 DEBUG [nio-8080-exec-3] j.c.e.s.aspect.ServiceLoggingAspect : end RequestService.searchByTitle(..)`,
        },
        {
          type: "p",
          text: "連続した 2 行は `start` と `end` になり、差は最初の例と同じ約 5 秒です。ここから分かるのは、この Service のメソッドの中で 5 秒かかったことまでです。",
        },
        {
          type: "p",
          text: "1 回の SQL に 5 秒かかっていても、速い SQL を 1000 回投げていても（N+1）、ログはこの 3 行のままです。直し方は違うので、ここを取り違えると見当違いの対処になります。",
        },
        {
          type: "p",
          text: "検証用環境で Mapper のログレベルを DEBUG にすると、SQL の回数と、1 回ごとにかかった時間が分かります。ログレベルを変えられないときは、調べたい範囲の前後にログを一時的に足すか、下の「区間の中で疑うもの」で当たりをつけましょう。",
        },
        {
          type: "callout",
          kind: "note",
          title: "本番で SQL のログが切られていることがある",
          text: "本番では、ログの量や性能への影響を避けるために、SQL のログを切っている環境もあります。出ていないからといって、設定ミスとは限りません。",
        },
        {
          type: "h2",
          text: "区間の中で疑うもの",
        },
        {
          type: "table",
          headers: ["兆候", "疑う場所"],
          rows: [
            ["一覧だけ遅い", "件数、ORDER BY、インデックス、N+1"],
            ["1 件の詳細が遅い", "関連の逐次取得、外部 API"],
            ["更新が待たされる", "レコードロック、別トランザクション"],
            ["時間帯で遅い", "バッチ、同時実行、コネクションプール枯渇"],
          ],
        },
        {
          type: "p",
          text: "外部 API が疑わしいときは「トラブル例：外部システム / 外部 API」で扱います。",
          link: {
            label: "トラブル例：外部システム / 外部 API",
            to: "/tracks/troubleshoot/p-external",
          },
        },
        {
          type: "p",
          text: "レコードロックや同時実行が疑わしいときは「トランザクションと同時実行」で扱います。",
          link: {
            label: "トランザクションと同時実行",
            to: "/tracks/java-map/transaction",
          },
        },
        {
          type: "h2",
          text: "SQL が原因のとき",
        },
        {
          type: "p",
          text: "SQL に時間がかかっているときは、2 つの形があります。SQL の回数そのものが多いのか、1 回の SQL が遅いのかで、見るものが変わります。",
        },
        {
          type: "h3",
          text: "回数が多い（N+1）",
        },
        { type: "diagram", name: "n-plus-one" },
        {
          type: "p",
          text: "SQL ログの回数を見ましょう。一覧のレコード数だけ SELECT が増えるなら N+1 です。",
        },
        {
          type: "code",
          title: "例（申請くんの実ログではない）",
          lang: "text",
          highlightLines: [4, 5, 6, 7, 8, 9, 11],
          code: `04:20:11.100 DEBUG [nio-8080-exec-7] j.c.e.s.m.R.findByApplicant : ==>  Preparing: SELECT id, title, status, applicant_id, approver_id FROM t_request WHERE applicant_id = ?
04:20:11.101 DEBUG [nio-8080-exec-7] j.c.e.s.m.R.findByApplicant : ==> Parameters: 7(Long)
04:20:11.102 DEBUG [nio-8080-exec-7] j.c.e.s.m.R.findByApplicant : <==      Total: 1000
04:20:11.103 DEBUG [nio-8080-exec-7] j.c.e.s.mapper.UserMapper.findById : ==>  Preparing: SELECT id, display_name FROM t_user WHERE id = ?
04:20:11.104 DEBUG [nio-8080-exec-7] j.c.e.s.mapper.UserMapper.findById : ==> Parameters: 3(Long)
04:20:11.105 DEBUG [nio-8080-exec-7] j.c.e.s.mapper.UserMapper.findById : <==      Total: 1
04:20:11.106 DEBUG [nio-8080-exec-7] j.c.e.s.mapper.UserMapper.findById : ==>  Preparing: SELECT id, display_name FROM t_user WHERE id = ?
04:20:11.107 DEBUG [nio-8080-exec-7] j.c.e.s.mapper.UserMapper.findById : ==> Parameters: 5(Long)
04:20:11.108 DEBUG [nio-8080-exec-7] j.c.e.s.mapper.UserMapper.findById : <==      Total: 1
（同じ 3 行が、一覧の件数だけ繰り返す）
04:20:14.102 DEBUG [nio-8080-exec-7] j.c.e.s.mapper.UserMapper.findById : <==      Total: 1`,
        },
        {
          type: "p",
          text: "一覧を取る `findByApplicant` は 1 回だけですが、そのあとに同じ形の `UserMapper.findById` が件数分（ここでは 1000 回）並びます。1 回は 3 ミリ秒ほどでも、最初の `findById` が `04:20:11.103`、最後が `04:20:14.102` なので、この区間だけで約 3 秒です。",
        },
        {
          type: "p",
          text: "JOIN や IN 句でまとめて取得するなど、SQL を 1 回にまとめると減らせます。",
        },
        {
          type: "p",
          text: "ログの回数と Java のループを突き合わせて原因を特定する流れは、実務のシナリオ「申請が多い利用者だけ、一覧表示が遅い」で追えます。",
          link: {
            label: "申請が多い利用者だけ、一覧表示が遅い",
            to: "/tracks/scenario/list-n-plus-one",
          },
        },
        {
          type: "h3",
          text: "1 回の SQL が遅い（EXPLAIN）",
        },
        {
          type: "p",
          text: "SQL の回数は増えず、1 回の SQL に時間がかかっているときです。このページの最初に見た `searchByTitle` が、この形でした。",
        },
        {
          type: "p",
          text: "`Preparing` の行に出ている SQL を、検証用 DB で `EXPLAIN` してみましょう。DB がその SQL をどう読むか（実行計画）が分かります。",
        },
        {
          type: "p",
          text: "ログの `?` は、`Parameters` の行に出ている値に置き換えます。MySQL では次のように書きます。",
        },
        {
          type: "code",
          title: "例（検証用環境の MySQL）",
          lang: "sql",
          code: `EXPLAIN SELECT * FROM t_request WHERE title LIKE '%申請%' ORDER BY created_at DESC;`,
        },
        {
          type: "code",
          title: "EXPLAIN の結果（検証用環境）",
          lang: "text",
          code: `table      type  possible_keys  key   rows    Extra
t_request  ALL   NULL           NULL  850234  Using where; Using filesort`,
        },
        {
          type: "p",
          text: "`title LIKE '%申請%'` のように先頭が `%` の条件は、`title` にインデックスを足しても使えません。先頭の文字が決まっていないと、インデックスで絞り込む手がかりにならないためです。",
        },
        {
          type: "p",
          text: "そのため `possible_keys` は `NULL`（使える候補が無い）、`type` は `ALL`（フルスキャン）になっています。`ORDER BY created_at` の並び替えもインデックスで賄えず、`Extra` に `Using filesort` と出ています。",
        },
        {
          type: "p",
          text: "結果のカラムのうち、遅さを疑うときによく見るのは次の 5 つです。",
        },
        {
          type: "table",
          headers: ["カラム", "見ること"],
          rows: [
            ["`type`", "そのテーブルをどう読むか。`ALL` は先頭から全部読むフルスキャン"],
            ["`possible_keys`", "この SQL の条件で使えるインデックスの候補。`NULL` なら候補が無い"],
            ["`key`", "実際に使うと決めたインデックス。`possible_keys` があっても `key` が `NULL` のことがある"],
            ["`rows`", "そのテーブルを何件読むかの見積もり。実測ではなくオプティマイザの推定"],
            ["`Extra`", "補足。`Using filesort` は `ORDER BY` を追加のソートで行っている、`Using temporary` は一時テーブルを使っている、など"],
          ],
        },
        {
          type: "p",
          text: "この例では `rows` が約 85 万件なのに、最初に見たログの `Total` は 36 件です。`rows` は DB が読む見積もり、`Total` は SQL が返した件数です。36 件を返すために約 85 万件を読んでいて、その時間が `Parameters` から `Total` までの 5 秒に表れています。",
        },
        {
          type: "callout",
          kind: "note",
          title: "possible_keys が NULL でもインデックスが無いとは限らない",
          text: "`possible_keys` が `NULL` なのは、その SQL の条件で使える候補が無いという意味です。テーブルに他のインデックスがあっても、`WHERE` や `ORDER BY` のカラムと合わなければ候補になりません。",
        },
        {
          type: "p",
          text: "フルスキャンになる原因は、先頭が `%` の `LIKE` だけではありません。シナリオ「申請履歴の検索が遅い」では、別の SQL で `type` が `ALL` になる例を扱っています。",
          link: {
            label: "申請履歴の検索が遅い",
            to: "/tracks/scenario/history-slow",
          },
        },
        { type: "quiz", id: "ts-slow-log-level" },
        { type: "quiz", id: "ts-slow-explain" },
      ],
    },
    {
      id: "p-memory",
      title: "トラブル例：OutOfMemoryError が出る（GC ログ・スレッドダンプ）",
      minutes: 21,
      tags: ["Java 全般", "Spring", "Docker"],
      blocks: [
        {
          type: "p",
          text: "アプリのプロセスが急に終了する、動きが重くなる、応答しなくなるといった症状のときは、メモリと GC（ガベージコレクション）も疑いましょう。エラーログに `OutOfMemoryError` が出ていれば、メモリ不足の可能性が高いです。出ていなくても、`Full GC` が短い間隔で繰り返されていると、そのあいだ処理が止まり、遅く感じられることがあります。",
        },
        {
          type: "p",
          text: "このレッスンでは申請くんで起きた 3 つの例を原因まで追います。1 つ目は申請履歴の CSV 出力でヒープが足りなくなる例です。2 つ目は起動オプションの指定のせいで、起動の途中で Metaspace が足りなくなる例です。3 つ目はメモリではなく、スレッドの数が上限に達して `OutOfMemoryError` になる例です。申請くんで試す手順は末尾の「手元で再現するには」にあります。",
        },
        {
          type: "h2",
          text: "`OutOfMemoryError` のメッセージ",
        },
        {
          type: "p",
          text: "`OutOfMemoryError` は、メッセージによって疑う場所が変わります。まずメッセージを読みましょう。",
        },
        {
          type: "table",
          headers: ["メッセージ", "何が起きたか", "疑う原因"],
          rows: [
            ["`Java heap space`", "ヒープが上限まで埋まり、新しいオブジェクトを置けなかった", "一度に大量のレコードをメモリに載せていないか。参照を持ち続けて解放されていないか（メモリリーク）"],
            ["`GC overhead limit exceeded`", "GC にほとんどの時間を使っても、ヒープをわずかしか空けられなかった。G1（JDK 17 の既定の GC）でこのメッセージが出るのは、JDK 26 と一部の更新版からで、それより古い G1 では `Java heap space` になる", "ヒープ不足やメモリリーク。`Java heap space` と同じ原因を疑う"],
            ["`Metaspace`", "クラスの情報を置く領域（Metaspace）が上限に達した", "起動オプションの上限が小さすぎないか。クラスを動的に生成するライブラリや、クラスローダーが解放されない構成で、クラスが増え続けていないか"],
            ["`unable to create native thread`（JDK 8 などの古い JDK では `unable to create new native thread`）", "OS がスレッドを作れなかった。ヒープの不足ではない", "プロセス数などの上限に達していないか。スレッドが増え続けていないか。OS やコンテナのメモリが足りていないか"],
          ],
        },
        {
          type: "callout",
          kind: "note",
          title: "ヒープの上限は設定次第",
          text: "ヒープの上限は `-Xmx` などの JVM 起動オプションで決まります。アプリのコードに問題が無くても、割り当てが小さすぎれば `OutOfMemoryError` になります。まずは起動コマンドやコンテナの設定で、どの値になっているかを確認しましょう。",
        },
        {
          type: "h2",
          text: "例 1：CSV 出力で `Java heap space`",
        },
        {
          type: "p",
          text: "検証用環境で、山田が申請履歴の CSV 出力を開いたところ、12 秒ほど待たされたあと、ステータスコード 500 が返りました。そのあと、ログイン画面も開かなくなりました。この環境の申請くんはヒープの上限を `-Xmx256m` にして動いています。",
        },
        {
          type: "h3",
          text: "ERROR の行を読む",
        },
        {
          type: "code",
          title: "CSV 出力のあとに出た ERROR（申請くん・抜粋）",
          lang: "text",
          highlightLines: [2],
          highlightKind: "error",
          code: `15:27:08.118 ERROR [nio-8080-exec-5] o.a.c.c.C.[.[.[.[dispatcherServlet] : Servlet.service() for servlet [dispatcherServlet] in context with path [/shinsei] threw exception [Handler dispatch failed; nested exception is java.lang.OutOfMemoryError: Java heap space] with root cause
java.lang.OutOfMemoryError: Java heap space`,
        },
        {
          type: "p",
          text: "メッセージは `Java heap space` なので、ヒープが足りなくなっています。ただし、スタックトレースの at 行が 1 行もありません。どの処理がメモリを使ったかは、この ERROR からは分かりません。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "`OutOfMemoryError` の at 行は、使い込んだ場所とは限らない",
          text: "メモリが足りない状態で投げられるので、at 行が出ないことがあります。at 行が出ても、それは最後にメモリを確保しようとした場所です。メモリを使い込んだ処理とは限りません。別のスレッドが使い込んでいて、たまたまメモリを確保しようとした無関係のスレッドで出ることもあります。",
        },
        {
          type: "h3",
          text: "同じスレッドのログを並べる",
        },
        {
          type: "p",
          text: "ERROR を出したスレッドは `nio-8080-exec-5` です。同じスレッド名で、その前のログを拾いましょう。拾い方は「アプリのログで処理を追う」で扱っています。",
          link: {
            label: "アプリのログで処理を追う",
            to: "/tracks/troubleshoot/log-follow",
          },
        },
        {
          type: "code",
          title: "nio-8080-exec-5 のログ（申請くん・抜粋）",
          lang: "text",
          highlightLines: [3],
          code: `15:26:56.021 DEBUG [nio-8080-exec-5] j.c.e.s.aspect.ServiceLoggingAspect : start InvestigationService.exportCsv(..)
15:26:56.055 DEBUG [nio-8080-exec-5] j.c.e.s.m.R.searchHistory : ==>  Preparing: SELECT ... FROM t_request r ... WHERE (r.applicant_id = ? OR r.approver_id = ?) ORDER BY r.created_at DESC
15:26:56.057 DEBUG [nio-8080-exec-5] j.c.e.s.m.R.searchHistory : ==> Parameters: 7(Long), 7(Long)
（中略：GC のログなど）
15:27:08.113 DEBUG [nio-8080-exec-5] j.c.e.s.aspect.ServiceLoggingAspect : end InvestigationService.exportCsv(..)
15:27:08.118 ERROR [nio-8080-exec-5] o.a.c.c.C.[.[.[.[dispatcherServlet] : Servlet.service() for servlet [dispatcherServlet] ...`,
        },
        {
          type: "p",
          text: "`InvestigationService.exportCsv` が始まり、`searchHistory` の SQL を実行しています。ところが、`Parameters` のあとに、取得した件数を示す `<==      Total:` の行がありません。12 秒後に、`Total` が出ないまま `exportCsv` が終わり、ERROR になっています。SQL の結果を受け取っている途中で、ヒープが足りなくなったと読めます。",
        },
        {
          type: "h3",
          text: "GC のログを読む",
        },
        {
          type: "p",
          text: "この環境では起動オプションに `-Xlog:gc` を付けて、GC のログを出しています（JDK 9 以降の書き方です）。同じ時間帯の GC のログを確認しましょう。",
        },
        {
          type: "code",
          title: "GC のログ（申請くん・抜粋）",
          lang: "text",
          highlightLines: [4, 9],
          code: `[10.956s][info][gc] GC(72) Pause Full (G1 Compaction Pause) 254M->234M(256M) 65.998ms
（中略：約 1.4 秒の間に、Pause Full がさらに 19 回）
[12.388s][info][gc] GC(156) Pause Full (G1 Compaction Pause) 254M->253M(256M) 58.693ms
[12.493s][info][gc] GC(158) Pause Full (G1 Compaction Pause) 253M->253M(256M) 105.164ms
java.lang.OutOfMemoryError: Java heap space
Dumping heap to /app/logs/java_pid1.hprof ...
Heap dump file created [352809941 bytes in 6.361 secs]
（中略）
[21.141s][info][gc] GC(212) Pause Full (G1 Compaction Pause) 253M->142M(256M) 41.923ms`,
        },
        {
          type: "p",
          text: "先頭の `[10.956s]` は、JVM が起動してからの秒数です。`->` の前後が GC の前と後のヒープの使用量で、括弧の中はコミット済みヒープサイズ（今 OS から確保している大きさ）です。上限の 256M まで広がっていて、`Full GC` を繰り返しても 253M からほとんど減りません。回収できないオブジェクトでヒープが埋まり、`OutOfMemoryError` になりました。",
        },
        {
          type: "p",
          text: "最後の行では 253M から 142M まで減っています。`OutOfMemoryError` で `exportCsv` が中断され、読み込みかけの結果を参照するものが無くなったためです。リクエストが終わると回収できたので、ずっと残り続けるメモリリークではありません。1 回のリクエストが一度に多くのメモリを使ったと分かります。",
        },
        {
          type: "p",
          text: "`Dumping heap` の行は起動オプションの `-XX:+HeapDumpOnOutOfMemoryError` で、ヒープダンプ（ヒープの中身を書き出したファイル）を書き出した記録です。この例ではログと件数で原因まで辿れるので、ヒープダンプは開きません。",
        },
        {
          type: "h3",
          text: "件数とソースを確かめる",
        },
        {
          type: "p",
          text: "Mapper のログの SQL と `Parameters` から、同じ条件のレコードの件数を数えましょう。",
        },
        {
          type: "code",
          title: "取得しようとした件数（申請くん・検証用環境）",
          lang: "text",
          code: `mysql> SELECT COUNT(*) FROM t_request WHERE applicant_id = 7 OR approver_id = 7;
+----------+
| COUNT(*) |
+----------+
|   300005 |
+----------+`,
        },
        {
          type: "p",
          text: "30 万件を超えています。`exportCsv` のソースも確認しましょう。",
        },
        {
          type: "code",
          title: "InvestigationService.java（申請くん・再現用、抜粋）",
          lang: "java",
          highlightLines: [3, 4],
          code: `// 申請履歴を CSV にする。検索条件なしの履歴検索で全件を読み込んでから組み立てる。
public String exportCsv(Long userId) {
  List<RequestEntity> requests = requestMapper.searchHistory(userId, null, null, null, null);
  StringBuilder csv = new StringBuilder("id,title,status,applicant,approver,created_at\\n");
  for (RequestEntity request : requests) {
    csv.append(request.getId()).append(',')
        .append(request.getTitle()).append(',')
        .append(request.getStatus()).append(',')
        .append(request.getApplicantName()).append(',')
        .append(request.getApproverName()).append(',')
        .append(request.getCreatedAt()).append('\\n');
  }
  return csv.toString();
}`,
        },
        {
          type: "p",
          text: "原因は `exportCsv` です。検索条件なしの `searchHistory` で、30 万件のレコードを 1 つの List に読み込もうとしています。読み込めたとしても、そのあと CSV 全体を 1 つの文字列に組み立てます。ヒープの上限の 256MB に収まりませんでした。",
        },
        {
          type: "p",
          text: "直すなら、全件を一度に読まず、読んだ分から書き出す形にします。MyBatis なら、`Cursor` や `ResultHandler` で 1 件ずつ受け取れます。MySQL の JDBC ドライバは既定では結果を全部受け取ってから返すので、ドライバ側の設定（`useCursorFetch` と `fetchSize` など）も要ります。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "`-Xmx` を上げても、件数が増えればまた落ちる",
          text: "上限を上げれば、この件数では通るかもしれません。ただ、必要なメモリは件数に比例して増えるので、履歴が増えればまた同じことが起きます。",
        },
        {
          type: "callout",
          kind: "warn",
          title: "落ちたあと、プロセスが動いたまま応答しなくなることがある",
          text: "この例では、`OutOfMemoryError` のあともコンテナは動いたままでしたが、ログイン画面も開かなくなりました。ログには接続を受け付ける Tomcat のスレッド（`http-nio-8080-Poller`）でも `OutOfMemoryError` が出ていました。メモリが足りない間は、リクエストと関係の無いスレッドも止まることがあります。`OutOfMemoryError` が出たら、ログとヒープダンプを残してから、アプリを再起動しましょう。`-XX:+ExitOnOutOfMemoryError` を付けて、`OutOfMemoryError` のときにプロセスを終了させる現場もあります。",
        },
        {
          type: "h2",
          text: "例 2：起動の途中で `Metaspace`",
        },
        {
          type: "p",
          text: "別の検証用環境で、起動オプションを見直したあと、申請くんが起動の途中で終了するようになりました。コンテナは終了コード 1 で止まります。",
        },
        {
          type: "h3",
          text: "起動ログの WARN を最後まで読む",
        },
        {
          type: "code",
          title: "起動ログ（申請くん・抜粋）",
          lang: "text",
          highlightLines: [1, 6],
          code: `15:28:37.983 WARN  [main] o.s.b.w.s.c.AnnotationConfigServletWebServerApplicationContext : Exception encountered during context initialization - cancelling refresh attempt: org.springframework.beans.factory.UnsatisfiedDependencyException: Error creating bean with name 'requestApiController' defined in URL [...]: Unsatisfied dependency expressed through constructor parameter 0; nested exception is （中略） nested exception is java.lang.OutOfMemoryError: Metaspace
（中略）
Exception in thread "main" java.lang.reflect.InvocationTargetException
	at java.base/jdk.internal.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
（中略）
Caused by: java.lang.OutOfMemoryError: Metaspace`,
        },
        {
          type: "p",
          text: "WARN の行は `UnsatisfiedDependencyException` で始まるので、Bean の注入に失敗したように見えます。しかし、`nested exception is` で入れ子になった例外を最後まで読むと、`java.lang.OutOfMemoryError: Metaspace` です。最後の `Caused by:` の行も同じです。Bean の定義の誤りではなく、Bean を作る途中で Metaspace が足りなくなっています。Bean が見つからないときの起動エラーは、「DI とインタフェース」で扱っています。",
          link: {
            label: "DI とインタフェース",
            to: "/tracks/java-map/di",
          },
        },
        {
          type: "h3",
          text: "Metaspace の上限を確かめる",
        },
        {
          type: "p",
          text: "Metaspace は読み込んだクラスの情報を置く領域で、ヒープとは別です。`-Xmx` を変えても大きさは変わりません。既定では上限が無く、必要な分だけ増えます。そのため、起動の途中で足りなくなったら、まず `-XX:MaxMetaspaceSize` で上限を指定していないかを確認しましょう。",
        },
        {
          type: "p",
          text: "この環境では、起動ログの 1 行目に指定が出ていました。",
        },
        {
          type: "code",
          title: "起動ログの 1 行目（申請くん）",
          lang: "text",
          code: `Picked up JAVA_TOOL_OPTIONS: -XX:MaxMetaspaceSize=32m`,
        },
        {
          type: "p",
          text: "`Picked up JAVA_TOOL_OPTIONS:` は、環境変数 `JAVA_TOOL_OPTIONS` で JVM のオプションを渡したときに出る行です。`java` コマンドの引数で直接渡したときは、この行は出ません。この例のようにプロセスがもう終わっているときは、`docker inspect コンテナ名` の `Config.Env`（環境変数）と、`Config.Entrypoint`、`Config.Cmd`（起動したコマンド）を確認しましょう。compose ファイルや起動スクリプトに書かれていることもあります。プロセスが動いているなら、`ps -ef` でコマンドラインを確認できます。この環境では、上限が 32MB でした。",
        },
        {
          type: "h3",
          text: "必要な大きさを確かめる",
        },
        {
          type: "p",
          text: "申請くんが Metaspace をどれだけ使うかは、上限を外して起動し、`kill -3` の出力の末尾で確認できます。スレッドダンプのあとに、ヒープと Metaspace の使用量が出ます。",
        },
        {
          type: "code",
          title: "kill -3 の出力の末尾（申請くん・上限なしで起動し、ログイン画面を開いたあと）",
          lang: "text",
          highlightLines: [4],
          code: `Heap
 garbage-first heap   total 92160K, used 45353K [0x0000000707000000, 0x0000000800000000)
  region size 2048K, 14 young (28672K), 2 survivors (4096K)
 Metaspace       used 48911K, committed 49280K, reserved 1114112K
  class space    used 6244K, committed 6400K, reserved 1048576K`,
        },
        {
          type: "p",
          text: "`Metaspace` の行の `used` が使っている大きさです。起動してログイン画面を開いただけで、約 48MB 使っています。ほかの画面も開くと、約 51MB に増えました。上限の 32MB では起動の途中で足りなくなります。",
        },
        {
          type: "p",
          text: "原因は起動オプションの `-XX:MaxMetaspaceSize=32m` です。アプリが使う大きさより小さい上限を指定していました。指定を外すか、`used` の値より十分大きい上限にしましょう。",
        },
        {
          type: "callout",
          kind: "tip",
          title: "取るたびに `used` が増えるなら、別の原因",
          text: "時間をあけて `kill -3` を何度か取り、`Metaspace` の `used` が増え続けるなら、クラスを作り続ける処理か、解放されないクラスローダーを疑いましょう。外部の Tomcat で、再起動せずにアプリを何度も入れ替えたときに起きることがあります。",
        },
        {
          type: "h2",
          text: "例 3：まとめてリマインドで `unable to create native thread`",
        },
        {
          type: "p",
          text: "検証用環境で、山田が「承認待ちの申請をまとめてリマインド」を押したところ、すぐにステータスコード 500 が返りました。山田の承認待ちの申請は 1,000 件を超えています。",
        },
        {
          type: "h3",
          text: "メッセージと at 行を読む",
        },
        {
          type: "code",
          title: "リマインドのあとに出た ERROR（申請くん・抜粋）",
          lang: "text",
          highlightLines: [2, 9],
          highlightKind: "error",
          code: `15:42:26.299 ERROR [nio-8080-exec-7] o.a.c.c.C.[.[.[.[dispatcherServlet] : Servlet.service() for servlet [dispatcherServlet] in context with path [/shinsei] threw exception [Handler dispatch failed; nested exception is java.lang.OutOfMemoryError: unable to create native thread: possibly out of memory or process/resource limits reached] with root cause
java.lang.OutOfMemoryError: unable to create native thread: possibly out of memory or process/resource limits reached
	at java.base/java.lang.Thread.start0(Native Method)
	at java.base/java.lang.Thread.start(Unknown Source)
	at java.base/java.util.concurrent.ThreadPoolExecutor.addWorker(Unknown Source)
	at java.base/java.util.concurrent.ThreadPoolExecutor.execute(Unknown Source)
	at java.base/java.util.concurrent.AbstractExecutorService.submit(Unknown Source)
	at java.base/java.util.concurrent.Executors$DelegatedExecutorService.submit(Unknown Source)
	at jp.co.example.shinsei.service.InvestigationService.remindAll(InvestigationService.java:63)
	（中略）
	at jp.co.example.shinsei.controller.InvestigationController.remind(InvestigationController.java:38)
	（以下略）`,
        },
        {
          type: "p",
          text: "名前は `OutOfMemoryError` ですが、メッセージは `unable to create native thread` です。ヒープではなく、OS のスレッドを作れなかったことを示します。メッセージの後半のとおり、OS のメモリ不足か、プロセス数などの上限に達したときに出ます。",
        },
        {
          type: "p",
          text: "例 1 と違って、at 行が出ています。最上段の `Thread.start0` で、新しいスレッドを起動しようとして失敗しています。自分たちが書いたコードで最初に出る行は、`InvestigationService.remindAll` の 63 行目です。直前には JVM の警告として `pthread_create failed (EAGAIN)` も出ていました。OS がスレッドの作成を断ったという意味です。",
        },
        {
          type: "p",
          text: "ただし、例 1 で見たとおり、at 行は最後に失敗した場所です。スレッドを増やした処理と同じかは、スレッドを数えて確かめましょう。",
        },
        {
          type: "h3",
          text: "スレッドを数える",
        },
        {
          type: "p",
          text: "コンテナの中のプロセス数は `docker stats` の `PIDS` に出ます。Java のスレッドも 1 本ずつ数に入ります。",
        },
        {
          type: "code",
          title: "コンテナのプロセス数（申請くん・検証用環境）",
          lang: "bash",
          code: `docker stats --no-stream --format "{{.PIDs}}" shinsei-threads`,
        },
        {
          type: "p",
          text: "起動した直後は 50 ほどでした。リマインドのあとは 199 です。この環境はコンテナのプロセス数の上限を 200 にしていたので（`docker update --pids-limit 200`）、上限の手前で止まっています。",
        },
        {
          type: "p",
          text: "次に、スレッドダンプを取り、どんな名前のスレッドが増えたかを確認しましょう。",
        },
        {
          type: "code",
          title: "スレッドダンプの中のスレッド名（申請くん・抜粋）",
          lang: "text",
          code: `"pool-3-thread-1" #39 prio=5 os_prio=0 cpu=0.73ms elapsed=18.04s tid=0x00007e10b0044fd0 nid=0x3f waiting on condition  [0x00007e114dcfd000]
"pool-4-thread-1" #40 prio=5 os_prio=0 cpu=0.87ms elapsed=18.04s tid=0x00007e10b00464d0 nid=0x40 waiting on condition  [0x00007e114dbfd000]
"pool-5-thread-1" #41 prio=5 os_prio=0 cpu=0.57ms elapsed=18.04s tid=0x00007e10b00284b0 nid=0x41 waiting on condition  [0x00007e114dafd000]
（中略）
"pool-152-thread-1" #188 prio=5 os_prio=0 cpu=0.54ms elapsed=18.00s tid=0x00007e10b00d75f0 nid=0xd4 waiting on condition  [0x00007e0fe08fe000]
"pool-153-thread-1" #189 prio=5 os_prio=0 cpu=0.41ms elapsed=18.00s tid=0x00007e10b00d89e0 nid=0xd5 waiting on condition  [0x00007e0fe07fe000]`,
        },
        {
          type: "p",
          text: "スレッドダンプのスレッドは 197 本で、そのうち 151 本が `pool-` で始まります。`pool-N-thread-M` は、`Executors` でスレッドプールを作ったときに、名前を指定しなければ付く名前です。N がプールの番号、M がそのプールの中のスレッドの番号です。M はどれも 1 で、N だけが 153 まで増えています。スレッドが 1 本だけのプールを、150 個以上作ったと分かります。",
        },
        {
          type: "code",
          title: "pool-153-thread-1 の塊（申請くん・抜粋）",
          lang: "text",
          highlightLines: [6],
          code: `"pool-153-thread-1" #189 prio=5 os_prio=0 cpu=0.41ms elapsed=18.00s tid=0x00007e10b00d89e0 nid=0xd5 waiting on condition  [0x00007e0fe07fe000]
   java.lang.Thread.State: WAITING (parking)
	at jdk.internal.misc.Unsafe.park(java.base@17.0.20/Native Method)
	（中略）
	at java.util.concurrent.LinkedBlockingQueue.take(java.base@17.0.20/Unknown Source)
	at java.util.concurrent.ThreadPoolExecutor.getTask(java.base@17.0.20/Unknown Source)
	at java.util.concurrent.ThreadPoolExecutor.runWorker(java.base@17.0.20/Unknown Source)
	at java.util.concurrent.ThreadPoolExecutor$Worker.run(java.base@17.0.20/Unknown Source)
	at java.lang.Thread.run(java.base@17.0.20/Unknown Source)`,
        },
        {
          type: "p",
          text: "どのスレッドも `WAITING (parking)` で、`ThreadPoolExecutor.getTask` の中で次の仕事を待っています。仕事が無くても、プールが閉じられるまでスレッドは残ります。このスタックには、プールを作った処理は出ません。作った処理は at 行の `remindAll` で分かります。",
        },
        {
          type: "h3",
          text: "ソースを確かめる",
        },
        {
          type: "code",
          title: "InvestigationService.java（申請くん・再現用、抜粋）",
          lang: "java",
          highlightLines: [5, 6],
          code: `// 承認待ちの申請ごとに、承認者へのリマインドを別スレッドで送る。
public int remindAll(Long userId) {
  List<RequestEntity> requests = requestMapper.findMine(userId);
  for (RequestEntity request : requests) {
    ExecutorService executor = Executors.newSingleThreadExecutor();
    executor.submit(() -> log.info("remind requestId={} approverId={}",
        request.getId(), request.getApproverId()));
  }
  return requests.size();
}`,
        },
        {
          type: "p",
          text: "原因は `remindAll` です。承認待ちの申請 1 件ごとに `Executors.newSingleThreadExecutor()` でプールを作り、`shutdown()` を呼んでいません。リマインドを送り終えたあとも、プールのスレッドは次の仕事を待ったまま残ります。GC でプールが閉じられる前に、1,000 件を超える申請でスレッドを作り続けたので、コンテナのプロセス数の上限に達しました。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "GC で閉じられることを当てにしない",
          text: "`newSingleThreadExecutor()` のプールは、参照するものが無くなって GC で回収されると、JDK が `shutdown()` を呼んで閉じます（JDK 17 では `finalize()`、JDK 21 以降では `Cleaner` から）。この例のスレッドダンプに `pool-1` と `pool-2` が無いのも、GC で閉じられたためと考えられます。いつ GC が起きるかは決まっていないので、数えるたびに本数が変わることがあります。`newFixedThreadPool` で作ったプールは GC では閉じられず、`shutdown()` を呼ぶまでスレッドが残ります。どちらでも、使い終わったら `shutdown()` を呼びましょう。",
        },
        {
          type: "p",
          text: "直すなら、プールは 1 つだけ作って使い回します。Spring なら、スレッド数を決めた `ThreadPoolTaskExecutor` と `@Async` を使う方法があります。上限を上げても、リマインドのたびにスレッドが増えるので、いずれまた達します。",
        },
        {
          type: "callout",
          kind: "note",
          title: "スレッド数の上限は環境で決まる",
          text: "上限がどこで決まるかは、環境によって違います。この例はコンテナのプロセス数の上限でした。ほかに、OS のユーザごとの上限（`ulimit -u`）や、OS のメモリ不足で出ることもあります。どれでも、同じメッセージの `OutOfMemoryError` になります。",
        },
        {
          type: "h2",
          text: "3 つの例を見比べる",
        },
        {
          type: "table",
          headers: ["メッセージ", "最初に確かめたこと", "原因に辿り着いた手がかり"],
          rows: [
            ["`Java heap space`", "ERROR の at 行（出なかった）", "同じスレッドのログで `Total` が出ていない。GC のログで、回収しても減らない。同じ条件のレコードの件数"],
            ["`Metaspace`", "起動ログの WARN の、入れ子の最後の例外", "起動オプションの `-XX:MaxMetaspaceSize`。`kill -3` の出力の末尾の `used`"],
            ["`unable to create native thread`", "ERROR の at 行（`remindAll` が出た）", "`docker stats` の `PIDS`。スレッドダンプの `pool-N-thread-1` の数"],
          ],
        },
        {
          type: "p",
          text: "どの例もメッセージで疑う場所を決め、別の記録と突き合わせて原因を確かめています。",
        },
        {
          type: "h2",
          text: "調べるときに使う道具",
        },
        {
          type: "p",
          text: "3 つの例で使った道具は、JDK が入っていないコンテナでも使えます。申請くんの Docker イメージ（`eclipse-temurin:17-jre`）は JRE だけで、`jstat` などのコマンドは入っていません。",
        },
        {
          type: "table",
          headers: ["道具", "分かること", "使った例"],
          rows: [
            ["起動オプションの `-Xlog:gc`", "GC ごとの、ヒープの使用量の変化。JDK 8 では書き方が違う（`-XX:+PrintGCDetails` など）", "例 1"],
            ["起動オプションの `-XX:+HeapDumpOnOutOfMemoryError`", "`OutOfMemoryError` のときに、ヒープダンプを書き出す。書き出す場所は `-XX:HeapDumpPath` で決める", "例 1"],
            ["`kill -3 PID` の出力の末尾", "ヒープと Metaspace の使用量", "例 2"],
            ["`kill -3 PID` のスレッドダンプ", "スレッドの名前と数、それぞれが何を待っているか", "例 3"],
            ["`docker stats` の `PIDS`", "コンテナの中のプロセスとスレッドの数", "例 3"],
          ],
        },
        {
          type: "p",
          text: "起動オプションの 2 つは、JDK のコマンドが無い環境では、起動し直さないと付けられません。落ちる前から付けておくと、落ちたときに調べる材料が残ります。",
        },
        {
          type: "p",
          text: "JDK が入っている環境なら、次のコマンドで、動いている Java プロセスの状態を確認できます。対象は Java プロセスの PID（プロセス ID）です。PID は「Linux の基本操作」で見た `ps` で調べられます。",
        },
        {
          type: "table",
          headers: ["コマンド", "すること"],
          rows: [
            ["`jstat -gcutil PID 1000`", "1 秒おきに GC の状況を表示する。`FGC` は `Full GC` の回数、`FGCT` はその合計時間"],
            ["`jcmd PID GC.heap_info`", "今のヒープの使用状況を表示する"],
            ["`jmap -dump:format=b,file=heap.hprof PID`", "ヒープの中身をファイルに書き出す（ヒープダンプ）"],
          ],
        },
        {
          type: "callout",
          kind: "warn",
          title: "ヒープダンプは重い",
          text: "ヒープダンプの取得中は、アプリの処理が止まることがあります。本番環境で取るときは、影響とタイミングを確認してから実行しましょう。",
        },
        {
          type: "p",
          text: "ダンプを開いて中身を見るには、VisualVM や Eclipse Memory Analyzer (MAT) のようなツールを使います。読み方はツールの資料を見ましょう。",
        },
        {
          type: "p",
          text: "GC アルゴリズムの選び方や、ヒープサイズの細かい調整は、この教材の範囲外です。メモリ不足やリークの疑いが強まったら、詳しい人に相談するか、専門の資料を見ましょう。",
        },
        { type: "quiz", id: "ts-memory" },
        { type: "quiz", id: "ts-memory-metaspace" },
        { type: "quiz", id: "ts-memory-thread" },
        {
          type: "h2",
          text: "手元で再現するには",
          aside: "hands-on",
        },
        {
          type: "p",
          text: "ここからは、申請くんを手元で動かして、3 つの例を試すための手順です。CSV 出力とまとめてリマインドは `investigation` プロファイルを指定して起動したときだけ有効です。",
        },
        {
          type: "p",
          text: "Docker を起動し、端末で `shinsei-kun` ディレクトリへ移動しましょう。通常の app コンテナが起動している場合は、先に `docker compose stop app` で 8080 番ポートを空けます。",
        },
        {
          type: "h3",
          text: "例 1 を試す",
        },
        {
          type: "p",
          text: "例 1 では先に DB へ山田の申請を 30 万件足します。そのあと、ヒープの上限を 256MB にして、再現用の申請くんを起動します。",
        },
        {
          type: "code",
          title: "申請を 30 万件足して、再現用の申請くんを起動する",
          lang: "bash",
          code: `docker compose up -d db
docker compose cp scripts/seed-export-requests.sql db:/tmp/seed.sql
docker compose exec db sh -c "mysql -uapp -papp --default-character-set=utf8mb4 shinsei_dev < /tmp/seed.sql"
docker compose run --build --service-ports --name shinsei-oom -e SPRING_PROFILES_ACTIVE=dev,investigation -e "JAVA_TOOL_OPTIONS=-Xmx256m -Xlog:gc -XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/app/logs" app`,
        },
        {
          type: "p",
          text: "ブラウザで `http://localhost:8080/shinsei/login` を開き、山田（`yamada`）でログインしましょう。パスワードは `password` です。`http://localhost:8080/shinsei/investigation` を開き、「申請履歴の CSV 出力」を押すと、10 秒あまりでステータスコード 500 が返ります。端末には、GC のログと `OutOfMemoryError` が出ます。そのあとはログイン画面も開かなくなります。",
        },
        {
          type: "p",
          text: "終わったら、`docker rm -f shinsei-oom` で止めましょう。ヒープダンプ（約 350MB）が `logs/java_pid1.hprof` に残るので、要らなければ消しましょう。足した申請は次のコマンドで消します。初期データの申請は ID 16 までです。",
        },
        {
          type: "code",
          title: "足した申請を消す",
          lang: "bash",
          code: `docker compose exec db mysql -uapp -papp shinsei_dev -e "DELETE FROM t_request WHERE id > 16"`,
        },
        {
          type: "h3",
          text: "例 2 を試す",
        },
        {
          type: "p",
          text: "例 2 はデータを足さずに試せます。次を実行すると、起動の途中で終了します。",
        },
        {
          type: "code",
          title: "Metaspace の上限を 32MB にして起動する",
          lang: "bash",
          code: `docker compose run --rm -e "JAVA_TOOL_OPTIONS=-XX:MaxMetaspaceSize=32m" app`,
        },
        {
          type: "p",
          text: "Metaspace の使用量を確かめるときは、`docker compose up -d app` で通常どおり起動し、ログイン画面を開いてから `docker compose exec app kill -3 1` を実行しましょう。出力は `docker compose logs app` の末尾に出ます。",
        },
        {
          type: "h3",
          text: "例 3 を試す",
        },
        {
          type: "p",
          text: "例 3 では先に DB へ山田の承認待ちの申請を 1,000 件足します。そのあと、再現用の申請くんを起動します。",
        },
        {
          type: "code",
          title: "承認待ちの申請を 1,000 件足して、再現用の申請くんを起動する",
          lang: "bash",
          code: `docker compose up -d db
docker compose cp scripts/seed-pending-requests.sql db:/tmp/seed.sql
docker compose exec db sh -c "mysql -uapp -papp --default-character-set=utf8mb4 shinsei_dev < /tmp/seed.sql"
docker compose run --build --service-ports --name shinsei-threads -e SPRING_PROFILES_ACTIVE=dev,investigation app`,
        },
        {
          type: "p",
          text: "起動が終わったら、別の端末でコンテナのプロセス数の上限を 200 にしましょう。`docker compose run` には上限を指定するオプションが無いので、起動したあとで `docker update` でかけます。",
        },
        {
          type: "code",
          title: "別の端末で、プロセス数の上限をかける",
          lang: "bash",
          code: `docker update --pids-limit 200 shinsei-threads`,
        },
        {
          type: "p",
          text: "山田でログインし、`http://localhost:8080/shinsei/investigation` で「承認待ちの申請をまとめてリマインド」を押すと、ステータスコード 500 が返ります。スレッドダンプは `docker exec shinsei-threads kill -3 1` で取り、`docker logs shinsei-threads` で読みましょう。終わったら `docker rm -f shinsei-threads` で止め、例 1 と同じコマンドで足した申請を消します。",
        },
      ],
    },
    {
      id: "p-hang",
      title: "トラブル例：処理が返ってこない（スレッドダンプ）",
      minutes: 12,
      tags: ["Java 全般", "Spring", "Docker"],
      blocks: [
        {
          type: "p",
          text: "「トラブル例：遅い」は、ログが進みながら時間がかかっているケースでした。ここで扱うのは、ログの続きが一切出ないまま、処理が止まっているように見えるケースです。",
        },
        {
          type: "p",
          text: "例として、申請くんで承認ボタンを押しても応答が返ってこない場面を使います。この例の承認は、ステータスを更新したあと、申請者への通知を外部の通知 API へ POST します。申請くんで試す手順は、末尾の「手元で再現するには」にあります。",
        },
        {
          type: "h2",
          text: "止まっている範囲をログで絞る",
        },
        {
          type: "p",
          text: "「トラブル例：遅い」と同じく、まず操作した時刻のログを確認しましょう。最後に出た行から先が進んでいなければ、その行のあとで止まっています。",
          link: {
            label: "トラブル例：遅い",
            to: "/tracks/troubleshoot/p-slow",
          },
        },
        {
          type: "code",
          title: "佐藤が ID 12 を承認したときのログ（申請くん・抜粋）",
          lang: "text",
          highlightLines: [7],
          code: `12:37:48.229 DEBUG [nio-8080-exec-7] j.c.e.s.aspect.ServiceLoggingAspect : start InvestigationService.approveAndNotify(..)
（中略：findById の SQL）
12:37:48.251 DEBUG [nio-8080-exec-7] j.c.e.s.mapper.RequestMapper.update : ==>  Preparing: UPDATE t_request SET status = ?, updated_at = NOW() WHERE id = ?
12:37:48.252 DEBUG [nio-8080-exec-7] j.c.e.s.mapper.RequestMapper.update : ==> Parameters: APPROVED(String), 12(Long)
12:37:48.254 DEBUG [nio-8080-exec-7] j.c.e.s.mapper.RequestMapper.update : <==    Updates: 1
（中略）
12:37:48.256 INFO  [nio-8080-exec-7] j.c.e.s.client.NotificationClient : POST http://notify:9000/api/send requestId=12`,
        },
        {
          type: "p",
          text: "`[nio-8080-exec-7]` のスレッドが最後に出した行は、`NotificationClient` が通知 API へ POST する直前に出したログです。`NotificationClient` のソースには、POST のあとに `sent requestId=...` を出す行があります。その行も、ERROR も出ていません。ここまでで、POST を始めたあとで止まっていることが分かります。中で何を待っているかは、ログからは分かりません。",
        },
        {
          type: "h2",
          text: "スレッドダンプを取る",
        },
        {
          type: "p",
          text: "スレッドダンプとは、ある瞬間に、動いている各スレッドが何をしているかを書き出した記録です。止まっている最中に取ると、どこで止まっているかの手がかりになります。",
        },
        {
          type: "table",
          headers: ["環境", "コマンド"],
          rows: [
            ["Java プロセスに直接", "`jstack PID`"],
            ["Docker コンテナの中", "`docker exec -it コンテナ名 jstack PID`"],
            ["Kubernetes の Pod の中", "`kubectl exec -it Pod名 -- jstack PID`"],
          ],
        },
        {
          type: "callout",
          kind: "trap",
          title: "`jstack` が入っていないコンテナもある",
          text: "軽量化のため、コンテナは JRE だけ（JDK 抜き）で作られていることがあります。申請くんの Docker イメージ（`eclipse-temurin:17-jre`）もこの構成で、`jstack` はコンテナの中に入っていません。`command not found` になったら、Java プロセスへ `kill -3 PID` を送りましょう。スレッドダンプと同じ内容が標準出力に書き出されます。Docker なら `docker logs` で見られますが、これは JVM が直接書く出力なので、Logback などロギングフレームワークが書くログファイルには入りません。追加のツールが要らないので、JDK が無いコンテナでも使えます。",
        },
        {
          type: "p",
          text: "申請くんでは、`kill -3` を 5 秒あけて 2 回送りました。申請くんの Dockerfile は `java` を直接起動しているので、コンテナの中では Java のプロセスの PID は 1 です。",
        },
        {
          type: "code",
          title: "申請くんのコンテナでスレッドダンプを取る",
          lang: "bash",
          placeholders: ["コンテナ名"],
          code: `docker exec コンテナ名 kill -3 1
docker logs コンテナ名`,
        },
        {
          type: "callout",
          kind: "note",
          title: "1 回だけでなく数回取る",
          text: "何度取っても、同じスレッドが同じ場所で止まっていれば、そこが疑わしいです。数秒おきに 2〜3 回取って比べましょう。",
        },
        {
          type: "h2",
          text: "ログのスレッド名でスレッドダンプを探す",
        },
        {
          type: "p",
          text: "ログの `[nio-8080-exec-7]` は、スレッド名の後ろ 15 文字です。スレッドダンプで `http-nio-8080-exec-7` を検索しましょう。",
        },
        {
          type: "code",
          title: "http-nio-8080-exec-7 の塊（申請くん・1 回目。抜粋）",
          lang: "text",
          highlightLines: [3, 6],
          code: `"http-nio-8080-exec-7" #30 daemon prio=5 os_prio=0 cpu=83.44ms elapsed=23.61s tid=0x000078874d1c7ab0 nid=0x34 runnable  [0x00007886d2ef9000]
   java.lang.Thread.State: RUNNABLE
	at sun.nio.ch.SocketDispatcher.read0(java.base@17.0.20/Native Method)
	（中略：JDK のソケットと HTTP の行）
	at org.springframework.web.client.RestTemplate.postForObject(RestTemplate.java:443)
	at jp.co.example.shinsei.client.NotificationClient.send(NotificationClient.java:25)
	at jp.co.example.shinsei.service.InvestigationService.approveAndNotify(InvestigationService.java:92)
	（以下略）`,
        },
        {
          type: "p",
          text: "2 回目も、状態は `RUNNABLE` で、最上段は `SocketDispatcher.read0` のままでした。見出し行の `cpu=83.44ms` も変わっていません。CPU を使わず、ソケットから読もうとして待ち続けていると読めます。自分たちが書いたコードで最初に出る行は `NotificationClient.java:25` で、その上は `RestTemplate.postForObject` です。通知 API へ POST して、その応答を待っています。見出し行や状態の読み方は、「スレッドダンプの読み方」で扱っています。",
          link: {
            label: "スレッドダンプの読み方",
            to: "/tracks/troubleshoot/thread-dump",
          },
        },
        {
          type: "h2",
          text: "原因を特定する",
        },
        {
          type: "code",
          title: "NotificationClient.java（申請くん・再現用、抜粋）",
          lang: "java",
          highlightLines: [4],
          highlightKind: "error",
          code: `@Component
@Slf4j
public class NotificationClient {
  private final RestTemplate restTemplate = new RestTemplate();
  private final String url;

  // （コンストラクタは省略）

  public void send(Long requestId, String to) {
    log.info("POST {} requestId={}", url, requestId);
    restTemplate.postForObject(url, Map.of("requestId", requestId, "to", to), String.class);
    log.info("sent requestId={}", requestId);
  }
}`,
        },
        {
          type: "p",
          text: "`new RestTemplate()` で作った `RestTemplate` には、接続と読み取りのタイムアウトが設定されていません。この場合、相手が接続を受け付けたまま応答を返さないと、読み取りでいつまでも待ちます（JVM のシステムプロパティで既定値を変えていない場合）。この例の通知 API は、接続を受け付けたまま応答を返していません。これが、承認の応答が返ってこない原因です。",
        },
        {
          type: "p",
          text: "直すには、`RestTemplate` を作るときに、接続と読み取りのタイムアウトを設定します。申請くんの Spring Boot 2.7 なら、`RestTemplateBuilder` の `setConnectTimeout` と `setReadTimeout` で設定できます。あわせて、時間切れになったときに承認をどう扱うかを決めます。",
        },
        {
          type: "h2",
          text: "ほかの画面まで止まる",
        },
        {
          type: "p",
          text: "この承認は、`@Transactional` の中で通知 API を呼んでいます。トランザクションが終わるまで、DB のコネクションはコネクションプールへ返されません。通知の応答を待つ間、コネクションを 1 本持ったままになります。",
        },
        {
          type: "p",
          text: "止まった承認が増えてコネクションを使い切ると、通知と関係の無い画面も止まります。この例では、ID 13 の承認も同じように止めたあと、一覧（`GET /shinsei/requests`）を開くと、その応答も返ってきませんでした（この再現では、コネクションの上限を 2 本にしています）。そのときのスレッドダンプでは、一覧のスレッドが次の状態でした。",
        },
        {
          type: "code",
          title: "一覧を処理しているスレッド（申請くん・抜粋）",
          lang: "text",
          highlightLines: [5],
          code: `"http-nio-8080-exec-9" #32 daemon prio=5 os_prio=0 cpu=4.65ms elapsed=23.61s tid=0x000078874c8c7aa0 nid=0x36 waiting on condition  [0x00007886d2cf8000]
   java.lang.Thread.State: TIMED_WAITING (parking)
	at jdk.internal.misc.Unsafe.park(java.base@17.0.20/Native Method)
	（中略）
	at com.zaxxer.hikari.pool.HikariPool.getConnection(HikariPool.java:180)
	（中略）
	at jp.co.example.shinsei.service.RequestService.findMine(RequestService.java:21)
	（中略）
	at jp.co.example.shinsei.controller.RequestController.list(RequestController.java:32)
	（以下略）`,
        },
        {
          type: "p",
          text: "`HikariPool.getConnection` で、コネクションが空くのを待っています。30 秒待っても空かず、一覧はエラー画面（ステータスコード 500）になりました。ログには `HikariPool-1 - Connection is not available, request timed out after 30001ms.` が出ます。「一覧が開かない」という報告から調べても、コネクションを持ったまま止まっているスレッド（ここでは `NotificationClient.send` で待っている 2 本）を探せば、同じ原因に辿り着きます。",
        },
        {
          type: "callout",
          kind: "trap",
          title: "コネクションの上限を増やしても直らない",
          text: "上限を増やしても、止まった承認がコネクションを使い切るまでの時間が延びるだけです。待ち続ける原因（ここではタイムアウトの無い通知 API の呼び出し）を直しましょう。",
        },
        { type: "quiz", id: "ts-hang" },
        {
          type: "h2",
          text: "手元で再現するには",
          aside: "hands-on",
        },
        {
          type: "p",
          text: "ここからは、申請くんを手元で動かして、この例を試すための手順です。再現用の承認は、`investigation` プロファイルを指定して起動したときだけ有効です。通知 API の代わりに、接続を受け付けるだけで応答を返さないサーバ（Compose の `notify` サービス）も起動します。",
        },
        {
          type: "p",
          text: "Docker を起動し、端末で `shinsei-kun` ディレクトリへ移動しましょう。通常の app コンテナが起動している場合は、先に `docker compose stop app` で 8080 番ポートを空けます。そのあと次を実行します。DB は Compose が起動します。",
        },
        {
          type: "code",
          title: "通知 API の代わりのサーバと、再現用の申請くんを起動する",
          lang: "bash",
          code: `docker compose --profile investigation up -d notify
docker compose run --build --service-ports --name shinsei-hang -e SPRING_PROFILES_ACTIVE=dev,investigation -e SPRING_DATASOURCE_HIKARI_MAXIMUMPOOLSIZE=2 app`,
        },
        {
          type: "p",
          text: "`SPRING_DATASOURCE_HIKARI_MAXIMUMPOOLSIZE=2` は、コネクションの上限を 2 本にする指定です。HikariCP の既定は 10 本なので、そのままだと一覧まで止めるには承認を 10 件止める必要があります。",
        },
        {
          type: "p",
          text: "ブラウザで `http://localhost:8080/shinsei/login` を開き、佐藤（`sato`）でログインしましょう。パスワードは `password` です。`http://localhost:8080/shinsei/investigation` を開き、「ID 12 を承認して通知」を押すと、応答が返ってこず、画面の読み込みが終わらなくなります。別のタブで同じ画面を開いて「ID 13 を承認して通知」を押し、さらに別のタブで一覧を開きましょう。",
        },
        {
          type: "code",
          title: "別の端末で、スレッドダンプを取る",
          lang: "bash",
          code: `docker exec shinsei-hang kill -3 1`,
        },
        {
          type: "p",
          text: "スレッドダンプは、`docker compose run` を実行した端末に出ます。あとから読むなら `docker logs shinsei-hang` を使いましょう。終わったら、`docker rm -f shinsei-hang` と `docker compose --profile investigation stop notify` で止めましょう。止まった承認は確定していません。次にアプリを起動すると、ID 12 と 13 は PENDING に戻ります。",
        },
      ],
    },
    {
      id: "p-external",
      title: "トラブル例：外部システム / 外部 API",
      minutes: 10,
      blocks: [
        {
          type: "p",
          text: "DB 以外にも、アプリの外へ出る処理があります。画面の操作によるリクエストが自社アプリまで届いていても、外部の応答待ちや接続失敗で止まることがあります。",
        },
        {
          type: "ul",
          items: [
            "別システムへの HTTP",
            "メール送信",
            "ファイル連携",
          ],
        },
        {
          type: "p",
          text: "外部 API とは、自社アプリの外にある HTTP API や、SMTP（メールの送信）・SFTP（ファイルの転送）のような外部のサーバへの接続の総称です。社内の人事マスタ API も、クラウドの通知 API も、これに含まれます。",
        },
        {
          type: "table",
          headers: ["症状", "外部を疑う手がかり"],
          rows: [
            ["画面の読み込みが終わらない、タイムアウト", "ログの 2 行のあいだだけ数秒〜数十秒空く。DB の SQL はすぐ終わっている"],
            ["画面やログに、アプリが用意したエラーメッセージだけが出て、スタックトレースが短い", "メッセージに外部サービス名や連携失敗の文言がある"],
            ["検証用環境だけ成功、本番だけ失敗", "接続先 URL、認証情報、FW が環境で違う。ローカルや検証用環境だけモックにしていることもある"],
            ["データの一部だけ空", "件数やステータスは DB と合うのに、社員名や部署名だけが空"],
            ["承認は成功したのに通知が来ない", "DB 更新のログはある。そのあと MailService や通知 API の行が無い、または ERROR"],
          ],
        },
        {
          type: "h2",
          text: "ログの時刻が空いている区間を探す",
        },
        {
          type: "p",
          text: "ログを順に並べ、時刻が大きく空いている行を探しましょう。DB の SQL がそこまで時間を使っていなければ、その間で外部 I/O をしていることが多いです。",
        },
        {
          type: "code",
          title: "計測ログと通知 API の例（申請くんの実ログではない）",
          highlightLines: [4],
          highlightKind: "error",
          code: `04:12:03.200 INFO  ... RequestService : approve start requestId=12
04:12:03.205 DEBUG ... RequestMapper : <==    Updates: 1
04:12:03.206 INFO  ... RequestService : db updated requestId=12
04:12:08.910 ERROR ... NotificationClient : POST https://notify.example.internal/api/send failed
org.springframework.web.client.ResourceAccessException: I/O error on POST request ...
04:12:08.912 INFO  ... RequestService : approve done`,
        },
        {
          type: "p",
          text: "DB 更新は 03.206 で終わっています。ERROR は 08.910 です。あいだは外部への POST 待ちです。`ERROR` 行自体にも `NotificationClient` というクラス名と、送信先の URL（`https://notify.example.internal/api/send`）が出ており、外部の通知 API への接続が失敗したと分かります。",
        },
        {
          type: "h2",
          text: "確認すること",
        },
        {
          type: "table",
          headers: ["確認", "理由・例"],
          rows: [
            ["ソースで外部呼び出し箇所を特定する", "RestTemplate、WebClient、Feign、HttpClient、メール送信クラスなど。名前はプロジェクト次第"],
            ["`application.yml` の URL・タイムアウト・認証", "プロファイルごとに向き先が違うことがある"],
            ["モックやスタブの有無", "ローカルだけ偽の応答を返し、検証用環境では本物につなぐ構成がある"],
            ["アプリサーバからの疎通", "開発 PC の curl が通っても、サーバからは FW で閉じていることがある → 「ネットワークの疎通確認」"],
            ["外部の応答本文", "200 でも JSON の形が違うと、パース例外になる"],
            ["リトライや非同期", "画面に成功と出ても、あとから通知だけ失敗していることがある"],
          ],
        },
        {
          type: "callout",
          kind: "note",
          title: "ブラウザの Network タブだけでは足りない",
          text: "Network タブで見えるのは、ブラウザと自社アプリの間です。アプリから外部 API へ出る通信は、通常そこでは確認できません。サーバ側のログを確認するか、調査用に URL とステータスコードを一時的にログへ出しましょう。",
        },
        {
          type: "h2",
          text: "申請くんの例",
        },
        {
          type: "p",
          text: "承認処理は DB を更新したあと、MailService で申請者へメールを送る想定です。画面は承認済みなのにメールが来ないときは、Mapper の更新ログのあとに MailService の行があるかを見ましょう。SMTP サーバや通知 API の向き先は `application.yml` にあることが多いです。実際にこれが起きた例は、「実務のシナリオ」の「承認は成功するのに、申請者への通知メールが届かない」で扱います。",
          link: {
            label: "承認は成功するのに、申請者への通知メールが届かない",
            to: "/tracks/scenario/mail-silent",
          },
        },
        {
          type: "callout",
          kind: "trap",
          title: "DB を直しても直らない",
          text: "社員名や部署名を別システムのマスタ API から取っている画面では、その API が失敗しても、SQL のログには何も異常が出ません。SQL だけを見続けず、外部呼び出しの行を探しましょう。",
        },
        {
          type: "h2",
          text: "疎通確認をするとき",
        },
        {
          type: "p",
          text: "ログと設定で「どの外部へ出ているか」まで分かったあと、接続そのものが疑われるときは、すでに見た「ネットワークの疎通確認」のコマンドを使いましょう。",
        },
        {
          type: "table",
          headers: ["ログや症状", "疎通確認でやること"],
          rows: [
            ["connect timed out、Connection timed out", "アプリが動いているホストから、外部のホスト名・ポートへ TCP が開くか"],
            ["Read timed out", "TCP の接続はできているので、疎通確認は成功することが多い。外部側の処理時間と、アプリのタイムアウトの設定を確認する。タイムアウトを設定していないと、このエラーも出ずに待ち続けることがある"],
            ["Connection refused", "そのポートで待ち受けが無いことが多い。FW の設定によっては同じ表示になる。URL のポート番号と向き先を再確認"],
            ["UnknownHostException、名前解決できない", "ping や nslookup でホスト名が引けるか"],
            ["SSLHandshakeException、証明書エラー", "`-k` を付けずに `curl -v` で証明書の検証が通るか。curl が通っても、Java は独自のトラストストア（`cacerts`）を使うので失敗することがある"],
            ["開発 PC の curl は 200、サーバ上のアプリだけ失敗", "打つ場所をアプリサーバに変える。経路と FW が PC と違うことがある"],
          ],
        },
        {
          type: "h2",
          text: "調査の手順",
        },
        {
          type: "ol",
          items: [
            "再現操作の時刻で、Controller → Service → Mapper の順をログで確認する",
            "SQL のあとに時間が空いているか、外部を呼ぶクラス（`NotificationClient` など）で ERROR が出ていれば、範囲を外部に絞る",
            "設定の URL と、検証用環境と本番の差分を見る",
            "接続エラー・タイムアウトなら「ネットワークの疎通確認」。アプリサーバから外部へ ping / TCP / curl する",
            "外部側の障害情報やメンテナンス予定も確認する",
          ],
        },
        { type: "quiz", id: "ts-external" },
      ],
    },

  ],
};
