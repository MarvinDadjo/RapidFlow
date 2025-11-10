# RapidFlow Website — Deployment Guide

This site is a static HTML/CSS/JS project. You can deploy it in minutes using any of the options below.

## Option A — Netlify (fastest)

- Drag-and-drop: go to `https://app.netlify.com/drop` and drop the project folder.
- Or connect via Git:
  - Push the project to GitHub/GitLab/Bitbucket.
  - In Netlify, click “Add new site” → “Import an existing project”.
  - Select the repo; publish directory: `.` (root).
  - The included `netlify.toml` is already configured.

## Option B — GitHub Pages (simple)

- Create a new GitHub repository and push the project files.
- In repo Settings → Pages:
  - Source: `Deploy from a branch`.
  - Branch: `main` and folder: `/root`.
- Optional: add a custom domain in Pages settings.
- Note: add `.nojekyll` (included) to prevent Jekyll processing if needed.

## Option C — Vercel (one-click)

- Go to `https://vercel.com/import` and select “Import project”.
- Choose this folder or connect your GitHub repo.
- Framework: `Other` (static site). Output directory: `.`.
- The included `vercel.json` is preconfigured for static hosting.

## Option D — Cloudflare Pages

- Go to Cloudflare Pages → “Create a project”.
- Connect the Git repository containing this project.
- Build settings: Framework preset `None`, build output: `.`.

## Custom Domain

- Netlify/Vercel/Cloudflare: add your domain in project settings and update DNS with A/ALIAS/CNAME as instructed.
- GitHub Pages: set the domain in Pages settings and add a `CNAME` file with your domain.

## Notes

- This is a single-page site (`index.html`) with in-page anchors; no special routing is required.
- If you later add routes, keep the SPA redirects in `netlify.toml` or `vercel.json`.
- Assets used: `Rapid_Flow_Logo.png`, `styles.css`, `script.js` — all referenced with relative paths.

## Quick Local Preview

- Windows: run `python -m http.server 8000` in the project folder and open `http://localhost:8000`.

---
Questions or issues? Feel free to ask.