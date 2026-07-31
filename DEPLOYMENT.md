# Deployment Notes

## 1. Install dependencies

```bash
corepack enable
corepack use pnpm@latest
pnpm install
```

## 2. Set production URL

Astro のビルド時に本番URLを渡します。未設定の場合は `https://ome-railway-park.example.com` が使われます。

```bash
PUBLIC_SITE_URL=https://your-domain.example pnpm build
```

## 3. Deploy

```bash
wrangler deploy
```

`package.json` の `pnpm deploy` は `pnpm build && wrangler deploy` です。本番URLを渡す場合は次のように実行してください。

```bash
PUBLIC_SITE_URL=https://your-domain.example pnpm deploy
```

## 4. Check after deployment

- `/` が表示される
- `/sitemap-index.xml` と `/robots.txt` が生成される
- Google Maps iframe が日本語/日本地域で表示される
- GA4 `G-HXM22WWPKP` が読み込まれる
- `/itinerary/` の保存・削除・TXT保存が動く
- `/card/` で画像選択、1:1 / はがき縦版 / 9:16、PNG保存が動く
- Lighthouse で基本的な SEO / Accessibility を確認する
