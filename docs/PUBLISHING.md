# Blog publishing

Posts are Markdown files in `content/blog/<slug>.md` with front matter: title, date (YYYY-MM-DD), summary, tags, status.
Only `status: published` posts with a date on or before the build day are rendered. The sitemap picks them up automatically.

Daily flow (not active): write one post, commit it to the repo, Vercel rebuilds and deploys.
Rules for generated posts: real, checkable technical content with sources linked; no invented personal experience, benchmarks or test results; no copied text.
