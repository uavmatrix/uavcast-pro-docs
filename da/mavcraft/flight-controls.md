# Flyvekontroller

> Brug gadgeten Flyvekontroller i MavCraft GCS' Flyv-visning til at pause eller fortsætte et køretøj, ændre højde eller hastighed, afbryde en landing og genoptage en stoppet mission.

MavCraft GCS er i alpha. Forvent fejl, og test kommandoer under flyvning grundigt, før du regner med dem.

Gadgeten **Flyvekontroller** er en lille række knapper til flyvning under drift i Flyv-visningen. Den virker på de køretøjer, du har valgt i [Flåde](https://docs.uavmatrix.com/da/mavcraft/fleet/)-panelet, eller på det aktive køretøj, hvis ingen er valgt.

## Flyvekontroller-gadgeten

![Rækken Flyvekontroller: en Pause-knap i orange, en højdeknap der viser 42 m med en op-og-ned-pil, og en hastighedsknap der viser 6,5 m/s med et måler. Rækken har en mørk afrundet baggrund](https://docs.uavmatrix.com/img/mavcraft/flight-controls-row.webp)

Rækken er en gadget i Flyv-visningen. Den sidder i øverste højre hjørne, lige til venstre for **+ Gadget**, og Flyv-visningen starter med den én gang. Knapperne viser levende værdier: højden og hastigheden for det køretøj, du styrer.

- Fjern den som enhver anden gadget. For at få den tilbage vælger du **Gadget** og derefter **Flyvekontroller**. Der er én række pr. Flyv-visning.
- Flyt, stil eller lås den som enhver anden gadget. Rækken får sin bredde fra sine knapper og kan ikke ændres i størrelse.
- Højreklik på rækken og vælg **Rediger flyvekontroller** for at tilføje, fjerne eller trække knapper. Du kan også tilføje dine egne handlingsknapper, der trykkes med samme bekræftelse som et kontrolpanel.
- Hver type køretøj har sin egen liste: koptere, fly, VTOL-fly, rovere og både, ubåde og andre køretøjer. **Nulstil for ...** sætter én liste tilbage til standard.

Rækken viser de indbyggede kontroller nedenfor. En kontrol vises kun, når de valgte køretøjer kan bruge den.

| Kontrol | Vises når | Virker når |
| --- | --- | --- |
| Pause, derefter Fortsæt | Køretøjet har en Hold-tilstand | Pause: det er armeret og ikke pauset. Fortsæt: det er pauset |
| Højde | Køretøjet kan ændre højde | Det er armeret og flyver |
| Hastighed | Køretøjet kan ændre hastighed | Det er armeret |
| Radius | Køretøjet er et fly | Altid |
| Afbryd landing | Det aktive køretøj flyver en landing i en mission | Altid |

## Pause og Fortsæt

![Flyvekontroller-rækken mens et køretøj er pauset: Pause-knappen er skiftet til en orange Fortsæt-knap med et play-ikon, efterfulgt af højdeknappen der viser 42 m og hastighedsknappen der viser 6,5 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-paused.webp)

**Pause** stopper de valgte køretøjer, hvor de er. I en mission genoptager **Fortsæt** missionen. Mens et køretøj er pauset, bliver dets Pause-knap til **Fortsæt**, og knappen forbliver fremhævet.

Hvor køretøjets flyvetilstand kan stoppe på stedet, holder Pause det i den tilstand. I andre tilstande skifter Pause køretøjet til dets Hold-tilstand. **Fortsæt** beder om en forhåndsvisning og et skub, ligesom de andre kommandoer til køretøjet.

Pause kræver et ekstra klik som standard. Det kan du ændre under **Rediger flyvekontroller**.

## Skift højde

![Panelet Skift højde: en aflæsning Nu 42 m, en minusknap, et felt med 42 og enheden m, en plusknap, linjen Over hjem, og en orange knap med teksten Gå til 42 m](https://docs.uavmatrix.com/img/mavcraft/flight-controls-altitude.webp)

Klik på højdeknappen for at åbne **Skift højde**. Panelet viser den aktuelle højde som **Nu** og målet over hjem i den enhed, du bruger. Sæt det med knapperne **−** og **+**, eller skriv det ind, og tryk på **Gå til** den nye højde. Når målet er den aktuelle højde, siger panelet det, og knappen er slået fra.

Med flere valgte køretøjer starter panelet fra det højeste. Kommandoen går gennem samme forhåndsvisning som de andre flådekommandoer, så du kan tjekke hvert køretøj, før du skubber for at sende.

Højden kan også sættes til at ændre sig med et fast trin ved hvert klik, i stedet for at åbne panelet. Vælg **Trin** til det i **Rediger flyvekontroller**.

## Skift hastighed

![Panelet Jordhastighed: en aflæsning Nu 6,5 m/s, en minusknap, et felt med 7 og enheden m/s, en plusknap, og en orange knap med teksten Sæt 7 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-speed.webp)

Klik på hastighedsknappen for at åbne hastighedspanelet. Det hedder **Jordhastighed** for de fleste køretøjer eller **Lufthastighed** for fly, og det viser den aktuelle værdi som **Nu**. Sæt målet med **−** og **+**, eller skriv det ind, og tryk på **Sæt** med den nye hastighed.

En hastighedsændring tages kun i Auto eller Guided. I enhver anden tilstand advarer forhåndsvisningen om, at den *Tages ikke i ...*, så skift tilstand først.

## Radius (fly)

Knappen **Radius** vises kun for fly. Den sætter cirkelradius, som fly flyver, når de kredser: i Loiter, Guided, Retur og kredsninger i missioner. Sæt den også før start.

## Kredsflyv her

**Kredsflyv her** er ikke på rækken. Højreklik på et punkt på kortet, og vælg **Kredsflyv her…**. Et kort spørger efter radius, retning, hastighed og højde, og en cirkel på kortet viser kredsen, som du kan trække for at ændre størrelsen.

Kun køretøjer, der kan kredse om et punkt, tilbyder det. For en kopter klatrer og dykker gaspinden stadig i cirkeltilstand, så hold den centreret, mens køretøjet kredser. Forhåndsvisningen siger, når et køretøj først flyver til midten i Guided og derefter ud til cirklen.

## Afbryd landing

**Afbryd landing** vises kun, mens det aktive køretøj flyver landingsdelen af en mission. Det er en afbrudt indflyvning: køretøjet stiger op til landingens afbrydelseshøjde og flyver landingen igen. Den kræver et ekstra klik som standard.

Knappen vises kun for køretøjer, der kan gå rundt, fx ArduPlane og QuadPlane.

## Genoptag mission

**Genoptag mission** er et kort i Flyv-visningen. Det vises, efter en mission er stoppet, fx efter Retur, Land eller en afarmering, og det følger, hvor køretøjet stoppede:

- Mens køretøjet stadig er armeret, tilbyder kortet **Fortsæt mission ved WP** og et vejpunktsnummer.
- Når køretøjet er afarmeret, vælger du **Genoptag fra** et vejpunkt med en tæller. Kortet kan så **Upload mission fra WP** og sige *Arm køretøjet, og start derefter missionen*.
- Når køretøjet har landet efter det sidste vejpunkt, siger kortet *Landet efter sidste vejpunkt* og spørger, om missionen skal fjernes fra køretøjet. **Behold** lader den blive.

Genoptagelse springer de vejpunkter over, der allerede er fløjet, og beholder planens start-, hastigheds- og kameraindstillinger.

Source: https://docs.uavmatrix.com/da/mavcraft/flight-controls/
