---
name: PartsPilot
role: ファイル配布と受け口
tagline: TFTP・SFTP のファイル配布と Syslog・DHCP の作業用サーバー
headline: [配布も受信も、, 作業端末から。]
summary: TFTP・FTP・HTTP・HTTPS・SFTP・SCP でファームウェアや config を配布。Syslog・SNTP・DHCP・RADIUS の受け口も同じアプリから起動します。
status: coming-soon
order: 4
platforms: [Windows, macOS]
image: /images/partspilot/og.png
screenshotNote: 画面は v0.1.50 のものです。ループバックと例示用 IP アドレスを使用しています。
screenshots:
  - src: /images/partspilot/01_tftp-transfer-log.webp
    alt: "PartsPilot の TFTP サーバーの画面。配るフォルダー・待ち受けの口・ポートの設定と、機器から取りに来たファイルの記録（受付・完了・大きさ）が並んでいる"
    caption: TFTP サーバーと転送ログ
    width: 1600
    height: 1050
  - src: /images/partspilot/02_launcher-tiles.webp
    alt: "PartsPilot を開いたときの一覧。TFTP・FTP・HTTP・HTTPS・SFTP・Syslog・SNTP・DHCP・ZTP・RADIUS・機器とやり取り・通知・配布の記録・サブネット計算・疎通確かめのタイルが並び、TFTP が起動中になっている"
    caption: サーバーとツールの一覧
    width: 1600
    height: 890
  - src: /images/partspilot/03_syslog-receiver.webp
    alt: "Syslog の受け口の画面。スイッチ・ファイアウォール・無線 AP から届いたログが、時刻・送信元・severity・ホスト名・本文の表で新しい順に出て、warning・err の行に色が付いている"
    caption: Syslog の受信ログ
    width: 1600
    height: 1050
  - src: /images/partspilot/04_device-copy-command.webp
    alt: "TFTP サーバーの起動中の画面。機器から取りに来るときの URL と、機種（Cisco IOS／IOS-XE）とファイルを選んで作った、機器に貼るコピーのコマンドが出ている"
    caption: 機器用 copy コマンドの生成
    width: 1600
    height: 1050
  - src: /images/partspilot/05_subnet-calculator.webp
    alt: "サブネット計算の画面。192.0.2.77/26 から、網のアドレス・マスク・ワイルドカード・ブロードキャスト・ホストの範囲・2進の表記を出し、/28 に分けた表も出ている"
    caption: IPv4 サブネット計算
    width: 1600
    height: 1050
features:
  - title: ファームウェア・config の配布
    text: 指定フォルダーを TFTP・FTP・HTTP・HTTPS・SFTP・SCP で配布します。機器側で使う URL を表示します。
  - title: 機器からの config 取得・ファイル転送
    text: 機器がサーバーになる場合は、指定した機器へ FTP・SFTP・SCP・TFTP で接続し、config を取得したりファームウェアを送信したりできます。
  - title: Syslog・SNTP・RADIUS
    text: Syslog は送信元別に保存。SNTP は PC の時刻を応答します。RADIUS は機器の認証や MAB・802.1X の試験用です。
  - title: DHCP と ZTP
    text: DHCP で IP アドレスと配布先を通知します。CSV とテンプレートから機器別 config を生成し、ファイル配布と組み合わせて ZTP を実行できます。
  - title: サブネット計算と copy コマンド
    text: IPv4 のネットワーク範囲やワイルドカードを計算します。機種別テンプレートから copy コマンドを生成できます。いずれも外部通信はありません。
  - title: 疎通確認と診断
    text: 機器から PC への疎通、待ち受けポート、NIC、ファイアウォールや拒否要求を確認します。OS の設定を変更せず、結果と次の操作を案内します。
steps:
  - macOS は .app を「アプリケーション」へ移します。Windows は ZIP を書き込み可能なローカルフォルダーに展開します。
  - 一覧で TFTP などを選択し、配布先フォルダー・待ち受け NIC・ポートを設定します。
  - サーバーを起動し、表示された URL を機器のコマンドに利用します。作業後は停止するか、ウィンドウを閉じます。
