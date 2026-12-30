# Hårdvarukrav

> Vilken Raspberry Pi eller Linux-dator, flygkontroll, kamera och 4G/LTE-modem som fungerar med UAVcast-Pro. Även krav på kabeldragning, strömförsörjning och lagring.

UAVcast-Pro körs på en 64-bitars Linux-följedator som är kopplad till en valfri MAVLink-flygkontroll (ArduPilot eller PX4). Lägg till en kamera för video och ett 4G/LTE-modem för flygningar bortom Wi-Fi-räckvidd. En Raspberry Pi 4 eller 5 med en Pi-kamera och ett USB-modem är den vanligaste uppsättningen.

## Följedator

UAVcast-Pro installeras på valfritt **64-bitars** Linux-kort eller dator med en **arm64**- eller **amd64 (x86-64)**-processor, med Raspberry Pi OS, Debian eller Ubuntu. 32-bitarssystem (`armv7l`, `i686`) stöds inte.

| Kort | Status | Anmärkningar |
| --- | --- | --- |
| Raspberry Pi 5 | Stöds | Ingen hårdvarukodare för H.264. Videon kodas i mjukvara, så håll ett öga på indikatorn **Systemlast** på sidan Kamera vid höga upplösningar eller två strömmar. |
| Raspberry Pi 4 | Stöds, rekommenderas | Bra balans mellan processorkraft, strömförbrukning och pris. 2 GB RAM eller mer. |
| Raspberry Pi 3 / 3B+ | Stöds | Bra för telemetri och en 720p-ström. Installationen tar cirka 30 minuter. |
| Raspberry Pi Zero 2 W | Stöds | Minst och lättast. Installationen tar cirka 30 minuter; håll videon måttlig. |
| Raspberry Pi Compute Module 3+/4 | Stöds | Samma som motsvarande Pi-modell. |
| NVIDIA Jetson, Orange Pi, Banana Pi och andra arm64-kort | Stöds | Använd tillverkarens 64-bitars Ubuntu- eller Debian-avbildning. UAVcast-Pro känner igen dessa kort och föreslår deras seriella portar för flygkontrollen. Använd en USB-kamera (CSI-kameror för Raspberry Pi kräver en Pi). |
| x86-64-dator (Intel NUC, minidator, bärbar dator) | Stöds | Använder amd64-versionen. USB-seriella adaptrar visas som `/dev/ttyUSB*` eller `/dev/ttyACM*`. |

Kör `uname -m` på kortet för att kontrollera arkitekturen. Du vill se `aarch64` eller `x86_64`.

> **Arm64-kort som inte är Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi och andra arm64-kort som inte är en Raspberry Pi kräver UAVcast-Pro 6.5.3 eller senare. Äldre installationsprogram avbryter på dem med *Device is not a Raspberry Pi*.

### Lagring

