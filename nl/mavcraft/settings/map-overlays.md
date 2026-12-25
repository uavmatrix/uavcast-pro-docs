# Kaartoverlays

> Toon luchtruim, luchthavens, regenradar, wind en luchtverkeer op de MavCraft GCS-kaart, haal uw gratis openAIP-sleutel op, en kies labels, richtingslijnen en standaardwaarden voor plannen.

Deze secties van het tabblad **Kaart** bepalen wat er bovenop de kaart wordt getekend. Voor de kaart zelf zie [Kaart](https://docs.uavmatrix.com/nl/mavcraft/settings/map/).

## Luchtruim en luchthavens

![De sectie Luchtruim en luchthavens: Luchtruim aan, de typen Verboden, Beperkt, Gevaar, Gecontroleerd en Overig, verberg boven 1500 m, vulling, missiecontrole en een veld voor de openAIP-sleutel](https://docs.uavmatrix.com/nl/img/mavcraft/settings/map-airspace.webp)

Luchtruim heeft een gratis sleutel van openAIP nodig:

1. Maak een account aan op [openaip.net](https://www.openaip.net/) en log in.
2. Open uw profiel en ga naar **API clients**.
3. Maak een client aan en kopieer de **API key**.
4. Plak hem in **openAIP-sleutel** en klik op **Opslaan**.

Kies daarna welke typen u wilt tonen, en verberg luchtruim dat ver boven u begint met **Verberg boven**. **Missiecontrole** waarschuwt in Plannen wanneer de route luchtruim kruist of dicht bij een luchthaven komt.

- **Ophalen terwijl de kaart beweegt** laadt luchtruim voor de landen in beeld, en bewaart het voor offline vliegen.
- **OpenAir-bestanden** importeert een bestand van uw autoriteit of club. Er is geen sleutel nodig.
- **Luchthavens**, **Heliports** en **Ring rond luchthavens** hebben geen sleutel nodig. Klik één keer op **Bijwerken** om de lijst met luchthavens te downloaden.

> **waarschuwing**
>
> Dit is alleen voor de planning. Controleer altijd de officiële kaarten en NOTAM's voordat u vliegt.

## Weer

![Het eerste deel van de sectie Weer: regenradar met bron, dekking en animatie, en wind met hoogte, stijl, dichtheid, weerbalk en verwachting](https://docs.uavmatrix.com/nl/img/mavcraft/settings/map-weather-radar.webp)

- **Regenradar tonen:** de laatste twee uur regen, bewegend. **Radarbron** kan ook NEXRAD voor de VS zijn, of uw eigen adres.
- **Wind tonen:** wind als bewegende lijnen of pijlen. **Hoogte: Auto** volgt uw voertuig.
- **Weerbalk op de kaart:** schuifbalken voor tijd en hoogte, direct op de kaart.
- **Verwachting:** wind tot 12 uur vooruit.

![Het tweede deel van de sectie Weer: de locatie voor de briefing van de startplaats, Briefing openen, Weergadget toevoegen, en Mijn grenzen voor wind, windstoot, regen, onweer, temperatuur en Kp-index](https://docs.uavmatrix.com/nl/img/mavcraft/settings/map-weather-limits.webp)

**Briefing openen** toont het weer op uw startplaats uur voor uur en zegt **Go**, **Let op** of **No-go** door het te vergelijken met **Mijn grenzen**. Stel de grenzen in op basis van de handleiding van uw drone.

De windkaarten zijn gratis voor niet-commercieel gebruik. Commerciële gebruikers voegen hun eigen [Open-Meteo](https://open-meteo.com/en/pricing)-sleutel toe onderaan de sectie.

## Plug-inlagen

Plug-ins kunnen hun eigen kaartlagen toevoegen, zoals NOTAM's of scheepvaartverkeer. Ze staan hier met elk een schakelaar, zodra u er één hebt geïnstalleerd. Zie [Plug-ins](https://docs.uavmatrix.com/nl/mavcraft/plugins/).

## Telemetriestrook

![De sectie Telemetriestrook: Tonen in de weergave Vliegen aan, tekstgrootte Normaal, en een vinkje voor elke waarde](https://docs.uavmatrix.com/nl/img/mavcraft/settings/map-tele-strip.webp)

Een klein kaartje op de weergave Vliegen met de belangrijkste getallen. Kies de tekstgrootte en vink de waarden aan die u wilt.

## Richtingslijnen

![De sectie Richtingslijnen: schakelaars voor de koers-, navigatie-, routepunt-, baan- en bochtlijnen met hun kleuren, lijnlengte, windpijl, details bij aanwijzen, voertuigpictogram en pictogramgrootte](https://docs.uavmatrix.com/nl/img/mavcraft/settings/map-lines.webp)

Gekleurde lijnen tonen waar het voertuig naartoe wijst en waar het naartoe gaat. **Legenda op kaart** zet de namen van de lijnen op de kaart.

Deze sectie heeft ook de **Windpijl**, obstakels van **Nabijheid**-sensoren, de details die u ziet wanneer u over een voertuig beweegt, en de grootte en het uiterlijk van het voertuigpictogram.

| Lijn | Kleur | Toont |
| --- | --- | --- |
| Koers | Rood | Waar de neus naartoe wijst |
| Navigatie | Groen | De koers die de autopiloot wil |
| Routepunt | Oranje | De richting naar het huidige routepunt |
| Baan | Zwart | Waar het voertuig echt naartoe beweegt |
| Bocht | Cyaan | De bocht die het nu vliegt |

## Voertuiglabels

![De sectie Voertuiglabels: Tonen ingesteld op Vloot, met Naam, Modus, Hoogte en Accu % gekozen](https://docs.uavmatrix.com/nl/img/mavcraft/settings/map-vehicle-label.webp)

Een label boven elk voertuig. **Vloot** toont labels wanneer er meer dan één voertuig is. Klik op de waarden die u in het label wilt. Waarden uit uw eigen Lua-scripts verschijnen hier ook:

```lua
gcs:send_named_float("TANK", 7.5)
```

## ADS-B-verkeer

![De sectie ADS-B-verkeer: Verkeer tonen aan, Demoverkeer tonen, roepnaam en hoogte, en verkeersbron Alleen voertuig](https://docs.uavmatrix.com/nl/img/mavcraft/settings/map-adsb.webp)

Toont bemande vliegtuigen bij u in de buurt. **Verkeersbron** is waar ze vandaan komen:

- **Alleen voertuig:** een ADS-B-ontvanger op de drone.
- **Lokale ontvanger (SBS):** dump1090, readsb of PiAware op uw netwerk. Typ het adres en de poort, meestal `30003`.
- **Internet:** gratis, maar enkele seconden vertraagd en met gaten. Gebruik het nooit om een botsing te vermijden.

**Demoverkeer tonen** toont verzonnen vliegtuigen, zodat u ziet hoe het eruitziet.

### Zweefvliegtuigen en nabijheidswaarschuwingen

![Zweefvliegtuigen (OGN) met Zweefvliegtuigen en paragliders tonen uit, en de afstanden voor nabijheidswaarschuwingen: waarschuwing binnen 1000 m en 150 m verticaal, advies binnen 3000 m en 300 m verticaal](https://docs.uavmatrix.com/nl/img/mavcraft/settings/map-ogn.webp)

- **Zweefvliegtuigen en paragliders tonen:** voegt FLARM-, FANET- en OGN-trackers toe van het Open Glider Network, via internet.
- **Waarschuwing binnen** en **Advies binnen:** hoe dichtbij een vliegtuig moet zijn, zijwaarts en in hoogte, voordat u wordt gewaarschuwd. U krijgt ook een waarschuwing wanneer de koers het binnen 30 seconden zo dichtbij brengt.

## Plannen

![De sectie Plannen: standaardhoogte 30 m, opstijghoogte 10 m, hoogtereferentie Relatief, hoogte controleren uit, routepunttype Recht, vasthouden, acceptatiestraal en kruissnelheid](https://docs.uavmatrix.com/nl/img/mavcraft/settings/map-planning.webp)

De startwaarden voor nieuwe routepunten in [Plannen](https://docs.uavmatrix.com/nl/mavcraft/plan/). Routepunten die u al hebt, veranderen niet.

- **Hoogtereferentie:** waar de hoogte vanaf wordt gemeten: start, zeeniveau of de grond eronder.
- **Hoogte controleren:** houdt nieuwe routepunten op dezelfde hoogte boven de grond, ook in heuvels.
- **Routepunttype:** **Recht** vliegt van punt naar punt. **Spline** vliegt een vloeiende bocht (ArduCopter en Rover).
- **Acceptatiestraal:** 0 gebruikt de eigen instelling van het voertuig.
- **Kruissnelheid (voor tijden):** wordt alleen gebruikt om de vliegtijd te berekenen.

## Cursorinfo

![De sectie Cursorinfo: Cursorinfovak aan, positie Cursor en coördinaten Decimaal](https://docs.uavmatrix.com/nl/img/mavcraft/settings/map-cursor-info.webp)

Een klein vak op de kaart van Plannen met de positie en grondhoogte onder de muis, en de afstand tot het laatste routepunt en tot start. Het kan de muis volgen of in een hoek blijven staan. **Coördinaten** kunnen decimaal, graden-minuten-seconden of MGRS zijn.

Source: https://docs.uavmatrix.com/nl/mavcraft/settings/map-overlays/
