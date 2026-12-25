# Intet MAVLink-heartbeat fra flycontrolleren

> Viser UAVcast-Pro Intet heartbeat eller Venter på enhed? Tjek USB-kablet, TELEM-ledningerne, SERIAL-protokollen og baudraten, og brug derefter Find automatisk.

Siden **Flycontroller → Forbindelse** viser **Intet heartbeat**, **Venter på enhed**, **Finder baudrate** eller **Søger**, og rækken **Flycontroller** på dashboardet bliver aldrig grøn. UAVcast-Pro kan endnu ikke høre flycontrolleren.

Siden har et live **Forbindelsestjek**, der tester hvert trin én gang i sekundet og forklarer det første problem, det finder. Læs det først: det er som regel hurtigere end denne side.

![Kortet Forbindelsestjek med fire rækker: flycontroller tilsluttet, læsbare flycontrollerdata, flycontroller svarer og sender til jordstationen](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--connection-check.webp)

*Forbindelsestjek på en fungerende forbindelse: alle fire trin består. Fejler forbindelsen, markeres det første fejlende trin, og det forklares.*

| Hvad du ser | Sandsynlig årsag | Start ved |
| --- | --- | --- |
| Venter på enhed, eller Flycontroller tilsluttet: Ikke fundet | Intet datakabel, eller boardet er ikke strømforsynet | [Tjek 1](https://docs.uavmatrix.com/da/troubleshooting/no-mavlink-heartbeat/#check-1) |
| Signal på ledningen, men ingen læsbare data | Forkert baudrate, TX og RX byttet om, eller porten er ikke sat til MAVLink | [Tjek 2](https://docs.uavmatrix.com/da/troubleshooting/no-mavlink-heartbeat/#check-2) |
| Læsbare flycontrollerdata viser en høj procentdel beskadiget | Løs eller lang ledning, manglende jord, eller elektrisk støj | [Tjek 3](https://docs.uavmatrix.com/da/troubleshooting/no-mavlink-heartbeat/#check-3) |
| Porten vises som i brug af et andet program | Et andet program bruger den serielle port | [Tjek 4](https://docs.uavmatrix.com/da/troubleshooting/no-mavlink-heartbeat/#check-4) |
| Forbindelse stoppet, eller status Fra | Forbindelsen er slået fra | [Tjek 5](https://docs.uavmatrix.com/da/troubleshooting/no-mavlink-heartbeat/#check-5) |

## Tjek 1: Ser man flycontrolleren overhovedet?

**Over USB:**

1. Sørg for, at flycontrolleren har strøm, og at USB-kablet går til companion-computeren.
2. Prøv et andet kabel. Mange USB-kabler kan kun lade og overfører ingen data. Lyser boardet, men **Flycontroller tilsluttet** siger **Ikke fundet**, er kablet som regel årsagen.
3. Under **Linktype** vælger du **USB**, og lader **Port** stå på **Automatisk**. Automatisk finder flycontrolleren og følger den, hvis enhedsnummeret ændrer sig.

**Over en TELEM-port (UART / Serial):**

1. Under **Linktype** vælger du **UART / Serial**.
2. Tjek ledningerne: flycontrollerens **TX → RX** på companion-computeren, **RX → TX**, og **GND → GND**. En manglende jordledning er en almindelig årsag.
3. Forsyn aldrig Raspberry Pi'en fra TELEM-porten. Forsyn den separat.

> **Raspberry Pi-seriel port**
>
> Installationsprogrammet aktiverer Pi'ens UART og fjerner den serielle konsol fra `cmdline.txt`. På en Pi 3, 4 eller Zero 2 W deaktiverer det også Bluetooth, så hele UART'en er fri. Har du installeret OS'et igen efter UAVcast-Pro, så kør installationsprogrammet igen.

## Tjek 2: Match portindstillingerne på flycontrolleren

På en TELEM-port skal flycontrolleren tale MAVLink med den hastighed, UAVcast-Pro lytter på. USB-forbindelser bruger ikke en baudrate.

1. Forbind flycontrolleren til Mission Planner eller QGroundControl over USB.
2. Åbn den fulde parameterliste, og find den serielle port, du har forbundet: `SERIAL1` for TELEM1, `SERIAL2` for TELEM2.
3. Sæt `SERIALx_PROTOCOL` til `2` (MAVLink2). Skriv parametrene, og genstart flycontrolleren.
4. Notér `SERIALx_BAUD`. I UAVcast-Pro lader du **Baudrate** stå på **Automatisk**, eller vælger samme værdi.

Med **Automatisk** prøver UAVcast-Pro 57600, 115200, 921600, 1500000, 460800, 230400 og 500000 baud, og husker den hastighed, der virkede. Statussen viser *Prøver … baud (n af 7)*, mens den søger.

> **Lad UAVcast-Pro finde det selv**
>
> Tryk på **Find automatisk**. Den sætter forbindelsen på pause, lytter på alle porte og baudrater og gemmer det, den finder. Det kan tage op til et minut. Melder den **Ingen flycontroller fundet**, så åbn **Vis hvad der blev forsøgt** for at se hver port og hastighed, den har testet.

## Tjek 3: Beskadigede data

Viser **Læsbare flycontrollerdata** en procentdel *beskadiget*, kommer der bytes, men de er ødelagte. Det betyder typisk en løs eller lang ledning, en manglende jordledning eller støj fra motorer og strømkabler.

- Sæt stikkene i igen, og forkort kablet.
- Før signalledningerne væk fra ESC'erne og batteriledningerne.
- Prøv en lavere `SERIALx_BAUD`, for eksempel 57600 eller 115200.

## Tjek 4: Port i brug

Listen **Port** markerer porte, som et andet program bruger (*i brug af …*). Stop det program, for eksempel en MAVProxy eller en ekstra router, du selv har startet, eller vælg en anden port.

## Tjek 5: Er forbindelsen tændt?

Øverst på siden skal **Link aktiveret** være slået til. Viser statussen **Forbindelse stoppet**, så tryk på **Forbind**. Indstillinger træder i kraft med det samme, uden genstart.

## Stadig intet heartbeat?

[Hent logfilerne](https://docs.uavmatrix.com/da/troubleshooting/collect-logs/) med **Mavlink-manager** valgt. Den medfølgende `diagnostics.txt` viser de serielle enheder, hvilke programmer der bruger dem, samt USB- og strømhændelser fra kernen, og det er det, support har brug for ved forbindelsesproblemer.

Viser flycontrolleren **Forbundet**, men jordstationen venter stadig, så gå til [Ingen telemetri i jordstationen](https://docs.uavmatrix.com/da/troubleshooting/no-telemetry-in-gcs/).

Relateret: [Forbindelse til flycontrolleren](https://docs.uavmatrix.com/da/uavcast-pro/flight-controller/) · [Hardwarekrav](https://docs.uavmatrix.com/da/get-started/hardware-requirements/)

Source: https://docs.uavmatrix.com/da/troubleshooting/no-mavlink-heartbeat/
