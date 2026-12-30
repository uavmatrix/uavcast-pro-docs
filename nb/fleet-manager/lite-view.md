# Enkel visning

> Enkel visning er kontrollskjermen i Fleet Manager for telefon: flåteliste, live batteri, GPS og høyde, flymoduser og start, pause og RTL for oppdrag.

**Enkel visning** (Lite Control) er en mobilvennlig versjon av Fleet Manager for bruk i felt: store knapper, bare det viktigste, og oppdateringer i sanntid over telefonens mobildata.

## Åpne enkel visning

På telefonen logger du inn i Fleet Manager, åpner menyen og velger **Flåte → Enkel visning**. Du kan også gå direkte til `https://fleet-manager.uavmatrix.com/lite`. Legg siden til på startskjermen for å komme dit med ett trykk.

## Flåteliste

Listen viser alle droner med status og batteri (oransje under 40 %, rødt under 20 %), en indikator for **Direkteoppdateringer er aktive** og telleren **n tilkoblet / n totalt**. Trykk på en drone for å åpne kontrollskjermen.

![Flåtelisten i enkel visning på en telefon med flere droner, status og batteri](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite.webp)

*Enkel visning på en telefon på 390 × 844: flåteliste med 33 tilkoblet / 46 totalt, flymodus og batteri per drone.*

## Kontrollskjerm for drone

- Banner for **Fartøyet er armert** og **Failsafe aktiv**.
- Kort for **Batteri**, **GPS**, **Høyde** og **Fart**.
- **Enhets-ID**, **Organisasjon**, **Posisjon** og **Vis alle detaljer** (åpner hele siden for dronen).

![Kontrollskjermen i enkel visning for en armert drone, med armert-banner, statuskort og kontrollknapper](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite--drone.webp)

*Enkel visning for en armert drone i AUTO: banneret Fartøyet er armert, kortene Batteri, GPS, Høyde og Fart, og kontrollene for modus og oppdrag.*

### Sikkerhetsstatus

Enkel visning viser **ARMERT** (*Motorene er aktive – vær forsiktig*) eller **AVARMERT** (*Trygt å nærme seg*), men har ingen knapp for å armere eller avarmere: **Av sikkerhetshensyn bør armering/avarmering utføres fra bakkestasjonen (QGC, Mission Planner).**

### Flymodus (Eier og Administrator)

**Hurtigtilgang** viser modusene du bruker mest for dronetypen, og **Alle moduser** viser hele listen. Trygge moduser byttes etter en enkel bekreftelse. Navigasjonsmoduser og farlige moduser spør «Bytte til *MODUS*?» og krever en sterkere bekreftelse, slik som i [kontrollpanelet](https://docs.uavmatrix.com/nb/fleet-manager/fleet/remote-control/#flight-mode).

### Oppdragsstyring (Eier og Administrator)

For et oppdrag som allerede er på dronen:

- **Start** / **Fortsett**, **Pause**, **RTL** og **Stopp**, hver med en bekreftelse. Rovere bruker HOLD i stedet for LOITER for å pause og stoppe.
- **Hopp til waypoint**: velg nummer med − og +, og trykk deretter **Hopp til WP n**. **Er ved waypoint n** viser fremdriften.
- **Oppdater oppdragsdata** laster oppdraget fra dronen på nytt.

Hvis dronen ikke har et oppdrag, ser du **Ingen oppdrag lastet**. Last opp et oppdrag fra [Oppdrag](https://docs.uavmatrix.com/nb/fleet-manager/missions/) på en datamaskin først.

Source: https://docs.uavmatrix.com/nb/fleet-manager/lite-view/
