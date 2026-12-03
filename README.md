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

- **Phone number**: (616) 330-5645 is a temporary number until the 231-area Google Voice number is ready. When it is, replace it in three places: the Phone line in the contact list in `index.html` (search for `TODO: phone`), `"telephone"` in the JSON-LD block in `<head>`, and the backup message in `js/main.js`.
- **Contact details**: the email shown on the page is aarrowco@gmail.com. Hours are Monday to Friday, 9 AM to 5 PM, on the page and in the JSON-LD `openingHoursSpecification`; change both together.
- **Quote form**: submissions (the full form, plus the town and bedrooms carried over from the hero quote starter) are sent through [FormSubmit](https://formsubmit.co) and emailed to aarrowco@gmail.com. The form is activated, and `data-endpoint` on `#quote-form` uses FormSubmit's alias (`https://formsubmit.co/ajax/7981d018630e48e4243696763c2a5ced`) so the address doesn't appear in the form's code. (It is still shown on purpose as the contact email and used for the backup email link.) To send submissions somewhere else, point the endpoint at the new address and confirm FormSubmit's activation email again.

  If sending fails, the form keeps everything the visitor typed and offers a pre-filled email to `data-email` (aarrowco@gmail.com) instead. If `data-endpoint` is emptied, the form falls back to opening the visitor's email app.
- **Claims**: the "Local and accountable" list should only promise what the business can deliver.
- **Service area and services**: adjust the town lists (hero quote starter, service area, and quote form) and the services list to match what the business offers.
- **Sample report**: the "Lakeview Cottage" card in the hero is labelled as a sample; swap in a real (anonymised) report if you have one.

## Deploy

The site is set up for GitHub Pages from the `main` branch (the empty `.nojekyll` file makes Pages serve the files as-is). To turn it on: repository **Settings → Pages → Build and deployment**, Source **Deploy from a branch**, branch **main**, folder **/ (root)**. The site then appears at `https://aarrow-co.github.io/petoskey-turnover/` within a few minutes. Publishing Pages from a private repository needs a paid GitHub plan; on a free plan the repository has to be public.

Any other static host (Netlify, Cloudflare Pages) also works: point it at the repository root; no build command is needed.
