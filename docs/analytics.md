# Analytics

GA4 (`PUBLIC_GA_ID`, see `.env.example`) loads in production builds only, and only after the visitor clicks Accept on the consent banner.
Vercel Analytics and Speed Insights are cookieless, so they load in production without consent.

## Consent

- The banner (`src/components/Analytics.astro`) shows until the visitor chooses Accept or Decline.
- The choice is stored in `localStorage` under `gitty-analytics-consent` (`granted` or `denied`).
- With `denied` or no choice, `gtag.js` is never requested and `track()` is a no-op.
- A "Cookie settings" button in the footer (landing page and docs) re-opens the banner, so withdrawing is as easy as accepting.
- Decline sets `window['ga-disable-<ID>'] = true`, which stops an already-loaded `gtag.js` sending hits on the current page, and stores `denied` so GA does not mount on the next load.
- `track()` in `src/lib/analytics.ts` is a typed no-op outside production or without consent.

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
| `docs_search` | `query_length` | Search input, 1 s after the last keystroke, 2+ characters; length only, never the text (delegated `input` listener on Pagefind's input) | yes |
| `download_click` | `target` | Link to `github.com/RonenMars/Gitty/releases/latest` clicked (Installation page, `latest_release`). Checked before `github_click`, so it is not double counted. | yes |
