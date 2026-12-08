# Analytics

GA4 (`PUBLIC_GA_ID`, see `.env.example`), Vercel Analytics and Speed Insights load in production builds only.
No consent banner exists yet; see the open decision in the PR notes.
`track()` in `src/lib/analytics.ts` is a typed no-op outside production.

## UTM convention

Tag every inbound link we control. All values lowercase, hyphen-separated, no spaces.

| Param | Rule | Examples |
|---|---|---|
| `utm_source` | Where the link is posted | `github`, `hn`, `reddit`, `x`, `newsletter` |
| `utm_medium` | Kind of placement | `readme`, `post`, `comment`, `email`, `social` |
| `utm_campaign` | Launch or theme, `<yyyy>-<mm>-<slug>` | `2026-12-launch`, `2026-12-async-git` |

Optional: `utm_content` to tell two links in one placement apart (`hero-cta`, `footer-link`).
Example: `https://gittykit.dev/?utm_source=github&utm_medium=readme&utm_campaign=2026-12-launch`

## Events

| Event | Params | Fired when | Wired |
|---|---|---|---|
| `cta_click` | `label`, `location` | `.btn-primary` clicked (Get Started, Read the Docs) | yes |
| `github_click` | `location` | Link to `github.com/RonenMars/Gitty` clicked | yes |
| `install_command_copy` | `source` | Copy button on a code block containing `.package(url` or `swift package` (docs pages) | yes |
| `docs_search` | `query` | Search submitted | no, Starlight's Pagefind UI has no hook; add when the search component is overridden |
| `download_click` | `target` | Download link clicked | no, the site has no download links yet |
