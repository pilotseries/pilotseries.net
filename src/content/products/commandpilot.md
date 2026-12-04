---
name: CommandPilot
role: 機器の調査
tagline: SSH・Telnet・シリアル端末と AI による読み取り調査
headline: [機器を調べる。, 端末の中で。]
summary: SSH・Telnet・シリアルでネットワーク機器やサーバーに接続。Linux・Cisco IOS の読み取り調査を AI に依頼し、コマンドと結果を端末で追えます。
status: released
order: 2
repo: yusaku-umemoto/CommandPilot
assets:
  - os: windows
    label: Windows（x64）
    pattern: 'windows-x64\.zip$'
  - os: macos
    label: macOS（Apple シリコン）
    pattern: 'macos-arm64\.dmg$'
platforms: [Windows（x64）, macOS（Apple シリコン）]
image: /images/commandpilot/og.png
screenshotNote: 画面は v0.1.0 のものです。練習用のコンテナと例示用 IP アドレスを使い、Claude Haiku に実際に調査させています。
screenshots:
  - src: /images/commandpilot/01_ai_investigation.webp
    alt: "左に機器一覧、中央に端末、右に AI アシスタントの欄。AI が web01 で du・find・ls などの読み取りコマンドを打ち、/var/log の使用率が高い原因は debug.log だと答えている"
    caption: AI による読み取り調査
    width: 1600
    height: 965
  - src: /images/commandpilot/02_report.webp
    alt: "詳しいレポートの画面。結論、完了条件の達成状況、確かめた項目と根拠の手順、未解明の点、推奨する次の対応が並んでいる"
    caption: 結論と根拠のレポート
    width: 1600
    height: 965
  - src: /images/commandpilot/03_approval.webp
    alt: "AI が外部へ通信するコマンド（curl）を出したため、送信前に停止して承認を待っている画面。コマンド・分類・承認が必要な理由を表示し、承認か拒否を選ぶ"
    caption: 外部通信コマンドの送信前承認
    width: 1600
    height: 965
  - src: /images/commandpilot/04_folder_settings.webp
    alt: "フォルダの設定（AI・承認）。フォルダごとに、AI が使用できる LLM プロファイルと、承認必須にするコマンドの種類（分類不明・外部への送信・接続が切れるおそれなど）を決める画面"
    caption: フォルダごとの LLM と承認の設定
    width: 1600
    height: 965
  - src: /images/commandpilot/05_safety_confirm.webp
    alt: "安全性を下げる変更の確認。機器を別のフォルダへ移すと、使用を許可する LLM プロファイルが「許可しない」から「すべてのプロファイル」に変わることを、項目ごとに現在の値と移動後の値で示している"
    caption: 安全性を下げる変更の差分確認
    width: 1600
    height: 965
features:
  - title: SSH・Telnet・シリアル端末
    text: 端末から直接コマンドを実行します。SSH は最大 5 段の踏み台に対応します。
  - title: 機器一覧と自動ログイン
    text: 機器をフォルダーで管理し、CSV・TSV・Excel から取り込めます。認証情報と、よく使うコマンドを登録できます。
  - title: AI による読み取り調査
    text: 端末の横の「AI アシスタント」に、Linux・Cisco IOS の調査を依頼できます。コマンドと出力は端末に表示され、結論・達成状況・根拠がレポートにまとまります。
  - title: 資料の添付
    text: PDF・Word・Excel・PowerPoint・Visio・テキスト・画像を依頼に添えられます。送信する中身は、送る前に確認します。
  - title: 保存ログの調査
    text: 機器への接続なしで、保存した端末ログを AI で調査できます。
  - title: 端末ログと監査ログ
    text: 行頭に時刻を付けた端末ログ、AI の作業記録、監査ログを保存できます。
  - title: 設定の書き出し
    text: 機器一覧・認証情報・登録コマンドなどを .cpconf で移行できます。既定ではパスフレーズを使い AES-256-GCM で暗号化します。
  - title: アプリ内アップデート
    text: 「更新を確認」で新しい版を調べ、署名を検証してから入れ替えます。起動時の確認は既定でオフです。
