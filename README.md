# やまいのサイト

自己紹介をしています。Next.js（App Router）で作成し、静的エクスポートして GitHub Pages で公開しています。

## 開発

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # out/ に静的サイトを出力
```

## ソフトウェアファクトリー

Claude Code CLI が Issue 起票から実装・レビュー・マージ・リリースまでを自律的に行います。セットアップと使い方は [scripts/factory/README.md](scripts/factory/README.md) を参照してください。

## ディレクトリ構成

```
.
├── .github/workflows/            # CI・デプロイ・PR自動設定（名前は「技術_用途」）
├── scripts/factory/              # ファクトリーの自動実行スクリプト
├── public/                       # 画像などの静的ファイル（サイトのルートに配置される）
│   └── images/
├── src/
│   ├── app/                      # ルーティング（ページ・レイアウト）
│   ├── components/               # UI コンポーネント
│   └── data/                     # プロフィール・プロダクトなどのコンテンツ
├── next.config.ts
└── package.json
```
