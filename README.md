# tngdev9 Portfolio — GitHub Pages Static Site

This is a ready-to-deploy static site for GitHub Pages. It's a general-purpose portfolio site that links to published Azure Blob assets and live Azure VM endpoints — no project source code included.

## Structure

```
github-site/
├── index.html          # Landing page — featured project + live endpoints
├── demo.html           # Project demos — videos, tours, coming-soon placeholders
├── docs.html           # Architecture & operations documentation
├── CNAME               # Custom domain (tngdev9.github.io)
├── README.md           # This file
├── assets/
│   ├── css/style.css   # Responsive styles, dark/light theme
│   └── js/main.js      # Full i18n (EN/ZH), theme toggle, copy buttons, scroll reveal
└── demo/
    ├── poster-en.jpg
    ├── poster-zh.jpg
    ├── tour2_en_poster.jpg
    └── tour2_zh_poster.jpg
```

## Deploy to GitHub Pages

1. Create a new repo under `tngdev9` (e.g., `tngdev9.github.io` or `portfolio`)
2. Copy this folder's contents to the repo root
3. Enable GitHub Pages in repo settings:
   - Source: Deploy from a branch
   - Branch: `main` / root folder
4. Your site will be live at `https://tngdev9.github.io/<repo-name>/` or `https://tngdev9.github.io/` if using `tngdev9.github.io`

## Content Sources

All media assets are served from Azure Blob (`ragrecepshare7054`) with read-only SAS URLs valid until **2036-11-30**:

| Asset | Blob URL |
|-------|----------|
| Demo (EN) | `.../demo/rag-receptionist-demo-en.mp4` |
| Demo (ZH) | `.../demo/rag-receptionist-demo-zh.mp4` |
| Tour (EN) | `.../demo/tour2_en.mp4` |
| Tour (ZH) | `.../demo/tour2_zh.mp4` |
| Posters | `.../demo/*_poster.jpg` |
| Architecture PDF | `.../demo/architecture.pdf` (placeholder SAS) |

## Live Endpoints

The site links to your live Azure deployment:
- **App / LiveKit**: the `sslip.io` hostnames above the load balancer — retired
  (the Azure subscription behind the deployment is disabled)

## Features

- Dark/light theme toggle (persisted in localStorage)
- EN/ZH language toggle (detects system language on first visit, persisted)
- Responsive, accessible design
- Video players with poster frames from Azure Blob
- Code copy buttons
- Smooth scroll, card reveal animations
- Pure HTML/CSS/JS — no build step required

## Adding More Projects

To add a new project to `demo.html`:
1. Copy an existing `<article class="video-card">` block
2. Update the video source URLs to your Azure Blob assets
3. Update the `data-i18n` keys and add translations to `assets/js/main.js`
4. Add a new project card to the grid

## No Build Step

Pure HTML/CSS/JS — just push to GitHub and enable Pages.