# PROXERA ブランドサイト - デプロイガイド

プロジェクトは完全に構築・ビルド済みです。下記の手順で本番環境に公開できます。

## ✅ 現在の状態

- ✅ ソースコード完成（React + TypeScript）
- ✅ ビルド完了（`dist/` フォルダ生成済み）
- ✅ 代表取締役写真実装
- ✅ ダミーコンテンツ用意（ケーススタディ3件、ニュース3件）
- ✅ フォーム実装完了（モック送信）

## 🚀 デプロイ方法（最も簡単）

### 方法1: Netlify（推奨 - 最も簡単）

1. **Netlify ダッシュボードにアクセス**  
   https://app.netlify.com/

2. **「Add new site」→「Deploy manually」を選択**

3. **`dist/` フォルダをドラッグ&ドロップ**  
   - `/Users/furukawayuuri/01_workspace/prixe-LP/dist/` フォルダをアップロード

4. **自動で URL が発行される**  
   - 例: `https://proxera-xxxx.netlify.app`

5. **カスタムドメイン設定（オプション）**  
   - Netlify ダッシュボード → Domain settings → カスタムドメイン追加

---

### 方法2: Vercel

1. **https://vercel.com にログイン**

2. **「New Project」を選択**

3. **GitHub リポジトリをインポート**  
   ```bash
   git remote add origin https://github.com/your-username/prixe-LP.git
   git push -u origin main
   ```

4. **Vercel が自動でビルド・デプロイ**

---

### 方法3: GitHub Pages

1. **リポジトリを GitHub にプッシュ**
   ```bash
   git remote add origin https://github.com/your-username/prixe-LP.git
   git push -u origin main
   ```

2. **GitHub リポジトリ Settings → Pages**

3. **Branch:** `main`, Folder: `dist/` を選択

4. **自動デプロイが有効化される**

---

### 方法4: 静的ファイルホスティング

`dist/` フォルダ内のファイルをそのまま任意のサーバーにアップロード：

```
dist/
  ├── index.html
  ├── assets/
  │   ├── index-xxxxx.css
  │   └── index-xxxxx.js
  └── favicon.svg
```

**重要:** `netlify.toml` で設定しているようにリライトルール（`404.html` → `index.html`）が必要な場合があります。

---

## 📝 デプロイ後のチェックリスト

- [ ] 全6ページが正しく表示される
- [ ] ナビゲーションリンクが機能している
- [ ] フォームの送信ボタンが動作する
- [ ] レスポンシブデザイン（モバイル）を確認
- [ ] Google アナリティクス・タグマネージャーを設定（必要に応じて）

---

## 🔧 デプロイ後のコンテンツ更新

デプロイ後、コンテンツを更新する場合：

### ケーススタディを追加する場合

```typescript
// src/data/caseStudies.ts
export const caseStudies: CaseStudy[] = [
  // 既存...
  {
    id: 'new-case-4',
    title: '新しいケーススタディ',
    company: '企業名',
    industry: '業種',
    challenge: '課題',
    solution: 'ソリューション',
    result: '成果',
  },
]
```

その後：
```bash
npm run build  # 再ビルド
# dist/ を再度アップロード
```

### フォーム送信先を変更する場合

```typescript
// src/lib/contact.ts
export async function submitContact(data: ContactFormData): Promise<void> {
  // Formspree の例
  const response = await fetch('https://formspree.io/f/{YOUR_FORM_ID}', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error('Submission failed');
}
```

再ビルド・デプロイ。

---

## 📞 トラブルシューティング

### ページが真っ白になる

- ブラウザの キャッシュをクリア（Ctrl+Shift+Del）
- ホスティングサービスのキャッシュをクリア（Netlify/Vercel ダッシュボード）

### CSS が反映されない

- `dist/` フォルダが正しくアップロードされているか確認
- `assets/` フォルダ内の CSS ファイルが含まれているか確認

### ルーティングが動作しない

- ホスティングサービスが SPA ルーティングに対応しているか確認
- `netlify.toml` の設定が正しいか確認

---

## 📦 ファイルサイズ

本番ビルド サイズ：

```
dist/index.html                   0.70 kB
dist/assets/index-xxxx.css       15.10 kB (gzip: 3.87 kB)
dist/assets/index-xxxx.js       394.66 kB (gzip: 120.24 kB)
```

ページロード時間は通常 1〜3 秒程度（インターネット速度に依存）。

---

## 🎯 推奨手順

1. **Netlify で試す**（最も簡単）
2. **カスタムドメイン設定**（domains.jp 等で取得）
3. **DNS レコード設定**（ドメインレジストラで CNAME/A レコード設定）
4. **SSL 証明書自動設定**（Netlify が自動で Let's Encrypt を設定）

**30分で本番公開可能です。**

ご質問があればお聞きします！
