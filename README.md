# RAG Receptionist — GitHub Pages Static Site

This is a ready-to-deploy static site for GitHub Pages. It links to your published Azure Blob assets and the live Azure VM — no project code included.

## Structure

```
github-site/
├── index.html          # Landing page
├── demo.html           # Demo videos page
├── docs.html           # Architecture documentation
├── CNAME               # Custom domain (tngdev9.github.io)
├── assets/
│   ├── css/style.css   # Styles
│   └── js/main.js      # Interactivity (theme, lang, copy, scroll)
└── README.md           # This file
```

## Deploy to GitHub Pages

1. Create a new repo under `tngdev9` (e.g., `rag-receptionist-site`)
2. Copy this folder's contents to the repo root
3. Enable GitHub Pages in repo settings:
   - Source: Deploy from a branch
   - Branch: `main` / `root`
4. Your site will be live at `https://tngdev9.github.io/rag-receptionist-site/`

## Content Sources

All assets are served from Azure Blob (`ragrecepshare7054`) with read-only SAS URLs valid until **2036-11-30**:

| Asset | Blob URL |
|-------|----------|
| Demo (EN) | `.../demo/rag-receptionist-demo-en.mp4` |
| Demo (ZH) | `.../demo/rag-receptionist-demo-zh.mp4` |
| Tour (EN) | `.../demo/tour2_en.mp4` |
| Tour (ZH) | `.../demo/tour2_zh.mp4` |
| Posters | `.../demo/*_poster.jpg` |
| Architecture PDF | `.../demo/architecture.pdf` (placeholder sig) |

## Live Endpoints

The site links to your live Azure deployment:
- **App**: `https://4-198-105-128.sslip.io`
- **LiveKit**: `https://livekit-4-198-105-128.sslip.io`

## Features

- Dark/light theme toggle (persisted)
- EN/ZH language toggle (demo)
- Responsive, accessible
- Video players with poster frames from Blob
- Code copy buttons
- Smooth scroll, card reveal animations
- Copy-to-clipboard for code blocks

## No Build Step

Pure HTML/CSS/JS — just push to GitHub and enable Pages.