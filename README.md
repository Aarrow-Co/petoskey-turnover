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

- **Contact details**: the phone number is a placeholder until the 231-area Google Voice number is ready. The hours are a placeholder too. The contact email shown on the page is aarrowco@gmail.com.
- **Quote form**: submissions (the full form, plus the town and bedrooms carried over from the hero quote starter) are sent through [FormSubmit](https://formsubmit.co) and emailed to aarrowco@gmail.com. No account is needed, but:
  1. **Activate it.** The first submission does not get delivered: FormSubmit sends an activation email to aarrowco@gmail.com, and that link has to be confirmed before any quote requests arrive. Send one test request after deploying to trigger it.
  2. **Hide the address.** The activation email also gives a random-string alias. Replace the address in `data-endpoint` on `#quote-form` with it (`https://formsubmit.co/ajax/<alias>`) so the address no longer appears in the form's code. (It is still shown on purpose as the contact email and used for the backup email link.)
  
  If sending fails, the form keeps everything the visitor typed and offers a pre-filled email to `data-email` (aarrowco@gmail.com) instead. If `data-endpoint` is emptied, the form falls back to opening the visitor's email app.
- **Claims**: the "Local, consistent, and accountable" list (insured, background-checked, consistent crews) must match what the business can actually promise.
- **Service area and services**: adjust the town lists (hero quote starter, service area, and quote form) and the services list to match what the business offers.
- **Sample report**: the "Lakeview Cottage" card in the hero is labelled as a sample; swap in a real (anonymised) report if you have one.

## Deploy

Any static host works: GitHub Pages, Netlify or Cloudflare Pages. Point it at the repository root; no build command is needed.
