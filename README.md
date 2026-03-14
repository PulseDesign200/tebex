# Tebex Store Template (HTML + CSS + JS)

Ta repozitorij vsebuje **originalno front-end predlogo** za Tebex trgovino:
- HTML stran,
- CSS stil,
- JS render paketov iz JSON datoteke,
- generator Markdown pregleda paketov.

## Datoteke

- `index.html` – glavna storefront stran.
- `styles.css` – stilizacija kategorij in paketnih kartic.
- `app.js` – nalaganje `categories/tebex-categories.json` in render na strani.
- `categories/tebex-categories.json` – kategorije + paketi + cene + opisi.
- `scripts/generate-tebex-packages.js` – generira `output/packages-preview.md`.
- `output/packages-preview.md` – primer pregleda paketov.

## Zagon front-enda

Za pravilen `fetch` JSON datoteke uporabi lokalni strežnik (ne odpiraj samo `file://`).

```bash
python3 -m http.server 8080
```

Potem odpri:

- `http://localhost:8080/`

## Generator pregleda paketov

```bash
node scripts/generate-tebex-packages.js
```

## Prilagoditve

1. V `categories/tebex-categories.json` spremeni kategorije/pakete/cene.
2. V `app.js` na gumb `Buy now` poveži pravi Tebex checkout URL.
3. Po potrebi vizualno prilagodi `styles.css` (barve, spacing, layout).
