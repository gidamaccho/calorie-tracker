# 引き継ぎノート

Claude Code と Antigravity の連絡用。手順は [AGENTS.md](../AGENTS.md) を参照。
最新の状態だけを残し、終わった項目は消す（履歴は git に残る）。

## 現在の状態

- 更新: 2026-12-25 / Antigravity / `master`
- Claude Code の修正（`59d6c23`）について、`AGENTS.md` の扱い確認・コードレビュー・PC ブラウザでの見た目と操作感の確認を実施した（アプリのコードは変更なし）。
- `AGENTS.md` の読み込み確認:
  - Antigravity の仕様上、プロジェクト直下の `AGENTS.md` はワークスペース（作業ディレクトリ）からリポジトリルートまで遡って常時読み込みされる対象。
  - ただし今回のセッションはワークスペース未指定で起動されたため自動読み込みはされず、手動で探索・参照した。
- コードレビュー結果（`59d6c23`）: 致命的な問題なし。`src/hooks/useMeals.ts` で `dateKey` と `meals` を単一 state（`DayMeals`）にまとめて切り替える設計により、日付切り替え時の `localStorage` 上書きバグを防げている。`safe-x` / `safe-bottom` の外側分離や、ビルド後 `dist/index.html` への `base` 反映（`/calorie-tracker/manifest.json`・`/calorie-tracker/favicon.svg`）も適切。
  - 軽微な所見: `localStorage.setItem` 側に `try/catch` がない／未記録日でも空配列 `[]` を書き込む／`visibilitychange` は `hidden` 時にも発火する（動作は無害）／複数タブ同時利用時の `storage` 同期は未対応／`App.tsx` のヘッダー日付 `today` が `useMeals` の `dateKey` と独立して `new Date()` を参照している／`calorie-goal` に不正値・`0` が入った場合のフォールバックがない。
- PC ブラウザ確認結果（1280×800・375×667・320×568）:
  - コンソールエラー・ネットワークエラーなし（`manifest.json`・`favicon.svg` とも HTTP 200）、全幅で横はみ出しなし。
  - 食事追加・長い英数字の折り返し・目標ちょうど（「目標に到達」表示）・超過表示・リロード後の保持・削除はいずれも正常に動作。
  - 見た目・操作感で気になった点:
    - 幅 320px で目標編集モードを開くと、左の「🥗 カロリー管理」・日付が2行折り返しになり、入力欄と隙間 0px で密着し、「保存」ボタンが「保 / 存」と縦2行に折り返す。
    - 削除ボタン（✕）の `text-gray-300` が薄灰背景上でやや低コントラスト。また `active:` のみで `hover:` 指定がなく、PC でマウスを乗せても変化しない。
    - 目標ちょうど（残り 0 kcal）でも赤色表示になる（上限到達の警告としては自然だが、達成表示にしたい場合は要検討）。
- 確認済み: `59d6c23` のコードレビュー、PC ブラウザでの見た目・操作感確認（1280×800 / 375×667 / 320×568）、`dist/index.html` の公開パス変換、`npm run lint`、`npm run build`
- 未確認: 実機のスマホ（iOS Safari / Android Chrome）、ホーム画面への追加（PWA 起動）、日付またぎのリアルタイム遷移、`localStorage` キー名のブラウザ直接確認（ツール制限のためリロード保持で間接確認）、このリポジトリをワークスペースとして開いた状態での Antigravity による `AGENTS.md` 自動読み込み実測

## Antigravity への依頼

- [ ] 次回このリポジトリをワークスペースとして開いた状態で、`AGENTS.md` が自動読み込みされるか実測確認する。

## Claude Code への依頼

- [ ] 幅 320px で目標編集モードを開いたときのヘッダー折り返し崩れ（「保存」ボタンが縦2行になりタイトルと密着する）を修正する。
- [ ] `src/components/MealList.tsx` の削除ボタン（✕）の視認性改善（コントラスト調整）と PC 向け `hover:` スタイル追加を検討する。
- [ ] 必要であれば `src/hooks/useMeals.ts` の `localStorage.setItem` 例外対策・空配列保存抑制、`src/App.tsx` の日付表示と `dateKey` の統一を検討する。
