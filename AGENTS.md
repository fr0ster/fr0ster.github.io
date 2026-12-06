# Blog maintenance

- Keep website content, source comments and documentation in English unless the author requests another language.
- Use Jekyll and Markdown with GitHub Pages-compatible gems. Keep dependencies minimal and pinned through committed lockfiles; install npm dependencies from the public registry only.
- Publish only author-supplied or explicitly approved articles; never fabricate personal history, claims, adoption metrics or placeholder articles.
- Verify project descriptions against their current public documentation. Do not modify linked repositories.
- Add articles to `_posts/YYYY-MM-DD-slug.md` with title, description, categories and tags; retain stable published URLs. Use descriptive alt text for images and fenced language-tagged code.
- Preserve responsive layouts, accessible navigation, light and dark themes, and no tracking. Keep Mermaid assets local and load them only when needed.
- Before publishing, run `npm ci --ignore-scripts`, `npm run assets`, `bundle install`, `JEKYLL_ENV=production bundle exec jekyll build --strict_front_matter`, and `python3 scripts/validate.py`.
- Update README and any affected guides with changes. Never commit credentials, generated site output or installed dependencies.
