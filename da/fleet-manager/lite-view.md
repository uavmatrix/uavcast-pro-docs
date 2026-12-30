# Letvisning

> Letvisning er Fleet Managers kontrolskærm til telefonen: flådeliste, live batteri, GPS og højde, flyvetilstande samt start, pause og RTL for missioner.

**Letstyring** er en telefonvenlig version af Fleet Manager til brug i felten: store knapper, kun det vigtigste og live-opdateringer over telefonens mobildata.

## Åbn letvisning

På telefonen logger du ind i Fleet Manager, åbner menuen og vælger **Flåde → Letvisning**. Du kan også gå direkte til `https://fleet-manager.uavmatrix.com/lite`. Føj siden til din startskærm for at komme til den med ét tryk.

## Flådeliste

Listen viser hver drone med dens status og batteri (orange under 40 %, rød under 20 %), indikatoren **Liveopdateringer aktive** og tælleren **n online / n i alt**. Tryk på en drone for at åbne dens kontrolskærm.

![Letvisningens flådeliste på en telefon med flere droner, status og batteri](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite.webp)

*Letvisning på en telefon i formatet 390 × 844: flådeliste med 33 online / 46 i alt, flyvetilstand og batteri for hver drone.*

## Droneskærm

- Bannere for **Køretøjet er armeret** og **Failsafe aktiv**.
- Kort for **Batteri**, **GPS**, **Højde** og **Hastighed**.
- **Enheds-ID**, **Organisation**, **Position** og **Vis alle detaljer** (åbner den fulde UAV-side).

![Letvisning af en drone med armeret-banner, statuskort og styreknapper](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite--drone.webp)

*Letvisning for en armeret drone i AUTO: banneret Køretøjet er armeret, kortene Batteri, GPS, Højde og Hastighed samt tilstands- og missionsknapperne.*

### Sikkerhedsstatus

Letvisningen viser **ARMERET** (*Motorerne er aktive - vær forsigtig*) eller **AFARMERET** (*Sikkert at nærme sig*), men den har ingen knap til armering eller afarmering: **Af sikkerhedshensyn bør armering/afarmering udføres via din jordstation (QGC, Mission Planner).**

### Flyvetilstand (Ejer og Admin)

**Hurtig adgang** viser de tilstande, du bruger mest til køretøjstypen, og **Alle tilstande** hele listen. Sikre tilstande skifter efter en enkel bekræftelse, mens navigations- og farlige tilstande spørger **Skift til *MODE*?** med et stærkere tjek, som i [kontrolpanelet](https://docs.uavmatrix.com/da/fleet-manager/fleet/remote-control/#flight-mode).

### Missionskontrol (Ejer og Admin)

For en mission, der allerede ligger på dronen:

- **Start** / **Genoptag**, **Pause**, **RTL** og **Stop**, hver med en bekræftelse. Rovere bruger HOLD i stedet for LOITER til at sætte på pause og stoppe.
- **Hop til waypoint**: vælg nummeret med − og +, og tryk derefter **Hop til WP n**. **Er ved waypoint n** viser fremskridtet.
- **Opdater missionsdata** genindlæser missionen fra dronen.

Hvis dronen ikke har en mission, ser du **Ingen mission indlæst**. Upload en fra [Missioner](https://docs.uavmatrix.com/da/fleet-manager/missions/) på en computer først.

Source: https://docs.uavmatrix.com/da/fleet-manager/lite-view/
