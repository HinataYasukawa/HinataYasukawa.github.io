---
description: ソフトウェアファクトリーを1サイクル回す（Issue 1件を起票〜実装〜レビュー〜マージ〜リリース）
allowed-tools: Bash(gh:*), Bash(git:*), Bash(npm:*), Bash(npx:*), Read, Edit, Write, Glob, Grep, Agent
---

# /factory — 1サイクル実行

`.claude/CLAUDE.md` の「Software factory」のルールに従うこと。**1回の実行で扱う Issue は1件だけ**。各段階は、対応するコマンドファイル（例：`/implement` なら `.claude/commands/implement.md`）を Read で読み、`$ARGUMENTS` を番号に読み替えてその手順どおりに行う。どこかで失敗したら「On failure」の手順を取り、そこで終了する（他の Issue に進まない）。

## 0. 事前チェック

1. `gh auth status` が成功すること。失敗したら「gh が未認証」と報告して終了。
2. `git status --porcelain --untracked-files=no` が空であること。空でなければ「作業ツリーに未コミットの変更がある」と報告して終了（人間の作業を壊さないため、stash や reset はしない）。未追跡ファイルは見ない（sandbox が置く `.bashrc` などの空ファイルが未追跡として出るため）。そのため、コミットするときは `git add -A` を使わず、変更したファイルを名前で指定する。
3. `git fetch origin --prune && git switch dev && git pull --ff-only origin dev`
4. ラベルを用意する（既にあれば何も起きない）。

   ```bash
   gh label create factory --color 1D76DB --description "ソフトウェアファクトリーの処理対象" 2>/dev/null || true
   gh label create factory:in-progress --color FBCA04 --description "ファクトリーが作業中" 2>/dev/null || true
   gh label create factory:blocked --color D93F0B --description "ファクトリーが失敗。人間の対応が必要" 2>/dev/null || true
   ```

## 1. 仕掛かり中の PR を優先する

`gh pr list --base dev --label factory --state open --json number,headRefName` に PR があれば、**最も古い1件**について：

- 対応する Issue に `factory:blocked` が付いていれば手を出さずに終了する。
- 最新の「🤖 Claude レビュー」コメントが `APPROVE` でなければ → `/review <PR>` の手順
- その後 `/merge <PR>` の手順（`MERGE_RESULT=NEEDS_REVIEW` なら `/review` → `/merge` をもう一度だけ行う）
- 手順 4（リリース）へ進む。

## 2. 処理する Issue を選ぶ

```bash
gh issue list --label factory --state open --json number,labels,createdAt \
  --jq '[.[] | select([.labels[].name] | (index("factory:blocked") or index("factory:in-progress")) | not)] | sort_by(.createdAt) | .[0].number'
```

- 番号が取れたらそれを使う。
- 取れなければ `/issue` の手順で1件起票し、その番号を使う。上限などで起票しなかった場合は手順 4 へ。
- `factory:in-progress` のまま PR が無い Issue（前回が途中で止まったもの）があれば、それを最優先で使う。

## 3. 実装 → レビュー → マージ

1. `/implement <Issue番号>` の手順 → PR 番号を得る
2. `/review <PR番号>` の手順 → `REVIEW_RESULT=APPROVE` でなければ終了
3. `/merge <PR番号>` の手順 → `MERGE_RESULT=MERGED` でなければ（`NEEDS_REVIEW` なら1回だけ 2→3 をやり直し）終了

## 4. リリース

`AUTO_RELEASE=true` なら `/release` の手順を行う。

## 5. 報告

最後に次の形で要約する（cron のログに残る）。

```
FACTORY_SUMMARY
issue: #<番号> <タイトル> / なし
pr: #<番号> / なし
review: APPROVE / BLOCKED / -
merge: MERGED / BLOCKED / -
release: RELEASED / BLOCKED / DEPLOY_FAILED / SKIPPED / -
```

終了時は必ず `dev` ブランチに戻り、作業ツリーがクリーンな状態にしておく。
