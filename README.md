# お金の知識タイピング練習

お金の知識（新NISA・複利・インフレ・節税・保険など）に関する文章を使ったタイピング練習アプリです。

## 機能

- 50問のプールから毎回5問をランダム出題
- 入力中にリアルタイムで正誤を色表示（緑：正解 / 赤：ミス）
- 全問終了後に正確率・タイム・ランクを表示
- ランク：ライオン / トラ / パンダ / イルカ / ペンギン

## 技術スタック

- [React 18](https://react.dev/)
- [Vite 7](https://vite.dev/)
- [Tailwind CSS 3](https://tailwindcss.com/)

## セットアップ

```bash
npm install
npm run dev
```

## ビルド

```bash
npm run build
```

ビルド成果物は `dist/` に出力されます。

## デプロイ（Netlify）

| 設定項目 | 値 |
|---|---|
| Build command | `npm run build` |
| Publish directory | `dist` |