steps:
  - OS に合う配布物を開きます。Windows は ZIP のブロックを解除してから展開し、macOS は dmg を開いてアプリを「アプリケーション」に移します。機器を登録し、SSH・Telnet・シリアルで接続します。
  - AI を使う場合は、設定の「AI」タブで LLM プロファイルを登録し、機器一覧のフォルダーを右クリックして「フォルダの設定（AI・承認）」で利用するプロファイルを許可します。
  - 右上の「AI」を開いて、調べたいことを入力します。承認が必要なコマンドは、送信前に内容を確認します。
safety:
  - AI は全フォルダーで既定オフです。通信先は接続した機器と、利用者が登録・許可した LLM の接続先です。更新の確認を使ったときは GitHub にも接続し、版の番号だけを送ります。送信済みのペイロードを画面で確認できます。
  - パスワード・鍵・SNMP community・トークンをマスキングします。IP アドレス・ホスト名・パスはペイロードに残ります。パスワード入力中の画面は AI に渡しません。
  - 承認モードは手動・半自動（既定）・自動です。半自動では読み取り以外のコマンドに承認が必要です。自動では変更と分類されたコマンドも、承認なしで送信されます。
  - パスワードと API キーは OS の資格情報ストアに保存します。未知の SSH ホストキーはユーザーが受け入れ、登録済みのキーと不一致なら接続を拒否します。
  - 承認モードを下げるときや AI の対象範囲を広げるときはユーザーが変更内容を確認し、操作を監査ログに記録します。
startup:
  - title: macOS の Gatekeeper
    text: dmg を開き、CommandPilot.app を /Applications または ~/Applications に移します。初めて開くときに「“CommandPilot” は開いていません」と表示されたら「完了」を押し、システム設定の「プライバシーとセキュリティ」の下の方にある「このまま開く」を選びます。「ゴミ箱に入れる」は押しません。
  - title: macOS の権限
    text: 認証情報の取得時にキーチェーンの確認が出ます。音声入力を使う場合はマイクの許可が必要です。
  - title: Windows の ZIP・SmartScreen・WebView2
    text: ZIP を右クリックし、「プロパティ」→「許可する」にチェックを入れてから展開します。許可せずに展開すると起動しません。SmartScreen が出たら「詳細情報」→「実行」を選びます。画面の起動には WebView2 Runtime が必要です。
faq:
  - question: AI が機器の設定を変更することはありますか？
    answer: AI には読み取りコマンドを提案させる設計です。既定の半自動では読み取り以外に承認が必要です。自動モードでは、変更と分類されたコマンドも承認なしで送信されます。
  - question: パスワードや config は LLM の接続先へ送信されますか？
    answer: AI は既定でオフです。有効化した場合もパスワード・鍵・SNMP community などをマスキングし、送信済みの内容を確認できます。ローカルの LLM サーバーを使う場合、ペイロードは外部へ送信しません。
  - question: AI を使わずに端末として利用できますか？
    answer: 利用できます。LLM プロファイルを登録しなくても、SSH・Telnet・シリアル端末として使えます。
  - question: どの LLM が使えますか？
    answer: OpenAI 互換（Chat Completions・Responses）、Anthropic Messages、独自 HTTP（JSON）、Claude Code・Codex の CLI に対応します。ローカルの OpenAI 互換サーバーも指定できます。
  - question: 利用料金はかかりますか？
    answer: CommandPilot は Apache-2.0 で無償公開しています。AI API の料金は利用するサービスの条件に従います。
  - question: Linux で動きますか？
    answer: 配布対象は Windows と macOS です。Linux は AI の調査対象に含まれます。
related:
  - id: unisonpilot
    text: UnisonPilot の機器台帳の CSV を、機器一覧に取り込めます。
  - id: partspilot
    text: 依頼文の音声入力と、案件資料の検索に PartsPilot を利用できます。
---

| 項目 | 対応 |
| --- | --- |
| 接続方式 | SSH（踏み台最大 5 段）、Telnet、シリアル |
| AI の調査対象 | Linux、Cisco IOS / IOS-XE |
| AI の機器間ホップ | 機器一覧に登録した別の機器への 1 段 |
| Windows | Windows 11 で動作確認済み。WebView2 Runtime が必要（Windows 11 には同梱） |
| macOS | Apple シリコンで動作確認済み。Intel Mac 向けの配布はなし |
| 画面の言語 | 日本語 |
| AI 接続先 | OpenAI 互換 API、Anthropic Messages、独自 HTTP（JSON）、Claude Code・Codex CLI |

配布版は Python のインストール不要です。Windows の物理 COM ポートでの接続は未確認です。
