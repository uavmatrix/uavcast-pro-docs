# Kamera ikke funnet

> UAVcast-Pro viser Ingen kameraer tilgjengelig? Sjekk CSI-flatkabelen, rpicam-hello, kamerastøtte på Ubuntu og v4l2-ctl for USB-kameraer.

**Kamera → Kamerainnstillinger** viser **Ingen kameraer tilgjengelig** under **Velg kamera**, kameraet du vil bruke mangler i listen, eller **Handlingslogger** viser *No camera detected*.

| Det du ser | Sannsynlig årsak | Start på |
| --- | --- | --- |
| Et CSI-kamera for Raspberry Pi (flatkabel) mangler | Kabel, kontakt eller kamerastakken | [Kontroll 1](https://docs.uavmatrix.com/nb/troubleshooting/camera-not-detected/#check-1) |
| CSI-kamera på Ubuntu | Ubuntu har ikke Raspberry Pi-kamerastakken som standard | [Kontroll 2](https://docs.uavmatrix.com/nb/troubleshooting/camera-not-detected/#check-2) |
| Et USB-kamera mangler | Linux ser det ikke, eller det er ikke en videoenhet | [Kontroll 3](https://docs.uavmatrix.com/nb/troubleshooting/camera-not-detected/#check-3) |
| Kameraet vises i listen, men video starter aldri | Oppløsningen støttes ikke, eller et annet program holder kameraet | [Kontroll 4](https://docs.uavmatrix.com/nb/troubleshooting/camera-not-detected/#check-4) |

## Sjekk 1: Raspberry Pi CSI-kamera

1. Slå av Pi-en. Sett flatkabelen i igjen i begge ender, med kontaktene vendt riktig vei, og lukk kontaktlåsene. En Pi 5 og en Pi Zero 2 W trenger den smalere 22-pinners kabelen.

2. Start opp og kjør dette på Pi-en:

   ```bash
   rpicam-hello --list-cameras
   ```

   På eldre Raspberry Pi OS-avbildninger heter kommandoen `libcamera-hello --list-cameras`.

3. Hvis kameraet ikke står her, ser ikke Linux det. Prøv en annen kabel eller et annet kamera før du endrer noe i UAVcast-Pro.

4. Hvis det står her, start kameraet på nytt fra kamerasiden (**Start på nytt**, eller **Stopp** og deretter **Start**), og åpne **Velg kamera** igjen. Hvert CSI-kamera vises som en egen oppføring, for eksempel *CSI Camera 0 - imx708 (libcamera)*.

> **To CSI-kameraer**
>
> For to kameraer trenger kameradriveren mer minne. Fra v6.2.2 øker installasjonsprogrammet CMA-minnet i `config.txt` automatisk for oppsett med flere kameraer. Start Pi-en på nytt etter installasjonen hvis du la til det andre kameraet senere.

## Sjekk 2: CSI-kamera på Ubuntu eller Debian

UAVcast-Pro bruker `rpicam-vid` for CSI-kameraer. Installasjonsprogrammet installerer `rpicam-apps` (eller `rpicam-apps-core`) på Raspberry Pi OS og Debian. På Ubuntu finnes ikke Raspberry Pi-kamerastakken som pakke, og loggen sier *CSI camera not available: Ubuntu requires building libcamera from source. USB cameras are supported.*

Bruk Raspberry Pi OS 64-bit hvis du trenger et CSI-kamera, eller bruk et USB-kamera på Ubuntu.

## Sjekk 3: USB-kamera

1. Koble kameraet direkte til følgedatamaskinen, ikke gjennom en hub uten egen strømforsyning.

2. Kjør:

   ```bash
   v4l2-ctl --list-devices
   ```

3. Hvis kameraet mangler, ser ikke Linux det. Sjekk `lsusb` og prøv en annen port og kabel.

4. Hvis det står her, start kameraet på nytt med **Start på nytt** på kamerasiden, og åpne **Velg kamera** igjen.

De fleste UVC-webkameraer fungerer, for eksempel Logitech C920 og C615. Kameraer som bare sender et format koderen ikke kan ta imot, eller enheter som ikke er videoopptaksenheter (noen opptakskort), vises ikke i listen.

## Sjekk 4: Kameraet vises, men video starter ikke

- Hvis loggen sier *Camera … does not support …x… - streaming at …x… instead*, velg en oppløsning kameraet støtter under **Oppløsning**.
- Lukk andre programmer som bruker kameraet. Bare ett program kan åpne det om gangen.
- Hvis **Aktiver kamera?** viser *Insufficient permissions*, oppdater til v6.5.2 eller nyere, som fikset dette.

## Fortsatt ikke oppdaget?

[Last ned loggene](https://docs.uavmatrix.com/nb/troubleshooting/collect-logs/) med **Alle logger** valgt, legg til utdata fra `rpicam-hello --list-cameras` eller `v4l2-ctl --list-devices`, og send alt til **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Se også: [Kamerainnstillinger](https://docs.uavmatrix.com/nb/uavcast-pro/camera/) · [Støttet maskinvare](https://docs.uavmatrix.com/nb/reference/supported-hardware/)

Source: https://docs.uavmatrix.com/nb/troubleshooting/camera-not-detected/
