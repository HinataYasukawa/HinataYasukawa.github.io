---
description: dev の変更を main にリリースする PR を作り、CI 合格後にマージする（ファクトリー用）
allowed-tools: Bash(gh:*), Bash(git:*)
---

# /release — dev → main のリリース

`.claude/CLAUDE.md` の「Software factory」のルールに従うこと。`AUTO_RELEASE=false` なら何もせず終了する。

## 手順

1. 差分を確認する。
   - `git fetch origin`
   - `git rev-list --count origin/main..origin/dev` が 0 なら「リリースするものはありません」と報告して終了。
2. 既存のリリース PR を探す。
   - `gh pr list --base main --head dev --state open --json number`
   - 無ければ作る。タイトルと本文は `github_pr_summary` ワークフローが上書きするので仮のものでよい。

     ```bash
     gh pr create --base main --head dev --title "release" --body "リリース（github_pr_summary が自動更新します）"
     ```

3. CI の完了を待つ。
   - `gh pr checks <番号> --watch --interval 30`
   - `typescript_lint_check` と `nextjs_build_check` が両方 pass でなければマージしない。PR に失敗内容をコメントし、`RELEASE_RESULT=BLOCKED` で終了（自動では再試行しない）。
4. マージする（**マージコミット**。スカッシュ禁止）。
   - `gh pr merge <番号> --merge`（`--delete-branch` は付けない。dev を消さないため）
5. main への push で `nextjs_pages_deploy` が動く。完了を確認する。
   - `gh run list --workflow nextjs_pages_deploy.yml --branch main --limit 1 --json databaseId,status,conclusion`
   - 実行中なら `gh run watch <databaseId>`
6. 最後の行は `RELEASE_RESULT=RELEASED`（デプロイ失敗なら `RELEASE_RESULT=DEPLOY_FAILED`）。
