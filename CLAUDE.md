# CLAUDE.md

## プロジェクト概要

お金の知識に関する文章を使った日本語タイピング練習アプリ。
React + Vite + Tailwind CSS で構成されたシングルページアプリケーション。

## 構成

```
src/
├── App.jsx              # 状態管理・画面切り替え
├── index.css            # Tailwind + カスタムCSS
├── main.jsx             # エントリーポイント
├── data/
│   ├── questions.js     # 50問プール・ランダム抽出ロジック
│   └── ranks.js         # ランク定義・判定ロジック
├── components/
│   ├── CharDisplay.jsx  # 入力中の文字色付き表示
│   └── ProgressBar.jsx  # 進捗バー
└── screens/
    ├── StartScreen.jsx  # トップ画面
    ├── TypingScreen.jsx # 入力画面
    └── ResultScreen.jsx # 結果画面
```

## 開発コマンド

```bash
npm run dev      # 開発サーバー起動 (http://localhost:5173)
npm run build    # 本番ビルド → dist/
npm run preview  # ビルド結果をローカルで確認
```

## 問題数・問題の変更

- 出題数：`src/data/questions.js` の `NUM_QUESTIONS` を変更
- 問題追加：`src/data/questions.js` の `QUESTION_POOL` 配列に追記

## ランクの変更

`src/data/ranks.js` の `RANKS` 配列で、正確率（`minAcc`）と1文字あたりの秒数（`maxSpc`）を調整。
