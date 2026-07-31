# 青梅鉄道公園ガイド

青梅鉄道公園の非公式日本語ガイドサイトです。Astro + Tailwind CSS + TypeScript で構成し、Cloudflare Workers Static Assets へデプロイする前提です。

## 技術スタック

- Astro（`latest`）
- Tailwind CSS（`latest`、Vite plugin）
- TypeScript
- pnpm（`corepack use pnpm@latest` 推奨）
- Cloudflare Workers Static Assets（`wrangler deploy`）
- データベースなし / ログインなし / CMSなし
- GA4: `G-HXM22WWPKP`

## 主なページ

- `/`：トップ、見どころ、地図、FAQ、行程導線
- `/access/`：アクセス詳細、Google Map、駐車場
- `/tickets/`：入園料、費用、推奨滞在時間、ベスト時間帯
- `/food/`：周辺グルメ
- `/nearby/`：周辺スポット、モデルコース
- `/itinerary/`：localStorage だけで保存する行程リスト
- `/card/`：ブラウザ内 Canvas で作る記念カード
- `/faq/`：FAQ + FAQPage JSON-LD
- `/credits/`：写真クレジット

## ローカル起動

```bash
corepack enable
corepack use pnpm@latest
pnpm install
pnpm dev
```

## ビルド

```bash
pnpm build
pnpm preview
```

## Cloudflare Worker デプロイ

```bash
pnpm deploy
```

`wrangler.jsonc` は `./dist` を Workers Static Assets として配信する設定です。ドメイン決定後はビルド時に `PUBLIC_SITE_URL=https://your-domain.example` を渡してください。

## プライバシー設計

- 行程リストは `localStorage` に保存します。
- 記念カードはブラウザ内の `Canvas` で生成します。
- 写真、入力テキスト、完成画像はサーバーにアップロードしません。
- サイトにログイン、DB、CMS はありません。

## 事実更新

営業時間・料金・休園日・駐車情報は変更される可能性があります。公開前に公式発表と現地掲示で再確認してください。
