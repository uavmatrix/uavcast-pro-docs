# Anslut flygkontrollen

> Anslut en Pixhawk eller någon annan ArduPilot- eller PX4-flygkontroll till UAVcast-Pro via USB eller UART, med automatisk identifiering av port och baudhastighet och en livekontroll av anslutningen.

UAVcast-Pro läser MAVLink från din flygkontroll (ArduPilot, PX4 eller någon annan MAVLink-autopilot) via USB eller en UART (TELEM-porten) och vidarebefordrar det till varje markstation du lägger till. Med **Port** och **Baudrate** på **Automatisk**, som är standard, hittar den flygkontrollen på egen hand, kommer ihåg vad som fungerade och ansluter om efter en omstart, en USB-störning eller om flygkontrollen startar sent. Du hittar det under **Flygkontroller → Anslutning**.

![Sidan Flygkontroller Anslutning med Ansluten, anslutningskontrollen med fyra godkända steg och MAVLink-inspektören](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Flygkontroller → Anslutning med en USB-länk till en Pixhawk.*

## Anslut via USB

1. Anslut flygkontrollens USB-port till följdatorn med en kabel som klarar dataöverföring.
2. Gå till **Flygkontroller → Anslutning** och välj **USB** under **Länktyp**.
3. Låt **Port** stå på **Automatisk**. USB-anslutningar använder inte någon baudhastighet.
4. Om statuspanelen säger **Länk stoppad** väljer du **Anslut**.

Inom några sekunder visar statusen **ANSLUTEN** tillsammans med farkostens typ och system-ID, till exempel *Connected to Quadrotor (system 1) on ArduPilot fmuv2 (ttyACM0)*.

## Anslut via en TELEM-port (UART)

1. Koppla TELEM-porten: flygkontrollens **TX → RX** på följdatorn, **RX → TX** och **GND → GND**. Koppla inte 5 V om båda korten har egen strömförsörjning.
2. På flygkontrollen sätter du porten till MAVLink 2. För TELEM2 är det `SERIAL2_PROTOCOL = 2`. Notera `SERIAL2_BAUD`.
3. I UAVcast-Pro väljer du **UART / seriell** under **Länktyp**.
4. Låt **Port** och **Baudrate** stå på **Automatisk**, eller välj porten (på en Raspberry Pi är GPIO-UART:en markerad som **rekommenderad**) och den baudhastighet som matchar `SERIALx_BAUD`.
5. Välj **Anslut** om länken är stoppad.

Ändringar träder i kraft direkt. Du behöver inte starta om något.

> **Automatisk baudhastighet**
>
> I automatiskt läge provar UAVcast-Pro 57600, 115200, 921600, 1500000, 460800, 230400 och 500000 baud, och börjar med den senaste hastighet som fungerade. Om heartbeat-meddelandena uteblir i 20 sekunder medan data fortfarande kommer in (till exempel efter att du ändrat `SERIALx_BAUD`), söker den igen.

## Inställningsreferens

| Inställning | Standard | Värden | Kommentar |
| --- | --- | --- | --- |
| **Länk aktiverad** | På | På, av | Av frigör den seriella porten och stoppar telemetrin till alla markstationer. |
| **Länktyp** | **USB** | **USB**, **UART / seriell** | Avgör vilka portar **Automatisk** söker igenom. |
| **Port** | **Automatisk** | **Automatisk**, en identifierad port, **Egen sökväg…** | Automatisk väljer den stabila `/dev/serial/by-id/…`-sökvägen och följer enheten om dess nummer ändras. Egen sökväg tar vilken enhet som helst, till exempel `/dev/ttyAMA0`. Portar som används av ett annat program visar *används av …*. |
| **Baudrate** | **Automatisk** | **Automatisk** eller en fast hastighet | Ignoreras för USB. Måste matcha `SERIALx_BAUD` när den är fast. |

## Läs statuspanelen

| Tillstånd | Betydelse |
| --- | --- |
| **Ansluten** | Heartbeats kommer in. **Ansluten i**, **Senaste heartbeat** och **Automatiska återanslutningar** visar länkens hälsa. |
| **Väntar på enhet** | Porten finns inte. Flygkontrollen är urkopplad, saknar ström eller startar fortfarande. |
| **Identifierar baudhastighet** | Provar baudhastigheter (*Trying 115200 baud (2 of 7)*). |
| **Ingen heartbeat** | Porten är öppen men ingen giltig MAVLink kommer in: fel baudhastighet, TX och RX bytta, eller porten är inte satt till MAVLink. |
| **Ansluter om** | Länken bröts och kommer tillbaka av sig själv. |
| **Söker** | **Identifiera automatiskt** söker igenom varje port och hastighet. Det kan ta upp till en minut. |
| **Av** / **Stoppad** | Länken är avstängd eller stoppad. Välj **Anslut**. |

### Anslutningskontroll

Kortet **Anslutningskontroll** uppdateras varje sekund och följer datan från kabeln till markstationen. Den första raden som inte är grön är problemet:

1. **Flygkontroller inkopplad** (USB) eller **Seriell port tillgänglig** (UART). *Hittades inte* betyder oftast att USB-kabeln bara laddar eller att det inte finns någon ström.
2. **Signal på kabeln**: bytes kommer in på porten.
3. **Läsbar data från flygkontrollern**: bytes avkodas som MAVLink. *% damaged* pekar på en lös eller lång kabel, en saknad jordanslutning eller brus från strömkablar.
4. **Flygkontrollern svarar**: heartbeat från farkosten.
5. **Skickar till markstation**: paket per sekund till varje aktiverat mål, eller *Ingen markstation är inställd*.

### Identifiera automatiskt

**Identifiera automatiskt** pausar länken, lyssnar på varje seriell port vid varje baudhastighet, sparar porten och hastigheten den hittar och startar länken med dem. Använd den när du inte vet vilken port eller baudhastighet flygkontrollen använder. **Visa vad som testades** listar varje försök.

## Panelen MAVLink-inspektör

Kolumnen till höger visar farkostens livetillstånd: anslutning, **Information om GCS-failsafe**, **Farkostinformation** (typ, styrenhet, flygläge, armerad), **Batteristatus**, **GPS-information** och flygdata. Om panelen visar **Varning – failsafe inaktiverad** har flygkontrollen ingen GCS-failsafe. Aktivera den (`FS_GCS_ENABLE` på ArduPilot) innan du flyger över en mobillänk.

## Säkerhet: ingen öppen telemetriport

UAVcast-Pro accepterar inga inkommande telemetrianslutningar. TCP-servern på port 5760, som mavlink-router normalt öppnar, är avstängd. Därför får bara de markstationer du lägger till under [Markstationer](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/) telemetri, och bara medan **Aktivera telemetri** är på.

> **Från en äldre version**
>
> Tidigare versioner använde `/dev/ttyACM0` som standard vid 57600 baud och tog emot TCP-anslutningar på port 5760. Från v6.4.3 byter varje enhet en gång till **Automatisk**, och den gamla porten och hastigheten provas först. Från v6.5.0 är TCP 5760 stängd. Lägg i stället till din dator som markstation och anslut via UDP.

## Relaterat

- [NTRIP / RTK-korrigeringar](https://docs.uavmatrix.com/sv/uavcast-pro/flight-controller/ntrip-rtk/)
- [Injektorer: skicka egen sensordata till MAVLink](https://docs.uavmatrix.com/sv/uavcast-pro/flight-controller/injectors/)
- [Markstationer](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/)
- [Felsökning: ingen MAVLink-heartbeat](https://docs.uavmatrix.com/sv/troubleshooting/no-mavlink-heartbeat/)

Source: https://docs.uavmatrix.com/sv/uavcast-pro/flight-controller/
