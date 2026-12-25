# Flykontroller

> Bruk gadgeten Flykontroller i MavCraft GCS sin Fly-visning til å pause eller fortsette et fartøy, endre høyde eller fart, avbryte en landing og gjenoppta et stoppet oppdrag.

MavCraft GCS er i alfa. Regn med feil, og test kommandoer under flyging nøye før du stoler på dem.

Gadgeten **Flykontroller** er en liten rad med knapper for under flyging i Fly-visningen. Den virker på fartøyene du har valgt i [Flåte](https://docs.uavmatrix.com/nb/mavcraft/fleet/)-panelet, eller på det aktive fartøyet når ingen er valgt.

## Gadgeten Flykontroller

![Raden Flykontroller: en oransje knapp Pause, en høydeknapp som viser 42 m med en pil opp og ned, og en farteknapp som viser 6,5 m/s med en måler. Raden har en mørk avrundet bakgrunn](https://docs.uavmatrix.com/img/mavcraft/flight-controls-row.webp)

Raden er en gadget i Fly-visningen. Den ligger i det øverste høyre hjørnet, like til venstre for **+ Gadget**, og Fly-visningen starter med den én gang. Knappene viser verdier live: høyden og farten til fartøyet du styrer.

- Fjern den som enhver annen gadget. For å legge den til igjen, velg **Gadget** og deretter **Flykontroller**. Det er én rad per Fly-visning.
- Flytt, stil eller lås den som enhver annen gadget. Raden får bredden sin fra knappene og kan ikke endres i størrelse.
- Høyreklikk på raden og velg **Rediger flykontroller** for å legge til, fjerne eller dra knapper. Du kan også legge til egne handlingsknapper, som trykkes med samme bekreftelse som et kontrollpanel.
- Hver type fartøy har sin egen liste: multikoptere, fly, VTOL-fly, rovere og båter, ubåter og andre fartøy. **Tilbakestill for ...** setter én liste tilbake til standardverdiene.

Raden viser de innebygde kontrollene nedenfor. En kontroll vises bare når de valgte fartøyene kan bruke den.

| Kontroll | Vises når | Virker når |
| --- | --- | --- |
| Pause, deretter Fortsett | Fartøyet har en Hold-modus | Pause: det er armert og ikke pauset. Fortsett: det er pauset |
| Høyde | Fartøyet kan endre høyde | Det er armert og flygende |
| Fart | Fartøyet kan endre fart | Det er armert |
| Radius | Fartøyet er et fly | Alltid |
| Avbryt landing | Det aktive fartøyet flyr en landing i et oppdrag | Alltid |

## Pause og Fortsett

![Raden Flykontroller mens et fartøy er pauset: Pause-knappen er endret til en oransje knapp Fortsett med et avspillingsikon, etterfulgt av høydeknappen som viser 42 m og farteknappen som viser 6,5 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-paused.webp)

**Pause** stopper de valgte fartøyene der de er. I et oppdrag tar **Fortsett** opp oppdraget igjen. Mens et fartøy er pauset, blir Pause-knappen til **Fortsett**, og knappen forblir markert.

Der flymodusen til fartøyet kan stoppe på stedet, beholder Pause den modusen. I andre moduser bytter Pause fartøyet til Hold-modusen. Fortsett ber om en forhåndsvisning og et sveip, på samme måte som de andre kommandoene som sendes til fartøyet.

Pause ber som standard om et ekstra klikk. Du kan endre det under **Rediger flykontroller**.

## Endre høyde

![Panelet Endre høyde: en avlesning Nå 42 m, en minusknapp, et felt med 42 og enheten m, en plussknapp, linjen Over hjem, og en oransje knapp med teksten Gå til 42 m](https://docs.uavmatrix.com/img/mavcraft/flight-controls-altitude.webp)

Klikk på høydeknappen for å åpne **Endre høyde**. Panelet viser gjeldende høyde som **Nå**, og målet over hjem i enheten du bruker. Sett den med knappene **−** og **+**, eller skriv den inn, og trykk deretter **Gå til** den nye høyden. Når målet er den gjeldende høyden, sier panelet fra om det, og knappen er av.

Når flere fartøy er valgt, starter panelet fra det høyeste. Kommandoen går gjennom den samme forhåndsvisningen som de andre flåtekommandoene, slik at du kan sjekke hvert fartøy før du sveiper for å sende.

Høyden kan også settes til å gå et fast trinn for hvert klikk, i stedet for å åpne panelet. Velg **Trinn** for den under **Rediger flykontroller**.

## Endre fart

![Panelet Bakkehastighet: en avlesning Nå 6,5 m/s, en minusknapp, et felt med 7 og enheten m/s, en plussknapp, og en oransje knapp med teksten Sett 7 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-speed.webp)

Klikk på farteknappen for å åpne panelet for fart. Det heter **Bakkehastighet** for de fleste fartøy, eller **Lufthastighet** for fly, og viser gjeldende verdi som **Nå**. Sett målet med **−** og **+**, eller skriv det inn, og trykk deretter **Sett** med den nye farten.

En endring av fart tas bare i Auto eller Guided. I alle andre moduser advarer forhåndsvisningen om at den *Ikke tatt i ...*, så bytt modus først.

## Radius (fly)

Knappen **Radius** vises bare for fly. Den setter radiusen på sirkelen som fly flyr når de svever, i Sveve, Guided, Retur og sveving i oppdrag. Sett den også før avgang.

## Sirkle her

**Sirkle her** står ikke på raden. Høyreklikk på et punkt på kartet og velg **Sirkle her…**. Et kort ber om radius, retning, fart og høyde, og en sirkel på kartet viser banen, som du kan dra for å endre størrelsen.

Bare fartøy som kan sirkle et punkt, tilbyr den. For en multikopter stiger og synker gasspinnen fortsatt i sirkelmodus, så hold den midtstilt mens fartøyet kretser. Forhåndsvisningen sier når et fartøy flyr til midten i Guided først og deretter ut til sirkelen.

## Avbryt landing

**Avbryt landing** vises bare mens det aktive fartøyet flyr landingsdelen av et oppdrag. Det er en go-around: fartøyet stiger til landingens avbruddshøyde og flyr landingen på nytt. Den ber som standard om et ekstra klikk.

Knappen vises bare for fartøy som kan gjøre en go-around, for eksempel ArduPlane og QuadPlane.

## Gjenoppta oppdrag

**Gjenoppta oppdrag** er et kort i Fly-visningen. Det vises etter at et oppdrag har stoppet, for eksempel etter Retur, Land eller en avarmering, og det følger med på hvor fartøyet stoppet:

- Mens fartøyet fortsatt er armert, tilbyr kortet **Fortsett oppdrag ved WP** og et waypoint-nummer.
- Når fartøyet er avarmert, velger du **Gjenoppta fra** et waypoint med en teller. Kortet kan da **Last opp oppdrag fra WP** og si *Armér fartøyet, og start deretter oppdraget*.
- Når fartøyet har landet etter siste waypoint, sier kortet *Landet etter siste waypoint* og spør om oppdraget skal fjernes fra fartøyet. **Behold** lar det ligge der.

Å gjenoppta hopper over waypointene som allerede er fløyet, og beholder avgangs-, fart- og kamerainnstillingene i planen.

Source: https://docs.uavmatrix.com/nb/mavcraft/flight-controls/
