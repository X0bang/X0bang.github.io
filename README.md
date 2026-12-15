# x0bang.github.io

Personal academic homepage of Boyue Zhang. Hugo, no third-party theme, no
JavaScript framework.

## Running it

Needs Hugo **extended** 0.164.0 or newer, the version pinned in the deploy
workflow.

```bash
hugo server -D        # http://localhost:1313/
hugo build --gc       # production build into ./public
```

## Where things live

| What | Where |
| --- | --- |
| Site config, social links, cover artwork | `hugo.toml` |
| Home page bio | `content/_index.md` |
| Projects | `content/projects/*.md` |
| CV page | `content/cv/_index.md`. The page is the CV; no PDF is published |
| Timeline, honours | `data/timeline.yml`, `data/honors.yml` |
| Chinese copy of a page | the `.zh.md` beside it, `data/zh/`, `i18n/zh.yaml` |
| Layouts, styles, behaviour | `layouts/`, `assets/css/main.css`, `assets/js/main.js` |
| Cover animation | `structure-analysis/` (see its README) |
| Diagrams drawn by script | `figures/` (see its README) |

## Deployment

Every push to `main` runs `.github/workflows/hugo.yml`, which builds with the
pinned Hugo version and publishes to GitHub Pages at `x0bang.github.io`.

Repository settings → Pages → Build and deployment → Source must be
**GitHub Actions**, and the Custom domain field must be **empty**. Set it and
`x0bang.github.io` starts redirecting there instead of serving the site.

To build the same site for another host, override the base URL:

```bash
hugo --gc --minify --baseURL https://example.com/
```

## Third-party material

Institution and competition logos under `assets/images/logos/` are the
trademarks of their respective owners, reproduced unaltered to identify the
institutions attended and the awards received. No affiliation or endorsement is
implied. Inter and IBM Plex Mono are used under the SIL Open Font License.
