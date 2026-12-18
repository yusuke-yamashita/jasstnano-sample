# JaSST nano サンプルサイト（Astro版）

[JaSST nano](https://jasstnano.jimdofree.com/) のコンテンツをもとに、Astro + Tailwind CSS v4 でデザインを刷新した静的サンプルサイトです。

## ローカル開発・ビルド

```bash
npm install
npm run dev      # 開発サーバー起動 (http://localhost:4321)
npm run build    # 静的サイトビルド (dist/ に出力)
npm run preview  # ビルド結果のプレビュー
```

## Cloudflare Workers（Static Assets）へのデプロイ

本リポジトリは `wrangler.jsonc` を備えており、Cloudflare Workers Builds（GitHub連携）でそのまま自動ビルド＆デプロイできます。

- **Build command**: `npm run build`
- **Deploy command**: `npx wrangler deploy`
- **Output directory**: `./dist`（`wrangler.jsonc` の `assets.directory` で指定済み）
