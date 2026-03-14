# Tebex Store Template (red/black animated style)

Posodobljena verzija vključuje:
- boljše premium gumbe,
- dodane fonte (`Inter` + `Oxanium`),
- dropdown menije z fade-in animacijo,
- hero sliko, ki je raztegnjena čez celotno širino sekcije.

## Datoteke

- `index.html` – navbar, dropdown meniji, hero, kategorije, reviews.
- `styles.css` – redesign, animacije, hover efekti, font setup.
- `app.js` – render paketov in kategorij iz JSON.
- `categories/tebex-categories.json` – source za kategorije/pakete.

## Zagon

```bash
python3 -m http.server 8080
```

Odpri `http://localhost:8080/`.

## Hero slika (full-width)

Hero uporablja CSS spremenljivko `--hero-image` in je nastavljena na `background-size: cover`,
tako da gre slika **od levega do desnega roba** sekcije.

V `styles.css` zamenjaj:

```css
--hero-image: url('TVOJA-SLIKA');
```

## Priporočene dimenzije slike

Za čim bolj podoben rezultat kot screenshot:

- **Hero desktop:** `2560 x 1200 px` (ultra-wide videz) ali `2560 x 1440 px`
- **Hero mobile:** `1080 x 1920 px`
- Fokus glavnega lika daj na **desno stran** slike (cca desna tretjina),
  ker je na levi tekst + CTA.
- Format: WebP (75-85 quality) za hitrost nalaganja.
