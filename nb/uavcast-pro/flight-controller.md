# Koble til flykontrolleren

> Koble en Pixhawk eller en annen ArduPilot- eller PX4-flykontroller til UAVcast-Pro over USB eller UART, med automatisk deteksjon av port og baudrate og en direkte tilkoblingssjekk.

UAVcast-Pro leser MAVLink fra flykontrolleren din (ArduPilot, PX4 eller en annen MAVLink-autopilot) over USB eller en UART (TELEM-port), og videresender den til hver bakkestasjon du legger til. Med **Port** og **Baud-hastighet** på **Automatisk**, som er standard, finner den flykontrolleren selv, husker hva som fungerte, og kobler seg til igjen etter en omstart, et USB-avbrudd eller en sen oppstart av strømmen. Du finner det under **Flykontroller → Tilkobling**.

![Tilkoblingssiden for flykontrolleren med Tilkoblet, tilkoblingssjekken med fire godkjente steg og MAVLink-inspektøren](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Flykontroller → Tilkobling med en USB-forbindelse til en Pixhawk.*

## Koble til via USB

1. Koble USB-porten på flykontrolleren til følgedatamaskinen med en kabel som kan overføre data.
2. Gå til **Flykontroller → Tilkobling**, og velg **USB** under **Forbindelsestype**.
3. La **Port** stå på **Automatisk**. USB-forbindelser bruker ikke baudrate.
4. Hvis statuspanelet sier **Forbindelsen er stoppet**, velger du **Koble til**.

Etter noen sekunder viser statusen **TILKOBLET** sammen med fartøytypen og system-ID-en, for eksempel *Connected to Quadrotor (system 1) on ArduPilot fmuv2 (ttyACM0)*.

## Koble til via en TELEM-port (UART)

1. Koble TELEM-porten: flykontrollerens **TX → RX** til følgedatamaskinen, **RX → TX** og **GND → GND**. Ikke koble til 5 V hvis begge kortene har egen strømforsyning.
2. På flykontrolleren setter du porten til MAVLink 2. For TELEM2 er det `SERIAL2_PROTOCOL = 2`. Noter `SERIAL2_BAUD`.
3. I UAVcast-Pro velger du **UART / Seriell** under **Forbindelsestype**.
4. La **Port** og **Baud-hastighet** stå på **Automatisk**, eller velg porten (på en Raspberry Pi er GPIO-UART merket **anbefalt**) og baudraten som stemmer med `SERIALx_BAUD`.
5. Velg **Koble til** hvis forbindelsen er stoppet.

Endringene trer i kraft med en gang. Du trenger ikke starte noe på nytt.

> **Automatisk baudrate**
>
> I automatisk modus prøver UAVcast-Pro 57600, 115200, 921600, 1500000, 460800, 230400 og 500000 baud, og starter med den sist fungerende hastigheten. Hvis heartbeat-meldingene stopper i 20 sekunder mens data fortsatt kommer inn (for eksempel etter at du endrer `SERIALx_BAUD`), søker den på nytt.

## Innstillinger

| Innstilling | Standard | Verdier | Merknader |
| --- | --- | --- | --- |
| **Forbindelse aktivert** | På | På, av | Av frigjør seriellporten og stopper telemetrien til alle bakkestasjoner. |
| **Forbindelsestype** | **USB** | **USB**, **UART / Seriell** | Bestemmer hvilke porter **Automatisk** søker i. |
| **Port** | **Automatisk** | **Automatisk**, en oppdaget port, **Egendefinert bane…** | Automatisk foretrekker den stabile `/dev/serial/by-id/…`-banen og følger enheten hvis nummeret endrer seg. Egendefinert bane tar hvilken som helst enhet, for eksempel `/dev/ttyAMA0`. Porter som brukes av et annet program, viser *i bruk av …*. |
| **Baud-hastighet** | **Automatisk** | **Automatisk** eller en fast hastighet | Ignoreres for USB. Må stemme med `SERIALx_BAUD` når den er fast. |

## Les statuspanelet

| Tilstand | Betydning |
| --- | --- |
| **Tilkoblet** | Heartbeat-meldinger kommer inn. **Tilkoblet i**, **Siste heartbeat** og **Automatiske gjentilkoblinger** viser forbindelsens helse. |
| **Venter på enhet** | Porten finnes ikke. Flykontrolleren er frakoblet, uten strøm eller starter fortsatt opp. |
| **Finner baudrate** | Prøver baudrater (*Prøver 115200 baud (2 av 7)*). |
| **Ingen heartbeat** | Porten er åpen, men ingen gyldig MAVLink kommer inn: feil baudrate, TX og RX byttet om, eller porten er ikke satt til MAVLink. |
| **Kobler til igjen** | Forbindelsen har falt ut og kommer tilbake av seg selv. |
| **Søker** | **Finn automatisk** skanner alle porter og hastigheter. Dette kan ta opptil et minutt. |
| **Av** / **Stoppet** | Forbindelsen er slått av eller stoppet. Velg **Koble til**. |

### Tilkoblingssjekk

Kortet **Tilkoblingssjekk**, som oppdateres hvert sekund, følger dataene fra ledningen til bakkestasjonen. Den første raden som ikke er grønn, er problemet:

1. **Flykontroller tilkoblet** (USB) eller **Seriell port tilgjengelig** (UART). *Ikke oppdaget* betyr vanligvis en USB-kabel som bare lader, eller at det mangler strøm.
2. **Signal på ledningen**: bytes kommer inn på porten.
3. **Lesbare data fra flykontrolleren**: bytes dekodes som MAVLink. *% skadet* peker på en løs eller lang ledning, en manglende jord eller støy fra strømkabler.
4. **Flykontrolleren svarer**: heartbeat-meldinger fra fartøyet.
5. **Sender til bakkestasjon**: pakker per sekund til hver aktiverte destinasjon, eller *Ingen bakkestasjon satt opp*.

### Finn automatisk

**Finn automatisk** pauser forbindelsen, lytter på alle seriellporter med alle baudrater, lagrer porten og hastigheten den finner, og starter forbindelsen med dem. Bruk den når du ikke vet hvilken port eller baudrate flykontrolleren bruker. **Vis hva som ble prøvd** lister opp alle forsøkene.

## Mavlink-inspektørpanelet

Høyre kolonne viser live tilstand for fartøyet: tilkobling, **GCS-failsafe-informasjon**, **Fartøyinformasjon** (type, kontroller, flymodus, armert), **Batteristatus**, **GPS-informasjon** og flydata. Hvis panelet viser **Advarsel – GCS-failsafe er deaktivert**, har flykontrolleren ingen GCS-failsafe. Aktiver den (`FS_GCS_ENABLE` på ArduPilot) før du flyr over en mobilforbindelse.

## Sikkerhet: ingen åpen telemetriport

UAVcast-Pro godtar ingen innkommende telemetriforbindelser. TCP-serveren på port 5760, som mavlink-router normalt åpner, er slått av. Bare bakkestasjoner du legger til under [Bakkestasjoner](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/), får telemetri, og bare mens **Aktiver telemetri** er på.

> **Kommer fra en eldre versjon**
>
> Tidligere versjoner brukte `/dev/ttyACM0` med 57600 baud som standard, og tok imot TCP-forbindelser på port 5760. Fra v6.4.3 flyttes hver enhet til **Automatisk** én gang, med den gamle porten og baudraten prøvd først. Fra v6.5.0 er TCP 5760 stengt. Legg til PC-en din som bakkestasjon, og koble til over UDP i stedet.

## Relatert

- [NTRIP / RTK-korreksjoner](https://docs.uavmatrix.com/nb/uavcast-pro/flight-controller/ntrip-rtk/)
- [Injektorer: send egne sensordata inn i MAVLink](https://docs.uavmatrix.com/nb/uavcast-pro/flight-controller/injectors/)
- [Bakkestasjoner](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/)
- [Feilsøking: ingen MAVLink-heartbeat](https://docs.uavmatrix.com/nb/troubleshooting/no-mavlink-heartbeat/)

Source: https://docs.uavmatrix.com/nb/uavcast-pro/flight-controller/
