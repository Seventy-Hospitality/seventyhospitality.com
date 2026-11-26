# seventyhospitality.com

The Seventy Hospitality website. It's static HTML, CSS and a little vanilla JavaScript: no build step, no framework, no dependencies.

```
├── index.html      # Home: full-screen slideshow, who we are, brands, what we offer, press
├── about.html      # About: our story, values, mission, team
├── terms.html      # Terms of Use (covers the site and the Club 70 app)
├── privacy.html    # Privacy Policy (covers the site and the Club 70 app)
├── team.html       # Redirects to about.html#team (kept so old links work)
├── contact.html    # Redirects to index.html#press (kept so old links work)
├── assets/
│   ├── site.css    # All styles
│   ├── motion.js   # Scroll reveals, sticky header, About page tone shifts and lit-up heading
│   ├── img/        # Photos, slideshow images and team/ portraits (SVG, tinted by CSS)
│   └── svg/        # Brand logos
├── favicon.png
└── CNAME           # Custom domain for GitHub Pages. Don't delete or rename it.
```

Fonts (Libre Caslon Display, Libre Caslon Text and Manrope) load from Google Fonts in each page's `<head>`.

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
3. If you changed `assets/site.css` or `assets/motion.js`, bump the `?v=` number on their links in every page's HTML (e.g. `site.css?v=10` → `?v=11`). Browsers keep old copies otherwise, and visitors won't see the change.
4. Open a pull request. When it merges to `main`, the site goes live.

The Club 70 member platform (API, admin web app, mobile app) lives in a separate repo: [Seventy-Hospitality/seventy](https://github.com/Seventy-Hospitality/seventy).
