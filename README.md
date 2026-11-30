# seventyhospitality.com

The Seventy Hospitality website. It's static HTML, CSS and a little vanilla JavaScript: no build step, no framework, no dependencies.

```
├── index.html      # Home: hero video, who we are, brands, what we offer
├── about.html      # About: our story, values, mission, team
├── contact.html    # Contact: form, email and media kit
├── terms.html      # Terms of Use (covers the site and the Club 70 app)
├── privacy.html    # Privacy Policy (covers the site and the Club 70 app)
├── team.html       # Redirects to about.html#team (kept so old links work)
├── assets/
│   ├── site.css    # All styles
│   ├── motion.js   # Scroll reveals, sticky header, About page contents and lit-up heading
│   ├── hero.js     # Home hero video (speed: data-speed in index.html) and rotating headline
│   ├── contact.js  # Sends the contact form; New York date and time
│   ├── img/        # Photos (WebP, two sizes each) and team/ portraits (tinted by CSS)
│   ├── video/      # Home hero video and its poster
│   └── svg/        # Brand logos
├── serve.py        # Local preview server
├── favicon.png
└── CNAME           # Custom domain for GitHub Pages. Don't delete or rename it.
```

Fonts (Libre Caslon Display, Libre Caslon Text and Manrope) load from Google Fonts in each page's `<head>`.

## Running it locally

From the repo root:

```bash
python3 serve.py
```

Then open http://localhost:8000. After you save a change, refresh the browser; there's no need to restart. To use another port: `python3 serve.py 8001`.

To stop the server, press `Ctrl+C` in its terminal (not `Ctrl+Z`, which pauses it and keeps the port). Run `python3 serve.py` to start it again. You only need to restart if you change `serve.py`.

If it says "Address already in use", or you can't find its terminal, stop whatever is using the port, then start again:

```bash
lsof -ti tcp:8000 -sTCP:LISTEN | xargs kill
```

Page links have no `.html` (`/about`, not `about.html`). GitHub Pages serves `about.html` at `/about` by itself, and `serve.py` does the same locally. A plain `python3 -m http.server` doesn't, so links would show "File not found". `npx serve .` also works.

## Deploying

GitHub Pages serves this repo from the root of the `main` branch. **Merging to `main` publishes the site**, usually within a minute or two. There's nothing else to run.

- `terms.html` and `privacy.html` cover the Club 70 app too, and app store listings usually link to them. Keep those URLs working, with and without `.html`.
- Every file in this repo is publicly reachable on the site. Don't commit anything that shouldn't be public.

## Contact form

The form on `contact.html` emails contact@seventyhospitality.com through [FormSubmit](https://formsubmit.co). There's no account or key.

- **First message:** FormSubmit sends that inbox a confirmation email. Click the link in it once. Until then nothing is delivered and visitors see the "didn't send" message. Test from the live site.
- **Changing the recipient:** edit the address in the form's `action`, then confirm the new one the same way.

## Making changes

1. Branch off `main`: `git checkout -b my-change`
2. Edit the HTML and `assets/site.css`, and preview locally.
3. If you changed `assets/site.css` or any script in `assets/`, bump the `?v=` number on their links in every page's HTML (e.g. `site.css?v=10` → `?v=11`). Browsers keep old copies otherwise, and visitors won't see the change.
4. Open a pull request. When it merges to `main`, the site goes live.

The Club 70 member platform (API, admin web app, mobile app) lives in a separate repo: [Seventy-Hospitality/seventy](https://github.com/Seventy-Hospitality/seventy).
