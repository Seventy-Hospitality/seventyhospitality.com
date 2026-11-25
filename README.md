# seventyhospitality.com

The Seventy Hospitality website. It's static HTML and CSS: no build step, no framework, no dependencies.

```
├── index.html      # Home: brand panels for Yumpling, Club 70 and Lenny's
├── about.html      # About
├── team.html       # Team
├── contact.html    # Contact
├── terms.html      # Terms of Use (covers the site and the Club 70 app)
├── privacy.html    # Privacy Policy (covers the site and the Club 70 app)
├── assets/
│   ├── site.css    # All styles
│   ├── img/        # Photos
│   └── svg/        # Logos and icons
├── favicon.png
└── CNAME           # Custom domain for GitHub Pages. Don't delete or rename it.
```

Fonts (Manrope, Playfair Display, Tenor Sans) load from Google Fonts in each page's `<head>`.

## Running it locally

From the repo root:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Refresh the browser after you save a change.

Any static file server works. `npx serve .` does the same thing on http://localhost:3000. The port doesn't matter.

## Deploying

GitHub Pages serves this repo from the root of the `main` branch. **Merging to `main` publishes the site**, usually within a minute or two. There's nothing else to run.

- `terms.html` and `privacy.html` cover the Club 70 app too, and app store listings usually link to them. Keep those URLs working.
- Every file in this repo is publicly reachable on the site. Don't commit anything that shouldn't be public.

## Making changes

1. Branch off `main`: `git checkout -b my-change`
2. Edit the HTML and `assets/site.css`, and preview locally.
3. Open a pull request. When it merges to `main`, the site goes live.

The Club 70 member platform (API, admin web app, mobile app) lives in a separate repo: [Seventy-Hospitality/seventy](https://github.com/Seventy-Hospitality/seventy).
