# VenusAI

VenusAI is a multilingual, static website promoting accessibility and equal
participation for people with disabilities. It currently includes Persian,
English, and Arabic pages.

The site does not claim registered-charity status or documented program impact.
Donations are paused pending legal review, recipient verification, and
transparent use-of-funds reporting. The hero graphic is an original
illustration, not a photograph of real people.

The static pages can be cached for offline use after the first visit over HTTPS
or localhost. No external font download is required.

## Run locally

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Publishing

GitHub Pages is configured to deploy the static site through the workflow in
`.github/workflows/static.yml` whenever changes are pushed to `main`. The public
site is `https://khodaymehrabansalam.github.io/venusAi/` after a successful
deployment. Search engines can index it after publication; ranking and news
coverage cannot be guaranteed.
