# Tilslut flycontrolleren

> Tilslut en Pixhawk eller enhver anden ArduPilot- eller PX4-flycontroller til UAVcast-Pro over USB eller UART, med automatisk registrering af port og baudrate og en løbende forbindelseskontrol.

UAVcast-Pro læser MAVLink fra din flycontroller (ArduPilot, PX4 eller en anden MAVLink-autopilot) over USB eller en UART (TELEM-porten) og videresender den til hver jordstation, du tilføjer. Med **Port** og **Baudrate** sat til **Automatisk**, som er standard, finder den flycontrolleren selv, husker, hvad der virkede, og genforbinder efter en genstart, et USB-hik eller en sen opstart. Du finder det under **Flycontroller → Forbindelse**.

![Flycontroller-forbindelsessiden med Forbundet, forbindelseskontrollen med fire bestået trin og MAVLink-inspektøren](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Flycontroller → Forbindelse med en USB-forbindelse til en Pixhawk.*

## Forbind via USB

1. Sæt flycontrollerens USB-port i companion-computeren med et kabel, der kan overføre data.
2. Gå til **Flycontroller → Forbindelse**, og vælg **USB** under **Linktype**.
3. Lad **Port** stå på **Automatisk**. USB-forbindelser bruger ikke en baudrate.
4. Hvis statuspanelet siger **Forbindelse stoppet**, vælger du **Forbind**.

Inden for få sekunder viser status **FORBUNDET** med køretøjstype og system-ID, for eksempel *Forbundet til Quadrotor (system 1) på ArduPilot fmuv2 (ttyACM0)*.

## Forbind via en TELEM-port (UART)

1. Forbind TELEM-porten: flycontrollerens **TX → RX** på companion-computeren, **RX → TX**, og **GND → GND**. Tilslut ikke 5 V, hvis begge kort har deres egen forsyning.
2. Sæt porten til MAVLink 2 på flycontrolleren: for TELEM2 er det `SERIAL2_PROTOCOL = 2`. Notér `SERIAL2_BAUD`.
3. I UAVcast-Pro vælger du **UART / Serial** under **Linktype**.
4. Lad **Port** og **Baudrate** stå på **Automatisk**, eller vælg porten (på en Raspberry Pi er GPIO-UART markeret **anbefalet**) og den baudrate, der passer til `SERIALx_BAUD`.
5. Vælg **Forbind**, hvis forbindelsen er stoppet.

Ændringer træder i kraft med det samme. Du behøver ikke genstarte noget.

> **Automatisk baudrate**
>
> I automatisk tilstand prøver UAVcast-Pro 57600, 115200, 921600, 1500000, 460800, 230400 og 500000 baud og starter med den sidst virkende hastighed. Hvis heartbeats holder op i 20 sekunder, mens der stadig kommer data ind (for eksempel efter du har ændret `SERIALx_BAUD`), søger den igen.

## Oversigt over indstillinger

| Indstilling | Standard | Værdier | Noter |
| --- | --- | --- | --- |
| **Link aktiveret** | Til | Til, fra | Slået fra frigiver den serielle port og stopper telemetrien til alle jordstationer. |
| **Linktype** | **USB** | **USB**, **UART / Serial** | Bestemmer, hvilke porte **Automatisk** søger efter. |
| **Port** | **Automatisk** | **Automatisk**, en fundet port, **Brugerdefineret sti…** | Automatisk foretrækker den stabile `/dev/serial/by-id/…`-sti og følger enheden, hvis dens nummer ændrer sig. Brugerdefineret sti tager en hvilken som helst enhed, for eksempel `/dev/ttyAMA0`. Porte, der bruges af et andet program, viser *i brug af …*. |
| **Baudrate** | **Automatisk** | **Automatisk** eller en fast hastighed | Ignoreres for USB. Skal matche `SERIALx_BAUD`, hvis den er fast. |

## Læs statuspanelet

| Tilstand | Betydning |
| --- | --- |
| **Forbundet** | Heartbeats kommer ind. **Forbundet i**, **Sidste heartbeat** og **Automatiske genforbindelser** viser forbindelsens tilstand. |
| **Venter på enhed** | Porten findes ikke. Flycontrolleren er ikke tilsluttet, uden strøm eller stadig ved at starte op. |
| **Finder baudrate** | Prøver baudrater (*Prøver 115200 baud (2 af 7)*). |
| **Intet heartbeat** | Porten er åben, men der kommer ingen gyldig MAVLink: forkert baudrate, TX og RX byttet om, eller porten er ikke sat til MAVLink. |
| **Genforbinder** | Forbindelsen er faldet ud og kommer tilbage af sig selv. |
| **Søger** | **Find automatisk** scanner alle porte og hastigheder. Det kan tage op til et minut. |
| **Fra** / **Stoppet** | Forbindelsen er slået fra eller stoppet. Vælg **Forbind**. |

### Forbindelseskontrol

Kortet **Forbindelseskontrol**, der opdateres hvert sekund, følger dataene fra ledningen til jordstationen. Den første række, der ikke er grøn, er problemet:

1. **Flycontroller tilsluttet** (USB) eller **Seriel port tilgængelig** (UART). *Ikke fundet* betyder normalt et kabel, der kun lader, eller at der ikke er strøm.
2. **Signal på ledningen**: bytes kommer ind på porten.
3. **Læsbare flycontrollerdata**: bytes kan afkodes som MAVLink. *% beskadiget* peger på et løst eller langt kabel, en manglende jord eller støj fra strømkabler.
4. **Flycontrolleren svarer**: heartbeats fra køretøjet.
5. **Sender til jordstation**: pakker pr. sekund til hver aktiveret destination, eller *Ingen jordstation opsat*.

### Find automatisk

**Find automatisk** pauser forbindelsen, lytter på alle serielle porte med alle baudrater, gemmer den port og hastighed, den finder, og starter forbindelsen med dem. Brug den, når du ikke ved, hvilken port eller baudrate flycontrolleren bruger. **Vis hvad der blev forsøgt** viser alle forsøg.

## MAVLink-inspektørpanel

Den højre kolonne viser den levende køretøjstilstand: forbindelse, **GCS-failsafe-oplysninger**, **Køretøjsoplysninger** (type, controller, flyvetilstand, armeret), **Batteristatus**, **GPS-oplysninger** og flydata. Hvis panelet viser **Advarsel – failsafe deaktiveret**, har flycontrolleren ingen GCS-failsafe. Aktivér den (`FS_GCS_ENABLE` på ArduPilot), før du flyver over en mobilforbindelse.

## Sikkerhed: ingen åben telemetriport

UAVcast-Pro accepterer ikke indgående telemetriforbindelser. TCP-serveren på port 5760, som mavlink-router normalt åbner, er slået fra. Så får kun jordstationer, du tilføjer under [Jordstationer](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/), telemetri, og kun mens **Aktivér telemetri** er slået til.

> **Kommer du fra en ældre version**
>
> Tidligere versioner brugte `/dev/ttyACM0` ved 57600 baud som standard og accepterede TCP-forbindelser på port 5760. Siden v6.4.3 bliver alle enheder én gang flyttet til **Automatisk**, med den gamle port og baudrate forsøgt først. Siden v6.5.0 er TCP 5760 lukket: tilføj din pc som jordstation, og forbind over UDP i stedet.

## Relateret

- [NTRIP / RTK-korrektioner](https://docs.uavmatrix.com/da/uavcast-pro/flight-controller/ntrip-rtk/)
- [Injektorer: send egne sensordata ind i MAVLink](https://docs.uavmatrix.com/da/uavcast-pro/flight-controller/injectors/)
- [Jordstationer](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/)
- [Fejlfinding: intet MAVLink-heartbeat](https://docs.uavmatrix.com/da/troubleshooting/no-mavlink-heartbeat/)

Source: https://docs.uavmatrix.com/da/uavcast-pro/flight-controller/
