---
description: CI とレビューを通った PR を dev にスカッシュマージし、Issue を閉じる（ファクトリー用）
argument-hint: <PR番号>
allowed-tools: Bash(gh:*), Bash(git:*)
---

# /merge — PR #$ARGUMENTS を dev にマージする

`.claude/CLAUDE.md` の「Software factory」のルールに従うこと。

## 手順

1. PR の状態を確認する。
   - `gh pr view $ARGUMENTS --json state,baseRefName,headRefName,mergeable,labels,body,comments`
   - 向き先が `dev` でない、すでにマージ／クローズ済み、`factory` ラベルが無い場合は何もせず報告して終了。
2. レビューの合格を確認する。
   - PR コメントの **最新の** 「🤖 Claude レビュー」が `VERDICT: APPROVE` であること。違えばマージしない。
3. CI の完了を待って合格を確認する。
   - `gh pr checks $ARGUMENTS --watch --interval 30`
   - `typescript_lint_check` と `nextjs_build_check` が両方 pass であること。1つでも失敗・キャンセルなら、マージせずに CLAUDE.md の「On failure」の手順を取る（失敗したジョブ名とログの要点を Issue にコメント）。
4. コンフリクトがある（`mergeable` が `CONFLICTING`）場合：
   - PR のブランチで `git fetch origin && git merge origin/dev` し、解消できれば lint・build を通してから push して、手順 2 の /review からやり直す（呼び出し元に `MERGE_RESULT=NEEDS_REVIEW` を返す）。
   - 解消できなければ On failure。
5. マージする。
   - `gh pr merge $ARGUMENTS --squash --delete-branch`
6. Issue を閉じる（dev へのマージでは `Closes #N` が効かないため、自分で閉じる）。
   - 本文の `Closes #N` から番号を取り、`gh issue close N --comment "PR #$ARGUMENTS で dev にマージしました。"`
   - `gh issue edit N --remove-label factory:in-progress`
7. ローカルを dev に戻す。
   - `git switch dev && git pull --ff-only origin dev`
8. 最後の行は `MERGE_RESULT=MERGED`（または上記の `NEEDS_REVIEW` / `BLOCKED`）。
