# To kameraer: RC-skift eller dobbelt stream

> Tilslut to kameraer til UAVcast-Pro og skift mellem dem fra din RC-sender, eller stream begge på én gang med dobbelt stream. Opsætning, porte og CPU.

UAVcast-Pro håndterer to kameraer, for eksempel et fremadrettet kamera og et nedadrettet eller zoomkamera. Du vælger mellem to tilstande:

|  | **Skifter** (standard) | **Dobbelt stream** |
| --- | --- | --- |
| Hvad jordstationen modtager | Én videostream, der viser kamera 1 eller kamera 2 | To videostreams samtidig |
| Hvordan du vælger | Kamera-badgerne i webgrænsefladen eller en RC-kanal | Begge er altid live |
| Porte | **Videoport** | Kamera 1 på **Videoport**, kamera 2 på **Videoport (kamera 2)** (standard: Videoport + 1) |
| CPU og båndbredde | Én kodning | To kodninger, cirka dobbelt så meget uplink |

## 1. Tilføj det andet kamera

1. Tilslut begge kameraer. To CSI-kameraer på en Pi 5, et CSI- og et USB-kamera eller to USB-kameraer virker alle.
2. Åbn **Kamera → Kameraindstillinger**. Kameraplaceringerne viser **CAM 1** og **CAM 2**.
3. Klik på **Tilføj kamera** ved den anden plads, og vælg kameraet.
4. **Opløsning og FPS fra Kamera 1 bliver brugt** i skiftetilstand. Hvis kamera 2 understøtter kamera 1's opløsning, skal du slå **Match Kamera 1's opløsning** til. Ellers bruger kamera 2 sin egen opløsning og skaleres, så den passer.

Hvis et kamera mangler på listen, se [Kamera ikke fundet](https://docs.uavmatrix.com/da/troubleshooting/camera-not-detected/).

## 2a. Skift kamera fra din sender

1. Under **Skift via RC-kanal** slår du **Aktivér kameraskift via RC-kanal** til.
2. Vælg en ledig kanal i **RC-kanal**. Standarden er kanal 7.
3. Tildel en kontakt med to positioner på din sender til den kanal.
4. Skift kontakten, og følg **Aktuel PWM**: under 1500 µs vælges kamera 1, over 1500 µs vælges kamera 2.

![Kamerakontrolpanel med Aktivér kamera? sat til Ja, CAM 1 udfyldt og en tom plads til Tilføj kamera](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Kamerakontrolpanel med ét kamera. Panelet Skift via RC-kanal vises under det først, når CAM 2 er tilføjet, og dobbelt stream er slået fra.*

Når skift via RC er slået til, skifter kamera-badgerne i webgrænsefladen ikke kamera. Slå RC-skift fra for at vælge kameraer manuelt igen.

## 2b. Stream begge kameraer samtidig

1. Slå **Dobbelt stream** til. Badgen viser **Begge live**.
2. Hvert kamera har nu sin egen opløsning, FPS og bitrate under **Indstillinger pr. kamera**.
3. Åbn **Jordstationer**. Hver destination viser nu **Videoport (kamera 2)**. Lad feltet være tomt for at bruge **Videoport** + 1 (5601), eller indtast en port.
4. På jordstationen modtager du den anden stream på den port, for eksempel med en ekstra videokilde i QGroundControl eller et GStreamer-vindue. Se [Jordstationer og video](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/#set-up-the-receiving-side) for QGroundControl, Mission Planner og GStreamer på alle operativsystemer.

> **Hold øje med CPU’en**
>
> UAVcast-Pro koder video i software. Med to streams skal du holde øje med **Systembelastning**. Når der står **CPU er tæt på grænsen**, skal du sænke opløsningen eller bitraten for den ene stream eller slå den anden stream fra. Vi anbefaler en Raspberry Pi 4 eller 5 til dobbelt stream.

**Flykort** viser ét videovindue for hver aktiv stream. Du kan skjule dem som faner nederst på kortet.

## Portplanlægning

Med dobbelt stream bruger hver destination to videoporte, og lyd (hvis **Send lyd til jordstationer** er slået til) bruger videoport + 2. Hvis du tilføjer flere destinationer på samme computer, skal videoportene ligge mindst tre fra hinanden, for eksempel 5600 og 5610.

## Optagelse af begge kameraer

Under **Kamera → Optagelser → Indstillinger** virker **Optag kamera 2** kun, når dobbelt stream er slået til. Se [Optag flyvninger og gennemgå dem](https://docs.uavmatrix.com/da/guides/recording-flight-review/).

Source: https://docs.uavmatrix.com/da/guides/dual-camera-rc-switching/
