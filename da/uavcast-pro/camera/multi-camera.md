# To kameraer: RC-skift og dobbelt stream

> Tilslut to kameraer til UAVcast-Pro, og skift mellem dem fra din RC-sender, eller stream begge samtidig til QGroundControl eller Mission Planner på separate UDP-porte.

UAVcast-Pro håndterer to kameraer, for eksempel et forreste FPV-kamera og et kamera, der peger nedad, eller et gimbalkamera. Du kan bruge dem på to måder:

- **Skift**: én stream, og du vælger, hvilket kamera der sender den, fra webgrænsefladen eller fra en RC-kanal på din sender. Bruger båndbredden og CPU'en for én stream.
- **Dobbelt stream**: begge kameraer streamer samtidig, hver til sin egen UDP-port, hver med sin egen opløsning, FPS og bitrate. Bruger dobbelt så meget båndbredde og CPU.

Understøttede kombinationer: CSI + USB, to USB-kameraer eller to CSI-kameraer på kort med to kameraporte (Raspberry Pi 5, Compute Module-bærerkort).

## Tilføj det andet kamera

1. Gå til **Kamera → Kameraindstillinger**. Kontrollér, at **CAM 1** har et kamera.
2. Vælg **Tilføj kamera** ved siden af CAM 1, og vælg det andet kamera. Det vises i **CAM 2**-pladsen.
3. Klik på en plads for at gøre det kamera aktivt (*Klik for at skifte til Kamera 2*).

I skiftetilstand deler begge kameraer opløsning og billedhastighed fra Kamera 1 (*Opløsning og FPS fra Kamera 1 bliver brugt*). Hvis Kamera 2 ikke understøtter den størrelse, bruger det sin oprindelige opløsning og skaleres, medmindre du slår **Match Kamera 1's opløsning** til for et kamera, der understøtter det.

## Skift kamera fra din RC-sender

**Skift via RC-kanal** vises, når to kameraer er sat op, og dobbelt stream er fra.

1. Tildel en to-positions-kontakt på din sender til en ledig kanal, for eksempel kanal 7. Kontrollér i Mission Planner eller under **Flykort → Radio**, at kanalen skifter mellem cirka 1000 og 2000 µs.
2. Under **Skift via RC-kanal** slår du **Aktivér kameraskift via RC-kanal** til.
3. Vælg **RC-kanal**.
4. Vip kontakten, og følg **Aktuel PWM**. Under 1500 vælger Kamera 1, og over 1500 vælger Kamera 2.

![Kamerakontrolpanel med CAM 1 i brug og en tom plads til Tilføj kamera](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Kameraets pladser: CAM 1 i brug og Tilføj kamera til det andet kamera. Skift via RC-kanal vises, når begge pladser er udfyldt, og dobbelt stream er fra.*

Når RC-skift er slået til, gør det ingenting at klikke på en kameraplads: senderen har kontrollen. Slå RC-skift fra for at vælge kameraer selv.

| Indstilling | Standard | Værdier | Noter |
| --- | --- | --- | --- |
| **Aktivér kameraskift via RC-kanal** | Fra | Til, fra |  |
| **RC-kanal** | Kanal 7 | Kanal 1–18 | Læses fra flycontrollerens RC-input. |
| Skiftepunkt | 1500 µs | fast | PWM < 1500 = Kamera 1, PWM > 1500 = Kamera 2. |

## Stream begge kameraer samtidig (dobbelt stream)

1. Når to kameraer er sat op, slår du **Dobbelt stream** til på kamerasiden. Mærket viser **Begge live**.
2. Under **Indstillinger pr. kamera** sætter du opløsning, FPS og bitrate for hvert kamera.
3. På [Jordstationer](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/) har hver destination nu **Videoport (kamera 2)**. Lad feltet stå tomt for at bruge **Videoport** + 1 (`5601`), eller skriv en anden port. Hvis flere destinationer ligger på samme computer, så placér deres videoporte 3 fra hinanden (`5600`, `5603` …), så kamera 2 og lyden ikke rammer en anden destinations port.
4. Opsæt en ekstra videomodtager på jordstationen til den port.

Kamera 1 går til hver jordstations **Videoport** (standard `5600`), og kamera 2 til **Videoport (kamera 2)** (standard `5601`).

QGroundControl viser én videostream ad gangen. For at se kamera 2 skal du køre en ekstra modtager, for eksempel en ekstra QGroundControl-instans på port 5601, Mission Planner med en GStreamer-kilde på 5601 eller GStreamer direkte:

```bash
gst-launch-1.0 udpsrc port=5601 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Hold øje med CPU'en og forbindelsen**
>
> To streams fordobler encoderbelastningen og båndbredden. Hold øje med **Systembelastning** (*CPU'en er tæt på sin grænse. Sænk en streams opløsning/bitrate, eller slå den anden stream fra.*), og hold den samlede bitrate godt inden for dit mobile uplink. En almindelig fordeling er 1280x720 ved 1500 kbps til hovedkameraet og 854x480 ved 600 kbps til det andet.

Flykortet viser ét videovindue for hver aktiv stream. Optagelser kan omfatte begge kameraer: se **Optag kamera 2** i [Optagelser](https://docs.uavmatrix.com/da/uavcast-pro/camera/recordings/).

## Fejlfinding

- **Andet kamera mangler på listen**: To CSI-kameraer kræver et kort med to kameraporte. På en Raspberry Pi skal du genstarte efter installation af UAVcast-Pro: installationsprogrammet forstørrer kamerahukommelsespuljen (CMA), så to kameraer kan køre sammen.
- **Kamera 2-billedet er strakt**: Kamera 2 skaleres til Kamera 1's opløsning i skiftetilstand. Brug kameraer med samme billedformat, eller slå **Match Kamera 1's opløsning** til.
- **Skift gør ingenting**: Kontrollér **Aktuel PWM**. *Intet signal* betyder, at flycontrolleren ikke rapporterer RC-input på den kanal.

Source: https://docs.uavmatrix.com/da/uavcast-pro/camera/multi-camera/
