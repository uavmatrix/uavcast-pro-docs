# Gadgeter

> Legg til gadgeter i MavCraft GCS sin Fly-visning, bruk hurtigverdier, endre utseendet til en gadget og bygg et kontrollpanel med egne handlingsknapper.

Gadgeter er instrumenter du plasserer i Fly-visningen: en skive, et tall, en stolpe, en graf, et sett med hurtigverdier, eller et kontrollpanel med egne knapper. Du kan flytte, endre størrelse på, låse og løsne ut hvilken som helst gadget.

## Legg til en gadget

![Gadget-menyen: ferdiglagde paneler som Kontrollpanel og Batteri, Lagrede paneler og Kontrollpaneler, en liste over Foreslått med verdier og deres typer, og skjemaet Egendefinert med typene Skive, Tall, Stolpe og Graf](https://docs.uavmatrix.com/img/mavcraft/gadget-add.webp)

1. Klikk på **Gadget** øverst til høyre i Fly-visningen.

2. Velg fra menyen:

   - **Kontrollpanel**, **Flykontroller**, **Nyttelastkontroll**, **Nærhet** og **Batteri** er ferdiglagde paneler.
   - **Lagrede paneler** og **Kontrollpaneler** holder paneler og cockpitoppsett du har lagret før.
   - **Foreslått** lister vanlige verdier, for eksempel Lufthastighet, Bakkehastighet, Høyde, Stigehastighet og Batterispenning. Velg én for å legge den til.
   - **Egendefinert** legger til en hvilken som helst verdi. Søk etter den, for eksempel `servo3` eller `ekf vel`, velg deretter typen: **Skive**, **Tall**, **Stolpe** eller **Graf**, og velg **Legg til gadget**.

Høyreklikk på en gadget for å åpne menyen:

- **Rediger…** endrer hva den viser, området og nivåene for advarsler.
- **Stil** og **Utseende…** endrer hvordan den ser ut (se under).
- **Dupliser**, **Lås posisjon**, **Åpne i sitt eget vindu** og **Fjern**.

Dra en gadget for å flytte den. En låst gadget kan ikke flyttes før du låser den opp.

## Hurtigverdier

**Hurtigverdier** er en liten liste med verdier, én per rad, som du velger selv. Bruk den til å følge de få tallene du bryr deg mest om.

- Legg til en verdi med **Legg til verdi…**, eller merk en med stjerne i panelet **Status**. Merker du en verdi med stjerne i Status, vises den her.
- Fjern en verdi med **Fjern verdi**, og fjern hele gadgeten med **Fjern gadget**.
- En tom gadget sier *Legg til en verdi, eller merk en med stjerne i Status-skuffen*.

## Utseende

Høyreklikk på en gadget og velg **Utseende…** for å endre utseendet. Panelet har disse innstillingene:

![Utseende-panelet for en skivegadget, med innstillingene Bakgrunn, Tekst, Farge og Skala, og knappene Tilbakestill og Bruk på alle gadgeter nederst](https://docs.uavmatrix.com/img/mavcraft/gadget-appearance.webp)

- **Bakgrunn:** dekkevne, uskarphet, kant og skygge.
- **Tekst:** vis navnet, tekstkontur, lysstyrke på navnet, lysstyrke på verdien og størrelse på verdien.
- **Farge:** uthevingsfargen, fra de ti fargene på panelet (oransje er temafargen).
- **Skala:** skalatall, lysstyrke og størrelse på aksetekst, og sporet.

Klikk på **Tilbakestill** for å gå tilbake til standardutseendet. Klikk på **Bruk på alle gadgeter** for å gi alle gadgetene, og nye, dette utseendet.

## Kontrollpanel

![Kontrollpanel-gadgeten med standardknappene: Retur, Land, Hold, Start oppdrag, Armér og Avarmér](https://docs.uavmatrix.com/img/mavcraft/gadget-control-panel.webp)

Et kontrollpanel er en gruppe knapper som sender kommandoer til fartøyet. Bruk det til handlingene du gjentar: retur, land, hold, start et oppdrag, armering, bytte modus eller sette en utgang.

### Legg til og rediger knapper

Høyreklikk på panelet og velg **Legg til knapp**. Høyreklikk på en knapp for å redigere den, duplisere den, flytte den eller fjerne den. Hver knapp har:

- **Handling:** retur, land, hold, start oppdrag, ta av, armér, avarmér, flymodus, sett servo, relé, aux-funksjon, ta bilde eller endre fart.
- **Etikett, ikon og farge**, og en tittel for panelet.
- **Bekreft:** hvordan knappen spør før den sender. Velg **Umiddelbart**, **2 klikk** (klikk, og klikk så igjen innen 3 sekunder), **Hold** (trykk og hold til knappen er fylt) eller **Sveip** (sveip over for å sende).

Noen handlinger krever alltid en bekreftelse. Mens fartøyet er armert, kan en knapp be om mer.

Hver knapp viser hvorfor den er av når den ikke kan brukes, for eksempel *Ingen fartøy tilkoblet*, *Fartøyet er ikke armert*, eller *Dette fartøyet har ingen slik kommando*.

### Knapper og endringer av fartøy

En knapp er satt opp for fartøyet den ble laget for. Hvis du velger en annen fartøytype, viser knappen **Sett opp for ..., ikke denne ...** og venter. Klikk på den for å endre tilordningen, sjekk innstillingene, og trykk deretter **Ferdig** for å bruke den på dette fartøyet.

Paneler du lager, lagres under **Lagrede paneler**, så du kan legge dem til igjen etter at du har lukket dem.

## Flykontroller

**Flykontroller** er et ferdiglaget panel med de vanlige flyknappene: Pause, Høyde, Fart og egne knapper. Det er et godt sted å begynne før du bygger ditt eget kontrollpanel.

Source: https://docs.uavmatrix.com/nb/mavcraft/gadgets/
