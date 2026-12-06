# Portfolio development guide

## Architecture

This is Vitor Altmann's static portfolio. Preserve vanilla HTML, CSS, and JavaScript modules. There is no application build step or backend. Node.js and jsdom are development dependencies for tests, not browser runtime dependencies.

- `index.html`: navigation, view templates, and metadata.
- `css/styles.css`: shared styles, theme tokens, and responsive layouts.
- `js/app.js`: hash routing, view rendering, carousel, and lightbox.
- `js/data.js`: curated projects and merging of the local synchronized catalog.
- `js/github-projects.json`: generated project metadata and READMEs.
- `js/posts.js`: local article metadata, ordered newest first.
- `js/readme.js`: sanitized Markdown rendering using vendored libraries.
- `js/kernel-background.js`, `js/kernel-source.js`: Canvas backdrop and attributed Linux source excerpt.
- `js/kernel-scene.js`: optional WebGL backdrop using a pinned Three.js CDN import.
- `js/terminal.js`: simulated browser terminal; does not execute system commands.
- `pdfs/`: published research; supplementary documents live in subdirectories.
- `scripts/sync-projects.py`: GitHub project synchronization, run by GitHub Actions.

Keep changes focused. Reuse existing templates and components, preserve theme variables, and do not introduce a framework or bundler. Use English identifiers and do not add inline code comments. Preserve third-party license notices.

## Routes and content

Supported routes are `#home`, `#projects`, `#project/<id>`, `#articles`, `#article/<id>`, and `#contact`. Preserve the legacy `#blog` and `#post/<id>` aliases. Hash routing works on static hosting without server rewrites.

Projects belong in `js/data.js` or the synchronized GitHub catalog. Do not hand-edit generated project metadata; update the source repository manifest or synchronization configuration. Project categories must match the filter buttons in `index.html`.

To publish research, add the PDF and its entry in `js/posts.js` in the same commit. Preserve existing article IDs and URLs. Article metadata must reflect the actual document. Do not invent dates, affiliations, or experimental results. The catalog is local; do not reintroduce per-visit GitHub API discovery. Do not restore removed Angular or Accounting articles.

Do not interpolate untrusted HTML. README content must pass through the existing sanitizer. Maintain keyboard navigation, focus states, responsive layouts, reduced-motion support, and descriptive link labels.

## Development and checks

Use Node.js 24.15 or newer in the 24 LTS series and Python 3.12 or newer.

```sh
npm ci
npm test
python -m unittest discover -s tests -v
python -m http.server 8000
```

The JavaScript checks cover README sanitization and article assets. Open the local site and check affected routes on desktop and mobile. Python checks validate project synchronization. Keep the runtime independent of `node_modules`.

## Publication

The portfolio uses GitHub Pages and the custom domain `vitoraltmann.dev`. Preserve `CNAME`, `.nojekyll`, relative asset URLs, and the existing Pages publication configuration. Vercel references in individual project descriptions concern those projects, not this site's hosting.

Use focused branches and conventional English commit messages. The default branch is `master`. See `README.md` for publishing articles, synchronization, and terminal behavior.
