---
name: CommandPilot
role: 機器の調査
tagline: SSH・Telnet・シリアル端末と AI による読み取り調査
headline: [機器を調べる。, 端末の中で。]
summary: SSH・Telnet・シリアルでネットワーク機器やサーバーに接続。Linux・Cisco IOS の読み取り調査を AI に依頼し、コマンドと結果を端末で追えます。
status: coming-soon
order: 2
platforms: [Windows, macOS]
image: /images/commandpilot/og.png
screenshotNote: 開発版 v0.1.0 の画面です。練習用のコンテナと例示用 IP アドレスを使用しています。
screenshots:
  - src: /images/commandpilot/01_ai_investigation.webp
    alt: "左に機器台帳、中央に端末、右に AI の欄。AI が Linux サーバー web01 で読み取りコマンド（hostname・df -h・free -m など）を 1 つずつ実行し、結果からメモリの空きをまとめたレポートと根拠を出している"
    caption: AI による読み取り調査とレポート
    width: 1600
    height: 929
  - src: /images/commandpilot/02_folder_settings.webp
    alt: "フォルダの設定（AI・承認）。フォルダごとに、使ってよい LLM プロファイルと、承認必須にするコマンドの種類（分類不明・外部への送信・接続が切れるおそれ・危険）を決める画面"
    caption: フォルダごとの LLM と承認の設定
    width: 1600
    height: 929
  - src: /images/commandpilot/03_approval.webp
    alt: "AI が外部へ通信するコマンド（curl）を出したため、送信前に停止して承認を待っている画面。送信する文字列・分類・承認が必要な理由を表示し、承認か拒否を選ぶ"
    caption: 外部通信コマンドの送信前承認
    width: 1600
    height: 929
  - src: /images/commandpilot/04_safety_confirm.webp
    alt: "安全性を下げる変更の確認。機器を別のフォルダへ移すと、AI に送ってよい範囲が「許可しない」から「すべてのプロファイル」に広がることを、項目ごとに変更前と変更後で示して確認する画面"
    caption: 安全性を下げる変更の差分確認
    width: 1600
    height: 929
features:
  - title: SSH・Telnet・シリアル端末
    text: 端末から直接コマンドを実行します。SSH は最大 5 段の踏み台に対応します。
  - title: 機器台帳と自動ログイン
    text: 機器をフォルダーで管理し、TSV や Excel から取り込めます。認証情報と、よく使うコマンドを登録できます。
  - title: AI による読み取り調査
    text: 「AI に頼む」から、Linux・Cisco IOS の読み取り調査を依頼できます。コマンドの送信はフォルダーの承認モードに従います。
  - title: 保存ログの調査
    text: 機器への接続なしで、保存した端末ログを AI で調査できます。
  - title: 端末ログと監査ログ
    text: 行頭に時刻を付けた端末ログ、AI の作業記録、監査ログを保存できます。
  - title: 設定のエクスポート
    text: 機器台帳・認証情報・登録コマンドなどを .cpconf で移行できます。既定ではパスフレーズを使い AES-256-GCM で暗号化します。
steps:
  - ZIP を展開して起動します。機器を台帳に登録し、SSH・Telnet・シリアルで接続します。
  - AI を使う場合は「AI」タブで LLM プロファイルを登録し、機器フォルダーの「AI・承認」で利用するプロファイルを許可します。
  - 接続先のタブにある「AI に頼む」に調査内容を入力します。承認が必要なコマンドは、送信前に内容を確認します。
safety:
  - AI は全フォルダーで既定オフです。通信先は接続した機器と、利用者が登録・許可した LLM の接続先です。送信済みのペイロードを画面で確認できます。
  - パスワード・鍵・SNMP community・トークンをマスキングします。IP アドレス・ホスト名・パスはペイロードに残ります。パスワード入力中の画面は AI に渡しません。
  - 承認モードは手動・半自動（既定）・自動です。半自動では読み取り以外のコマンドに承認が必要です。自動では変更と分類されたコマンドも、承認なしで送信されます。
  - パスワードと API キーは OS の資格情報ストアに保存します。未知の SSH ホストキーはユーザーが受け入れ、登録済みのキーと不一致なら接続を拒否します。
  - 承認モードを下げるときや AI の対象範囲を広げるときはユーザーが変更内容を確認し、操作を監査ログに記録します。
startup:
  - title: macOS の Gatekeeper
    text: CommandPilot.app を /Applications または ~/Applications に移します。Gatekeeper が表示された場合は右クリックして「開く」か、システム設定の「プライバシーとセキュリティ」から「このまま開く」を選びます。
  - title: macOS の権限
    text: 認証情報の取得時にキーチェーンの確認が出ます。音声入力を使う場合はマイクの許可が必要です。
  - title: Windows の SmartScreen と WebView2
    text: SmartScreen が出たら「詳細情報」→「実行」を選びます。画面の起動には WebView2 Runtime が必要です。
faq:
  - question: AI が機器の設定を変更することはありますか？
    answer: AI には読み取りコマンドを提案させる設計です。既定の半自動では読み取り以外に承認が必要です。自動モードでは、変更と分類されたコマンドも承認なしで送信されます。
  - question: パスワードや config は LLM の接続先へ送信されますか？
    answer: AI は既定でオフです。有効化した場合もパスワード・鍵・SNMP community などをマスキングし、送信済みの内容を確認できます。ローカルの LLM サーバーを使う場合、ペイロードは外部へ送信しません。
  - question: AI を使わずに端末として利用できますか？
    answer: 利用できます。LLM プロファイルを登録しなくても、SSH・Telnet・シリアル端末として使えます。
  - question: どの LLM が使えますか？
    answer: OpenAI 互換（Chat Completions・Responses）、Anthropic Messages、独自 HTTP（JSON）、Claude Code・Codex の CLI に対応します。ローカルの OpenAI 互換サーバーも指定できます。
  - question: Linux で動きますか？
    answer: 配布対象は Windows と macOS です。Linux は AI の調査対象に含まれます。
related:
  - id: unisonpilot
    text: UnisonPilot のジョブで NG になった機器のログを受け取り、調査できます。
  - id: partspilot
    text: 「AI に頼む」の音声入力は PartsPilot の CLI を呼び出します。
---

| 項目 | 対応 |
| --- | --- |
| 接続方式 | SSH（踏み台最大 5 段）、Telnet、シリアル |
| AI の調査対象 | Linux、Cisco IOS |
| AI の機器間ホップ | 機器台帳に登録した別の機器への 1 段 |
| Windows | WebView2 Runtime が必要。Windows 11 には同梱 |
| macOS | Apple シリコンで動作確認済み。Intel Mac は未確認 |
| AI 接続先 | OpenAI 互換 API、Anthropic Messages、独自 HTTP（JSON）、Claude Code・Codex CLI |

配布版は Python のインストール不要です。Windows の物理 COM ポートでの接続は未確認です。
