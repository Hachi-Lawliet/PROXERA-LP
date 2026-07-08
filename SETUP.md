# PROXERA Brand Site - Setup & Deployment Guide

## ローカル開発環境

### 前提条件
- Node.js 18+ 
- npm 9+

### セットアップ

```bash
# プロジェクトディレクトリに移動
cd prixe-LP

# 依存パッケージのインストール
npm install

# 開発サーバーの起動
npm run dev
```

開発サーバーは `http://localhost:5173` で起動します（ポート番号は自動割り当て）。

### ビルド

```bash
npm run build
```

`dist/` ディレクトリが作成され、本番環境用の静的ファイルが生成されます。

## ファイル構成

```
src/
  ├── components/
  │   ├── ui/              # Shadcn風UIコンポーネント（button, input, textarea, card）
  │   └── layout/          # Header, Footer, Layout
  ├── pages/               # 各ページコンポーネント（6ページ）
  ├── data/                # ダミーデータ（caseStudies, news, services）
  ├── lib/                 # ユーティリティ関数（contact送信ロジック）
  ├── App.tsx              # ルーティング定義（React Router）
  ├── main.tsx             # エントリーポイント
  └── index.css            # Tailwind CSS + デザイントークン

pages/
  ├── Home.tsx             # TOP
  ├── About.tsx            # ABOUT US
  ├── Service.tsx          # SERVICE
  ├── CaseStudy.tsx        # CASE STUDY
  ├── Media.tsx            # MEDIA
  └── Contact.tsx          # CONTACT（フォーム実装）
```

## デザイン・カスタマイズ

### カラーパレット
`src/index.css` で CSS変数で定義：

```css
--navy: 211 92% 10%;           /* ベース色（深いネイビー） */
--paper: 35 60% 96%;           /* 背景色（温かいオフホワイト） */
--gray: 210 9% 63%;            /* テキスト淡色 */
--accent-blue: 209 24% 53%;    /* リンク、副アクセント */
--accent-ember: 18 54% 43%;    /* CTA、主要アクセント */
```

ライト/ダーク両対応（`prefers-color-scheme` + `data-theme` 属性）

### タイポグラフィ
- 和文見出し: **Shippori Mincho**（明朝、品格・信頼感）
- 英字ディスプレイ: **Fraunces**（エディトリアル、セリフ）
- 本文: **Noto Sans JP**（可読性の高いサンセリフ）

## コンテンツ更新

### ケーススタディの追加

`src/data/caseStudies.ts` を編集：

```typescript
export const caseStudies: CaseStudy[] = [
  {
    id: 'unique-id',
    title: 'ケーススタディのタイトル',
    company: '企業名',
    industry: '業種',
    challenge: '課題の説明',
    solution: 'ソリューションの内容',
    result: '成果・結果',
  },
  // 追加するケースをここに追加
]
```

### ニュース・メディア掲載の追加

`src/data/news.ts` を編集：

```typescript
export const news: NewsItem[] = [
  {
    id: 'unique-id',
    title: 'ニュースのタイトル',
    type: 'news' | 'media',  // ニュースまたはメディア掲載
    date: '2026-07-01',
    description: '説明文',
    link: '外部リンク（オプション）',
  },
  // 追加するニュースをここに追加
]
```

### ロゴ・写真の差し替え

1. `src/assets/` に画像ファイルを配置（SVGまたはPNG推奨）
2. 各ページから画像パスを参照するよう修正
   - Header のロゴ: `src/components/layout/Header.tsx`
   - About ページの人物写真: `src/pages/About.tsx`

現在はプレースホルダー（`bg-navy/10` など）で代用。

## フォーム送信ロジックの変更

`src/lib/contact.ts` の `submitContact()` 関数を修正：

**現在:** モック（コンソール出力のみ）
```typescript
export async function submitContact(data: ContactFormData): Promise<void> {
  console.log('Contact form submitted:', data);
  await new Promise(resolve => setTimeout(resolve, 500));
}
```

**Formspree連携の例:**
```typescript
export async function submitContact(data: ContactFormData): Promise<void> {
  const response = await fetch('https://formspree.io/f/{YOUR_FORM_ID}', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error('Submission failed');
}
```

**自社バックエンド連携の例:**
```typescript
export async function submitContact(data: ContactFormData): Promise<void> {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error('Submission failed');
}
```

## デプロイ

### Netlify へのデプロイ

1. Netlify にログイン（https://netlify.com）
2. 「New site from Git」を選択
3. リポジトリ（GitHub/GitLab/Bitbucket）を接続
4. ビルドコマンド: `npm run build`
5. 公開ディレクトリ: `dist`
6. デプロイボタンをクリック

自動デプロイが有効になります。

### Vercel へのデプロイ

```bash
npm install -g vercel
vercel deploy --prod
```

### 静的ホスティング（GitHub Pages など）

```bash
# ビルド
npm run build

# dist/ フォルダをホスティングサービスにアップロード
```

## パフォーマンス最適化

- Vite による高速ビルド
- CSS-in-JSではなくTailwind CSSでバンドルサイズ最適化
- 画像アセットは別途最適化（Webp推奨）

## トラブルシューティング

### ポート 5173 が使用中の場合
Vite は自動的に別のポート（5174 等）を使用します。ターミナル出力を確認してください。

### Tailwind CSS クラスが反映されない場合
`src/index.css` と `tailwind.config.ts` を確認。`content` パスが正しいか確認してください。

### ビルドエラー
```bash
npm install  # 依存パッケージを再インストール
npm run build  # ビルド再実行
```

## ライセンス

Proprietary - PROXERA Corporation
