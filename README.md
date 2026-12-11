# pilotseries.net

Pilot シリーズの公式サイトです。Astro の静的サイトを GitHub Pages で公開しています。

## 手元で見る

```bash
npm install
npm run dev
```

http://localhost:4321 で開きます。

## 書く場所

| 何を | どこに |
|---|---|
| 製品のページ | `src/content/products/<製品>.md`（先頭の項目が型。本文は製品ページの下に出る） |
| ブログの記事 | `src/content/blog/<日付>-<名前>.md`（`draft: true` で非公開。`product:` を書くと製品ページに並ぶ） |
| 画像 | `public/images/<製品>/` |

## ダウンロードのボタン

ビルドのときに各製品の GitHub Releases の最新版を読み、OS ごとの添付ファイルを `assets[].pattern`（正規表現）で選びます。添付が見つからないとき、または API に届かないときは Releases のページへのリンクになります。

製品の最新版と Zenn の記事への追従は、1 時間ごと（毎時 17 分）の自動ビルドで行います。すぐ反映したいときは、Actions の「Deploy to GitHub Pages」を手で実行するか、製品の repo から `repository_dispatch`（`release-published`）を送ります。

## 公開

`main` に push すると GitHub Actions が組み立てて公開します。独自ドメインは `public/CNAME`（`pilotseries.net`）です。
