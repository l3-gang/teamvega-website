# Publish Rules for teamvega.space

Read this before any commit, push, merge, or deploy. It applies to every agent and every future version.

## Setup (as inspected)

- Remote name: `teamvega-website` (`https://github.com/l3-gang/teamvega-website.git`). There is no remote called `origin`.
- Only branch: `master`. The live site is served from the repo root by GitHub Pages with a `CNAME` file for `teamvega.space`. Before the first publish, confirm in GitHub: Settings > Pages > Source is "Deploy from a branch" with branch `master`, folder `/ (root)`. If it differs, adapt the steps below.
- Anything that lands on `master` of the remote goes live within a few minutes. Treat a push to `master` as a production deploy.

## Hard rules

1. NEVER commit, push, merge, tag-push, or force-push without explicit confirmation from the user in the current conversation. Always ask which files or changes to include.
2. Preview locally first. Serve on port `4173` (`python -m http.server 4173 --bind 127.0.0.1`). Never use port 8080 (the user runs another app on it).
3. Never force-push `master`. Never delete or move a `backup/*` branch or a `live-*` tag.
4. Never touch the `CNAME` file. Deleting it breaks the custom domain.
5. Never commit secrets, scratch files, `.impeccable/` or `.agents/` work files, or browser evidence images unless the user asks.
6. Do not publish with em dashes (`—`, `&mdash;`) in copy.

## One-time backup of the current live site

The old site must be saved before the first new version is published. Do this only after the user confirms:

```powershell
git fetch teamvega-website
# Snapshot exactly what is live right now (the remote master, not local work)
git tag live-v1-2026-12-23 teamvega-website/master
git branch backup/live-v1 teamvega-website/master
git push teamvega-website live-v1-2026-12-23 backup/live-v1
```

- The tag is the permanent, immutable snapshot. The branch is a convenient copy.
- Use a new tag and branch for each later release (see below). Name them `live-vN-YYYY-MM-DD` and `backup/live-vN`.
- GitHub Pages only serves the configured branch, so `backup/*` branches are not publicly visible on the site. They exist only as restore points.

## Publish workflow (every release)

1. Get the user's explicit go-ahead and the list of files to include.
2. Verify the working tree locally:
   - Preview at `http://127.0.0.1:4173/` and check every changed page.
   - Run `git status` and `git diff --stat` and show the user what will go out.
3. Snapshot what is live right now (skip if the tag for the current live version already exists):
   ```powershell
   git fetch teamvega-website
   git tag live-vN-YYYY-MM-DD teamvega-website/master
   git branch backup/live-vN teamvega-website/master
   git push teamvega-website live-vN-YYYY-MM-DD backup/live-vN
   ```
   `vN` is the version being replaced, not the new one.
4. Work on a release branch, not directly on `master`:
   ```powershell
   git switch -c release/vN+1
   git add <only the files the user approved>
   git commit -m "release vN+1: <short summary>"
   ```
5. Optional dry run: push the release branch (`git push teamvega-website release/vN+1`) and review the diff on GitHub. This does not change the live site, since Pages serves `master` only.
6. After the user confirms the final go-ahead, publish by fast-forwarding `master`:
   ```powershell
   git switch master
   git merge --ff-only release/vN+1
   git push teamvega-website master
   ```
   If the fast-forward fails, stop and tell the user. Do not force.
7. Verify after the Pages build (usually 1 to 3 minutes). Hard-refresh `https://teamvega.space/`, bump cache-bust query strings (`style.css?v=N`, `script.js?v=N`) in HTML if assets look stale, and report back.
8. Tag the new release: `git tag live-vN+1-YYYY-MM-DD` and push the tag.

## Rollback (revert to the backup)

Use a revert commit so history is never rewritten. This is the default.

```powershell
git fetch teamvega-website
git switch master
git pull teamvega-website master
# Restore the whole tree to the backup snapshot as a new commit
git checkout live-vN-YYYY-MM-DD -- .
git commit -m "rollback: restore live-vN snapshot"
git push teamvega-website master
```

Notes:
- Run the rollback only when the user asks for it.
- If the snapshot removed files that the new version added, run `git rm` on those leftovers before committing, or use `git revert <release-commit-range>` instead.
- `CNAME` must still exist after the rollback.
- Only use a force-push as a last resort, and only with the user's explicit approval for that exact command.

## Viewing the old version without touching the live site

- Local: `git worktree add ../TeamVega-backup live-vN-YYYY-MM-DD`, then serve that folder on a different port (for example `python -m http.server 4174 --bind 127.0.0.1`).
- Public staging (optional): a GitHub Pages deploy of a second repo or a Netlify/Vercel preview of the `release/*` branch can show the new site on a separate URL before it replaces `teamvega.space`. This requires the user to set it up.

## Version log

Keep this table up to date after every publish.

| Version | Date | Git tag | Backup branch | Notes |
|---|---|---|---|---|
| v1 (original) | before 2026-12-23 | `live-v1-2026-12-23` | `backup/live-v1` | Site live on teamvega.space before the redesign. Restore point. |
| v2 (redesign) | 2026-12-23 | `live-v2-2026-12-23` | `release/v2` | Dark scroll-choreographed hero, V1, Guided Parafoil CanSat, VegaBond placeholder, events restructure, favicons. Published to master (commit 5cf7e3a). Restore point before v3. |
| v3 | 2026-12-24 | `live-v3-2026-12-24` | `backup/live-v3` | Homepage intro autoscroll (stops on user input). Restore point before v4. |
| v4 | 2026-12-25 | `live-v4-2026-12-25` | `release/v4` | Replace VegaBond tab with More Projects (Coming Soon™) using Supersonic CFD cutout. |
