# Vaste gasten? Laat ze direct bestellen.

De reclame duurt 20 seconden. Eerst zwaait het afhaaltasje. Dan kiest de gast een burger, klinkt de keukenbel en verschijnt de bon. De laatste twee scènes leggen de 0% commissie van Lorvex uit en nodigen uit voor de proefmaand.

| Bestand in `public/bestellen/` | Gebruik |
| --- | --- |
| `lorvex-breed.mp4` | Liggende reclame op de website, 1920 × 1080 |
| `lorvex-verticaal.mp4` | Staande reclame voor mobiel en Reels, 1080 × 1920 |
| `lorvex-logo.mp4` | Logo met jingle op een donkere achtergrond, 4 seconden |
| `lorvex-tas.webp` | Transparante illustratie op de homepage |
| `vaste-gasten.jpg` | Voorbeeld bij het delen van de homepage |

De illustraties en choreografie staan in `teken.py`. De twee delen van het beeldmerk en het woordmerk komen uit de officiële compacte Lorvex-SVG. De letters komen uit de bestaande Fontsource-pakketten. De muziek en geluidseffecten worden in `muziek.py` gesynthetiseerd. De reclame heeft geen gesproken tekst. De boodschap staat in beeld en bij de speler is een tekstalternatief beschikbaar.

## Zelf renderen

Voor een gewone websitebuild volstaan de meegeleverde bestanden. Voor aanpassingen aan de animatie zijn Python 3.12 en FFmpeg met libx264 en AAC nodig. Voer vanuit de hoofdmap met de Node-dependencies geïnstalleerd de volgende opdrachten uit in een aparte Python-omgeving.

```sh
python -m pip install -r design/spot/requirements.txt
python design/spot/film.py out/spot sheet
python design/spot/film.py out/spot
python design/spot/middelen.py out/spot
```

Gebruik als laatste argument van `film.py` eventueel alleen `breed`, `verticaal` of `logo`. Controleer de beelden en het geluid voordat je de definitieve bestanden naar `public/bestellen/` kopieert. Werk bij verandering van de lengte of de boodschap ook de speler en de videogegevens op de homepage bij. De oude productfilm gebruikt `lorvex.mp4` en `lorvex-mobiel.mp4`.

## Tekst bij de verticale video

Bestellen je vaste gasten elke vrijdag hetzelfde? Geef ze een eigen bestellink. Je kunt Thuisbezorgd blijven gebruiken om nieuwe gasten te bereiken. Op rechtstreekse bestellingen rekent Lorvex 0% commissie. Je betaalt een vast bedrag per maand, zonder inrichtingskosten. Transactiekosten betaal je apart aan Mollie.

Vraag een proefmaand aan met je eigen menu en logo op [lorvex.nl](https://lorvex.nl/#proefmaand).
