# Scott Fenton • scottffenton.com

Astro builds one static page. Content and project dialogs render at build time. JavaScript handles the wave, theme, navigation, local time and dialogs.

## Edit the site

Open [src/content](src/content) in GitHub, choose a Markdown file, click the pencil, then commit to a new branch and open a PR. Keep keys and delimiters intact. The text below the second `---` is Markdown.

| File | Purpose |
| --- | --- |
| [about.md](src/content/about.md) | Name, location and byline |
| [experience.md](src/content/experience.md) | Role, career narrative and skills |
| [projects.md](src/content/projects.md) | Closed-source note |
| [projects/](src/content/projects/) | Individual names, summaries, tags and write-ups |
| racing.md, physics.md, making.md | Interests |
| [contact.md](src/content/contact.md) | Contact text and email address |

Use Node 24.14+ and Python 3 (test server). Run `npm ci`, `npx playwright install chromium`, then `npm run dev`. Use `npm run format` before committing. Run `npm run validate` to check formatting, JavaScript syntax, the production build, HTML structure and browser behavior on two screen sizes. Browser tests include local fragment links, dialogs, accessibility checks and both color themes.

## Owner setup before the first merge

The repository files alone cannot activate protections. From the proposed branch, inspect [scripts/configure.mjs](scripts/configure.mjs) before running it. Use a local GitHub CLI session signed in as Method5440 with repository administration and environment access. Never put administrator credentials into Actions.

1. Run `node scripts/configure.mjs` for an offline preview.
2. Run `node scripts/configure.mjs --apply`. This creates or updates the four named Portfolio rulesets, disables auto-merge if enabled, sets the merge-approval reviewer and configures tag-only production. It stops on API errors and can be rerun. Check Settings → Rules → Rulesets and Settings → Environments. Verify that squash merging is enabled.
3. If CI ran before setup, rerun all jobs. For a new revision, wait for Validate portfolio. In Actions open Portfolio review → Review deployments, select merge-approval and approve the job. GitHub must record the owner’s approval for that run. No environment secrets belong in merge-approval.
4. Review the diff and check the head SHA again. Resolve discussions and squash merge as the owner. The merge-authority ruleset allows only the owner a PR-only bypass of the update restriction. The separate quality ruleset has no bypass. No formal self-approval of a GitHub PR is required.
5. Check that an unapproved PR cannot merge before relying on the rules. Review workflow changes particularly carefully. The checks run from the proposed revision and cannot independently protect their own definitions. Keep writes and admin access limited to trusted identities. A tool acting as the owner shares the owner’s privileges.

## Cloudflare Pages

Keep Namecheap DNS unchanged for the first test. In a free Cloudflare account, create a Direct Upload Pages project with production branch main. With the locked Wrangler dependency installed you can run:

```sh
npx wrangler login
npx wrangler whoami
npx wrangler pages project create scottffenton --production-branch main
```

If the name is taken, choose another and use that exact name below. Do not enable automatic branch deployments. In Cloudflare create a custom API token restricted to this account with Account → Cloudflare Pages → Edit. Use a separate account if you need to isolate other Pages projects.

In GitHub Settings → Environments → production, verify only tags matching v* can deploy. Add CLOUDFLARE_API_TOKEN as an environment secret and CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_PROJECT_NAME as environment variables. Never commit the token. Wait to tag until ready to publish publicly.

## Release and rollback

Merging to main does not deploy. After merging, update local main and check the intended SHA. Create a fresh tag such as `git tag -a v1.0.0 -m "First public release"` and push just that tag with `git push origin refs/tags/v1.0.0`. Use stable vMAJOR.MINOR.PATCH tags. Only create them on reviewed main revisions. The release workflow checks ancestry, validates and uploads the tested dist directory. Only the final step receives the API token. Never move a release tag. For rollback, revert via PR and issue a new patch tag, or roll back to a previous successful deployment in Pages for an urgent recovery.

Verify the pages.dev URL. When ready to switch DNS, add scottffenton.com to Cloudflare, check DNSSEC and all existing DNS records including email, then change nameservers at Namecheap. Attach scottffenton.com and www.scottffenton.com in Pages → Custom domains. Check both HTTPS addresses before announcing.
