# Hairforce #1 – Beauty & Barbershop

One-page website (HTML, CSS, a little JS – no build step).
Open `index.html` in a browser or serve the folder with any static server.

## Structure
- `index.html` – Hero, Unser Team, Unsere Projekte, Kontakt, Footer
- `css/style.css` – layout, colours (from the hero photo), scroll pop-ups
- `js/main.js` – contact links + pop-up animations (once, on scroll)
- `img/` – hero photo (webp/jpg, phone crop), logo (`logo.svg`, `logo-light.svg`)
- `fonts/` – Instrument Serif + Inter, self-hosted (no Google Fonts request)

## Shop details (from the Google listing)
- Hairforce#1 Beauty & Barbershop, Im Harsewinkel 9, 46284 Dorsten-Hervest
- Telefon 02362 9685163 (`js/main.js` → `PHONE`)
- Di–Fr 09:00–18:00, Sa 09:00–15:00, Mo + So geschlossen
- 4,9 Sterne bei 339 Google-Bewertungen (Stand 29.11.2026 – bei Bedarf aktualisieren)

## Still missing (placeholders on the page)
- WhatsApp number → `js/main.js` (`WHATSAPP`); until then WhatsApp buttons scroll to Kontakt
- Instagram link → `.work__more`
- Team photos, names, roles → section `#team`
- Haircut photos → section `#projekte` (replace the `.ph` blocks with `<img>`)
- Impressum and Datenschutz pages (required in Germany before going live)
