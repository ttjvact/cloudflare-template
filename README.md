# Cloudflare Frontend 設定

このリポジトリのフロントエンドは `frontend` ディレクトリ内にあります。Cloudflare 側では以下の設定を行ってください。

## Cloudflare Pages / Pages-like 設定

- 監視パス: `frontend/*`
- ビルド出力ディレクトリ: `dist`
- ルートディレクトリ: `frontend`
- ビルドコマンド: `npm run build`

## 環境変数

ローカル開発時は `frontend/.env.local` に環境変数を定義し、Cloudflare では `VITE_` プレフィックス付きのキーを使用してください。

例:

```env
VITE_API_BASE_URL=https://example.com/api
VITE_APP_TITLE=MyApp
```

## まとめ

- フロントエンドのルート: `frontend`
- ビルドコマンド: `npm run build`
- ビルド出力: `dist`
- 監視パス: `frontend/*`
- ローカル環境変数: `frontend/.env.local`
- Cloudflare では `VITE_XXX` 形式を使用