- **Minst 500 MB ledigt** på rotdisken, annars avbryter installationsprogrammet. Ett kort på 8 GB eller mer är den praktiska miniminivån. Använd 32 GB eller mer om du spelar in video på drönaren.
- Använd ett bra microSD-kort med A1- eller A2-klassning, eller starta från en SSD. Inspelningar kan också sparas på en USB-enhet eller SSD (se [Inspelningar](https://docs.uavmatrix.com/sv/uavcast-pro/camera/recordings/)).

> **Licensen är kopplad till lagringsenheten**
>
> UAVcast-Pro identifierar en enhet med processorns serienummer plus serienumret på startdisken (SD-kort eller SSD). Att byta till ett nytt SD-kort räknas som en ny enhet. Avregistrera den gamla först. Se [Flytta till ny hårdvara](https://docs.uavmatrix.com/sv/get-started/license-activation/#move-to-new-hardware).

### Strömförsörjning

Raspberry Pi behöver en stabil **5.1 V**-försörjning som klarar Pi:n och allt som sitter på dess USB-portar. Ett 4G-modem kan dra långt över 500 mA när det sänder, och en USB-kamera lägger till mer.

- Driv Pi:n från en dedikerad 5 V-BEC eller regulator som är dimensionerad för hela belastningen. En flygkontrolls TELEM- eller USB-port kan inte driva Pi:n.
- Om modemet får Pi:n att dra ner spänningen, driv den från en USB-hubb med egen strömförsörjning eller från en separat 5 V-källa.
- Kontrollera raden **Strömförsörjning** på sidan [Instrumentpanel](https://docs.uavmatrix.com/sv/uavcast-pro/dashboard/). *Spänningen är för låg – använd en starkare strömförsörjning* betyder att Pi:n har för låg spänning just nu. *Saktad ner (värme eller ström)* betyder att processorn stryps.

## Flygkontroll

UAVcast-Pro fungerar med **alla MAVLink-flygkontroller**: ArduPilot (Copter, Plane, Rover, Sub) och PX4, på Pixhawk- och Cube-familjerna, Matek, Holybro, CUAV, mRo och de flesta andra kort. MAVLink 2 rekommenderas.

Namnen på flygläge och lägesknapparna (på Flygkarta och i Fleet Manager) använder ArduPilots lägen för Copter, Plane, Rover och Sub. På en PX4-flygkontroll fungerar telemetri, video, vidarebefordran till markstationer, kartan och HUD:et på samma sätt. Byt PX4-flygläge i din markstation.

Anslut den på ett av två sätt:

| Länk | Kabeldragning | När du ska använda den |
| --- | --- | --- |
| **USB** | USB-kabel från flygkontrollens USB-port till följedatorn. | Enklast. Ingen baudhastighet behöver ställas in. Använd en kort datakabel av bra kvalitet. |
| **UART / Serial** | TELEM-portens TX → följedatorns RX, RX → följedatorns TX, GND → GND. Eller en USB-seriell (FTDI)-kabel. | När USB-porten används till något annat, eller för en renare installation. Aktivera MAVLink på porten: `SERIALx_PROTOCOL = 2` (MAVLink2) på ArduPilot, `MAV_x_CONFIG` på PX4. |

**Endast Raspberry Pi:** GPIO-UART:en är `/dev/serial0` (GPIO 14 TX, GPIO 15 RX). Installationsprogrammet frigör den för flygkontrollen: det stänger av den seriella inloggningskonsolen och flyttar, på Pi 3, 4 och Zero 2 W, Bluetooth bort från UART:en. Anslut aldrig flygkontrollens 5 V-stift till Pi:n när båda har sin egen strömförsörjning.

På andra kort använder du kortets UART (till exempel `ttyTHS*` på Jetson, `ttyS*` på Orange Pi) eller en USB-seriell adapter.

| TELEM-port på flygkontrollen | GPIO-stiftraden på Raspberry Pi |
| --- | --- |
| TX | GPIO 15 (RXD), stift 10 |
| RX | GPIO 14 (TXD), stift 8 |
| GND | GND, till exempel stift 6 |

TX ansluts alltid till RX. Lämna TELEM-portens 5 V-stift oanslutet.

UAVcast-Pro hittar porten och baudhastigheten automatiskt. Se [Anslut flygkontrollen](https://docs.uavmatrix.com/sv/uavcast-pro/flight-controller/).

## Kameror

| Kamera | Anmärkningar |
| --- | --- |
| Raspberry Pi-kameramoduler (v1, v2, v3, HQ, Global Shutter) och andra libcamera-CSI-kameror | Lägst latens. Raspberry Pi 5 och Compute Module kan köra två CSI-kameror. |
| USB (UVC)-webbkameror, till exempel Logitech C920 eller C615 | Plug and play. Hittas som `/dev/video*`. |
| HDMI-källor (GoPro, kamera-gimbaler) | Via en HDMI-till-CSI-brygga (visas som en CSI-kamera) eller en USB-HDMI-insamlingsenhet (visas som en USB-kamera). |
| IP-kameror och gimbalar med RTSP | Tillagd som [nätverkskamera](https://docs.uavmatrix.com/sv/uavcast-pro/camera/network-camera/). |
| Allt annat som GStreamer kan läsa | Via en [anpassad pipeline](https://docs.uavmatrix.com/sv/uavcast-pro/camera/custom-pipeline/). |

Två kameror kan köras samtidigt, antingen växlade från en RC-kanal eller strömmade tillsammans. Se [Två kameror och RC-växling](https://docs.uavmatrix.com/sv/uavcast-pro/camera/multi-camera/). För ljud fungerar alla USB-mikrofoner eller en webbkamera med inbyggd mikrofon. Se [Ljud](https://docs.uavmatrix.com/sv/uavcast-pro/camera/audio/).

## 4G/LTE-modem

UAVcast-Pro stöder två typer av USB-modem:

| Typ | Så fungerar det | Exempel |
| --- | --- | --- |
| **HiLink** | Modemet är en liten router. Det visas som ett nätverkskort (oftast `eth1` eller `usb0`) och ansluter av sig självt. Inget att konfigurera i UAVcast-Pro. | Huawei E3372**h** (HiLink-firmware), E8372, de flesta ”LTE USB-modem med webbgränssnitt” |
| **Traditionellt (PPP)** | Hanteras av ModemManager och NetworkManager. UAVcast-Pro ansluter det, hittar APN:en och ansluter om efter avbrott. | Huawei E3372**s** (stick-firmware), Quectel EC25 / EG25 / EM06 och Sierra Wireless-moduler i en USB-adapter |

Alla modem på [listan över enheter som stöds av ModemManager](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/) bör fungera som ett traditionellt modem. Använd ett SIM-kort med ett datapaket för din region och kontrollera om operatören blockerar inkommande trafik (en VPN kringgår det). Se [Mobilmodem](https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/cellular-modem/).

## Dator för markstationen

Valfri dator som kör Mission Planner, QGroundControl eller en annan MAVLink-markstation. Den tar emot telemetri på UDP 14550 och video på UDP 5600 som standard. För video i Mission Planner måste du ha GStreamer installerat. QGroundControl har det inbyggt.

Source: https://docs.uavmatrix.com/sv/get-started/hardware-requirements/
