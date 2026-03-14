# Tebex kategorije in predloge paketov

Ta repozitorij vsebuje **originalne** predloge za Tebex trgovino (ne kopije iz drugih strani),
ki jih lahko prilagodiš svojemu strežniku in kategorijam.

## Kaj je vključeno

- `categories/tebex-categories.json` – strukturirane kategorije in paketi.
- `scripts/generate-tebex-packages.js` – skripta, ki iz JSON predloge izdela Markdown pregled.
- `output/packages-preview.md` – primer generiranega pregleda paketov.

## Uporaba

```bash
node scripts/generate-tebex-packages.js
```

Po zagonu dobiš datoteko `output/packages-preview.md`, ki jo lahko uporabiš kot checklisto
pri ročnem vnosu paketov v Tebex panel.

## Priporočene kategorije

1. Membership / VIP
2. Vozila
3. Orožja
4. Utility (sloti, preimenovanja, unban)
5. Bundle paketi

## Naslednji koraki

- zamenjaj cene in opise;
- nastavi komande, ki se izvedejo po nakupu;
- dodaj lokalizirane opise (SI/EN), če prodajaš širše.
