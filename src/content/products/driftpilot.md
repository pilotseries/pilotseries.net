---
name: DriftPilot
role: config の比較
tagline: 12 社のネットワーク機器に対応する config 比較（diff）
headline: [並び順に​影響されない, config 比較。]
summary: ACL・インターフェース・経路・BGP の単位で比較。行の並べ替えは差分に出ません。AI 解析は任意で、機密情報をマスキングし、送信内容を承認してから実行します。
status: released
order: 1
repo: yusaku-umemoto/DriftPilot
assets:
  - os: windows
    label: Windows 10 / 11（x64）
    pattern: 'windows-x64\.zip$'
  - os: macos
    label: macOS（Apple シリコン）
    pattern: 'macos-arm64\.dmg$'
platforms: [Windows 10 / 11（x64）, macOS（Apple シリコン）]
image: /images/driftpilot/og.png
screenshotNote: 画面は v0.2.3 のものです。架空の config と例示用 IP アドレスを使用しています。
screenshots:
  - src: /images/driftpilot/02_compare_result.webp
    alt: "2 つの Cisco の config を比べた結果。新しく足したインターフェースの行が色付きで出ている"
    caption: Cisco config の比較結果
    width: 1600
    height: 901
  - src: /images/driftpilot/01_ai_confirm_masked.webp
    alt: "AI に送る前の確認の窓。指示の欄と、秘密が <secret:1> などに置き換わった差分の欄が出ていて、「送信する」か「送信しない」を選ぶ"
    caption: マスキング済みペイロードの送信確認
    width: 1600
    height: 950
  - src: /images/driftpilot/03_multi_command_log.webp
    alt: "複数のコマンドが入ったログを比べた画面。左にコマンドの組と差分の数、中央に全コマンドの比較結果、右に AI 解析の欄"
    caption: 複数コマンドを含むログの比較
    width: 1600
    height: 950
  - src: /images/driftpilot/04_batch_compare.webp
    alt: "フォルダーごとの一括比較。Si-R・Cisco・FortiGate の 3 組を機種を自動で見分けて比べ、組ごとの差分の数を一覧にしている"
    caption: フォルダー単位の一括比較
    width: 1600
    height: 704
features:
  - title: 並び順に影響されない比較
    text: インターフェース・経路・ACL・BGP 単位で比較します。行の並べ替えだけなら差分に出ません。パースできない行は行単位の比較に残ります。
  - title: マスキングして AI 解析
    text: パスワード・鍵・SNMP community を <secret:N> に置換。送信ペイロードの全体を確認し、承認してから AI に送信します。
  - title: 複数の show コマンドを含むログ
    text: Tera Term などのログをプロンプトから機器・コマンド単位に分割。config と show 出力をまとめて比較し、差分の有無を一覧で確認できます。
  - title: フォルダー単位の一括比較
    text: 変更前と変更後のファイルを、ファイル名や hostname でペアリング。ペアごとに機種を自動判定して比較します。
  - title: show 出力のテーブル比較
    text: 機種（cisco_ios など）を選ぶと、同梱の ntc-templates で show 出力を表に読み、インターフェースや経路の行ごとに変わった列だけを出します。表に出ない行が変わったときは、行単位の比較も出します。機種が「自動」のときと、テンプレートがないときは行単位で比較します。
  - title: 結果の保存・エクスポート
    text: JSON で保存した結果を再度開けます。HTML・CSV にもエクスポートできます。
steps:
  - OS に合う配布物を開きます。Windows は ZIP のブロックを解除してから展開し、macOS はアプリを「アプリケーション」に移します。
  - 変更前・変更後の running-config などの config やログをドラッグ＆ドロップするか、「参照…」で選択します。比較は自動で始まります。
  - 差分を確認します。AI 解析を使う場合は「AI で解析」を選び、送信内容を確認して「送信する」を押します。
safety:
  - AI 解析と更新チェックを利用しなければ、アプリは外部と通信しません。更新チェックの宛先は GitHub Releases で、既定ではユーザーが操作したときだけ実行します。
  - AI の宛先は設定した API または CLI です。既定は差分のみで、「差分＋全文を送る」を選択したときは config 全文も送ります。どちらも毎回、送信前に内容全体を表示します。
  - 同じ機密値は同じ <secret:N> に置換します。安全にマスキングできない行は送信対象から外れます。マスキングパターンは driftpilot mask-patterns で確認できます。
  - API キーは Windows 資格情報マネージャーまたは macOS キーチェーンに保存します。結果を保存した JSON には元の値が入るため、元の config と同じ扱いにしてください。
