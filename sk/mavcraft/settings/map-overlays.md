# Prekrytia mapy

> Zobrazte vzdušný priestor, letiská, dažďový radar, vietor a leteckú premávku na mape MavCraft GCS, získajte bezplatný kľúč openAIP a nastavte popisky, smerové čiary a predvolené hodnoty plánovania.

Tieto sekcie karty **Mapa** určujú, čo sa kreslí na mapu. Samotnú mapu nájdete v [Mapa](https://docs.uavmatrix.com/sk/mavcraft/settings/map/).

## Vzdušný priestor a letiská

![Sekcia Vzdušný priestor a letiská: Vzdušný priestor zapnutý, typy Zakázaný, Obmedzený, Nebezpečný, Riadený a Iný, skrytie nad 1500 m, výplň, kontrola misie a pole pre kľúč openAIP](https://docs.uavmatrix.com/sk/img/mavcraft/settings/map-airspace.webp)

Vzdušný priestor potrebuje bezplatný kľúč od openAIP:

1. Vytvorte si účet na [openaip.net](https://www.openaip.net/) a prihláste sa.
2. Otvorte svoj profil a prejdite na **API clients**.
3. Vytvorte klienta a skopírujte jeho **API key**.
4. Vložte ho do poľa **Kľúč openAIP** a kliknite na **Uložiť**.

Potom vyberte, ktoré typy zobrazovať, a vzdušný priestor, ktorý začína ďaleko nad vami, skryte tlačidlom **Skryť nad**. **Kontrola misie** upozorní v **Plán**, keď trasa prechádza vzdušným priestorom alebo je blízko letiska.

- **Načítať pri pohybe mapy** načíta vzdušný priestor pre krajiny v zábere a ponechá ho na lietanie offline.
- **Súbory OpenAir** importujú súbor od vášho úradu alebo klubu. Kľúč nepotrebuje.
- **Letiská**, **Heliporty** a **Kruh okolo letísk** kľúč nepotrebujú. Zoznam letísk stiahnete jedným kliknutím na **Aktualizovať**.

> **upozornenie**
>
> Toto slúži iba na plánovanie. Pred každým letom vždy skontrolujte oficiálne mapy a NOTAM.

## Počasie

![Prvá časť sekcie Počasie: dažďový radar so zdrojom, nepriehľadnosťou a animáciou, a vietor s výškou, štýlom, hustotou, lištou počasia a predpoveďou](https://docs.uavmatrix.com/sk/img/mavcraft/settings/map-weather-radar.webp)

- **Zobraziť dažďový radar:** posledné dve hodiny dažďa, v pohybe. **Zdroj radaru** môže byť tiež NEXRAD pre USA, alebo vaša vlastná adresa.
- **Zobraziť vietor:** vietor ako pohyblivé čiary alebo šípky. **Výška: Auto** sleduje vaše vozidlo.
- **Lišta počasia na mape:** posuvníky pre čas a výšku, priamo na mape.
- **Predpoveď:** vietor až 12 hodín dopredu.

![Druhá časť sekcie Počasie: miesto pre briefing na štartovacom mieste, tlačidlo Otvoriť brífing, Pridať gadget počasia a Moje limity pre vietor, nárazy, dážď, búrku, teplotu a index Kp](https://docs.uavmatrix.com/sk/img/mavcraft/settings/map-weather-limits.webp)

**Otvoriť brífing** zobrazí počasie na vašom štartovacom mieste hodinu po hodine a označí ho **Ísť**, **Pozor** alebo **Nelietať** podľa porovnania s **Moje limity**. Limity nastavte podľa návodu na obsluhu vášho dronu.

Mapy vetra sú bezplatné na nekomerčné použitie. Komerční používatelia si pridajú vlastný kľúč [Open-Meteo](https://open-meteo.com/en/pricing) v dolnej časti tejto sekcie.

## Vrstvy doplnku

Doplnky môžu pridať vlastné vrstvy mapy, napríklad NOTAM alebo lodnú premávku. Keď nejaký nainštalujete, zobrazia sa tu s prepínačom pre každú. Pozri [Doplnky](https://docs.uavmatrix.com/sk/mavcraft/plugins/).

## Pás telemetrie

![Sekcia Pás telemetrie: Zobraziť v zobrazení Let zapnuté, veľkosť textu Normálna a políčko pre každú hodnotu](https://docs.uavmatrix.com/sk/img/mavcraft/settings/map-tele-strip.webp)

Malá karta v zobrazení Let s najdôležitejšími číslami. Vyberte veľkosť textu a zaškrtnite hodnoty, ktoré chcete.

## Smerové čiary

![Sekcia Smerové čiary: prepínače pre čiary kurzu, navigácie, bodu trasy, dráhy a zákruty s ich farbami, dĺžkou čiar, šípkou vetra, podrobnosťami pri prejdení myšou, ikonou vozidla a veľkosťou ikony](https://docs.uavmatrix.com/sk/img/mavcraft/settings/map-lines.webp)

Farebné čiary ukazujú, kam vozidlo smeruje a kam ide. **Zobraziť legendu** vypíše ich názvy na mapu.

Táto sekcia obsahuje aj **Šípku vetra**, prekážky zo senzorov **Senzor blízkosti**, podrobnosti, ktoré uvidíte, keď nad vozidlom podržíte kurzor, a veľkosť a vzhľad ikony vozidla.

| Čiara | Farba | Zobrazuje |
| --- | --- | --- |
| Kurz | Červená | Kam smeruje nos |
| Navigácia | Zelená | Kurz, ktorý chce autopilot |
| Bod trasy | Oranžová | Smer k aktuálnemu bodu trasy |
| Dráha | Čierna | Kam sa vozidlo skutočne pohybuje |
| Zákruta | Tyrkysová | Krivku, ktorou práve letí |

## Popisky vozidiel

![Sekcia Popisky vozidiel: Zobraziť nastavené na Flotila, so zvolenými Názov, Režim, Výška a Batéria %](https://docs.uavmatrix.com/sk/img/mavcraft/settings/map-vehicle-label.webp)

Popisok nad každým vozidlom. **Flotila** zobrazí popisky, keď je viac vozidiel. Kliknite na hodnoty, ktoré chcete v popisku. Zobrazujú sa tu aj hodnoty z vašich vlastných skriptov Lua:

```lua
gcs:send_named_float("TANK", 7.5)
```

## Premávka ADS-B

![Sekcia Premávka ADS-B: Zobraziť premávku zapnuté, Zobraziť ukážkovú premávku, volacia značka a výška, a zdroj premávky Iba vozidlo](https://docs.uavmatrix.com/sk/img/mavcraft/settings/map-adsb.webp)

Zobrazuje posádkové lietadlá v okolí. **Zdroj premávky** určuje, odkiaľ prichádzajú:

- **Iba vozidlo:** prijímač ADS-B na drone.
- **Miestny prijímač (SBS):** dump1090, readsb alebo PiAware vo vašej sieti. Zadajte jeho adresu a port, zvyčajne `30003`.
- **Internet:** bezplatný, ale o niekoľko sekúnd oneskorený a s medzerami. Nikdy ho nepoužívajte na vyhnutie sa zrážke.

**Zobraziť ukážkovú premávku** zobrazí vymyslené lietadlá, aby ste videli, ako to vyzerá.

### Bezmotorové lietadlá a varovania o blízkosti

![Bezmotorové lietadlá (OGN) s Zobraziť bezmotorové lietadlá a paraglidy vypnuté a vzdialenosti upozornenia o blízkosti: varovanie v okruhu 1000 m a 150 m vertikálne, upozornenie v okruhu 3000 m a 300 m vertikálne](https://docs.uavmatrix.com/sk/img/mavcraft/settings/map-ogn.webp)

- **Zobraziť bezmotorové lietadlá a paraglidy:** pridá sledovače FLARM, FANET a OGN z Open Glider Network, cez internet.
- **Varovanie v okruhu** a **Upozornenie v okruhu:** aké blízko musí byť lietadlo, bočne aj vo výške, aby ste dostali upozornenie. Dostanete aj varovanie, keď jeho dráha počas 30 sekúnd priblíži k vám na takú vzdialenosť.

## Plánovanie

![Sekcia Plánovanie: predvolená výška 30 m, výška vzletu 10 m, výškový rámec Relatívny, overiť výšku vypnuté, typ bodu trasy Priamy, podržanie, polomer prijatia a cestovná rýchlosť](https://docs.uavmatrix.com/sk/img/mavcraft/settings/map-planning.webp)

Východiskové hodnoty pre nové body trasy v [Plán](https://docs.uavmatrix.com/sk/mavcraft/plan/). Body trasy, ktoré už máte, sa nemenia.

- **Výškový rámec:** od čoho sa výška meria: od domovskej polohy, hladiny mora alebo zeme pod ním.
- **Overiť výšku:** udrží nové body trasy vo rovnakej výške nad zemou, aj v kopcoch.
- **Typ bodu trasy:** **Priamy** letí od bodu k bodu. **Spline** letí plynulou krivkou (ArduCopter a Rover).
- **Polomer prijatia:** 0 použije nastavenie samotného vozidla.
- **Cestovná rýchlosť (pre časy):** používa sa iba na výpočet času letu.

## Informácie o kurzore

![Sekcia Informácie o kurzore: informačný box kurzora zapnutý, poloha Kurzor a súradnice Desatinné](https://docs.uavmatrix.com/sk/img/mavcraft/settings/map-cursor-info.webp)

Malý box na mape v Plán s polohou a výškou terénu pod myšou a vzdialenosťou od posledného bodu trasy a od domova. Môže sledovať myš alebo zostať v rohu. **Súradnice** môžu byť desatinné, v stupňoch, minútach a sekundách alebo v MGRS.

Source: https://docs.uavmatrix.com/sk/mavcraft/settings/map-overlays/
