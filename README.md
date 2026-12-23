# Nurpsy – nurpsy.no

Statisk nettside for Nurpsy (NUR UZBEK, org.nr. 938 959 811). Ren HTML, CSS og JavaScript, uten byggeverktøy, informasjonskapsler eller sporing. Skrifttypene ligger lokalt i `assets/fonts`, så ingen data sendes til Google.

## Innhold

| Fil / mappe | Hva |
|---|---|
| `index.html` | Forsiden |
| `personvern.html` | Personvernerklæring |
| `404.html` | Side for feil lenker |
| `assets/css/style.css` | Design (farger, skrift, layout) |
| `assets/js/main.js` | Mobilmeny og kontaktskjema (åpner e-post) |
| `assets/fonts/` | Cormorant Garamond og DM Sans (SIL Open Font License) |
| `assets/img/logo-hvit.svg` | Logo i toppmenyen |
| `assets/img/logo.svg`, `symbol.svg` | Logo i farger og symbol alene |
| `assets/img/om-meg.svg` | Bildet under «Om meg» (kan byttes til foto) |
| `assets/img/og-image.png` | Bildet som vises når siden deles på LinkedIn/Facebook |
| `assets/img/email-logo.png` | Logo til e-postsignaturen |
| `favicon.ico`, `assets/img/favicon.svg`, `apple-touch-icon.png` | Ikon i nettleserfanen |
| `CNAME` | Kobler siden til domenet nurpsy.no |
| `robots.txt`, `sitemap.xml` | For søkemotorer |

## Publisere på GitHub Pages (uten koding)

1. Logg inn på github.com og velg **New repository**. Navn: `nurpsy`. Velg **Public** (gratis GitHub Pages krever offentlig repo).
2. Klikk **uploading an existing file**, og dra inn **alt innholdet i denne mappen** (ikke selve mappen). Klikk **Commit changes**.
3. Gå til **Settings → Pages**. Under *Build and deployment* velger du **Deploy from a branch**, branch **main** og mappe **/ (root)**. Lagre.
4. Under *Custom domain* skal det stå `nurpsy.no` (hentes fra CNAME-filen). Lagre om nødvendig.

## Koble domenet nurpsy.no

Hos domeneleverandøren (der nurpsy.no er kjøpt), legg inn disse DNS-postene:

| Type | Navn | Verdi |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | `<ditt-github-brukernavn>.github.io` |

Det kan ta fra noen minutter til 24 timer før domenet virker. Når GitHub viser at domenet er godkjent, huk av **Enforce HTTPS** under Settings → Pages.

Kontroller gjeldende verdier i GitHubs veiledning: https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site

## Bytte logo og bilder

1. Gå til mappen `assets/img` på GitHub og klikk **Add file → Upload files**.
2. Last opp det nye bildet **med nøyaktig samme filnavn** som det gamle (f.eks. `logo-hvit.svg`). Da byttes bildet automatisk overalt.
3. Vil du bruke et foto under «Om meg»: last opp `om-meg.jpg`, åpne `index.html`, søk etter `om-meg.svg` og endre til `om-meg.jpg`. Anbefalt størrelse: 800 × 1000 px (stående).

## Endre farger

Åpne `assets/css/style.css`. Øverst i filen (linjen som starter med `:root`) står fargene:
`--night` (dyp grønn), `--night-2` (skoggrønn), `--light` (oransje). Endre HEX-koden og lagre.

## Endre innhold senere

Åpne `index.html` på GitHub, klikk blyanten (Edit), endre teksten og klikk **Commit changes**. Siden oppdateres automatisk etter 1–2 minutter.

## Før lansering

- [ ] Legg inn forretningsadresse i bunnteksten (e-handelsloven § 8 krever geografisk adresse).
- [ ] Bytt ut `om-meg.svg` med et portrett ved behov (se «Bytte logo og bilder»).
- [ ] Les gjennom personvernerklæringen og tilpass den til hvordan dere faktisk lagrer e-post og journalnotater.
