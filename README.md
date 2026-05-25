# Cloudflare Frontend 設定

このリポジトリのフロントエンドは `frontend` ディレクトリ内にあります。Cloudflare 側では以下の設定を行ってください。

## Cloudflare Pages / Pages-like 設定

- 監視パス: `frontend/*`
- ビルド出力ディレクトリ: `dist`
- ルートディレクトリ: `frontend`
- ビルドコマンド: `npm run build`

## 環境変数

ローカル開発時は `frontend/.env.local` に環境変数を定義します。公開テンプレートとして使う場合は、`frontend/.env.example` をコピーして `frontend/.env.local` を作成してください。

Cloudflare 側では `VITE_` プレフィックス付きのキーを使用してください。

例:

```env
VITE_API_BASE_URL=https://example.com/api
VITE_APP_TITLE=MyApp
VITE_PRODUCTION=false
```

## まとめ

- フロントエンドのルート: `frontend`
- ビルドコマンド: `npm run build`
- ビルド出力: `dist`
- 監視パス: `frontend/*`
- ローカル環境変数: `frontend/.env.local`
- Cloudflare では `VITE_XXX` 形式を使用

## Backend (Cloudflare Worker)

- バックエンドは `backend` ディレクトリにあります。
- `backend/wrangler.toml` を使って Cloudflare Worker を管理します。
- `backend/src/index.ts` がエントリポイントです。
- `backend` の自動デプロイを使う場合は、Cloudflare Worker 側で `backend` をプロジェクトルートにした GitHub 連携か、`wrangler deploy` を実行するワークフローが必要です。

### backend の基本設定

- プロジェクトルート: `backend`
- エントリファイル: `backend/src/index.ts`
- ビルド/デプロイ: Cloudflare Worker の設定に依存

### もし GitHub Actions を使う場合

- `cd backend`
- `npm install`
- `npx wrangler deploy`

> 注意: `frontend` の Pages 自動ビルド設定とは別に、`backend` の Worker 自動デプロイ設定が必要になる場合があります。
