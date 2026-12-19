export type CheatRow = {
  cmd: string;
  /** 何で使うコマンドか（Linux / Windows / Git / SVN / MySQL / JDK / Docker / Kubernetes など） */
  env: string;
  desc: string;
};

export type CheatGroup = {
  title: string;
  note?: string;
  rows: CheatRow[];
};

export type CheatSection = {
  id: string;
  title: string;
  /** ページ上部の章リンクに出す短い名前 */
  shortTitle: string;
  groups: CheatGroup[];
};

export const cheatSheet: CheatSection[] = [
  {
    id: "linux",
    title: "1. Linux 調査コマンド",
    shortTitle: "Linux",
    groups: [
      {
        title: "サーバに入る・ファイルを見る",
        rows: [
          { cmd: "`ssh ユーザ名@ホスト名`", env: "Linux", desc: "サーバのターミナルに入る" },
          { cmd: "`docker exec -it コンテナ名 bash`", env: "Docker", desc: "コンテナに入る" },
          { cmd: "`docker logs --tail 100 -f コンテナ名`", env: "Docker", desc: "コンテナの標準出力に出たログの末尾 100 行を見て、続きも表示し続ける" },
          { cmd: "`docker exec コンテナ名 env`", env: "Docker", desc: "コンテナに渡した環境変数を見る" },
          { cmd: "`kubectl exec -it Pod名 -- bash`", env: "Kubernetes", desc: "Pod に入る" },
          { cmd: "`ls -l`", env: "Linux", desc: "ファイル一覧と、パーミッション・所有者を見る" },
        ],
      },
      {
        title: "ログを絞り込む・数える",
        note: "1 つのファイルが大きい、パターンが複数ある、圧縮済みで探せないといった「ログが多すぎる／見づらい」ときに使います。",
        rows: [
          { cmd: "`tail -f app.log | grep requestId=12`", env: "Linux", desc: "追記される行をリアルタイムで絞り込む" },
          { cmd: "`grep -n -A 5 -B 5 'ERROR' app.log`", env: "Linux", desc: "`ERROR` の行と、その前後 5 行ずつを行番号付きで見る。例外の直前に何が起きていたかが分かる" },
          { cmd: "`grep -c 'NullPointerException' app.log`", env: "Linux", desc: "件数だけ数える。頻発しているかどうかの当たりをつける" },
          { cmd: "`grep -E 'ERROR|WARN' app.log`", env: "Linux", desc: "`-E` で複数パターンを `|`（または）でまとめて拾う" },
          { cmd: "`zgrep 'requestId=12' app.log.1.gz`", env: "Linux", desc: "ローテートで `.gz` 圧縮された過去ログも、展開せずそのまま検索する" },
          { cmd: "`tail -n 5000 app.log | grep ERROR`", env: "Linux", desc: "ファイル全体を検索すると重いとき、直近だけに絞ってから検索する" },
          { cmd: "`awk '$1 >= \"04:12:00.000\" && $1 <= \"04:13:00.000\"' app.log`", env: "Linux", desc: "行の先頭が時刻のログで、特定の時間帯だけを切り出す" },
          {
            cmd: "`sed -n '/04:12:00/,/04:13:00/p' app.log`",
            env: "Linux",
            desc: "`04:12:00` を含む最初の行から、次に `04:13:00` を含む行までを、まるごと抜き出す。時刻に限らず、2 つの目印文字列で挟まれた範囲を取り出したいときにも使える",
          },
        ],
      },
      {
        title: "access.log を集計する（combined 形式）",
        note: "「HTTP サーバのログを見る」の combined 形式（`IP - - [日時] \"メソッド パス バージョン\" ステータス サイズ`）が前提です。空白で区切った項目の番号は、この形式の並びに合わせています。",
        rows: [
          { cmd: "`awk '{print $9}' access.log | sort | uniq -c | sort -rn`", env: "Linux", desc: "ステータスコード別の件数を、多い順に集計する" },
          { cmd: "`awk '$9 == 500 {print $7}' access.log | sort | uniq -c | sort -rn`", env: "Linux", desc: "500 が出ているパスだけを、多い順に集計する" },
          { cmd: "`awk '{print $7}' access.log | sort | uniq -c | sort -rn | head`", env: "Linux", desc: "アクセスが多いパスの上位を見る" },
        ],
      },
      {
        title: "プロセス・スレッドの負荷",
        note: "アプリ全体が重いのか、特定のスレッド（処理）だけが重いのかを切り分けるときに使います。",
        rows: [
          { cmd: "`ps -eo pid,ppid,%cpu,%mem,etime,cmd --sort=-%cpu | head`", env: "Linux", desc: "CPU 使用率が高いプロセスを上位から見る。`%cpu` は起動からの平均なので、いま重いかは `top` で見る" },
          { cmd: "`top -H -p PID`", env: "Linux", desc: "そのプロセスの中で、どのスレッドが CPU を使っているかを見る" },
          { cmd: "`ps -o rss,vsz,cmd -p PID`", env: "Linux", desc: "OS から見た実メモリ使用量（RSS）と仮想メモリサイズ（VSZ）を見る" },
        ],
      },
      {
        title: "プロセスが呼んでいるシステムコールを見る（strace）",
        note: "どのファイルを開こうとしているか、どのホストやポートへつなごうとしているかなど、プロセスが OS に依頼している処理を見たいときに使います。付けているあいだ対象のプロセスは遅くなるので、必要な行が出たら Ctrl+C で外しましょう。",
        rows: [
          { cmd: "`strace -f -p PID`", env: "Linux", desc: "そのプロセスと、その中のスレッドが呼んでいるシステムコールをリアルタイムで見る" },
          { cmd: "`strace -f -p PID -e trace=network`", env: "Linux", desc: "ネットワーク関連だけに絞る。`connect` の行で、接続先の IP アドレスとポートが分かる" },
          { cmd: "`strace -f -p PID -e trace=file -s 256`", env: "Linux", desc: "ファイル関連だけに絞る。`-s 256` は、パスなどの文字列が省略されないようにするオプション" },
          { cmd: "`strace -tt -f -p PID`", env: "Linux", desc: "各行の先頭に時刻を付ける。アプリのログの時刻と突き合わせて、どの操作のときの行かを絞り込める" },
          { cmd: "`strace -T -f -p PID`", env: "Linux", desc: "1 つのシステムコールにかかった時間が、行末に `<0.000123>` のように出る。時間のかかっている呼び出しを探すときに使う" },
          { cmd: "`strace -c -f -p PID`", env: "Linux", desc: "数秒動かして Ctrl+C すると、システムコールごとの回数と、かかった時間の合計が出る。どこに時間を使っているかの当たりをつける" },
          { cmd: "`strace -f -p PID -o /tmp/strace.log`", env: "Linux", desc: "その場で読まずファイルへ書く。Java のプロセスだと出力の行数が多いので、あとで必要な行だけを絞り込める" },
        ],
      },
      {
        title: "ポート・ファイル・ディスク",
        note: "`lsof` や `ss -p` は、root（または sudo）で実行しないと、ほかのユーザのプロセスの PID とプロセス名が出ません。",
        rows: [
          { cmd: "`lsof -i :ポート番号`", env: "Linux", desc: "そのポートを使っているプロセスを見る" },
          { cmd: "`ss -ltnp | grep ポート番号`", env: "Linux", desc: "同じことを `ss` で見る。`lsof` が無い環境向け" },
          { cmd: "`ss -tnp | grep pid=PID`", env: "Linux", desc: "そのプロセスの TCP 接続を一覧する（相手の IP とポート、状態）。待ち受けは出ない" },
          { cmd: "`lsof app.log`", env: "Linux", desc: "そのファイルを開いているプロセスを見る" },
          { cmd: "`ps -p PID -o pid,ppid,user,cmd`", env: "Linux", desc: "`lsof`/`ss` で見つけた PID が、実際にどの実行ユーザで何のコマンドとして動いているかを確認する" },
          { cmd: "`ps -p PID -o args=`", env: "Linux", desc: "起動コマンドをオプションごと出す。`-o args=` の `=` はヘッダを出さない指定。上の `cmd` は他の列と並ぶと途中で切れることがある" },
          { cmd: "`df -h`", env: "Linux", desc: "ディスクの空き容量を見る" },
          { cmd: "`free -h`", env: "Linux", desc: "メモリの空き容量を見る" },
          { cmd: "`du -sh * | sort -rh | head`", env: "Linux", desc: "今いるディレクトリの中で、容量を多く使っている項目を上位から見る" },
          { cmd: "`find /var/log -name \"*.log\" -mtime -1`", env: "Linux", desc: "直近 1 日以内に更新されたログファイルを探す" },
          { cmd: "`find / -xdev -type f -size +100M`", env: "Linux", desc: "100MB を超えるファイルを、マウント境界（`-xdev`）を越えずに再帰的に探す。`du -sh *` の一覧に出るのは今いる階層の項目だけなので、原因がどこにあるか分からないときに使う" },
          { cmd: "`find . -type f -name \"*.log\" | xargs du -h | sort -rh | head`", env: "Linux", desc: "見つけたログファイルをまとめてサイズ順に並べる（`find` と `du`・`sort` の組み合わせ）" },
        ],
      },
      {
        title: "systemd サービスの確認",
        rows: [
          { cmd: "`systemctl status サービス名`", env: "Linux", desc: "サービスの稼働状態を見る" },
          { cmd: "`systemctl list-unit-files --type=service | grep -i サービス名の一部`", env: "Linux", desc: "うろ覚えの名前で検索し、正しいユニット名を探す。停止中のサービスも一覧に出る" },
          { cmd: "`journalctl -u サービス名 --since \"10 min ago\"`", env: "Linux", desc: "systemd 管理下のサービスの、直近のログをまとめて見る" },
          { cmd: "`journalctl -u サービス名 -f`", env: "Linux", desc: "同じログをリアルタイムで追う。`tail -f` の systemd 版" },
        ],
      },
      {
        title: "プロセス・サービスを止める・再起動する",
        note: "本番・共有環境では、対象と影響範囲（他の利用者がいないか、処理の途中でないか）を確認してから実行しましょう。",
        rows: [
          { cmd: "`kill -TERM PID`", env: "Linux", desc: "正常終了のシグナルを送る。アプリ側の後始末（シャットダウン処理）が動く猶予がある。`kill PID` も既定で同じ" },
          { cmd: "`kill -9 PID`", env: "Linux", desc: "強制終了。後始末は動かない。`TERM` で終わらないときの最終手段" },
          { cmd: "`systemctl restart サービス名`", env: "Linux", desc: "サービスを再起動する" },
          { cmd: "`systemctl stop サービス名`\n`systemctl start サービス名`", env: "Linux", desc: "停止と起動を別々に行う。設定を変えたあとに使うことが多い" },
          { cmd: "`docker restart コンテナ名`", env: "Docker", desc: "コンテナを再起動する" },
          { cmd: "`docker kill コンテナ名`", env: "Docker", desc: "コンテナを強制停止する（SIGKILL 相当）。`docker stop` はまず正常終了を試みてから止める点が違う" },
        ],
      },
      {
        title: "直近の変更を確認する",
        rows: [
          { cmd: "`stat application.yml`", env: "Linux", desc: "ファイルの Modify（中身の変更） / Change（メタデータの変更）時刻を見る" },
          { cmd: "`docker inspect --format='{{.Created}}' コンテナ名`", env: "Docker", desc: "コンテナの作成時刻を見る" },
          { cmd: "`find /opt/app -newer application.yml -type f`", env: "Linux", desc: "特定のファイルより後に中身が更新された（Modify が新しい）ファイルだけを探す。`rsync -a` のように元の Modify を保つ配置では、配置した時刻では絞れない" },
          { cmd: "`find . -newerct \"2026-08-30 09:00\" ! -newerct \"2026-08-30 10:00\"`", env: "Linux", desc: "指定した時間帯に Change（配置やメタデータの変更）があったファイルを探す。元の Modify を保つ配置でも、配置した時刻で絞れる（GNU find の `-newerct`。日時を直接指定できる）" },
        ],
      },
      {
        title: "設定ファイルを横断して探す",
        note: "特定のキーや値がどのファイルに書いてあるかを、ディレクトリごと探すときに使います。",
        rows: [
          { cmd: "`grep -Rn \"context-path\" --include=\"*.yml\" .`", env: "Linux", desc: "カレントディレクトリ以下の `.yml` ファイルから、そのキーを持つ行をファイル名・行番号付きで探す" },
          { cmd: "`grep -Rln \"shinsei_dev\" .`", env: "Linux", desc: "その値（DB 名やホスト名など）を含むファイルの名前だけを一覧する（`-l` は行内容ではなくファイル名を出す指定）" },
          { cmd: "`grep -Rn \"shinsei_dev\" --include=\"*.yml\" . | grep -v test`", env: "Linux", desc: "検索結果からさらに `grep -v` で除きたいファイル・行を弾く（テスト用の設定を除外する、など）" },
          { cmd: "`find . -name \"*.yml\" -exec grep -l \"context-path\" {} \\;`", env: "Linux", desc: "`find` でファイルを絞ってから `grep` に渡す書き方。ファイル名の条件（更新日時やサイズなど）を `find` 側で細かく指定したいときに使う" },
        ],
      },
    ],
  },
  {
    id: "git",
    title: "2. Git 調査コマンド",
    shortTitle: "Git",
    groups: [
      {
        title: "いつ、誰が、何を変えたか",
        note: "疑わしいファイルや行を起点に、変更の経緯を辿るときに使います。",
        rows: [
          {
            cmd: "`git log --until=\"2026-08-30 09:00\" -3 --pretty=format:\"%h %ad %s\" --date=format:\"%Y-%m-%d %H:%M\"`",
            env: "Git",
            desc: "症状が報告された時刻より前の変更だけを見る",
          },
          { cmd: "`git log -p -- src/main/java/.../RequestService.java`", env: "Git", desc: "特定ファイルに絞って、コミット履歴と差分を一緒に見る" },
          { cmd: "`git log -S\"getApproverId\" --oneline`", env: "Git", desc: "その文字列を追加・削除したコミットだけを探す（pickaxe）。メソッド名や設定キーの変更点を追うときに使う" },
          { cmd: "`git blame -L 40,60 RequestService.java`", env: "Git", desc: "40〜60 行目が、それぞれ最後にどのコミットで今の形になったかを見る" },
          { cmd: "`git show コミットハッシュ`", env: "Git", desc: "特定のコミットの変更内容だけを見る" },
          { cmd: "`git diff HEAD~5 HEAD -- application.yml`", env: "Git", desc: "直近 5 コミットでの、その設定ファイルの差分だけを見る。`HEAD` を省くと、まだコミットしていない変更も混ざる" },
          { cmd: "`git log --since=\"2026-08-29 00:00\" --until=\"2026-08-30 00:00\" --author=\"yamada\"`", env: "Git", desc: "期間と作成者の両方で絞り込む。日付だけを書くと、時刻はコマンドを実行した時刻で補われるので、時刻まで書く" },
        ],
      },
      {
        title: "壊れたコミットを二分探索で特定する",
        note: "いつから起きているかは分かっても、その間に何十件もコミットがあって 1 件ずつ追えないときの手段です。",
        rows: [
          {
            cmd: "`git bisect start`\n`git bisect bad`\n`git bisect good コミットハッシュ`",
            env: "Git",
            desc: "今を bad、正常だったと分かっている時点を good に指定すると、Git が残りを自動で二分探索してくれる。動作確認のたびに `git bisect good` / `git bisect bad` を答え、終わったら `git bisect reset`",
          },
        ],
      },
    ],
  },
  {
    id: "svn",
    title: "3. SVN 調査コマンド",
    shortTitle: "SVN",
    groups: [
      {
        title: "いつ、誰が、何を変えたか",
        note: "Git の節と同じ調べ方を、SVN（Subversion）で行うときのコマンドです。SVN では Git のコミットにあたる単位をリビジョンと呼び、番号で指定します。",
        rows: [
          { cmd: "`svn info`", env: "SVN", desc: "作業コピーのリポジトリ URL と、いまのリビジョン番号を見る。デプロイしたものがどのリビジョンかを確かめるときに使う" },
          {
            cmd: "`svn log -r \"{2026-08-30 09:00}:1\" -l 3`",
            env: "SVN",
            desc: "症状が報告された時刻より前の変更だけを、新しい順に 3 件見る。`{...}` は、その日時の時点のリビジョンを指す書き方",
          },
          { cmd: "`svn log -v -r 1187`", env: "SVN", desc: "そのリビジョンのメッセージに加えて、変更されたファイルの一覧も見る" },
          { cmd: "`svn log --diff RequestService.java`", env: "SVN", desc: "特定ファイルに絞って、リビジョンの履歴と差分を一緒に見る（SVN 1.7 以降）" },
          {
            cmd: "`svn log --diff RequestService.java | grep -E \"^r[0-9]+ \\||getApproverId\"`",
            env: "SVN / Linux",
            desc: "その文字列を追加・削除したリビジョンを探す。Git の `-S` にあたる機能は無いので、差分付きのログを grep で絞る。ヒットした行より上で、いちばん近くにある `r` で始まる行が、そのリビジョン",
          },
          { cmd: "`svn blame -v RequestService.java`", env: "SVN", desc: "行ごとに、最後に変更したリビジョン・変更者・日時を見る。`-v` が無いとリビジョンと変更者だけ" },
          { cmd: "`svn diff -c 1187`", env: "SVN", desc: "特定のリビジョンの変更内容だけを見る" },
          { cmd: "`svn diff -r 1180:HEAD application.yml`", env: "SVN", desc: "リビジョン 1180 から最新までの、その設定ファイルの差分だけを見る" },
          {
            cmd: "`svn log -r \"{2026-08-29}:{2026-08-30}\" --search yamada`",
            env: "SVN",
            desc: "8 月 29 日の変更を、文字列で絞り込む。日付だけの指定はその日の 0 時の時点のリビジョンを指す。終わりを `{2026-08-30}` にすると 29 日の終わりまでが入る。始まりの `{2026-08-29}` が指す、28 日以前に確定したリビジョンも、検索に一致すれば入る。`--search` は変更者だけでなく、メッセージやファイルのパスにも一致する（SVN 1.8 以降）",
          },
        ],
      },
      {
        title: "壊れたリビジョンを絞り込む",
        note: "SVN には、Git の bisect のような自動の二分探索はありません。正常だったリビジョンと壊れているリビジョンの間を、自分で半分ずつ確かめます。",
        rows: [
          {
            cmd: "`svn update -r 1190`",
            env: "SVN",
            desc: "作業コピーを指定したリビジョンの状態にして、動作を確認する。未コミットの変更があると衝突することがあるので、変更の無い作業コピーで行う。範囲の真ん中のリビジョンを選んで繰り返し、終わったら `svn update` で最新に戻す",
          },
        ],
      },
    ],
  },
  {
    id: "sql",
    title: "4. SQL 調査（EXPLAIN・ログ・ロック）",
    shortTitle: "SQL",
    groups: [
      {
        title: "テーブル定義を確認する",
        rows: [
          { cmd: "`SHOW TABLES;`", env: "MySQL", desc: "今つないでいる DB にあるテーブルの一覧を見る" },
          { cmd: "`DESCRIBE テーブル名;`", env: "MySQL", desc: "カラム名・型・NULL を許すか・キーの種類を一覧する" },
          { cmd: "`SHOW CREATE TABLE テーブル名;`", env: "MySQL", desc: "CREATE TABLE 文そのものを見る。外部キー制約やデフォルト値、文字コードまでまとめて分かる" },
          { cmd: "`SHOW INDEX FROM テーブル名;`", env: "MySQL", desc: "そのテーブルに張られているインデックスを見る。`EXPLAIN` の `possible_keys` と突き合わせるときに使う" },
        ],
      },
      {
        title: "実行計画とレコードの確認",
        rows: [
          { cmd: "`EXPLAIN SELECT * FROM テーブル名 WHERE カラム名 = 値;`", env: "MySQL", desc: "その SQL の実行計画（DB がどう読むか）を見る" },
          { cmd: "`EXPLAIN ANALYZE SELECT * FROM テーブル名 WHERE カラム名 = 値;`", env: "MySQL", desc: "実行計画に、実際にかかった時間も添えて見る（MySQL 8.0.18 以降）。SQL を実際に実行するので、重いクエリでは時間と DB の負荷がかかる" },
          { cmd: "`grep 'searchHistory' app.log`", env: "Linux", desc: "Mapper のメソッド名で絞ると、MyBatis の DEBUG ログの `Preparing`（SQL 文）・`Parameters`（バインド値）・`Total`（件数）が並ぶ。ロガー名のクラス名は短縮されることがある（例: `j.c.e.s.m.R.searchHistory`）ので、メソッド名だけで探す" },
          { cmd: "`SELECT created_at, updated_at FROM テーブル名 WHERE id = 値;`", env: "MySQL", desc: "レコードの更新日時を直接確認する" },
        ],
      },
      {
        title: "詰まっている・待たされているとき",
        note: "「更新が返ってこない」「アプリの接続がなかなか空かない」というときに、DB 側から見る手段です。MyBatis のログとあわせて、どのクエリがどれだけ待っているかを見ましょう。",
        rows: [
          { cmd: "`SHOW PROCESSLIST;`", env: "MySQL", desc: "今実行中のクエリと、その状態を一覧する。長時間残っているクエリやロック待ちが無いかを見る。`PROCESS` 権限が無いと、自分のユーザの分しか出ない" },
          { cmd: "`SELECT * FROM information_schema.INNODB_TRX;`", env: "MySQL", desc: "今実行中のトランザクションを一覧する（InnoDB）" },
          { cmd: "`SHOW ENGINE INNODB STATUS\\G`", env: "MySQL", desc: "直近のロック待ち・デッドロックの詳細を見る（InnoDB）。`\\G` は mysql クライアントでの縦表示指定" },
        ],
      },
    ],
  },
  {
    id: "http",
    title: "5. HTTP・ネットワーク確認",
    shortTitle: "HTTP・ネットワーク",
    groups: [
      {
        title: "層ごとに確認する（ping → TCP → HTTP）",
        note: "「アプリのログにリクエストが無い」「外部 API への接続でエラーが出る」というときは、届いていない層を上から順に絞り込みます。",
        rows: [
          { cmd: "`ping ホスト名`", env: "Linux / Windows", desc: "ホストが応答するか（ICMP。HTTP とは別）" },
          { cmd: "`Test-NetConnection -ComputerName ホスト名 -Port ポート番号`", env: "Windows", desc: "そのポートで TCP 接続できるか" },
          { cmd: "`nc -zv ホスト名 ポート番号`", env: "Linux", desc: "同じ確認を `nc` で行う" },
          { cmd: "`curl -I http://ホスト名:ポート番号/パス`", env: "Linux / Windows", desc: "HTTP でパスまで届くか。HEAD メソッドで送り、ステータスコードとヘッダだけを見る" },
          { cmd: "`curl -v https://ホスト名/パス`", env: "Linux / Windows", desc: "TLS のハンドシェイクまで含めて詳しく見る。証明書の検証で失敗する場合も、ここで分かる" },
          { cmd: "`traceroute -T -p ポート番号 ホスト名`", env: "Linux", desc: "HTTP と同じ TCP で、途中どこまで届いているかを見る" },
          { cmd: "`nslookup ホスト名`", env: "Linux / Windows", desc: "名前解決できるか、どの IP を引いているかを見る" },
        ],
      },
      {
        title: "応答内容・応答時間を掘る",
        note: "疎通はしているのに、内容がおかしい、または遅いときに使います。",
        rows: [
          { cmd: "`curl -o /dev/null -s -w \"%{http_code} %{time_total}s\\n\" URL`", env: "Linux / Windows", desc: "本文は捨てて、ステータスコードと合計時間だけを簡潔に見る。Windows では `/dev/null` の代わりに `NUL` を指定する" },
          { cmd: "`curl -s URL | jq .`", env: "Linux", desc: "JSON の応答を整形して見る（`jq` が入っている環境）" },
          { cmd: "`for i in 1 2 3 4 5; do curl -o /dev/null -s -w \"%{http_code} %{time_total}s\\n\" URL; done`", env: "Linux", desc: "同じ URL を複数回叩いて、応答のブレ（毎回同じか、時々遅い・失敗するか）を見る" },
        ],
      },
      {
        title: "待ち受けポート・経路・ファイアウォールを見る",
        note: "TCP は通るのにこのホストだけ失敗する、経路の途中で止まっているといったときに、ホスト側の設定を見る手段です。`ss -p` や `netstat -p` は、root（または sudo）で実行しないと、ほかのユーザのプロセスの PID とプロセス名が出ません。",
        rows: [
          { cmd: "`ip addr`", env: "Linux", desc: "自分のホストの NIC（ネットワークインタフェース）と、割り当てられている IP アドレスを見る" },
          { cmd: "`ifconfig`", env: "Linux", desc: "同じ確認を、より古い `ifconfig` で見る（`ip` コマンドが無い環境向け）" },
          { cmd: "`ipconfig /all`", env: "Windows", desc: "NIC と IP アドレス、デフォルトゲートウェイ、DNS サーバをまとめて見る" },
          { cmd: "`ss -tnlp`", env: "Linux", desc: "このホストで今 `LISTEN` しているポートと、それを持つプロセスを一覧する" },
          { cmd: "`netstat -tnlp`", env: "Linux", desc: "同じことを、より古い `netstat` で見る（`ss` が無い環境向け）" },
          { cmd: "`ip route`", env: "Linux", desc: "ルーティングテーブルを見る。宛先ごとに、どのゲートウェイ・インタフェースへ出ていくかが分かる" },
          { cmd: "`route -n`", env: "Linux", desc: "同じルーティングテーブルを、より古い `route` コマンドで見る" },
          { cmd: "`route print`", env: "Windows", desc: "ルーティングテーブルを見る" },
          { cmd: "`iptables -L -n -v`", env: "Linux", desc: "現在のファイアウォールルール（許可・拒否）を見る（`iptables` を使っている環境）" },
          { cmd: "`firewall-cmd --list-all`", env: "Linux", desc: "`firewalld` を使っている環境（RHEL 系で多い）でのルール確認" },
          { cmd: "`netsh advfirewall show allprofiles state`", env: "Windows", desc: "ファイアウォールが有効になっているかを見る" },
        ],
      },
      {
        title: "実際に流れているパケットを見る（tcpdump）",
        note: "curl や nc の結果だけでは分からない、通信そのものの中身やタイミングを見たいときに使います。curl より一段低いレイヤです。実行には root 権限が要ることが多いです（`sudo` を付けるなど）。`-i any` は、すべてのネットワークインタフェースを対象にする指定です。特定の NIC に絞りたいときは、上の `ip addr` で名前（`eth0` や `ens5` など、環境によって違います）を確認してから置き換えましょう。",
        rows: [
          { cmd: "`tcpdump -i any port ポート番号`", env: "Linux", desc: "そのポートに実際にパケットが届いているかを見る。`ss`/`netstat` は待ち受けの有無までで、通信そのものは見えない" },
          { cmd: "`tcpdump -i any host ホスト名`", env: "Linux", desc: "特定の相手先とのやり取りだけに絞る。外部 API への疎通確認と組み合わせる" },
          { cmd: "`tcpdump -nn -i any -A port 80`", env: "Linux", desc: "HTTP（暗号化されていない通信）の中身を文字として表示する。HTTPS では中身までは読めない" },
          { cmd: "`tcpdump -i any -c 1000 -w capture.pcap port ポート番号`", env: "Linux", desc: "その場で読まずファイルに書き出す。あとで自分の PC に持ち帰り、Wireshark で開いて詳しく見る。`-c` で件数を限り、ディスクを使い過ぎないようにする。暗号化されていない通信では、パスワードや Cookie もファイルに残るので、扱いに注意する" },
        ],
      },
    ],
  },
  {
    id: "jvm",
    title: "6. JVM（スレッド・GC・メモリ）",
    shortTitle: "JVM",
    groups: [
      {
        title: "スレッドダンプ（処理が返ってこない、CPU 使用率が下がらないとき）",
        note: "1 回だけでなく、数秒おきに 2〜3 回取って比べましょう。同じスレッドが毎回同じ場所で止まっていれば、そこが疑わしい箇所です。`jstack`/`jcmd` はどちらも JDK 同梱のツールで、JRE だけの軽量コンテナには入っていないことがあります（申請くんの Docker イメージもこの構成）。その場合は `kill -3` を使いましょう。",
        rows: [
          { cmd: "`jstack PID`", env: "JDK", desc: "その瞬間の全スレッドの状態を書き出す" },
          { cmd: "`docker exec -it コンテナ名 jstack PID`", env: "Docker", desc: "Docker コンテナの中の Java プロセスに対して取る" },
          { cmd: "`kubectl exec -it Pod名 -- jstack PID`", env: "Kubernetes", desc: "Kubernetes の Pod の中の Java プロセスに対して取る" },
          { cmd: "`jcmd PID Thread.print`", env: "JDK", desc: "同じく JDK 同梱のツールで、書式は少し違うがスレッドダンプを取る" },
          { cmd: "`kill -3 PID`", env: "Linux", desc: "Java プロセスに送ると、プロセスは終了せず、`jstack` と同じ内容のスレッドダンプを標準出力へ書き出す。Docker なら `docker logs` で見えるが、Logback などが書くログファイルには入らない。追加のツールが要らないため、JDK が無い環境でも使える" },
          { cmd: "`jstack -l PID`", env: "JDK", desc: "`ReentrantLock` などのロックの持ち主（`Locked ownable synchronizers`）も出す。`jcmd PID Thread.print -l` でも同じ" },
          { cmd: "`printf '%x\\n' TID`", env: "Linux", desc: "`nid=` が 16 進数で表示される JDK 17 などで、`top -H -p PID` の PID の列に出るスレッドの ID（10 進）を 16 進に直す。JDK 18 以降では `nid=` が 10 進数なので、変換せずに同じ ID を探す" },
        ],
      },
      {
        title: "GC・メモリ",
        note: "ここもすべて JDK 同梱のツールです。JRE だけの軽量コンテナには入っていないことがあります。ヒープの大まかな使用量だけなら、上の `kill -3 PID` のスレッドダンプの末尾にも出ますが、GC の頻度の推移やヒープダンプ本体が必要なときの簡単な代替はありません。",
        rows: [
          { cmd: "`jstat -gcutil PID 1000`", env: "JDK", desc: "1 秒おきに GC の状況を表示する。`FGC` は `Full GC` の回数、`FGCT` はその合計時間" },
          { cmd: "`jcmd PID GC.heap_info`", env: "JDK", desc: "今のヒープの使用状況を表示する" },
          { cmd: "`jmap -dump:format=b,file=heap.hprof PID`", env: "JDK", desc: "ヒープの中身をファイルに書き出す（ヒープダンプ）。書き出しのあいだアプリは止まり、ファイルはヒープと同じくらいの大きさになる。個人情報やトークンも含むので、扱いに注意する" },
          { cmd: "`jinfo -flag MaxHeapSize PID`", env: "JDK", desc: "実際に使われている `-Xmx`（最大ヒープサイズ）の値を確認する" },
        ],
      },
    ],
  },
];

export type CheatSheetAnchors = {
  sectionId: string;
  groupIds: string[];
};

/** 見出しへの通し番号の id。ArticleToc・目次・検索のジャンプ先で共通して使う唯一の割り当て元 */
export function cheatSheetAnchors(): CheatSheetAnchors[] {
  let index = 0;
  return cheatSheet.map((section) => {
    const sectionId = `h-${index}`;
    index += 1;
    const groupIds = section.groups.map(() => {
      const id = `h-${index}`;
      index += 1;
      return id;
    });
    return { sectionId, groupIds };
  });
}
