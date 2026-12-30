# Ingen MAVLink-heartbeat från flygkontrollen

> UAVcast-Pro visar Ingen heartbeat eller Väntar på enhet? Kontrollera USB-kabeln, TELEM-kabeldragningen, SERIAL-protokollet och baudhastigheten och använd sedan Identifiera automatiskt.

Sidan **Flygkontroller → Anslutning** visar **Ingen heartbeat**, **Väntar på enhet**, **Identifierar baudhastighet** eller **Söker**, och raden **Flygkontroller** i översikten blir aldrig grön. UAVcast-Pro hör inte flygkontrollen ännu.

Sidan har en **Anslutningskontroll** som uppdateras löpande: den testar varje steg en gång per sekund och förklarar det första problemet den hittar. Läs den först, det går oftast snabbare än att läsa den här sidan.

![Kortet Anslutningskontroll med fyra rader: flygkontroller inkopplad, läsbar data från flygkontrollern, flygkontrollen svarar och skickar till markstationen](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--connection-check.webp)

*Anslutningskontrollen på en fungerande länk: alla fyra steg är godkända. När länken inte fungerar markeras och förklaras det första steget som misslyckas.*

| Vad du ser | Trolig orsak | Börja vid |
| --- | --- | --- |
| Väntar på enhet, eller Flygkontroller inkopplad: Hittades inte | Ingen datakabel, eller kortet får ingen ström | [Kontroll 1](https://docs.uavmatrix.com/sv/troubleshooting/no-mavlink-heartbeat/#check-1) |
| Signal på ledningen, men ingen läsbar data | Fel baudhastighet, TX och RX bytta, eller porten är inte inställd på MAVLink | [Kontroll 2](https://docs.uavmatrix.com/sv/troubleshooting/no-mavlink-heartbeat/#check-2) |
| Läsbar data visar hög andel skadad data | Lös eller lång ledning, saknad jordledning eller elektriskt brus | [Kontroll 3](https://docs.uavmatrix.com/sv/troubleshooting/no-mavlink-heartbeat/#check-3) |
| Porten visas som använd av ett annat program | Något annat använder den seriella porten | [Kontroll 4](https://docs.uavmatrix.com/sv/troubleshooting/no-mavlink-heartbeat/#check-4) |
| Status Av eller Stoppad | Länken är avstängd | [Kontroll 5](https://docs.uavmatrix.com/sv/troubleshooting/no-mavlink-heartbeat/#check-5) |

## Syns flygkontrollen alls?

**Över USB:**

1. Kontrollera att flygkontrollen har ström och att dess USB-kabel går till följedatorn.
2. Prova en annan kabel. Många USB-kablar laddar bara och överför ingen data. Om kortet lyser men **Flygkontroller inkopplad** säger **Hittades inte** är kabeln den vanligaste orsaken.
3. Under **Länktyp** väljer du **USB** och låter **Port** stå på **Automatisk**. Automatiskt läge hittar flygkontrollen och följer den om enhetsnumret ändras.

**Över en TELEM-port (UART / seriell):**

1. Under **Länktyp** väljer du **UART / seriell**.
2. Kontrollera kabeldragningen: flygkontrollens **TX → RX** på följedatorn, **RX → TX** och **GND → GND**. En saknad jordledning är en vanlig orsak.
3. Driv aldrig Raspberry Pi från TELEM-porten. Ge den ström separat.

> **Raspberry Pi:s seriella port**
>
> Installationsprogrammet aktiverar Pi:ns UART och tar bort den seriella konsolen från `cmdline.txt`. På en Pi 3, 4 eller Zero 2 W stänger det också av Bluetooth så att hela UART:en är ledig. Om du installerade om OS:et efter UAVcast-Pro kör du installationsprogrammet igen.

## Ställ in porten på flygkontrollen så att den stämmer

På en TELEM-port måste flygkontrollen prata MAVLink i den hastighet som UAVcast-Pro lyssnar på. USB-anslutningar använder ingen baudhastighet.

1. Anslut flygkontrollen till Mission Planner eller QGroundControl via USB.
2. Öppna hela parameterlistan och hitta den seriella port du kopplade: `SERIAL1` för TELEM1, `SERIAL2` för TELEM2.
3. Ställ in `SERIALx_PROTOCOL` till `2` (MAVLink2). Skriv parametrarna och starta om flygkontrollen.
4. Anteckna `SERIALx_BAUD`. I UAVcast-Pro lämnar du **Baudrate** på **Automatisk**, eller väljer samma värde.

Med **Automatisk** provar UAVcast-Pro 57600, 115200, 921600, 1500000, 460800, 230400 och 500000 baud och kommer ihåg den hastighet som fungerade. Statusen visar *Trying … baud (n of 7)* medan den söker.

> **Låt UAVcast-Pro söka åt dig**
>
> Tryck på **Identifiera automatiskt**. Den pausar länken, lyssnar på varje port och baudhastighet och sparar det den hittar. Det kan ta upp till en minut. Om den rapporterar **Ingen flygkontroller hittades** öppnar du **Visa vad som testades** för att se varje port och hastighet som testades.

## Skadad data

Om **Läsbar data från flygkontrollern** visar en procentandel *skadad*, kommer byten fram men de är korrupta. Det betyder oftast en lös eller lång ledning, en saknad jordledning eller brus från motorer och strömkablar.

- Sätt i kontakterna igen och korta av kabeln.
- Dra signalledningarna bort från ESC:er och batterikablar.
- Prova en lägre `SERIALx_BAUD`, till exempel 57600 eller 115200.

## Porten används

I listan **Port** markeras portar som ett annat program använder (*in use by …*). Stoppa det programmet, till exempel en MAVProxy eller en andra router som du själv har startat, eller välj en annan port.

## Är länken påslagen?

Överst på sidan måste **Länk aktiverad** vara på. Om statusen säger **Länk stoppad** trycker du på **Anslut**. Inställningarna gäller direkt, utan omstart.

## Fortfarande ingen heartbeat?

[Ladda ner loggarna](https://docs.uavmatrix.com/sv/troubleshooting/collect-logs/) med **Mavlink-hanterare** valt. Den medföljande `diagnostics.txt` listar de seriella enheterna, vilka som använder dem och USB- och strömhändelserna från kärnan. Det är vad supporten behöver vid länkproblem.

När flygkontrollen visar **Ansluten** men markstationen fortfarande väntar, gå till [Ingen telemetri i markstationen](https://docs.uavmatrix.com/sv/troubleshooting/no-telemetry-in-gcs/).

Relaterat: [Anslutning till flygkontroller](https://docs.uavmatrix.com/sv/uavcast-pro/flight-controller/) · [Hårdvarukrav](https://docs.uavmatrix.com/sv/get-started/hardware-requirements/)

Source: https://docs.uavmatrix.com/sv/troubleshooting/no-mavlink-heartbeat/
