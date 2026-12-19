export type MapLink = { label: string; to: string };

export type CauseSide = "クライアント" | "ネットワーク" | "サーバ";

/** 「調査手順」の「当たりのつけ方」と同じ3分類。文言もそこに合わせる */
export const causeHints: Record<CauseSide, string> = {
  クライアント: "ブラウザや PC 側",
  ネットワーク: "途中の経路",
  サーバ: "リクエストが届いている側（DB を含む）",
};

export type MapLeaf = {
  /** 画面を見れば分かる事実だけを書く。原因の名指しは書かない */
  symptom: string;
  /** 原因の当たり。この症状だけでは1つに決まらないときは2つ入れる */
  cause: CauseSide[];
  /** 当たりが1つに決まらないとき、何で分かれるかを書く。省略時は causeHints を並べる */
  causeNote?: string;
  /** 最初に確認すること */
  check: string;
  /** それで分かること */
  tells: string;
  /** 1レッスンにつき1つまで。多くても3つ */
  links: MapLink[];
  /** 画面には出さない検索用の同義語・関連語（ステータスコード、略語、言い換えなど） */
  keywords?: string[];
};

export type ObservableGroup = {
  id: string;
  label: string;
  leaves: MapLeaf[];
};

export const troubleshootMap: ObservableGroup[] = [
  {
    id: "error",
    label: "画面にエラーが出る",
    leaves: [
      {
        symptom: "エラーの文言だけが出る、または画面が真っ白になる",
        keywords: ["500", "5xx", "白い画面", "ブランク", "例外", "エラー画面", "internal server error", "スタックトレース", "Exception", "エラーログ"],
        cause: ["クライアント", "サーバ"],
        causeNote: "新しいリクエストがあるかどうかで分かれます",
        check: "Network タブに、操作した瞬間の新しいリクエストがあるかを確認しましょう。無ければ Console を、あればステータスコードを見ましょう。",
        tells: "新しいリクエストが無ければ、サーバには届いていません。5xx なら、原因は同時刻のサーバのエラーログに出ていることが多いです。2xx でも本文がエラーなら、届いてはいるので、次に見るのはレスポンスの中身かアプリのログです。",
        links: [
          { label: "トラブル例：画面にエラーが出る", to: "/tracks/troubleshoot/p-500" },
          { label: "スタックトレース", to: "/tracks/troubleshoot/stack" },
          { label: "[障害調査] 申請詳細で承認すると「エラーが発生しました」", to: "/tracks/scenario/back" },
        ],
      },
      {
        symptom: "画面の一部のデータが出ず、Console に `blocked by CORS policy` が出ている",
        keywords: ["CORS", "クロスオリジン", "Access-Control-Allow-Origin", "プリフライト", "preflight", "OPTIONS", "fetch", "Console"],
        cause: ["クライアント", "サーバ"],
        causeNote: "fetch で呼んでいる API の URL が、意図どおりかどうかで分かれます",
        check: "Console のメッセージで、fetch で呼んでいる API の URL と、画面のオリジン（`from origin` のあと）を確認しましょう。",
        tells: "API の URL が意図と違うオリジン（http と https、ポートの違いなど）を指しているなら、フロント側の設定の誤りです。意図どおりなら、API の応答がその画面のオリジンを許可していません。直すのは API 側の応答ヘッダです。プリフライト（OPTIONS）が必要なリクエストで許可されなかったときは、本来のリクエストは送られず、API のアクセスログに残るのは OPTIONS だけです。プリフライトの無い GET などは API まで届いてログに残り、応答を JavaScript が読めないだけです。",
        links: [
          { label: "Web API から JSON を受け取る", to: "/tracks/web/api-json" },
          { label: "どこまで届いたか", to: "/tracks/troubleshoot/divide" },
        ],
      },
      {
        symptom: "リンクやブックマークから、その画面が開かない",
        keywords: ["404", "not found", "ページが無い", "リンク切れ", "URL"],
        cause: ["クライアント", "サーバ"],
        causeNote: "リクエストがあるかどうかで分かれます",
        check: "Network タブに、その画面へのリクエストがあるかを確認しましょう。あれば URL とステータスコードも見ましょう。",
        tells: "画面が出ない原因は、リクエストが無い・URL のずれ・サーバ側の失敗に分けられます。リクエストが無ければ、リンクや JS などブラウザ側の問題です。404 は、その URL に対応するものが無いという応答です。",
        links: [
          { label: "トラブル例：指定の画面が開かない", to: "/tracks/troubleshoot/p-404" },
          { label: "どこまで届いたか", to: "/tracks/troubleshoot/divide" },
        ],
      },
      {
        symptom: "ログイン画面に戻される、または権限エラーのメッセージが出る",
        keywords: ["401", "403", "forbidden", "unauthorized", "セッション切れ", "ログアウトされる", "権限不足", "アクセス拒否"],
        cause: ["クライアント", "サーバ"],
        causeNote: "ブラウザがセッション ID の Cookie を送っているかどうかで分かれます",
        check: "Network タブのステータスコードと `Location`、Cookie を確認しましょう。",
        tells: "ステータスコードと `Location` で、飛ばされた先が分かります。Cookie で、セッション ID を送っているかが分かります。権限が足りないときのステータスコードや画面は、アプリによって違います。",
        links: [{ label: "トラブル例：ログイン画面へ戻される / 権限エラー", to: "/tracks/troubleshoot/p-auth" }],
      },
      {
        symptom: "そのアプリ固有の文言でエラーが出る（「この申請は承認できません」など）",
        keywords: ["業務エラー", "バリデーションエラー", "独自メッセージ", "アラート"],
        cause: ["サーバ"],
        check: "画面に出ている文言で、ソース全体を全文検索しましょう。Network タブのステータスコードも控えておきましょう。",
        tells: "固有の文言は、いちばん短い検索語です。ヒットした分岐の条件と、Network タブのステータスコードを突き合わせると、どの分岐を通ったかが分かります。ソースにヒットしなければ、DB のメッセージや外部 API の応答が疑わしいです。",
        links: [
          { label: "[障害調査] 申請詳細で承認すると「この申請は承認できません」、ログに例外が無い", to: "/tracks/scenario/message" },
          { label: "アプリのログで処理を追う", to: "/tracks/troubleshoot/log-follow" },
        ],
      },
      {
        symptom: "画面のエラーに、外部のサービス名や連携失敗の文言が出る",
        keywords: ["外部API", "連携エラー", "connection refused", "タイムアウト", "外部連携"],
        cause: ["ネットワーク", "サーバ"],
        causeNote: "経路の問題か、外部システム自体の応答かで分かれます。向き先を決めてから見ます",
        check: "アプリのログで、その外部呼び出しの例外クラスとメッセージを確認しましょう。そのあと `application.yml` の接続先も見ましょう。",
        tells: "接続タイムアウトや `Connection refused` なら経路や向き先、HTTP の 4xx / 5xx なら外部側の応答です。向き先が決まってから、疎通確認のコマンドを打ちましょう。",
        links: [
          { label: "トラブル例：外部システム / 外部 API", to: "/tracks/troubleshoot/p-external" },
          { label: "ネットワークの疎通確認", to: "/tracks/server-network/net-check" },
        ],
      },
      {
        symptom: "しばらく待たされたあとで、エラーの画面になる",
        keywords: ["タイムアウト", "待たされる", "30秒", "コネクションプール", "DBにつながらない", "CannotGetJdbcConnectionException", "504", "gateway timeout"],
        cause: ["ネットワーク", "サーバ"],
        causeNote: "通信先までの経路の問題か、通信先そのものの問題かで分かれます",
        check: "Network タブで、応答までの時間とステータスコードを確認しましょう。そのあと、操作時刻のエラーログで、例外のクラスとメッセージを確認しましょう。",
        tells: "時間がかかったあとの 5xx は、DB や外部 API の応答を待つ処理がタイムアウトしていることが多いです。DB に接続できなかったことを示す例外なら、設定の接続先と、そこまでの経路を確認しましょう。設定が正しくても、経路が通っているとは限りません。",
        links: [
          { label: "[障害調査] 検証用環境で、申請一覧を開くとしばらくしてエラーになる", to: "/tracks/scenario/db-network" },
          { label: "ネットワークの疎通確認", to: "/tracks/server-network/net-check" },
          { label: "トラブル例：外部システム / 外部 API", to: "/tracks/troubleshoot/p-external" },
        ],
      },
    ],
  },
  {
    id: "wrong-content",
    label: "画面は出るが内容がおかしい",
    leaves: [
      {
        symptom: "見た目だけおかしい（色やレイアウトが反映されていない）",
        keywords: ["CSS崩れ", "レイアウト崩れ", "デザイン崩れ", "スタイルが当たらない", "画像が出ない"],
        cause: ["サーバ"],
        check: "HTML とは別の CSS / JS のリクエストが 404 になっていないか、Network タブで確認しましょう。",
        tells: "色やレイアウトは CSS / JS が担当します。HTML が 200 でも、別のリクエストだけ失敗していることがあります。手前に HTTP サーバがある構成では、静的ファイルはそこが返すことが多く、アプリのログには出ません。",
        links: [
          { label: "HTTP サーバのログを見る", to: "/tracks/server-network/http-server-log" },
          { label: "[障害調査] 一覧は出るが、画面だけ崩れている", to: "/tracks/scenario/http-server" },
        ],
      },
      {
        symptom: "エラーは出ないのに、一覧の件数や中身がおかしい",
        keywords: ["件数がおかしい", "データがおかしい", "表示件数", "検索結果がおかしい"],
        cause: ["サーバ"],
        check: "アプリのログで、実行された SQL とバインドした値を確認しましょう。そのあと、その条件に合うレコードを DB でも確認しましょう。",
        tells: "エラーが無く応答まで終わっているなら、おかしいのは読んだレコードか、SQL の条件のどちらかです。SQL の結果が画面と同じなら、SQL は合っています。",
        links: [
          { label: "トラブル例：件数・更新結果がおかしい", to: "/tracks/troubleshoot/p-data" },
          { label: "アプリのログで処理を追う", to: "/tracks/troubleshoot/log-follow" },
          { label: "[障害調査] 検証用環境だけ、申請一覧が 0 件", to: "/tracks/scenario/db" },
        ],
      },
      {
        symptom: "検索の条件を指定したのに、条件に合わないレコードが結果に出る",
        keywords: ["検索条件が効かない", "フィルタが効かない", "絞り込みできない", "クエリパラメータ"],
        cause: ["サーバ"],
        check: "Network タブで、指定した条件がクエリに入っているかを確認しましょう。入っていれば、アプリのログの SQL とバインドした値を見ましょう。",
        tells: "クエリに条件が無ければ、画面から送れていません。送れているのに SQL のバインド値に無ければ、受け取りから SQL までのどこかで条件が抜けています。",
        links: [
          { label: "[障害調査] 申請履歴検索の結果が不正", to: "/tracks/scenario/history" },
          { label: "[障害調査] 申請履歴から詳細を開いて戻ると、検索条件が消える", to: "/tracks/scenario/history-back" },
          { label: "どこまで届いたか", to: "/tracks/troubleshoot/divide" },
        ],
      },
      {
        symptom: "一覧は出るが、社員名や日時など一部の項目だけ空になっている",
        keywords: ["項目が空", "null", "表示されない", "名前が出ない", "一部だけ欠ける", "日時が空欄", "resultMap", "カラム名", "フィールド名"],
        cause: ["サーバ"],
        check: "その値が DB に入っているかと、アプリのログの SQL にそのカラムがあるかを確認しましょう。SQL のあとに外部 API を呼んでいる行が無いかも見ましょう。",
        tells: "DB に値があり、SQL にもそのカラムがあるのに画面で空なら、カラム名とフィールド名の対応がずれていることがあります。MyBatis では、カラムに対応するフィールドが無いと、その値はエラーを出さずに捨てられます。SQL にそのカラムが無く、外部 API を呼ぶ行があれば、その値は外部 API から取っていると考えられます。",
        links: [
          { label: "[障害調査] 申請履歴の「承認日時」が、承認済みでも空欄になる", to: "/tracks/scenario/history-approved-at" },
          { label: "mapper.xml の読み方", to: "/tracks/java-map/mapper-xml" },
          { label: "トラブル例：外部システム / 外部 API", to: "/tracks/troubleshoot/p-external" },
        ],
      },
    ],
  },
  {
    id: "no-response",
    label: "反応が無い・変わらない・遅い",
    leaves: [
      {
        symptom: "ボタンを押しても画面が変わらない",
        keywords: ["ボタンが効かない", "クリックしても反応が無い", "二重送信防止", "反応しない"],
        cause: ["クライアント"],
        check: "Network タブに、押した瞬間の新しいリクエストが出ているかを確認しましょう。",
        tells: "画面が変わらなくても、アプリは呼ばれていないことがあります。新しいリクエストが無ければ、原因はボタンの JS や二重送信防止など、ブラウザ側にあります。",
        links: [
          { label: "[障害調査] 申請一覧で、承認ボタンを押しても何も起きない", to: "/tracks/scenario/front" },
          { label: "どこまで届いたか", to: "/tracks/troubleshoot/divide" },
        ],
      },
      {
        symptom: "操作しても反応が無い、または読み込みが終わらない",
        keywords: ["フリーズ", "読み込み中のまま", "ぐるぐる", "応答が無い", "疎通", "502", "bad gateway"],
        cause: ["ネットワーク", "サーバ"],
        causeNote: "アプリのログに操作した時刻の行があるかどうかで分かれます",
        check: "アプリのログに、操作した時刻の行があるかを確認しましょう。",
        tells: "行が無ければ、アプリに届いていないか、届いても処理が始まっていません（スレッドが足りない、GC で止まっているなど）。見ているログが違う、別インスタンスで動いている、手前の HTTP サーバで止まっている、なども疑わしいです。",
        links: [
          { label: "アプリログの場所と読み方", to: "/tracks/troubleshoot/logs" },
          { label: "ネットワークの疎通確認", to: "/tracks/server-network/net-check" },
          { label: "[障害調査] 検証用環境だけ、読み込みが終わらない", to: "/tracks/scenario/net" },
        ],
      },
      {
        symptom: "操作は成功するが、応答が遅い",
        keywords: ["レスポンスが遅い", "重い", "遅延", "パフォーマンス"],
        cause: ["ネットワーク", "サーバ"],
        causeNote: "待っているのが Network タブ側か、アプリのログ側かで分かれます",
        check: "Network タブの待ち時間と、アプリのログの時刻の空きを見比べましょう。",
        tells: "Network タブの待ち時間には、アプリの処理時間も含まれます。待ち時間が長いのにログの時刻差が短ければ、遅い箇所はアプリに入る前（待ち行列、ロードバランサなど）です。ログの時刻差も長ければ、遅い箇所はアプリの中です。",
        links: [
          { label: "トラブル例：遅い", to: "/tracks/troubleshoot/p-slow" },
          { label: "[障害調査] 申請履歴の検索が遅い", to: "/tracks/scenario/history-slow" },
          { label: "[障害調査] 申請が多い利用者だけ、一覧表示が遅い", to: "/tracks/scenario/list-n-plus-one" },
        ],
      },
      {
        symptom: "アプリのプロセスが急に終了する、重くなる、または動いたまま応答しなくなる。エラーログに `OutOfMemoryError` や `Full GC` の記録がある",
        keywords: ["メモリ不足", "OOM", "クラッシュ", "ダウンする", "GC", "503", "service unavailable", "Metaspace", "スレッド数", "unable to create native thread"],
        cause: ["サーバ"],
        check: "エラーログに `OutOfMemoryError` が無いかを確認しましょう。あればメッセージの種類を、無ければ GC の記録があるかを見ましょう。",
        tells: "`OutOfMemoryError` はメッセージによって疑う場所が変わります。`Full GC` が繰り返されているだけなら、プロセスはまだ終了していませんが、その間処理が止まって遅くなります。",
        links: [{ label: "トラブル例：OutOfMemoryError が出る（GC ログ・スレッドダンプ）", to: "/tracks/troubleshoot/p-memory" }],
      },
      {
        symptom: "特定の操作だけ、ずっと応答が返ってこない。ログも途中から出ない",
        keywords: ["ハングアップ", "デッドロック", "フリーズ", "固まる", "応答なし"],
        cause: ["サーバ"],
        check: "操作した時刻のログで、最後に出た行を確認しましょう。その行から先が進んでいなければ、止まっている最中にスレッドダンプを取りましょう。",
        tells: "ログが進みながら時間がかかる「遅い」とは違い、こちらは処理そのものが止まっています。スレッドダンプで、止まっている行と、何を待っているか（外部の応答、ロック、DB のコネクション）を確認できます。",
        links: [
          { label: "トラブル例：処理が返ってこない（スレッドダンプ）", to: "/tracks/troubleshoot/p-hang" },
          { label: "スレッドダンプの読み方", to: "/tracks/troubleshoot/thread-dump" },
        ],
      },
      {
        symptom: "さっきまで動いていたのに、急に全部の操作がダメになった、または直ったり悪くなったりを繰り返す",
        keywords: ["サービスダウン", "コンテナが落ちる", "全滅", "不安定", "再起動を繰り返す", "502", "503", "bad gateway", "service unavailable"],
        cause: ["サーバ"],
        check: "アプリのプロセスやコンテナが起動しているかを確認しましょう。起動していれば、DB へ直接つないでみましょう。",
        tells: "アプリのプロセスやコンテナが無ければ、原因はソースを読んでも見つかりません。起動と停止を繰り返していると、操作したのにログが無いという症状にも見えます。",
        links: [
          { label: "ミドルウェアとコンテナの確認", to: "/tracks/server-network/middleware-check" },
          { label: "コンテナで動くアプリを調べる", to: "/tracks/server-network/container-investigate" },
          { label: "Linux の基本操作", to: "/tracks/server-network/linux-basics" },
        ],
      },
      {
        symptom: "デプロイした直後から、その環境の画面が 1 つも開かない",
        keywords: ["デプロイ後に起動しない", "リリース後", "起動失敗", "Permission denied", "502", "bad gateway"],
        cause: ["サーバ"],
        check: "アプリのプロセスが起動しているかを `ps` で確認しましょう。起動していなければ、アプリの実行ユーザで手動起動して、出るメッセージを読みましょう。ほかに同じアプリが動いていないことを先に確かめ、環境変数や作業ディレクトリは、サービスとして動かすときと同じにしましょう。",
        tells: "デプロイ直後だけ起きるなら、変わったのは資材か設定か権限です。起動時のメッセージに `Permission denied` があれば、原因はコードではなく、ファイルの所有者と権限です。",
        links: [
          { label: "[障害調査] デプロイ後、検証用環境でアプリが起動しなくなった", to: "/tracks/scenario/process-user" },
          { label: "直近の変更を疑う", to: "/tracks/troubleshoot/recent-change" },
          { label: "Linux の基本操作", to: "/tracks/server-network/linux-basics" },
        ],
      },
    ],
  },
  {
    id: "after-success",
    label: "操作は成功したのに、メールや更新の結果がおかしい",
    leaves: [
      {
        symptom: "承認や登録は画面に反映されたのに、メールや通知だけ届かない",
        keywords: ["メールが届かない", "通知が来ない", "送信失敗", "通知メール"],
        cause: ["サーバ"],
        check: "アプリのログで、DB を更新した行のあとに、メール送信や通知 API の行があるかを確認しましょう。",
        tells: "画面の更新とメール・通知は別の処理です。後者の成否は画面には出ません。行が無ければ呼ばれておらず、ERROR があればそこが失敗した箇所です。",
        links: [
          { label: "トラブル例：外部システム / 外部 API", to: "/tracks/troubleshoot/p-external" },
          { label: "[障害調査] 承認は成功するのに、申請者への通知メールが届かない", to: "/tracks/scenario/mail-silent" },
          { label: "アプリのログで処理を追う", to: "/tracks/troubleshoot/log-follow" },
        ],
      },
      {
        symptom: "同じ内容のメールや通知が 2 通届く",
        keywords: ["二重送信", "メールが2通", "重複送信", "2回実行", "ダブルクリック", "連打", "二重登録"],
        cause: ["クライアント", "サーバ"],
        causeNote: "同じリクエストが 2 回届いたのか、1 回の処理の中で 2 回送ったのかで分かれます",
        check: "アプリのログを、操作した申請などの ID で検索し、同じリクエストが何回届いたかを確認しましょう。",
        tells: "同じリクエストが 2 回届いていれば、二重送信です。そのときは、UPDATE の `WHERE` に更新前の状態の条件（`status = 'PENDING'` など）があるかを確認しましょう。条件が無いと、2 回目も更新とメール送信まで進むことがあります。リクエストが 1 回なら、その処理の中で送信が 2 回呼ばれていないかを見ましょう。",
        links: [
          { label: "[障害調査] 承認すると、申請者に確認メールが 2 通届く", to: "/tracks/scenario/duplicate-mail" },
          { label: "トランザクションと同時実行", to: "/tracks/java-map/transaction" },
          { label: "アプリのログで処理を追う", to: "/tracks/troubleshoot/log-follow" },
        ],
      },
      {
        symptom: "更新に成功と出たのに、画面を開き直すと元の値のままになっている",
        keywords: ["更新されない", "反映されない", "保存されない", "ロールバック", "コミットされていない"],
        cause: ["サーバ"],
        check: "アプリのログで、その操作の UPDATE とバインドした値を確認しましょう。そのあと、その ID のレコードを DB でも確認しましょう。",
        tells: "SQL をログに出す設定なのに UPDATE の行が無ければ、UPDATE は実行されていません。行はあるのに DB が変わっていなければ、別の ID を更新した、コミットされていない、読み書きで別の DB を見ている、などが疑わしいです。",
        links: [
          { label: "トラブル例：件数・更新結果がおかしい", to: "/tracks/troubleshoot/p-data" },
          { label: "アプリのログで処理を追う", to: "/tracks/troubleshoot/log-follow" },
        ],
      },
    ],
  },
  {
    id: "specific-condition",
    label: "特定の人・データ・環境でだけ起きる",
    leaves: [
      {
        symptom: "ある環境（検証用環境など）だけで再現する",
        keywords: ["環境差", "ステージングだけ", "本番だけ", "検証環境だけ", "ローカルでは動く"],
        cause: ["サーバ"],
        check: "設定・データ・権限の差を確認しましょう。まず、起動プロファイルと `application.yml` の接続先を見ましょう。",
        tells: "同じコードでも、接続先やマスタ、ログインユーザが違えば結果は変わります。原因はコードよりも、こうした環境の差にあることが多いです。",
        links: [
          { label: "トラブル例：ある環境だけで再現する", to: "/tracks/troubleshoot/p-env" },
          { label: "[障害調査] 検証用環境だけ、申請一覧が 0 件", to: "/tracks/scenario/db" },
        ],
      },
      {
        symptom: "特定の利用者だけ、同じ操作に失敗する",
        keywords: ["特定ユーザだけ", "その人だけ", "権限差", "ロール", "承認者だけ"],
        cause: ["サーバ"],
        check: "成功する利用者と失敗する利用者で、Network タブのステータスコードを見比べましょう。そのあと、DB のロールや承認者のレコードを確認しましょう。",
        tells: "ステータスコードが利用者で違えば、権限チェックで分かれています。同じなら、コードは通っていて、データで結果が変わっています。",
        links: [
          { label: "正常なケースと突き合わせる", to: "/tracks/troubleshoot/compare-working" },
          { label: "トラブル例：ログイン画面へ戻される / 権限エラー", to: "/tracks/troubleshoot/p-auth" },
          { label: "トラブル例：件数・更新結果がおかしい", to: "/tracks/troubleshoot/p-data" },
        ],
      },
      {
        symptom: "特定の申請やレコードのときだけ失敗する",
        keywords: ["NullPointerException", "NPE", "特定のIDだけ", "そのデータだけ"],
        cause: ["サーバ"],
        check: "失敗する ID と成功する ID で、DB のレコードの差を確認しましょう。エラーログにスタックトレースがあれば、その行が見ている値も確認しましょう。",
        tells: "コードは同じなので、差はデータにあります。null や未設定のカラムが `NullPointerException` の原因になっていることがあります。",
        links: [
          { label: "正常なケースと突き合わせる", to: "/tracks/troubleshoot/compare-working" },
          { label: "スタックトレース", to: "/tracks/troubleshoot/stack" },
          { label: "[障害調査] 申請詳細で承認すると「エラーが発生しました」", to: "/tracks/scenario/back" },
        ],
      },
      {
        symptom: "昨日まで動いていた操作が、今日から失敗する",
        keywords: ["急に動かなくなった", "今日から", "デグレ", "リリース後", "設定変更", "証明書の期限", "git log", "何も変えていない"],
        cause: ["サーバ"],
        check: "コード・設定・データ・外部要因のうち、症状が出始める前に変わったものを洗い出しましょう。コードの変更は `git log` とデプロイ履歴で確認できます。",
        tells: "変わったものが見つかれば、原因はその範囲に絞れます。何も変えていないように見えても、条件に当てはまるレコードが初めて入っただけのこともあります。",
        links: [
          { label: "直近の変更を疑う", to: "/tracks/troubleshoot/recent-change" },
          { label: "変更履歴を追う", to: "/tracks/reading/history" },
        ],
      },
      {
        symptom: "同じ操作でも、時間帯によって遅くなる",
        keywords: ["コネクションプール", "夜間バッチ", "特定時間だけ遅い", "枯渇"],
        cause: ["サーバ"],
        check: "遅い時間帯のログの時刻差と、同じ時間帯に動いているバッチを確認しましょう。DB へ直接つないで、応答するかどうかも見ましょう。",
        tells: "DB へ直接つなげるのにアプリだけ待たされるなら、コネクションプールの枯渇が疑わしいです。時間帯が決まっているなら、同時に動く処理が疑わしいです。",
        links: [
          { label: "トラブル例：遅い", to: "/tracks/troubleshoot/p-slow" },
          { label: "ミドルウェアとコンテナの確認", to: "/tracks/server-network/middleware-check" },
        ],
      },
    ],
  },
];
