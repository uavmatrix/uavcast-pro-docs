# Kameran hittas inte

> UAVcast-Pro visar Inga kameror tillgängliga? Kontrollera CSI-bandkabeln, rpicam-hello, kamerastöd på Ubuntu och v4l2-ctl för USB-kameror.

**Kamera → Kamerainställningar** visar **Inga kameror tillgängliga** under **Markera kamera**, kameran du vill ha saknas i listan, eller **Åtgärdsloggar** säger *No camera detected*.

| Vad du ser | Trolig orsak | Börja vid |
| --- | --- | --- |
| En Raspberry Pi CSI-kamera (bandkabel) saknas | Kabel, kontakt eller kamerastacken | [Kontroll 1](https://docs.uavmatrix.com/sv/troubleshooting/camera-not-detected/#check-1) |
| CSI-kamera på Ubuntu | Ubuntu har ingen Raspberry Pi-kamerastack som standard | [Kontroll 2](https://docs.uavmatrix.com/sv/troubleshooting/camera-not-detected/#check-2) |
| En USB-kamera saknas | Linux ser den inte, eller så är det inte en videofångstenhet | [Kontroll 3](https://docs.uavmatrix.com/sv/troubleshooting/camera-not-detected/#check-3) |
| Kameran finns i listan men videon startar aldrig | Upplösningen stöds inte, eller ett annat program använder kameran | [Kontroll 4](https://docs.uavmatrix.com/sv/troubleshooting/camera-not-detected/#check-4) |

## Kontroll 1: Raspberry Pi CSI-kamera

1. Stäng av Pi:n. Sätt i bandkabeln igen i båda ändarna, med kontakterna åt rätt håll, och stäng kontaktlåsen. En Pi 5 och en Pi Zero 2 W behöver den smalare 22-poliga kabeln.

2. Starta och kör detta på Pi:n:

   ```bash
   rpicam-hello --list-cameras
   ```

   På äldre Raspberry Pi OS-avbildningar heter kommandot `libcamera-hello --list-cameras`.

3. Om kameran inte finns med i listan ser inte Linux den. Prova en annan kabel eller kamera innan du ändrar något i UAVcast-Pro.

4. Om den finns med starta om kameran från sidan Kamera (**Starta om**, eller **Stoppa** och sedan **Start**) och öppna **Markera kamera** igen. Varje CSI-kamera visas som en egen post, till exempel *CSI Camera 0 - imx708 (libcamera)*.

> **Två CSI-kameror**
>
> Med två kameror behöver kameradrivrutinen mer minne. Från och med v6.2.2 höjer installationsprogrammet CMA-minnet i `config.txt` automatiskt för installationer med flera kameror. Starta om efter installationen om du lade till den andra kameran senare.

## Kontroll 2: CSI-kamera på Ubuntu eller Debian

UAVcast-Pro använder `rpicam-vid` för CSI-kameror. Installationsprogrammet installerar `rpicam-apps` (eller `rpicam-apps-core`) på Raspberry Pi OS och Debian. På Ubuntu finns inte Raspberry Pi:s kamerastack som paket, och loggen säger *CSI camera not available: Ubuntu requires building libcamera from source. USB cameras are supported.*

Använd Raspberry Pi OS 64-bit om du behöver en CSI-kamera, eller använd en USB-kamera på Ubuntu.

## Kontroll 3: USB-kamera

1. Anslut kameran direkt i följedatorn, inte via en hubb utan egen strömförsörjning.

2. Kör:

   ```bash
   v4l2-ctl --list-devices
   ```

3. Om kameran saknas ser inte Linux den. Kontrollera med `lsusb` och prova en annan port och kabel.

4. Om den visas, starta om kameran med **Starta om** på sidan Kamera och öppna **Markera kamera** igen.

De flesta UVC-webbkameror fungerar, till exempel Logitech C920 och C615. Kameror som bara skickar ut ett format som kodaren inte klarar av, eller enheter som inte är videofångstenheter (vissa videofångstkort), visas inte i listan.

## Kontroll 4: Finns i listan, men videon startar inte

- Om loggen säger *Camera … does not support …x… - streaming at …x… instead*, välj en upplösning som kameran stöder under **Upplösning**.
- Stäng alla andra program som använder kameran. Bara ett program i taget kan öppna den.
- Om **Aktivera kamera?** visar *Insufficient permissions* uppdaterar du till v6.5.2 eller senare, där felet är åtgärdat.

## Hittas fortfarande inte?

[Ladda ner loggarna](https://docs.uavmatrix.com/sv/troubleshooting/collect-logs/) med **Alla loggar** valt, lägg till utdatan från `rpicam-hello --list-cameras` eller `v4l2-ctl --list-devices` och skicka allt till **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Relaterat: [Kamerainställningar](https://docs.uavmatrix.com/sv/uavcast-pro/camera/) · [Stödd hårdvara](https://docs.uavmatrix.com/sv/reference/supported-hardware/)

Source: https://docs.uavmatrix.com/sv/troubleshooting/camera-not-detected/
