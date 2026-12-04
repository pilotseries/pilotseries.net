---
name: UnisonPilot
role: 複数台への一括投入
tagline: ネットワーク機器へのコマンド一括投入と実行ログ
headline: [コマンドを、, 複数台へ。]
summary: コマンドをレシピ化し、対象機器・実行順・SSH ホストキーを確認して承認。先行機の結果を見てから残りに展開できます。
status: development
order: 3
platforms: [Windows 10 / 11（x64）, macOS 15 以降（Apple シリコン）]
image: /images/unisonpilot/og.png
screenshotNote: 開発版 v0.0.2 の画面です。模擬機器と例示用 IP アドレスを使用しています。
screenshots:
  - src: /images/unisonpilot/01_approval-before-run.webp
    alt: "実行前の承認の画面。4台のスイッチへ送るコマンドが、「変更」「参照」の印つきで並んでいる。下には、先行機1台で確かめてから残り3台へ進む実行の順序と、機器ごとの SSH ホストキー、「承認する」「却下する」のボタンがある。"
    caption: 対象機器とコマンドの承認
    width: 1600
    height: 1462
  - src: /images/unisonpilot/02_job-results.webp
    alt: "実行結果の画面。ジョブの一覧に2件が「完了・全機器 OK」と出ている。選んだジョブについて、機器ごとの状態とログを開くボタンが表になっている。"
    caption: 機器ごとの実行結果
    width: 1600
    height: 1112
  - src: /images/unisonpilot/03_run-monitor.webp
    alt: "実行モニター。4台のスイッチが並び、それぞれに「送信済み」と、設定を確かめるコマンドの出力の末尾が表示されている。"
    caption: 実行モニター
    width: 1600
    height: 1112
  - src: /images/unisonpilot/04_recipe-editor.webp
    alt: "レシピを作る画面。左に工程の流れ（設定を変える工程と、確かめる工程）、右に選んだ工程のコマンドの欄があり、貼り付けたコマンドが並んでいる。"
    caption: レシピエディター
    width: 1600
    height: 1075
  - src: /images/unisonpilot/05_log-viewer.webp
    alt: "ログの画面。左に機器の一覧とコマンドの区間、真ん中に機器のログの本文、右に AI アシスタントの欄がある。"
    caption: 機器別の実行ログ
    width: 1600
    height: 983
  - src: /images/unisonpilot/06_select-recipe-and-devices.webp
    alt: "レシピを実行する画面。左のフォルダごとの機器の一覧から4台を選び、右に実行するレシピ・対象の機器・このジョブに効く設定が表示されている。"
    caption: レシピと機器の選択
    width: 1600
    height: 1220
features:
  - title: コマンド送信前の承認
    text: 対象機器、展開後のコマンド、実行順、SSH ホストキーを確認できます。変更コマンドと危険コマンドはラベルで表示します。
  - title: 先行機から段階実行
    text: 機器をグループに分け、先行機の実行結果を確認してから、残りに進むか停止するかを選びます。
  - title: 順次・並列実行
    text: SSH・Telnet・USB シリアルで接続し、並列数を指定できます。踏み台とコンソールサーバーも経由できます。
  - title: コマンドからレシピを作成
    text: コマンドを貼り付けてレシピ化。リビジョンを保存し、変更点を diff で確認できます。レシピを保存せずに実行することもできます。
  - title: 機器別ログと整合性検証
    text: 機器ごとにテキストログを保存し、コマンド区間で参照できます。保存したログの整合性を検証できます。
  - title: 任意の AI ログ解析
    text: ログは送信内容を確認して承認したときに AI へ送信します。機密情報はマスキングし、回答は実行結果の OK・NG と区別します。
steps:
  - CSV または GUI で機器を台帳に登録し、フォルダーに分けます。
  - コマンドを貼り付けてレシピを作成し、対象機器を選択します。
  - 承認画面で送信するコマンドと実行順を確認します。完了後は「実行結果」で機器別の結果とログを確認します。
