---
name: GraphPilot
role: 構成図の作成
tagline: ネットワーク構成図・ラック搭載図と台帳を 1 つのデータで作る作図ソフト
headline: [構成図を描く。, AI も読める。]
summary: ネットワーク構成図やラック搭載図を手早く作るソフトです。図と機器一覧が 1 つのデータでつながります。構成図の配置とつながりをテキストで出力できるため、AI が画像認識に頼らずに構成を理解できます。
status: development
order: 5
platforms: [Windows, macOS]
screenshotNote: 開発中の画面です。架空の機器名と例示用 IP アドレスを使っています。図で lab-sw02 を選ぶと、下の台帳でも同じ行が選ばれます。
screenshots:
  - src: /images/graphpilot/01_diagram_and_ledger.webp
    alt: "GraphPilot の画面。左に部品パレット、中央に物理構成図、下に台帳の表。図で選んだ lab-sw02 が、表でも同じ行として選ばれている"
    caption: 物理構成図と台帳の連動
    width: 1600
    height: 936
features:
  - title: コーディングエージェントで操作
    text: Claude Code や Codex などのコーディングエージェントから、CLI や MCP で図面をそのまま操作できます。画面でできることは、ほぼすべて CLI でも実行できます。人が操作したときと同じ決まり（ポートの二重使用やラックの重なりを防ぐなど）で確かめるので、作図をエージェントに任せられます。
  - title: 作図と編集
    text: ラック搭載図、フロア図を下敷きにした端末配置図、物理・論理構成図を作れます。スタック、グループ枠、束ね配線、配線経路の編集に対応します。自動配置は同じ入力なら何度でも同じ結果になり、線は図形の上を通りません。
  - title: Excel のような台帳
    text: 列幅ドラッグ、並べ替え、貼り付け、計算式が使えます。結線表と From-To の交差表があり、図形と表の行は選ぶと連動します。整合性チェックで、未配置の機器や表と図の食い違いを一覧にします。
  - title: AI チャット
    text: 質問・作図・修正をAIアシスタント欄から頼めます。文章や添付資料（PDF・Excel・Word・Visio・画像など）から構成図を別ページに作り、手書きの構成図の写真も清書します。変更はプレビューで確かめて反映し、1 回の取り消しで戻せます。
  - title: 書き出しと取り込み
    text: PDF・SVG・PNG・Excel・PowerPoint・Visio へ書き出せます。ケーブル両端ラベルや開通試験表などの帳票も出せます。Excel の台帳・結線表・図形と、NetBox の機器定義を取り込めます。
steps:
  - 部品パレットから機器を置き、機器のそばの操作でつなぎます。ポートは空欄のままでもかまいません。
  - 下の台帳と接続表で、ホスト名・IP アドレス・ポート・VLAN を入力します。表で直した値は図にも反映されます。
  - AI を使う場合は「AI プロファイル…」で接続先を登録し、AI アシスタント欄に依頼を入力します。作図や修正は、プレビューで確かめてから反映します。
  - 「取込・出力」から PDF・Excel・Visio などに書き出します。
safety:
  - AI には図の画像を見せません。機器名、置いた場所、どのポートとどのポートをつないだか、といった図面に保存された値をそのまま渡します。画像から読み取らないので、見間違いが起きません。
  - 外部の AI に送る前に、送り先と送る内容を毎回表示します。機密になりそうな値は伏せ字にでき、外部の AI へ送るときは伏せ字が既定です。
  - AI による作図や修正は、プレビューで確かめてから反映します。反映した変更は、1 回の取り消しで元に戻せます。
  - 添付した資料は図面に保存しません。
startup:
  - title: macOS の Gatekeeper
    text: GraphPilot.app を /Applications に移します。初めて開くときに「開いていません」と表示されたら「完了」を押し、システム設定の「プライバシーとセキュリティ」の下の方にある「このまま開く」を選びます。「ゴミ箱に入れる」は押しません。
  - title: Windows の SmartScreen と WebView2
    text: SmartScreen が出た場合は「詳細情報」→「実行」を選びます。画面の表示には WebView2 Runtime が必要です。
faq:
  - question: ほかの作図ツールと何が違いますか？
    answer: 一般的な作図ツールは図形の見た目が中心で、AI には画像でしか伝わりません。GraphPilot は図と台帳を 1 つのデータで持ち、機器の配置とポートどうしのつながりをテキストで AI に渡せます。
  - question: AI を使わずに作図できますか？
    answer: 作図できます。作図、台帳、書き出しは AI なしで使えます。
  - question: Excel の機器台帳を使えますか？
    answer: Excel の台帳・結線表・図形を取り込めます。台帳の表に貼り付けることもできます。
  - question: 外部接続できないネットワークでも使えますか？
    answer: 作図にインターネットは不要です。AI には、PC 内で動くローカル LLM も選べます。
  - question: Mac と Windows で同じ図面を開くと、配置は変わりますか？
    answer: 変わりません。同じ図面なら、Mac でも Windows でも同じ配置になります。
related:
  - id: partspilot
    text: AI チャットから、PartsPilot の案件資料検索を使えます。
  - id: unisonpilot
    text: UnisonPilot が集めた LLDP・CDP の出力から、構成図を作る連携を予定しています。
---

| 項目 | 対応 |
| --- | --- |
| 図の種類 | ネットワーク物理・論理構成図、ラック搭載図、端末配置図 |
| 書き出し | PDF、SVG、PNG、Excel、PowerPoint、Visio、現場向けの帳票 |
| 取り込み | Excel（台帳・結線表・図形）、NetBox の機器定義、手書きの構成図の写真 |
| 保存形式 | .gpilot（SQLite の 1 ファイル） |
| 外部からの操作 | graphpilot-cli、MCP サーバー |
| AI 接続先（任意） | Anthropic API、OpenAI 互換 API、Claude Code・Codex CLI、ローカル LLM |
| Windows | GUI は WebView2 Runtime が必要 |
| macOS | Apple シリコン |
