---
description: Issue を1件実装し、feature ブランチから dev 向けの PR を作る（ファクトリー用）
argument-hint: <issue番号>
allowed-tools: Bash(gh:*), Bash(git:*), Bash(npm:*), Bash(npx:*), Read, Edit, Write, Glob, Grep
---

# /implement — Issue #$ARGUMENTS を実装して PR を作る

`.claude/CLAUDE.md` の「Software factory」のルールに従うこと。失敗したら CLAUDE.md の「On failure」の手順で止まる。

## 手順

1. Issue を読む。
   - `gh issue view $ARGUMENTS --json number,title,body,labels,state`
   - Closed、`factory:blocked` 付き、または Scope limits に触れる内容なら、実装せずに On failure の手順を取る（理由をコメント）。
2. 着手を記録する。
   - `gh issue edit $ARGUMENTS --add-label factory:in-progress`
3. ブランチを作る。
   - 作業ツリーがクリーンであることを確認する（`git status --porcelain --untracked-files=no` が空）。
   - `git fetch origin && git switch dev && git pull --ff-only origin dev`
   - `git switch -c feature/$ARGUMENTS-<英語のケバブケース要約>`
   - 同名ブランチがリモートに既にある場合は、それを `git switch` して続きから作業する。
4. 実装する。
   - Issue の「やること」「完了条件」を満たす最小限の変更にとどめる。
   - サイトの文言は日本語。本人しか知らない事実（経歴・実績など）は作り上げない。
   - 既存の構成（`src/app`・`src/components`・`src/data`・CSS Modules）に合わせる。
5. 品質チェックをローカルで通す。
   - `npm ci`（`node_modules` が無い、または `package-lock.json` が変わった場合）
   - `npm run lint` と `npm run build` の両方が成功するまで修正する。3回修正しても通らなければ On failure。
6. コミットして push する。
   - CLAUDE.md のコミット規約に従う（`<type>: <日本語の要約>` ＋ Co-Authored-By）。
   - `git add -A` は使わず、変更したファイルを名前で指定して add する（sandbox が置く空ファイルを巻き込まないため）。
   - `git push -u origin HEAD`
7. PR を作る（向き先は dev）。

   ```bash
   gh pr create --base dev --label factory \
     --title "#$ARGUMENTS <日本語の要約>" \
     --body "<本文>"
   ```

   本文は次の形にする。

   ```markdown
   ## 概要
   ## 変更内容
   ## 確認方法
   Closes #<issue番号>

   🤖 Generated with [Claude Code](https://claude.com/claude-code)
   ```

8. PR の番号と URL を報告する。最後の行は必ず `PR_NUMBER=<番号>` とする。
