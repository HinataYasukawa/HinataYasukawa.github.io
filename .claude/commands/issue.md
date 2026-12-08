---
description: サイトを点検して改善点を1件 Issue として起票する（ファクトリー用）
allowed-tools: Bash(gh:*), Bash(git:*), Read, Glob, Grep
---

# /issue — 改善点を見つけて Issue を1件作る

`.claude/CLAUDE.md` の「Software factory」のルールに従うこと。

## 手順

1. 起票数の上限を確認する。
   - `gh issue list --label factory --state open --json number --jq length`
   - `MAX_OPEN_FACTORY_ISSUES`（CLAUDE.md）以上なら、何も作らずに「上限に達しているため起票しません」と報告して終了する。
2. 重複を避けるため、既存の Issue を確認する。
   - `gh issue list --state all --limit 50 --json number,title,state,labels`
3. `src/`・`public/`・`README.md` を読み、ポートフォリオサイトとしての改善点を探す。観点の例：
   - アクセシビリティ（alt、見出し構造、コントラスト、キーボード操作）
   - SEO・メタデータ（description、OGP、favicon、sitemap）
   - レスポンシブ対応・見た目の崩れ
   - コードの重複・型・コンポーネント分割
   - コンテンツの不足（例：自己紹介ページにアイコン画像を表示していない）
4. 次の条件をすべて満たすものを **1件だけ** 選ぶ。
   - 1つの PR（目安：変更 200 行以内）で完結する
   - 既存の Issue と重複しない
   - CLAUDE.md の Scope limits に触れない（ワークフロー・`.claude/`・依存パッケージの変更を含まない）
   - 事実を作り上げる必要がない（経歴・実績・連絡先など本人しか知らない内容を新しく書かない）
5. Issue を作成する。

   ```bash
   gh issue create --label factory --title "<日本語の要約>" --body "<本文>"
   ```

   本文は次の形にする。

   ```markdown
   ## 背景
   なぜ必要か

   ## やること
   - [ ] 具体的な作業1
   - [ ] 具体的な作業2

   ## 完了条件
   - 確認できる条件

   🤖 Claude Code（ソフトウェアファクトリー）が起票
   ```

6. 作成した Issue の番号と URL を報告する。最後の行は必ず `ISSUE_NUMBER=<番号>` とする。