safety:
  - サーバーは手動起動です。ウィンドウを閉じると停止します。配布フォルダーは読み取り専用で、範囲外を指すシンボリックリンクや隠しファイルの要求を拒否します。
  - 受信は既定オフです。有効化した場合は配布フォルダーとは別の場所に保存し、既存ファイルの上書きや削除を受け付けません。
  - DHCP は既定オフで、NIC・サーバー IP・配布範囲の指定が必要です。既存の DHCP サーバーを検出した場合は起動しません。
  - 機器に接続するのは指定された宛先だけです。通知は登録して有効化した宛先にのみ送信します。DHCP 起動時の既存サーバー検出はローカル LAN で行います。
  - FTP・SFTP のパスワードや RADIUS の共有シークレットは、セッション中だけ保持するか OS の資格情報ストアに保存します。
startup:
  - title: macOS の Gatekeeper
    text: アプリを「アプリケーション」に移します。初めて開くときに「開いていません」と表示されたら「完了」を押し、システム設定の「プライバシーとセキュリティ」の下の方にある「このまま開く」を選びます。「ゴミ箱に入れる」は押しません。
  - title: Windows の SmartScreen と配置先
    text: SmartScreen が出たら「詳細情報」→「実行」を選びます。アプリのフォルダーはユーザーが書き込める場所に配置します。
  - title: ファイアウォールと待ち受けポート
    text: 待ち受けに使うポートは OS のファイアウォールで許可します。OS が低番ポートの権限を要求する場合は、1024 以上のポートを設定するか、権限のあるユーザーで起動します。
faq:
  - question: Python をインストールする必要はありますか？
    answer: 配布物には同梱されます。別途インストールする必要はありません。
  - question: HTTP で暗号化して配布できますか？
    answer: 暗号化には HTTPS または SFTP・SCP を使います。HTTPS の自己署名証明書は機器側で信頼する必要があります。
  - question: 機器から PC へ config を転送できますか？
    answer: TFTP・FTP・SFTP・SCP で受信を有効化すると転送できます。配布フォルダーとは別のフォルダーに保存し、同名ファイルはタイムスタンプを付けて保存します。HTTP・HTTPS は受信の対象外です。
  - question: 顧客の LAN で DHCP を起動できますか？
    answer: 既存の DHCP サーバーがないことを確認して使います。既存サーバーが見つかった場合や、NIC の IP アドレスが DHCP で割り当てられている場合は起動しません。基本は試験用の NIC で使います。
  - question: copy コマンドのテンプレートは実機確認済みですか？
    answer: 同梱のテンプレートは実機未確認です。GUI と CLI に「未確認」と表示します。
related:
  - id: driftpilot
    text: DriftPilot の音声入力は PartsPilot の CLI を経由します。
  - id: commandpilot
    text: CommandPilot の「AI アシスタント」から、音声入力と案件資料の検索が呼び出されます。
  - id: unisonpilot
    text: UnisonPilot のファームウェア配布は PartsPilot の TFTP／FTP を使用します。
---

IPv4 に対応します。CLI も配布物に含まれ、GUI と同じ設定ファイルを使います。

| 機能 | 既定ポート・対応 |
| --- | --- |
| TFTP | UDP 69 |
| FTP | TCP 21。パッシブデータ転送は TCP 50000–50010 |
| HTTP・HTTPS | TCP 8080、TCP 8443（TLS 1.2 以上） |
| SFTP・SCP | TCP 2222。パスワード・公開鍵認証 |
| Syslog | UDP 514 |
| SNTP | UDP 123 |
| RADIUS | UDP 1812・1813。PAP・CHAP・MSCHAPv2、PEAP・EAP-TLS・EAP-MD5、MAB |
| DHCP | UDP 67・68。オプション 66・67・150・43 など。DHCP リレーに対応 |
| 機器側への接続 | FTP・FTPS・SFTP・SCP・TFTP |

対応 OS は Windows と macOS です。Windows 10 で WebView2 Runtime が見つからない場合は Evergreen 版をインストールします。Windows の実機動作は未確認の機能があります。
