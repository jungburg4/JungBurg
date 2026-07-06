# Jung Burg

美大生アーティストの作品を T シャツにして届けるアパレルブランド **Jung Burg** の公式サイト。
慶應義塾大学発、2026 年始動。

- **Next.js (App Router) + TypeScript**
- **Tailwind CSS**
- アーティストデータは JSON ファイル（`public/data/artists.json`）で管理（DB 不要）
- Vercel にそのままデプロイ可能

## セットアップ

```bash
# 依存関係のインストール
npm install

# 環境変数の設定（管理者パスワード）
cp .env.example .env.local
#  → .env.local の ADMIN_PASSWORD を任意の値に変更

# 開発サーバー起動
npm run dev
# http://localhost:3000
```

## ページ構成

| パス            | 内容                                                     |
| --------------- | -------------------------------------------------------- |
| `/`             | トップ（ヒーロー＋アーティスト一覧グリッド）             |
| `/artists/[id]` | アーティスト個別ページ（プロフィール・作品・Suzuri 導線）|
| `/about`        | ブランドコンセプト・チーム紹介                           |
| `/admin`        | 管理者ページ（パスワード認証・データ編集）               |

## データ管理

アーティスト情報は [`public/data/artists.json`](public/data/artists.json) に配列で保存されます。
各アーティストのフィールド：

| フィールド    | 説明                         |
| ------------- | ---------------------------- |
| `id`          | URL スラッグ（半角英数）     |
| `name`        | 表示名                       |
| `school`      | 学校名                       |
| `department`  | 学部・学科                   |
| `year`        | 学年                         |
| `medium`      | 使用画材                     |
| `bio`         | 自己紹介文                   |
| `suzuriUrl`   | Suzuri ショップの URL        |
| `works`       | 作品画像 URL の配列          |
| `thumbnail`   | 一覧用サムネイル画像 URL     |
| `order`       | 表示順（昇順）               |

JSON を直接編集するか、`/admin` から GUI で編集できます。

## 管理者ページ `/admin`

- `.env.local` の `ADMIN_PASSWORD` でログイン
- アーティストの追加・編集・削除、表示順の変更
- 「保存する」で `public/data/artists.json` に書き込み

> **⚠️ 本番環境での注意**
> Vercel などのサーバーレス環境はファイルシステムが**読み取り専用**のため、
> `/admin` からの保存はローカル開発でのみ動作します。
> 本番でコンテンツを更新する運用は、次のいずれかを推奨します。
> 1. ローカルで `/admin` から編集 → `artists.json` を git commit / push（再デプロイで反映）
> 2. 永続化が必要なら Vercel Blob / KV や外部 DB、GitHub API 経由の書き込みに差し替え

## 画像について

- 初期状態ではプレースホルダーの作品画像（`public/works/*.svg`）を使用しています。
- 実際の作品画像は任意の URL（外部ホスト可）を `thumbnail` / `works` に指定できます。
  外部ドメイン設定不要にするため、表示には `next/image` ではなく通常の `<img>` を使用しています。

## ロゴの差し替え

ロゴ（砂の城マーク）は [`components/Logo.tsx`](components/Logo.tsx) に SVG で実装しています。
オリジナルの PNG を使いたい場合は、画像を `public/` に置き、`Logo` / `CastleMark` の `<svg>` を
`<img src="/logo.png" />` に置き換えてください。ファビコンは [`app/icon.svg`](app/icon.svg) です。

## Vercel へのデプロイ

1. このリポジトリを GitHub に push
2. [Vercel](https://vercel.com) で Import
3. Environment Variables に `ADMIN_PASSWORD` を設定
4. Deploy

## ディレクトリ構成

```
app/
  layout.tsx            共通レイアウト（ヘッダー / フッター / フォント）
  page.tsx              トップページ
  about/page.tsx        About
  artists/[id]/page.tsx アーティスト個別ページ
  admin/page.tsx        管理者ページ（クライアント）
  api/admin/
    login/route.ts      ログイン / ログアウト
    artists/route.ts    データの取得 / 保存
components/              Header / Footer / Logo / ArtistCard
lib/                    types / site 設定 / データ入出力 / 認証
public/
  data/artists.json     アーティストデータ
  works/                プレースホルダー作品画像
```
