# JaSST nano サンプルサイト（Astro版）

[JaSST nano](https://jasstnano.jimdofree.com/) のコンテンツをもとに、Astro + Tailwind CSS v4 でデザインを刷新した静的サンプルサイトです。

## ローカル開発・ビルド

```bash
npm install
npm run dev      # 開発サーバー起動 (http://localhost:4321)
npm run build    # 静的サイトビルド (dist/ に出力)
npm run preview  # ビルド結果のプレビュー
```

## Cloudflare Workers（Static Assets + Basic 認証）へのデプロイ

本リポジトリは `wrangler.jsonc` と `worker/index.ts` を備えており、Cloudflare Workers 上で Basic 認証付き静的サイトとして配信します。

- **Build command**: `npm run build`
- **Deploy command**: `npx wrangler deploy`
- **Output directory**: `./dist`（`wrangler.jsonc` の `assets.directory` で指定済み）

### Basic 認証の設定

- ユーザー名：`wrangler.jsonc` の `vars.BASIC_AUTH_USER`（デフォルト：`jasstnano`）
- パスワード：Cloudflare Secret `BASIC_AUTH_PASSWORD` に設定（リポジトリには記載しません）

```bash
# 本番環境への Secret 登録
npx wrangler secret put BASIC_AUTH_PASSWORD
```

※ローカルで `npx wrangler dev` を使う場合は、`.dev.vars`（Git 除外対象）に `BASIC_AUTH_PASSWORD=<任意の値>` を記述してください。`BASIC_AUTH_PASSWORD` が未設定の場合は安全のため `503` を返します。
