# DL Genie — Instagram Downloader (v12, English only)

DL Genie is a free, public-links-only Instagram downloader: 18 tools (video, Reels, photo, carousel, post, Story, Highlight, Story Viewer, Highlights Viewer, profile, DP, audio/MP3, thumbnail, HD video, IGTV, live, batch, caption extractor), 8 guides, a blog, and honest quality labels measured from the real file. English only since v11. v12 is the futuristic design overhaul (aurora glass design system, health version 12).

## Deploy (GitHub → Cloudflare Workers)

1. Push the repo root contents: `worker.js`, `wrangler.toml`, `build.mjs`, `content/`, `assets/`, `functions/`, `_headers`, `_redirects`, plus the generated pages (or push source only — the build regenerates everything).
2. Cloudflare dashboard → Workers & Pages → your project → Settings → Build: build command `node build.mjs`, deploy command `npx wrangler deploy`.
3. Push to GitHub; Cloudflare builds and deploys automatically.

## Blog posting

One Markdown file per post in `content/blog/` — see `BLOG-HOWTO.md`. Commit, push, done; sitemap and RSS regenerate.

## Go-live

Register dlgenie.com → add it as a custom domain on the Worker → submit `https://dlgenie.com/sitemap.xml` in Google Search Console → IndexNow key file is already in the package.
