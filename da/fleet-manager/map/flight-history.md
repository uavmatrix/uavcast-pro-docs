# Flyvehistorik

> Afspil en drones optagede flyvning på Fleet Manager-kortet, læs varighed, maks. højde og hastighed, gem navngivne flyvninger og angiv, hvor længe telemetrien gemmes.

Fleet Manager optager hver drones telemetri én gang i sekundet, mens den er forbundet: position, højde, hastighed, kurs, batteri, flyvetilstand, armeringsstatus og GPS. **Flyvehistorik** afspiller optagelsen på kortet.

## Åbn en drones historik

På **Flådekort** vælger du dronens markør og derefter **Historik** i pop-up’en. Panelet ***navn* - Flyvehistorik** åbner nederst på kortet.

![Panelet Flyvehistorik under kortet med en sessionsvælger, afspilningsknapper, statistik og en afspillet flyvebane](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--history.webp)

*Flyvehistorik for en inspektionsdrone: den gemte flyvning Inspektion af turbineblade er valgt, afspilning med 4x, og Varighed, Maks. højde, Maks. hast. og Gns. batteri.*

## Vælg en session

**Vælg flyvesession** viser:

1. **Gemte flyvninger** først (med et bogmærkeikon), dem dit team har navngivet.
2. Derefter én post for hver **dag** med optaget telemetri de seneste 30 dage.

En dag samler al telemetri fra den dato, så flere flyvninger samme dag vises som én session. Gem den del, du er interesseret i, som en navngivet flyvning, så finder du den hurtigt igen.

## Afspil

- Afspil og sæt på pause, spol et skridt tilbage eller frem med 5 % af sessionen, eller hop til start eller slut. Træk i tidslinjen for at søge frem og tilbage.
- Hastigheder: **0.5x**, **1x** (realtid), **2x**, **4x**, **8x**, **10x** og **20x**.
- Tastatur: **Mellemrum** afspil/pause, **←** / **→** skridt, **Esc** luk.

På kortet rammer en grøn markør **Start** og en rød markør **Slut** flyvningen. Den del, der allerede er afspillet, tegnes i cyan, resten tegnes stiplet i grå, og et droneikon med højden som etiket bevæger sig langs stien.

Statistikpanelet viser **Varighed**, **Maks. højde**, **Maks. hast.** og **Gns. batteri**, og **Aktuel position** viser **Højde**, **Hastighed**, **Kurs** og **Tilstand** ved afspilningspunktet.

## Gem, omdøb og slet flyvninger

Ejere og administratorer kan gemme, omdøbe og slette navngivne flyvninger. Læsere kan afspille dem.

- **Gem og navngiv denne flyvning** gemmer det aktuelle tidsrum under et navn (op til 100 tegn), for eksempel “Opmåling af mark A”. To gemte flyvninger kan ikke overlappe: **Der findes allerede en gemt session for dette tidsrum**.
- **Omdøb flyvning** ændrer navnet.
- **Slet gemt flyvning** fjerner kun navnet. **Slet gemt flyvning?** forklarer, at selve telemetrien ikke slettes.

## Hvor længe historikken gemmes

Ejere og administratorer angiver opbevaring for hver organisation under **Indstillinger → Historik** (**Telemetrihistorik**):

- **Opbevaring:** 7, 14, 30, 60 eller 90 dage, **6 måneder** eller **1 år**. Standarden og det maksimale er 1 år.
- **Ryd op nu** sletter data, der er ældre end 7, 14, 30, 60 eller 90 dage, med det samme (standard 30), efter bekræftelsen **Ryd op i gammel historik**.
- **Slet dronehistorik** (papirkurvsikon ved hver drone) eller **Vælg alle** → **Slet valgte (n)** rydder historikken for de valgte droner.
- Kortene viser **Brugt lagerplads**, **Poster i alt** og **Opbevaring**.

Fleet Manager fjerner data, der er ældre end opbevaringsperioden, én gang om dagen. Ældre data komprimeres efter 7 dage, så et års historik for en stor flåde stadig fylder overkommeligt.

![Indstillinger, fanen Historik, med valg af opbevaring, oprydningsmuligheder og en liste over historik pr. drone](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--history.webp)

*Indstillinger → Historik for en organisation med 46 droner: Brugt lagerplads, Poster i alt, Opbevaring 90 dage og listen pr. drone med Slet-knapper.*

> **Ingen eksport af logs**
>
> Fleet Manager eksporterer ikke flyvehistorik som en fil, og gemmer ikke video eller logfiler fra flycontrolleren (`.tlog`, DataFlash). Gem dem fra din jordstationssoftware eller flycontrollerens SD-kort. Til videooptagelser på dronen, se [Optagelser og flyvegennemgang](https://docs.uavmatrix.com/da/guides/recording-flight-review/).

Når du fjerner en drone, slettes hele dens historik, inklusive de gemte flyvninger. Se [Par igen, fjern eller overfør en drone](https://docs.uavmatrix.com/da/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/da/fleet-manager/map/flight-history/
