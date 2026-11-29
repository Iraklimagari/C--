# Hairforce #1 – Beauty & Barbershop

One-page website (HTML, CSS, a little JS – no build step).
Open `index.html` in a browser or serve the folder with any static server.

## Structure
- `index.html` – Hero, Unser Team, Unsere Projekte, Kontakt, Footer
- `css/style.css` – layout, colours (from the hero photo), scroll pop-ups
- `js/main.js` – contact links + pop-up animations (once, on scroll)
- `img/` – hero photo (webp/jpg, phone crop), logo (`logo.svg`, `logo-light.svg`)
- `fonts/` – Instrument Serif + Inter, self-hosted (no Google Fonts request)

## Still missing (placeholders on the page)
- WhatsApp number and phone number → `js/main.js` (`WHATSAPP`, `PHONE`)
- Address, opening hours, map / shop photo → `index.html`, section `#kontakt`
- Team photos, names, roles → section `#team`
- Haircut photos → section `#projekte` (replace the `.ph` blocks with `<img>`)
- Instagram link → `.work__more`
- Impressum and Datenschutz pages (required in Germany before going live)