startup:
  - title: 公開版について
    text: 現在の配布は試用版です。画面や出力形式は変更されることがあります。
  - title: Windows の ZIP と SmartScreen
    text: ZIP を右クリックし、「プロパティ」→「許可する」にチェックを入れてから展開します。SmartScreen が出たら「詳細情報」→「実行」を選びます。
  - title: macOS の Gatekeeper
    text: アプリを「アプリケーション」に移します。開発元を確認できない場合は、「システム設定」→「プライバシーとセキュリティ」→「このまま開く」を選びます。
  - title: 更新後のキーチェーン確認
    text: DriftPilot の更新後、起動ごとにキーチェーンの確認が出る場合は、設定で API キーを入力し直して保存します。
faq:
  - question: AI を使わずに比較できますか？
    answer: 比較はローカルで完結します。AI 解析と更新チェックを使わなければ外部通信はありません。
  - question: パスワードは AI に送られますか？
    answer: パスワードなどは <secret:N> に置換し、安全にマスキングできない行は送信対象から外します。送信内容の全体を表示し、承認を受けてから送信します。
  - question: 設定単位の比較に未対応の機器も比較できますか？
    answer: 行単位の比較は機器を問わず使えます。設定単位の比較は掲載の 12 社に対応します。
  - question: どの AI が使えますか？
    answer: OpenAI 互換 API、Anthropic API、ローカルの AI CLI に対応します。API を使う場合は利用者の API キーを設定します。
  - question: 利用料金はかかりますか？
    answer: DriftPilot は Apache-2.0 で無償公開しています。AI API の料金は利用するサービスの条件に従います。
related:
  - id: unisonpilot
    text: 実行ログは DriftPilot に渡せるフォルダー構成です。
  - id: partspilot
    text: PartsPilot の CLI 経由で音声入力を利用できます。
---

### 設定単位の比較に対応する 12 社

機種は config の内容から自動判定します。手動で選択することもできます。

| ベンダー | 設定単位で比較する対象 |
| --- | --- |
| Cisco | IOS / IOS-XE / NX-OS、IOS-XR、ASA |
| Arista | EOS（SD-WAN ブロックを含む） |
| Huawei | VRP |
| Allied Telesis | AW+ |
| HPE Aruba | AOS-Switch（旧 ProCurve） |
| Fortinet | FortiGate / FortiOS |
| 富士通 | Si-R |
| ヤマハ | RTX |
| Juniper | Junos（`show configuration`・`display set`） |
| Palo Alto Networks | PAN-OS（XML・set・brace） |
| Check Point | Gaia |
| F5 | BIG-IP（`tmsh list`・`bigip.conf`） |

設定単位で読める範囲は機種によって異なります。重点対応は Cisco Catalyst（IOS-XE）・FortiGate・Si-R です。パースできない行も行単位の比較に残ります。

- PAN-OS は汎用の構造で比較します。インターフェース・経路などの共通項目へのマッピングは未対応です。
- 富士通 SR-S、NEC IX は未対応です。Aruba AOS-CX は Cisco 系パーサーで処理します。

### show コマンドとテキスト

`show ip interface brief`、`show ip route`、`show ip arp`、`show lldp neighbors`、`show interfaces status` など、テンプレートがある show 出力は、機種を選ぶとテーブルとして比較できます（Cisco IOS・NX-OS・IOS-XR・ASA、Arista、Juniper、FortiGate、Si-R など）。IOS-XE には `cisco_ios` を選びます。1 つの出力を比べるときは「show のコマンド」も入れます。複数のコマンドを含むログは、プロンプトの行からコマンドを読みます。機種が「自動」のままだと、show 出力は行単位で比較します。行単位の diff は任意の config・show 出力・テキストに使えます。

### 対応 OS

- **Windows 10 / 11（x64）**。Windows 10 では WebView2 Runtime が必要な場合があります。
- **macOS（Apple シリコン）**。Intel Mac 向けの配布はありません。

配布版は Python のインストール不要です。AI 解析を使う場合は利用者の API キーまたは AI CLI が必要です。
