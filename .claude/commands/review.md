---
description: PR を reviewer サブエージェントにレビューさせ、指摘を修正する（ファクトリー用）
argument-hint: <PR番号>
allowed-tools: Bash(gh:*), Bash(git:*), Bash(npm:*), Read, Edit, Write, Glob, Grep, Agent
---

# /review — PR #$ARGUMENTS をレビューして直す

`.claude/CLAUDE.md` の「Software factory」のルールに従うこと。

## 手順

最大 3 ラウンドまで、次をくり返す。

1. **reviewer サブエージェント**（`subagent_type: reviewer`）に「PR #$ARGUMENTS をレビューして」と依頼する。自分でレビューしない（実装者の思い込みを避けるため）。
2. 結果を PR にコメントとして残す。

   ```bash
   gh pr comment $ARGUMENTS --body "## 🤖 Claude レビュー（ラウンド<n>）

   <reviewer の出力そのまま>"
   ```

3. `VERDICT: APPROVE` なら終了する。最後の行は `REVIEW_RESULT=APPROVE`。
4. `REQUEST_CHANGES` なら：
   - PR のブランチにいることを確認する（`gh pr view $ARGUMENTS --json headRefName` の名前に `git switch`）。
   - `[必須]` の指摘をすべて直す。`[任意]` は妥当なものだけ直す。
   - `npm run lint` と `npm run build` が通ることを確認する。
   - `fix: レビュー指摘を修正` のようにコミットし、`git push` する（force-push は禁止）。
   - 次のラウンドへ。

3 ラウンドで APPROVE にならなければ、CLAUDE.md の「On failure」の手順を取り（Issue に理由をコメントし `factory:blocked`）、最後の行を `REVIEW_RESULT=BLOCKED` として終了する。
