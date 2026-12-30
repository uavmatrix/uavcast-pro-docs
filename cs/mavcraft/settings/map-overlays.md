# Překryvy mapy

> Zobrazte vzdušný prostor, letiště, radar srážek, vítr a letový provoz na mapě MavCraft GCS, získejte bezplatný klíč openAIP a nastavte popisky, čáry směru a výchozí hodnoty plánování.

Těmito sekcemi karty **Mapa** vybíráte, co se kreslí nad mapu. Samotnou mapu popisuje [Mapa](https://docs.uavmatrix.com/cs/mavcraft/settings/map/).

## Vzdušný prostor a letiště

![Sekce Vzdušný prostor a letiště: Vzdušný prostor zapnutý, typy Zakázaný, Omezený, Nebezpečný, Řízený a Ostatní, skrýt nad 1500 m, výplň, kontrola mise a pole pro klíč openAIP](https://docs.uavmatrix.com/cs/img/mavcraft/settings/map-airspace.webp)

Vzdušný prostor potřebuje bezplatný klíč od openAIP:

1. Vytvořte si účet na [openaip.net](https://www.openaip.net/) a přihlaste se.
2. Otevřete svůj profil a přejděte na **API klienti**.
3. Vytvořte klienta a zkopírujte jeho **Klíč API**.
4. Vložte ho do **Klíč openAIP** a klikněte na **Uložit**.

Pak vyberte, které typy zobrazit, a skryjte vzdušný prostor, který začíná výrazně nad vámi, pomocí **Skrýt nad**. **Kontrola mise** varuje v Plánu, když trasa protíná vzdušný prostor nebo se blíží k letišti.

- **Stahovat při pohybu mapy** načte vzdušný prostor pro země v záběru a uchová ho pro lety bez internetu.
- **Soubory OpenAir** naimportuje soubor od vašeho úřadu nebo klubu. Klíč nepotřebuje.
- **Letiště**, **Heliporty** a **Kruh kolem letišť** klíč nepotřebují. Jednou klikněte na **Aktualizovat**, abyste stáhli seznam letišť.

> **varování**
>
> Slouží jen k plánování. Před letem vždy zkontrolujte oficiální mapy a NOTAMy.

## Počasí

![První část sekce Počasí: radar srážek se zdrojem, průhledností a animací, a vítr s výškou, stylem, hustotou, lištou počasí a předpovědí](https://docs.uavmatrix.com/cs/img/mavcraft/settings/map-weather-radar.webp)

- **Zobrazit radar srážek:** posledních dvě hodiny srážek, v pohybu. **Zdroj radaru** může být také NEXRAD pro USA, nebo vaše vlastní adresa.
- **Zobrazit vítr:** vítr jako pohyblivé čáry nebo šipky. **Výška: Auto** sleduje vaše vozidlo.
- **Lišta počasí na mapě:** posuvníky pro čas a výšku, přímo na mapě.
- **Předpověď:** vítr až 12 hodin dopředu.

![Druhá část sekce Počasí: místo pro briefing na startovišti, Otevřít briefing, Přidat gadget počasí a Moje limity pro vítr, poryv, déšť, bouřku, teplotu a index Kp](https://docs.uavmatrix.com/cs/img/mavcraft/settings/map-weather-limits.webp)

**Otevřít briefing** ukazuje počasí na vašem startovišti hodinu po hodině a podle **Moje limity** říká **Go**, **Pozor** nebo **No-go**. Limity nastavte podle návodu k vašemu dronu.

Mapy větru jsou zdarma pro nekomerční použití. Komerční uživatelé přidají vlastní [klíč Open-Meteo](https://open-meteo.com/en/pricing) na konci této sekce.

## Vrstvy pluginu

Pluginy mohou přidat vlastní vrstvy mapy, například NOTAMy nebo provoz lodí. Jakmile jeden nainstalujete, jsou zde uvedeny s přepínačem u každé. Viz [Pluginy](https://docs.uavmatrix.com/cs/mavcraft/plugins/).

## Telemetrický pruh

![Sekce Telemetrický pruh: Zobrazit na zobrazení Let zapnuto, velikost textu Normální a zaškrtávací pole pro každou hodnotu](https://docs.uavmatrix.com/cs/img/mavcraft/settings/map-tele-strip.webp)

Malá karta na zobrazení Let s nejdůležitějšími čísly. Vyberte velikost textu a zaškrtněte hodnoty, které chcete.

## Čáry směru

![Sekce Čáry směru: přepínače pro čáru kurzu, navigační čáru, čáru bodu trasy, čáru dráhy a čáru zatáčení s barvami, délkou čáry, šipkou větru, podrobnostmi při najetí myší, ikonou vozidla a její velikostí](https://docs.uavmatrix.com/cs/img/mavcraft/settings/map-lines.webp)

Barevné čáry ukazují, kam vozidlo směřuje a kam jede. **Zobrazit legendu** vypíše na mapu názvy čar.

Tato sekce obsahuje také **Šipku větru**, překážky ze senzorů **Blízkost**, podrobnosti, které vidíte při najetí na vozidlo, a velikost a vzhled ikony vozidla.

| Čára | Barva | Zobrazuje |
| --- | --- | --- |
| Kurz | Červená | Kam směřuje příď |
| Navigace | Zelená | Kurz, který chce autopilot |
| Bod trasy | Oranžová | Směr k aktuálnímu bodu trasy |
| Dráha | Černá | Kam se vozidlo skutečně pohybuje |
| Zatáčení | Tyrkysová | Křivku, kterou právě letí |

## Popisky vozidel

![Sekce Popisky vozidel: Zobrazit nastaveno na Flotila, s vybranými Název, Režim, Výška a Baterie %](https://docs.uavmatrix.com/cs/img/mavcraft/settings/map-vehicle-label.webp)

Popisek nad každým vozidlem. **Flotila** zobrazí popisky, když je vozidel víc než jedno. Klikněte na hodnoty, které chcete v popisku vidět. Hodnoty z vašich vlastních skriptů Lua se objeví také zde:

```lua
gcs:send_named_float("TANK", 7.5)
```

## Provoz ADS-B

![Sekce Provoz ADS-B: Zobrazit provoz zapnuto, Zobrazit ukázkový provoz, volací znak a výška a zdroj provozu Pouze vozidlo](https://docs.uavmatrix.com/cs/img/mavcraft/settings/map-adsb.webp)

Zobrazuje obsazená letadla v okolí. **Zdroj provozu** je místo, odkud přicházejí:

- **Pouze vozidlo:** přijímač ADS-B na dronu.
- **Místní přijímač (SBS):** dump1090, readsb nebo PiAware ve vaší síti. Napište jeho adresu a port, obvykle `30003`.
- **Internet:** je zdarma, ale o několik sekund opožděný a s mezerami. Nikdy ho nepoužívejte k vyhýbání se srážce.

**Zobrazit ukázkový provoz** ukáže smyšlená letadla, abyste viděli, jak to vypadá.

### Kluzáky a upozornění na blízkost

![Kluzáky (OGN) s vypnutým Zobrazit kluzáky a paraglidy a vzdálenosti upozornění na blízkost: varování do 1000 m a 150 m výškově, upozornění do 3000 m a 300 m výškově](https://docs.uavmatrix.com/cs/img/mavcraft/settings/map-ogn.webp)

- **Zobrazit kluzáky a paraglidy:** přidá sledovače FLARM, FANET a OGN z Open Glider Network, přes internet.
- **Varování v dosahu** a **Upozornění v dosahu:** jak blízko musí být letadlo, bočně i výškově, než vás upozorní. Upozornění dostanete také tehdy, když jeho dráha přiblíží letadlo na tuto vzdálenost do 30 sekund.

## Plánování

![Sekce Plánování: výchozí výška 30 m, výška vzletu 10 m, rámec výšky Relativní, ověřování výšky vypnuto, typ bodu trasy Přímý, držení pozice, poloměr přijetí a cestovní rychlost](https://docs.uavmatrix.com/cs/img/mavcraft/settings/map-planning.webp)

Výchozí hodnoty pro nové body trasy v [Plán](https://docs.uavmatrix.com/cs/mavcraft/plan/). Body trasy, které už máte, se nezmění.

- **Rámec výšky:** od čeho se výška měří: od domova, od hladiny moře, nebo od země pod vámi.
- **Ověřit výšku:** udržuje nové body trasy ve stejné výšce nad zemí, i v kopcích.
- **Typ bodu trasy:** **Přímý** letí od bodu k bodu. **Spline** letí plynulou křivkou (ArduCopter a Rover).
- **Poloměr přijetí:** 0 použije vlastní nastavení vozidla.
- **Cestovní rychlost (pro časy):** slouží jen k výpočtu doby letu.

## Info u kurzoru

![Sekce Info u kurzoru: okénko info u kurzoru zapnuto, poloha Kurzor a souřadnice Desetinné](https://docs.uavmatrix.com/cs/img/mavcraft/settings/map-cursor-info.webp)

Malé okénko na mapě Plán s polohou a výškou terénu pod myší a vzdáleností od posledního bodu trasy a od domova. Může sledovat myš, nebo zůstat v rohu. **Souřadnice** mohou být desetinné, ve stupních, minutách a sekundách, nebo MGRS.

Source: https://docs.uavmatrix.com/cs/mavcraft/settings/map-overlays/
