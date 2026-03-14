# Tebex Store Template (red/black animated style)

Ta verzija ima redesign z močnim red/black videzom, animacijami in hover efekti na gumbih.

## Datoteke

- `index.html` – topbar, ticker, hero, feature cards, packages, reviews.
- `styles.css` – celoten vizual (animacije, hover, responsive).
- `app.js` – render paketov/kategorij iz JSON.
- `categories/tebex-categories.json` – source za kategorije in pakete.
- `scripts/generate-tebex-packages.js` – generator `output/packages-preview.md`.

## Zagon

```bash
python3 -m http.server 8080
```

Odpri `http://localhost:8080/`.

## Priporočene dimenzije slik za ozadje

Če boš dodal custom hero/section background slike, uporabi:

- **Hero background (desktop): 2560 x 1440 px** (16:9)
- **Hero focus subject safe area:** center-right ~35% širine
- **Section background (reviews/release): 1920 x 1080 px**
- **Mobile fallback:** 1080 x 1920 px
- Format: WebP (kvaliteta ~75-85) ali PNG če rabiš transparentnost

To pokrije večino monitorjev brez raztegovanja in z dobro ostrino.

## Opomba

Design je narejen v istem premium vibe stilu (dark + red + glow + card borders + ticker + CTA animacije),
pripravljen za hitro personalizacijo z lastnimi slikami/logotipom.
