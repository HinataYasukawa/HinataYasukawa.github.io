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

## 実行方法

ふだんは **GitHub Actions**（`.github/workflows/claude_factory_run.yml`）が、日本時間の 3時・9時・15時・21時に自動で1サイクル実行します。PC の電源は不要です。Actions 画面の「claude_factory_run」→「Run workflow」で手動実行もできます。

ローカルで動かす方法（下の「ローカル実行（予備）」）は、Actions が使えないときの予備です。

## GitHub Actions のセットアップ（1回だけ）

### 1. Claude のサブスクリプション用トークンを登録する

```bash
claude setup-token
```

表示されたトークンを、リポジトリの Settings → Secrets and variables → Actions → New repository secret で `CLAUDE_CODE_OAUTH_TOKEN` という名前で登録します。トークンはサブスクリプションに紐づく秘密情報なので、他の場所には貼らないでください。プランを変更したら発行し直してください。

### 2. GitHub のアクセストークン（PAT）を登録する

GitHub の Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token で、次の設定で作成します。

- Repository access: Only select repositories → `HinataYasukawa.github.io`
- Repository permissions:
  - Contents: Read and write
  - Issues: Read and write
  - Pull requests: Read and write
  - Actions: Read-only
  - Commit statuses: Read-only

作成したトークンを `FACTORY_GH_TOKEN` という名前で、1 と同じ場所に登録します。

### 3. 動作確認

このワークフローが main に入った後、Actions 画面から「claude_factory_run」を手動実行し、ログの最後の `FACTORY_SUMMARY` を確認します。

## ローカル実行（予備）

### 初回セットアップ（1回だけ）

#### 1. ファクトリー専用のクローンを作る

普段の作業フォルダとは別にしてください（ファクトリーはブランチを切り替えるため、作業中の変更とぶつかります）。

```bash
git clone https://github.com/HinataYasukawa/HinataYasukawa.github.io.git ~/factory/HinataYasukawa.github.io
cd ~/factory/HinataYasukawa.github.io
npm ci
```

#### 2. 認証を確認する

ファクトリーの GitHub 操作には、このリポジトリだけに権限を絞った fine-grained token を使います（`run.sh` が `~/.config/factory/gh-token` を読んで `GH_TOKEN` に設定します。無ければ中止します）。

1. GitHub → Settings → Developer settings → Fine-grained tokens → Generate new token
   - Repository access: `HinataYasukawa.github.io` のみ
   - 権限: Contents / Pull requests / Issues = Read and write、Actions / Commit statuses = Read-only（Workflows は付けない）
2. 保存する（入力は画面に出ません）

   ```bash
   mkdir -p ~/.config/factory && chmod 700 ~/.config/factory
   read -rs GH_PAT && printf '%s' "$GH_PAT" > ~/.config/factory/gh-token && unset GH_PAT
   chmod 600 ~/.config/factory/gh-token
   ```

対話で Claude Code を使うときも、同じトークンで起動すると sandbox の中から gh / git が使えます。

```bash
GH_TOKEN="$(cat ~/.config/factory/gh-token)" claude
```

```bash
claude                  # 一度起動し、/login でサブスクリプションのアカウントでログインしていることを確認
echo "$ANTHROPIC_API_KEY"   # 空であること（入っていると API 従量課金になる。run.sh でも外しています）
```

#### 3. 手動で1回試す

```bash
scripts/factory/run.sh
ls .factory/logs/        # ログを確認。最後の FACTORY_SUMMARY に結果が出ます
```

#### 4. ブランチ保護（CI 合格を必須にする）

ファクトリー用トークンには管理権限が無いので、この手順は普段の `gh auth login` のアカウントで実行します。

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

#### 5. cron に登録する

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
