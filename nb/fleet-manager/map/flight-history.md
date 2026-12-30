# Flyhistorikk

> Spill av en drones registrerte flyging på kartet i Fleet Manager, les varighet, maks høyde og fart, lagre navngitte flyturer og sett hvor lenge telemetrien beholdes.

Fleet Manager registrerer telemetrien til hver drone én gang per sekund mens den er tilkoblet: posisjon, høyde, fart, kurs, batteri, flymodus, armert-tilstand og GPS. **Flyhistorikk** spiller av opptaket på kartet.

## Åpne en drones historikk

På **Flåtekart** velger du markøren til dronen og deretter **Historikk** i popupen. Skuffen ***navn* - Flyhistorikk** åpnes nederst på kartet.

![Flyhistorikk-skuffen under kartet med en valgmeny for økter, avspillingskontroller, statistikk og en avspilt flybane](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--history.webp)

*Flyhistorikk for en inspeksjonsdrone: den lagrede flyturen Inspeksjon av turbinblad er valgt, avspilling i 4x, og Varighet, Maks høyde, Maks fart og Snittbatteri.*

## Velg en økt

**Velg flyøkt** lister:

1. **Lagrede flyturer** først (med et bokmerkeikon), de som teamet ditt har gitt navn.
2. Deretter én oppføring per **dag** med registrert telemetri, for de siste 30 dagene.

En dag samler all telemetri fra den datoen, så flere flyturer samme dag vises som én økt. Lagre delen du bryr deg om som en navngitt flytur, for å finne den raskt igjen.

## Spill den av

- Spill av og pause, gå ett steg bakover eller forover med 5 % av økten, eller hopp til starten eller slutten. Dra tidslinjen for å bla.
- Hastigheter: **0,5x**, **1x** (sanntid), **2x**, **4x**, **8x**, **10x** og **20x**.
- Tastatur: **Mellomrom** spill av og pause, **←** / **→** gå ett steg, **Esc** lukk.

På kartet markerer en grønn **Start**- og en rød **Slutt**-markør flyturen. Den delen som allerede er spilt av, tegnes i cyan, resten som stiplet linje i grått, og et droneikon med høyden som etikett beveger seg langs banen.

Statistikkpanelet viser **Varighet**, **Maks høyde**, **Maks fart** og **Snittbatteri**, og **Gjeldende posisjon** viser **Høyde**, **Fart**, **Kurs** og **Modus** på avspillingspunktet.

## Lagre, gi nytt navn og slett flyturer

Eiere og administratorer kan lagre, gi nytt navn til og slette navngitte flyturer. Observatører kan spille dem av.

- **Lagre og navngi denne flyturen** lagrer det gjeldende tidsrommet under et navn (opptil 100 tegn), for eksempel «Kartlegging over Felt A». To lagrede flyturer kan ikke overlappe: **Det finnes allerede en lagret økt for dette tidsrommet**.
- **Gi flyturen nytt navn** endrer navnet.
- **Slett lagret flytur** fjerner bare navnet. **Slette den lagrede flyturen?** forklarer at selve telemetrien ikke blir slettet.

## Hvor lenge historikken beholdes

Eiere og administratorer angir oppbevaringstid per organisasjon under **Innstillinger → Historikk** (**Telemetrihistorikk**):

- **Oppbevaringstid:** 7, 14, 30, 60 eller 90 dager, **6 måneder** eller **1 år**. Standard og maksimum er 1 år.
- **Slett nå** sletter data som er eldre enn 7, 14, 30, 60 eller 90 dager med en gang (standard 30), etter bekreftelsen **Slett gammel historikk**.
- **Slett dronens historikk** (søppelbøtteikon per drone) eller **Velg alle** → **Slett valgte (n)** tømmer historikken for valgte droner.
- Kortene viser **Brukt lagringsplass**, **Oppføringer totalt** og **Oppbevaringstid**.

Fleet Manager fjerner data som er eldre enn oppbevaringstiden én gang i døgnet. Eldre data komprimeres etter 7 dager, slik at ett års historikk for en stor flåte fortsatt er håndterlig.

![Fanen Historikk under innstillinger med valg for oppbevaringstid, alternativer for sletting og liste over historikk per drone](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--history.webp)

*Innstillinger → Historikk for en organisasjon med 46 droner: Brukt lagringsplass, Oppføringer totalt, Oppbevaringstid 90 dager, og listen per drone med Slett-knapper.*

> **Ingen eksport av logger**
>
> Fleet Manager eksporterer ikke flyhistorikk som fil, og lagrer ikke video eller logger fra flykontrolleren (`.tlog`, DataFlash). Ta vare på dem fra bakkestasjonsprogramvaren eller SD-kortet til flykontrolleren. For videoopptak på dronen, se [Opptak og flygjennomgang](https://docs.uavmatrix.com/nb/guides/recording-flight-review/).

Når du fjerner en drone, slettes hele historikken, også lagrede flyturer. Se [Fjern eller flytt en drone](https://docs.uavmatrix.com/nb/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/nb/fleet-manager/map/flight-history/
