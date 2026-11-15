# Petoskey Turnover

Marketing site for a vacation-rental turnover cleaning service in Petoskey, MI and the surrounding Little Traverse Bay area.

Plain static HTML, CSS and JavaScript. There is no build step and nothing to install.

## Structure

```
index.html        Single-page site: hero, services, how it works, service area, FAQ, quote form
css/styles.css    All styles (design tokens are at the top in :root)
js/main.js        Mobile nav, header scroll state, quote-form validation and submission
assets/           Favicon and other static assets
```

## Run locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Before launch

Search `index.html` for `TODO`:

- **Contact details**: the phone number, email and hours are placeholders.
- **Quote form backend**: set `data-endpoint` on `#quote-form` to a form service URL (Formspree, Basin, Getform, etc.). Until it is set, submitting the form opens the visitor's email app with the details pre-filled and addressed to `data-email`.
- **Service area and services**: adjust the town list and service cards to match what the business offers.

## Deploy

Any static host works: GitHub Pages, Netlify or Cloudflare Pages. Point it at the repository root; no build command is needed.
