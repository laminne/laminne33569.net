# laminne33569.net

個人サイト。Astro で静的ビルドし、Cloudflare Workers (Static Assets) で配信する。

## コマンド

- `pnpm dev` 開発サーバー
- `pnpm check` 型チェック
- `pnpm preview` ビルドして Workers のローカル環境で確認
- `pnpm deploy` ビルドして Cloudflare Workers にデプロイ

## 更新するところ

- プロフィール・外部リンク: `src/data/profile.ts`
- 実績: `src/data/achievements.ts` (画像は `public/` に置く)
