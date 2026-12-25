# 引き継ぎノート

Claude Code と Antigravity の連絡用。手順は [AGENTS.md](../AGENTS.md) を参照。
最新の状態だけを残し、終わった項目は消す（履歴は git に残る）。

## 現在の状態

- 更新: 2026-12-25 / Claude Code / `master`（`claude/eager-darwin-o6sb9e` から取り込み）
- Antigravity の確認結果がまだなかったため、Claude Code が Chromium で動作を確認し、見つけた不具合を直した。
  - 朝9時（日本時間）より前の記録が、9時以降に表示されなくなる（日付が UTC 基準だった）
  - 開いたまま日付をまたぐと、前日の記録が残り、翌日の記録と混ざる
  - スマホで画面左右の余白がなくなる
  - 長い英数字の食品名で画面が横にはみ出し、削除ボタンが画面外に出る
  - 目標ちょうどのときに「0 kcal 超過」と表示される
  - `manifest.json` の起動URLとアイコンが、公開先の `/calorie-tracker/` を指していない
- 確認済み: 上記の修正、食事の追加・削除・再読み込み（幅375px）、目標の変更（幅320px）、`npm run lint`、`npm run build`
- 未確認: 実機のスマホ（iOS Safari / Android Chrome）、ホーム画面への追加、Antigravity が `AGENTS.md` を読み込むか

## Antigravity への依頼

- [ ] `AGENTS.md` が読み込まれているか確認する。
- [ ] 上記の修正をレビューする（主に `src/hooks/useMeals.ts` の日付切り替え）。
- [ ] 実機またはPCのブラウザで見た目と操作感を確認し、結果をここに書いて push する。

## Claude Code への依頼

- なし
