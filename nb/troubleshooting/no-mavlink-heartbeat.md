# Ingen MAVLink-heartbeat fra flykontrolleren

> UAVcast-Pro viser Ingen heartbeat eller Venter på enhet? Sjekk USB-kabelen, TELEM-kablingen, SERIAL-protokollen og baudraten, og bruk deretter Finn automatisk.

Siden **Flykontroller → Tilkobling** viser **Ingen heartbeat**, **Venter på enhet**, **Finner baudrate** eller **Søker**, og raden **Flykontroller** på dashbordet blir aldri grønn. UAVcast-Pro hører ikke flykontrolleren ennå.

Siden har en live **Tilkoblingssjekk** som tester hvert trinn én gang i sekundet og forklarer det første problemet den finner. Les den først: den er som regel raskere enn denne siden.

![Kort for tilkoblingssjekk med fire rader: Flykontroller tilkoblet, Lesbare data fra flykontrolleren, Flykontroller svarer og sender til bakkestasjon](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--connection-check.webp)

*Tilkoblingssjekken på en fungerende forbindelse: alle fire trinnene består. Når forbindelsen svikter, merkes det første steget som feiler, og det forklares.*

| Det du ser | Sannsynlig årsak | Start på |
| --- | --- | --- |
| Venter på enhet, eller Flykontroller tilkoblet: Ikke oppdaget | Ingen datakabel, eller kortet får ikke strøm | [Kontroll 1](https://docs.uavmatrix.com/nb/troubleshooting/no-mavlink-heartbeat/#check-1) |
| Signal på ledningen, men ingen lesbare data | Feil baudrate, TX og RX byttet, eller porten er ikke satt til MAVLink | [Kontroll 2](https://docs.uavmatrix.com/nb/troubleshooting/no-mavlink-heartbeat/#check-2) |
| Lesbare data viser en høy andel skadet | Løs eller lang ledning, manglende jord, eller elektrisk støy | [Kontroll 3](https://docs.uavmatrix.com/nb/troubleshooting/no-mavlink-heartbeat/#check-3) |
| Porten vises som i bruk av et annet program | Noe annet holder den serielle porten | [Kontroll 4](https://docs.uavmatrix.com/nb/troubleshooting/no-mavlink-heartbeat/#check-4) |
| Status Av eller Stoppet | Forbindelsen er slått av | [Kontroll 5](https://docs.uavmatrix.com/nb/troubleshooting/no-mavlink-heartbeat/#check-5) |

## Sjekk 1: Blir flykontrolleren sett i det hele tatt?

**Over USB:**

1. Sjekk at flykontrolleren har strøm, og at USB-kabelen går til følgedatamaskinen.
2. Prøv en annen kabel. Mange USB-kabler lader bare og overfører ingen data. Hvis kortet lyser, men **Flykontroller tilkoblet** sier **Ikke oppdaget**, er kabelen den vanlige årsaken.
3. Under **Forbindelsestype** velger du **USB** og lar **Port** stå på **Automatisk**. Automatisk finner flykontrolleren og følger den hvis enhetsnummeret endrer seg.

**Over en TELEM-port (UART / Serial):**

1. Under **Forbindelsestype** velger du **UART / Serial**.
2. Sjekk kablingen: flykontrollerens **TX → RX** på følgedatamaskinen, **RX → TX**, og **GND → GND**. En manglende jordledning er en vanlig årsak.
3. Strøm aldri Raspberry Pi fra TELEM-porten. Gi den egen strøm.

> **Seriellporten på Raspberry Pi**
>
> Installasjonsprogrammet slår på Pi-ens UART og fjerner seriellkonsollen fra `cmdline.txt`. På en Pi 3, 4 eller Zero 2 W slår det også av Bluetooth, så hele UART-en er ledig. Hvis du installerte operativsystemet på nytt etter UAVcast-Pro, kjør installasjonsprogrammet på nytt.

## Sjekk 2: Tilpass portinnstillingene på flykontrolleren

På en TELEM-port må flykontrolleren snakke MAVLink i den hastigheten UAVcast-Pro lytter på. USB-forbindelser bruker ikke baudrate.

1. Koble flykontrolleren til Mission Planner eller QGroundControl over USB.
2. Åpne hele parameterlisten og finn serieporten du har koblet til: `SERIAL1` for TELEM1, `SERIAL2` for TELEM2.
3. Sett `SERIALx_PROTOCOL` til `2` (MAVLink2). Skriv parameterne og start flykontrolleren på nytt.
4. Noter `SERIALx_BAUD`. I UAVcast-Pro lar du **Baud-hastighet** stå på **Automatisk**, eller velger samme verdi.

Med **Automatisk** prøver UAVcast-Pro 57600, 115200, 921600, 1500000, 460800, 230400 og 500000 baud, og husker hastigheten som fungerte. Statusen viser *Trying … baud (n of 7)* mens den søker.

> **La UAVcast-Pro søke for deg**
>
> Trykk på **Finn automatisk**. Den setter forbindelsen på pause, lytter på hver port og baudrate, og lagrer det den finner. Det kan ta opptil ett minutt. Hvis den melder **Fant ingen flykontroller**, åpner du **Vis hva som ble prøvd** for å se hver port og hastighet den testet.

## Sjekk 3: Skadede data

Hvis **Lesbare data fra flykontrolleren** viser en prosentandel *skadet*, kommer bytene frem, men de er ødelagt. Det betyr vanligvis en løs eller lang ledning, en manglende jordledning, eller støy fra motorer og strømkabler.

- Sett kontaktene i på nytt, og kort ned kabelen.
- Legg signalledningene unna ESC- og batteriledninger.
- Prøv en lavere `SERIALx_BAUD`, for eksempel 57600 eller 115200.

## Sjekk 4: Porten er i bruk

Listen **Port** merker porter som et annet program holder (*i bruk av …*). Stopp det programmet, for eksempel en MAVProxy eller en andre ruter du startet selv, eller velg en annen port.

## Sjekk 5: Er forbindelsen slått på?

Øverst på siden må **Forbindelse aktivert** være på. Hvis statusen sier **Forbindelsen er stoppet**, trykk på **Koble til**. Innstillingene gjelder med én gang, uten omstart.

## Fortsatt ingen heartbeat?

[Last ned loggene](https://docs.uavmatrix.com/nb/troubleshooting/collect-logs/) med **Mavlink-behandler** valgt. Den inkluderte `diagnostics.txt` viser de serielle enhetene, hvilke programmer som holder dem, og USB- og strømhendelser fra kjernen, og det er det support trenger ved problemer med forbindelsen.

Når flykontrolleren viser **Tilkoblet**, men bakkestasjonen fortsatt venter, gå til [Ingen telemetri i bakkestasjonen](https://docs.uavmatrix.com/nb/troubleshooting/no-telemetry-in-gcs/).

Se også: [Tilkobling til flykontroller](https://docs.uavmatrix.com/nb/uavcast-pro/flight-controller/) · [Maskinvarekrav](https://docs.uavmatrix.com/nb/get-started/hardware-requirements/)

Source: https://docs.uavmatrix.com/nb/troubleshooting/no-mavlink-heartbeat/
