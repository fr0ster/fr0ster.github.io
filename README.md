# Engineering Intelligence

A personal technical journal by Oleksii Kyslytsia, published at [fr0ster.github.io](https://fr0ster.github.io). Built with Jekyll, Markdown and GitHub Pages.

## Local development

Install Ruby 3.3 with Bundler, Node.js 22 or later, and Python 3. Then run:

```sh
bundle install
npm ci --ignore-scripts
npm run assets
bundle exec jekyll serve
```

Open http://localhost:4000. To validate a production build:

```sh
JEKYLL_ENV=production bundle exec jekyll build --strict_front_matter
python3 scripts/validate.py
```

Mermaid is a pinned npm dependency copied locally at build time, not loaded through a CDN. It runs only when a page contains a Mermaid diagram. Theme preferences stay in the browser; there is no analytics.

## Publishing articles

Create `_posts/YYYY-MM-DD-slug.md` using the following front matter (replace every value with the actual article metadata):

```yaml
---
title: "Article title"
description: "A concise summary for search and social previews."
categories: [Agent architecture]
tags: [MCP, RAG]
---
```

Write the body in Markdown. Use fenced code blocks with language identifiers, including `mermaid` for diagrams. Place article assets under `assets/images/articles/<slug>/`; reference them with root-relative paths and add meaningful alternative text. Set `image: /assets/images/articles/<slug>/cover.png` to override the default social preview. Use 1200 × 630 pixel preview images. Dates and filenames determine chronology; reading time is calculated automatically.

For an article with a matching print edition, set `print_edition: true` to use its compact heading and table styles. Keep the text and tables in Markdown. Original figures can use HTML `figure` and `figcaption` elements with descriptive alt text and a link to the full-resolution image.

Do not create empty or placeholder posts. Preview locally before pushing.

## Deployment

GitHub Pages must use **GitHub Actions** as its source (Settings → Pages). Pull requests validate the build. Pushes to `main` build, validate and deploy it to GitHub Pages. No external hosting or paid services are required.

## Organization

- `_posts/`: published articles
- `_layouts/`, `_includes/`: reusable templates
- `_data/`: navigation and verified project information
- `assets/`: styles, scripts and images
- `scripts/`: asset preparation and build checks
- `.github/workflows/`: automated validation and deployment
