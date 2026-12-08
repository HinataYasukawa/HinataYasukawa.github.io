# ソフトウェアファクトリー

Claude Code CLI（ローカル・サブスクリプション利用）が自律的に次のサイクルを回します。

```
Issue 起票 → feature/<番号>-<内容> ブランチ → dev 向け PR → reviewer エージェントがレビュー・修正
→ CI（typescript_lint_check / nextjs_build_check）合格 → dev にスカッシュマージ → dev→main リリース → デプロイ
```

- 1回の実行で扱う Issue は1件。失敗した Issue には `factory:blocked` が付き、人間が対応するまで触りません。
- ルールは `.claude/CLAUDE.md` の「Software factory」、手順は `.claude/commands/*.md`、レビュー担当は `.claude/agents/reviewer.md`。
- 自動リリースを止めたいときは CLAUDE.md の `AUTO_RELEASE=true` を `false` に変更します。
- 自分で書いた Issue に `factory` ラベルを付けると、ファクトリーが拾って実装します。

## 初回セットアップ（1回だけ）

### 1. ファクトリー専用のクローンを作る

普段の作業フォルダとは別にしてください（ファクトリーはブランチを切り替えるため、作業中の変更とぶつかります）。

```bash
git clone https://github.com/HinataYasukawa/HinataYasukawa.github.io.git ~/factory/HinataYasukawa.github.io
cd ~/factory/HinataYasukawa.github.io
npm ci
```

### 2. 認証を確認する

```bash
gh auth status          # 未ログインなら gh auth login
claude                  # 一度起動し、/login でサブスクリプションのアカウントでログインしていることを確認
echo "$ANTHROPIC_API_KEY"   # 空であること（入っていると API 従量課金になる。run.sh でも外しています）
```

### 3. 手動で1回試す

```bash
scripts/factory/run.sh
ls .factory/logs/        # ログを確認。最後の FACTORY_SUMMARY に結果が出ます
```

### 4. ブランチ保護（CI 合格を必須にする）

```bash
for b in dev main; do
  gh api -X PUT "repos/HinataYasukawa/HinataYasukawa.github.io/branches/$b/protection" --input - <<JSON
{
  "required_status_checks": { "strict": false, "contexts": ["typescript_lint_check", "nextjs_build_check"] },
  "enforce_admins": true,
  "required_pull_request_reviews": null,
  "restrictions": null
}
JSON
done
```

これ以降、dev と main には直接 push できず、CI に合格した PR 経由でしか変更が入らなくなります。

### 5. cron に登録する

WSL では cron が自動で起動しないことがあります。先に起動してください。

```bash
sudo service cron start
crontab -e
```

例：1時間ごと（毎時0分）に実行する場合は、次の1行を追加します。

```
0 * * * * $HOME/factory/HinataYasukawa.github.io/scripts/factory/run.sh
```

使いすぎるとサブスクリプションの使用上限に達するので、間隔は様子を見て調整してください。止めたいときは `crontab -e` でその行を消すか、先頭に `#` を付けます。