safety:
  - 承認は GUI または人が端末で確認コードを入力する CLI から行います。承認は展開後のコマンドや対象のハッシュに紐づき、内容が変わると再承認が必要です。
  - 承認モードは手動（既定）・半自動・自動です。危険コマンドは全モードで承認が必要です。未登録の SSH ホストキーも承認画面で確認します。
  - AI にはコマンドの実行権限や承認権限を付与しません。半自動・自動の読み取り判定に AI を使う場合は、機種とコマンド 1 行を送ります。ログ解析では送信対象を確認し、機密情報をマスキングしてから送信します。
  - クラウド AI への送信可否と、IP アドレス・ホスト名・シリアル番号のマスキングをフォルダーごとに設定できます。
  - 認証情報は OS の資格情報ストアに保存します。機器台帳・レシピ・実行ログはローカルに置き、コマンドと承認の記録を監査ログに残します。
  - 通信先は接続する機器と設定した AI の宛先です。常駐プロセスや待ち受けポートはありません。
startup:
  - title: macOS の配置と Gatekeeper
    text: UnisonPilot.app は /Applications に移します。初めて開くときに「開いていません」と表示されたら「完了」を押し、システム設定の「プライバシーとセキュリティ」の下の方にある「このまま開く」を選びます。「ゴミ箱に入れる」は押しません。
  - title: macOS のキーチェーン
    text: 署名なしのビルドを入れ替えると、キーチェーンのアクセス許可を求められます。
  - title: Windows の ZIP と SmartScreen
    text: ZIP のプロパティで「許可する」を選んでから、ローカルの書き込み可能なフォルダーに展開します。SmartScreen が出た場合は「詳細情報」→「実行」を選びます。
faq:
  - question: AI が機器にコマンドを送信しますか？
    answer: コマンドの送信はレシピの実行側が行います。AI はログ解析や読み取り判定に使われ、機器へのコマンド送信や承認はできません。
  - question: Ansible や Python の知識は必要ですか？
    answer: どちらも不要です。普段使うコマンドを貼り付けてレシピを作成します。
  - question: AI を使わずに実行できますか？
    answer: 実行できます。レシピの実行や実行ログの確認は AI なしで使えます。
  - question: パスワードはどこに保存されますか？
    answer: macOS キーチェーン、または Windows 資格情報マネージャーです。AI に送信するログやほかのアプリに渡すログのコピーでは機密値をマスキングします。
  - question: 外部接続できないネットワークでも使えますか？
    answer: 機器への接続にインターネットは不要です。AI 解析には PartsPilot のローカル LLM を選べます。Windows は WebView2 Runtime が必要です。
related:
  - id: driftpilot
    text: 実行ログを、DriftPilot に渡すことを前提としたフォルダー構成で保存します。
  - id: commandpilot
    text: 機器台帳の CSV を CommandPilot の機器一覧に取り込めます。
  - id: partspilot
    text: ファームウェア配布は PartsPilot の TFTP／FTP を利用します。ログ解析にはローカル LLM も指定できます。
---

| 項目 | 対応 |
| --- | --- |
| 機器プロファイル | Cisco IOS 系、富士通 Si-R のプロンプト・確認・エラーパターンを同梱 |
| 接続方式 | SSH、Telnet、USB シリアル。踏み台・コンソールサーバー経由に対応 |
| Windows | Windows 10 / 11（x64）。GUI は WebView2 Runtime が必要 |
| macOS | macOS 15 以降（Apple シリコン） |
| AI 接続先（任意） | Anthropic API、OpenAI 互換 API、Claude Code・Codex CLI、PartsPilot のローカル LLM |

ほかの機器にもコマンドを送信できます。機種別の対応表は未確認です。利用には対象機器へのネットワーク到達性またはシリアルケーブルと、機器の認証情報が必要です。
