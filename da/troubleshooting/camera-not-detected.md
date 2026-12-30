# Kamera ikke fundet

> Viser UAVcast-Pro Ingen kameraer tilgængelige? Tjek CSI-båndkablet, rpicam-hello, kameraunderstøttelse på Ubuntu og v4l2-ctl til USB-kameraer.

**Kamera → Kameraindstillinger** viser **Ingen kameraer tilgængelige** under **Vælg kamera**, kameraet, du vil bruge, mangler på listen, eller **Handlingslogfiler** siger *No camera detected*.

| Hvad du ser | Sandsynlig årsag | Start ved |
| --- | --- | --- |
| Et Raspberry Pi CSI-kamera (båndkabel) mangler | Kabel, stik eller kamerastakken | [Tjek 1](https://docs.uavmatrix.com/da/troubleshooting/camera-not-detected/#check-1) |
| CSI-kamera på Ubuntu | Ubuntu har ikke Raspberry Pi-kamerastakken som standard | [Tjek 2](https://docs.uavmatrix.com/da/troubleshooting/camera-not-detected/#check-2) |
| Et USB-kamera mangler | Linux ser det ikke, eller det er ikke en videooptagelsesenhed | [Tjek 3](https://docs.uavmatrix.com/da/troubleshooting/camera-not-detected/#check-3) |
| Kameraet står på listen, men videoen starter aldrig | Ikke understøttet opløsning, eller et andet program bruger kameraet | [Tjek 4](https://docs.uavmatrix.com/da/troubleshooting/camera-not-detected/#check-4) |

## Tjek 1: Raspberry Pi CSI-kamera

1. Sluk for Pi'en. Sæt båndkablet i igen i begge ender, med kontakterne vendt den rigtige vej, og luk stikkets låse. En Pi 5 og en Pi Zero 2 W skal bruge det smallere 22-benede kabel.

2. Start Pi'en, og kør denne kommando på den:

   ```bash
   rpicam-hello --list-cameras
   ```

   På ældre Raspberry Pi OS-images hedder kommandoen `libcamera-hello --list-cameras`.

3. Hvis kameraet ikke står her, kan Linux ikke se det. Prøv et andet kabel eller kamera, før du ændrer noget i UAVcast-Pro.

4. Står det her, genstarter du kameraet fra kamerasiden (**Genstart**, eller **Stop** og derefter **Start**), og åbner **Vælg kamera** igen. Hvert CSI-kamera vises som sin egen post, for eksempel *CSI Camera 0 - imx708 (libcamera)*.

> **To CSI-kameraer**
>
> Ved to kameraer har kameradriveren brug for mere hukommelse. Siden v6.2.2 hæver installationsprogrammet automatisk CMA-hukommelsen i `config.txt` ved opsætninger med flere kameraer. Genstart efter installationen, hvis du tilføjede det andet kamera senere.

## Tjek 2: CSI-kamera på Ubuntu eller Debian

UAVcast-Pro bruger `rpicam-vid` til CSI-kameraer. Installationsprogrammet installerer `rpicam-apps` (eller `rpicam-apps-core`) på Raspberry Pi OS og Debian. På Ubuntu er Raspberry Pi-kamerastakken ikke pakket, og loggen siger *CSI camera not available: Ubuntu requires building libcamera from source. USB cameras are supported.*

Har du brug for et CSI-kamera, så brug Raspberry Pi OS 64-bit. Ellers kan du bruge et USB-kamera på Ubuntu.

## Tjek 3: USB-kamera

1. Sæt kameraet direkte i companion-computeren, ikke via en USB-hub uden strømforsyning.

2. Kør:

   ```bash
   v4l2-ctl --list-devices
   ```

3. Hvis kameraet mangler, ser Linux det ikke. Tjek `lsusb`, og prøv en anden port og et andet kabel.

4. Står det på listen, genstarter du kameraet med **Genstart** på kamerasiden og åbner **Vælg kamera** igen.

De fleste UVC-webkameraer virker, for eksempel Logitech C920 og C615. Kameraer, der kun leverer et format, encoderen ikke kan bruge, eller enheder, som ikke er videooptagelsesenheder (nogle capture-kort), vises ikke på listen.

## Tjek 4: Fundet, men videoen starter ikke

- Siger loggen *Camera … does not support …x… - streaming at …x… instead*, så vælg en opløsning, kameraet understøtter, under **Opløsning**.
- Luk andre programmer, der bruger kameraet. Kun ét program kan åbne det ad gangen.
- Viser **Aktivér kamera?** *Utilstrækkelige rettigheder*, så opdater til v6.5.2 eller nyere, som har rettet fejlen.

## Stadig ikke fundet?

[Hent logfilerne](https://docs.uavmatrix.com/da/troubleshooting/collect-logs/) med **Alle logfiler** valgt, læg outputtet af `rpicam-hello --list-cameras` eller `v4l2-ctl --list-devices` ved, og send det hele til **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Relateret: [Kameraindstillinger](https://docs.uavmatrix.com/da/uavcast-pro/camera/) · [Understøttet hardware](https://docs.uavmatrix.com/da/reference/supported-hardware/)

Source: https://docs.uavmatrix.com/da/troubleshooting/camera-not-detected/
