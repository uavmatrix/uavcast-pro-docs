# Nettverkskameraer (IP)

> Legg til et RTSP-IP-kamera eller en gimbal som SIYI, ViewPro, Hikvision, Dahua eller Axis i UAVcast-Pro, og send H.264- eller H.265-videoen til bakkestasjonene dine uten å kode den på nytt.

Et nettverkskamera er et IP-kamera eller en gimbal som sender videoen sin over Ethernet med RTSP: SIYI- og ViewPro-gimbaler, termiske kameraer og overvåkingskameraer fra Hikvision, Dahua, Axis og andre. UAVcast-Pro tar imot videoen og sender den videre som alle andre kameraer: til bakkestasjonslisten din, over den direkte forbindelsen, til den direkte forhåndsvisningen og til opptakeren. Det fungerer alene, med [RC-bytte og dobbel strøm](https://docs.uavmatrix.com/nb/uavcast-pro/camera/multi-camera/), og ved siden av et USB- eller CSI-kamera.

H.264- og H.265-video sendes videre uendret. Dronen dekoder og koder den ikke, så den gir nesten ingen forsinkelse og belaster nesten ikke CPU-en.

Nettverkskameraer krever UAVcast-Pro v6.6.7 eller nyere.

## Koble til kameraet

Koble kameraet til Ethernet-porten på dronen, eller til en switch som dronen også er koblet til. Dronen og kameraet må ha adresser i samme område. Et kamera med fast adresse, for eksempel en SIYI-gimbal på `192.168.144.25`, krever at Ethernet-porten på dronen settes til en adresse i det området, for eksempel `192.168.144.20`.

På et kort med NetworkManager (Raspberry Pi OS og de fleste andre systemer) setter du den én gang over SSH:

```bash
nmcli -t -f NAME,DEVICE connection show
sudo nmcli connection modify "Wired connection 1" ipv4.method manual ipv4.addresses 192.168.144.20/24 ipv4.gateway ""
sudo nmcli connection up "Wired connection 1"
```

Den første kommandoen viser tilkoblingsnavnene. Bruk navnet som hører til `eth0` eller `end0`, og sett det inn i de to andre kommandoene.

> **Bare for en Ethernet-port som brukes til kameraet**
>
> Disse kommandoene gir Ethernet-porten en fast adresse uten gateway. Hvis du i dag når dronen eller internett via den porten, mister du den forbindelsen. Med et 4G-modem eller Wi-Fi for internett endrer ingenting seg.

Sjekk at dronen når kameraet med `ping 192.168.144.25`.

## Legg til kameraet

1. Gå til **Kamera → Kamerainnstillinger**.
2. Klikk på plassen **KAM 1**, eller på **Legg til kamera** for et andre kamera, og velg **Nettverkskamera (RTSP)…**.
3. Velg kameraet ditt under **Kameramodell**. Da fylles **Kameraadresse** ut. For et IP-kamera erstatter du `CAMERA-IP` med IP-adressen til kameraet. Står ikke kameraet ditt i listen, skriv inn RTSP-adressen fra håndboken.
4. Ber kameraet om innlogging, skriv inn **Brukernavn** og **Passord**.
5. Velg **Test tilkoblingen**. Etter noen sekunder ser du **Kameraet svarer** med format, størrelse og bildefrekvens, eller hva som er galt og hva du bør sjekke.
6. Velg **Legg til kamera**.

![Dialog for nettverkskamera med kameraadressen, brukernavn, et lagret passord og en godkjent tilkoblingstest som viser H.264, 1280×720 og 30 fps](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-dialog.webp)

*En godkjent test viser hva kameraet sender. H.264-videoen fra dette kameraet sendes videre uendret.*

Strømmen starter av seg selv. Hvert nettverkskamera har en egen rad under kameraplassene med adresse, status og hva det sender. **Rediger** åpner innstillingene igjen.

![To nettverkskameraer, Gimbal og Thermal, begge Live, med adresse, format, størrelse og bildefrekvens](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-status.webp)

*To nettverkskameraer i dobbel strøm. Den grønne prikken og Live betyr at kameraet sender.*

### Kameraadresser

**Kameramodell** kjenner disse adressene. Mange kameraer har en hovedstrøm i full størrelse og en mindre substrøm. Over 4G er substrømmen ofte det bedre valget.

| Kamera | Adresse |
| --- | --- |
| SIYI A8 mini, ZR10 og andre | `rtsp://192.168.144.25:8554/main.264` |
| SIYI ZT6 | `rtsp://192.168.144.25:8554/video1` (termisk kamera), `/video2` (dagskamera) |
| ViewPro (T-serien) | `rtsp://192.168.2.119:554` |
| ViewPro Z10N | `rtsp://192.168.1.160:554` |
| ViewPro Z5S, Z40K | `rtsp://192.168.1.100/stream0` |
| ViewPro Z-Fusion Pro | `rtsp://192.168.1.100:554/majorAV` |
| Hikvision | `rtsp://CAMERA-IP:554/Streaming/channels/101` (substrøm: `102`) |
| Dahua, Amcrest | `rtsp://CAMERA-IP:554/cam/realmonitor?channel=1&subtype=0` (substrøm: `subtype=1`) |
| Axis | `rtsp://CAMERA-IP:554/axis-media/media.amp` |
| Reolink | `rtsp://CAMERA-IP:554/Preview_01_main` (substrøm: `Preview_01_sub`) |
| Uniview | `rtsp://CAMERA-IP:554/media/video1` |
| TP-Link Tapo | `rtsp://CAMERA-IP:554/stream1` |
| Bosch | `rtsp://CAMERA-IP:554/?inst=1` |
| Vivotek | `rtsp://CAMERA-IP:554/live.sdp` |
| Foscam | `rtsp://CAMERA-IP:554/videoMain` |

Dette er produsentenes standardadresser. Et kamera med endrede innstillinger eller annen fastvare kan bruke en annen: håndboken til kameraet eller kameraets egen innstillingsside viser den.

## Videresend eller kod på nytt

Under **Video** velger du hva dronen gjør med videoen fra kameraet:

| Valg | Hva skjer | Bruk det når |
| --- | --- | --- |
| **Videresend uendret** (standard) | Videoen går til bakkestasjonene slik kameraet sender den. Lavest forsinkelse og nesten ingen CPU-belastning. | Nesten alltid. Still inn størrelse, bildefrekvens og bitrate i selve kameraet. |
| **Kod på nytt på dronen** | Dronen dekoder videoen og koder den til H.264 på nytt med **Oppløsning**, **Bildefrekvens** og **Bitrate** du velger på kamerasiden. Du kan også speile eller rotere bildet. Bruker CPU og legger til litt forsinkelse. | Kameraets bitrate er for høy for forbindelsen din, og du kan ikke senke den i kameraet, eller bakkestasjonen kan ikke spille av H.265. |

Mens et kamera videresendes uendret, skjules innstillingene for **Oppløsning**, **Bildefrekvens**, **Bitrate**, speiling og rotasjon på Kamera-siden, fordi dronen ikke endrer bildet. De kommer tilbake når du velger **Kod på nytt på dronen**.

Videoen kodes alltid på nytt i to tilfeller:

- Kameraet sender MJPEG. Dronen koder den da til H.264. Kan kameraet sende H.264 eller H.265, velg det i kameraet for å spare CPU.
- To kameraer med [RC-bytte](https://docs.uavmatrix.com/nb/uavcast-pro/camera/multi-camera/). Bytte krever ett felles bildeformat. I dobbel strøm sendes hvert kamera videre uendret.

### H.265-kameraer

H.265 sendes videre som H.265, så mottakeren må forvente det:

- **MavCraft GCS** spiller av H.264 og H.265 på samme port. Ingenting å endre.
- **QGroundControl**: sett **Source** til **UDP h.265 Video Stream** i stedet for **UDP h.264 Video Stream**. Se [QGroundControl](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/qgroundcontrol/).
- **Mission Planner**: høyreklikk HUD-et, velg **Video → Set GStreamer Source** og lim inn denne pipelinen. Se [Mission Planner](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/mission-planner/).

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H265, payload=96" ! rtpjitterbuffer ! rtph265depay ! avdec_h265 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Noen nettlesere kan ikke spille av H.265. Da blir den direkte forhåndsvisningen svart, og kamerasiden sier det. Bakkestasjonene dine får likevel videoen. Opptak fra et H.265-kamera er H.265-filer: spill dem av i VLC hvis nettleseren din ikke kan det.

## Flere innstillinger

| Innstilling | Standard | Verdier | Merknader |
| --- | --- | --- | --- |
| **Navn** | Tomt | Fritekst | Vises på kameraplassen og i forhåndsvisningen, for eksempel *Gimbal*. |
| **Forbindelse** | **Automatisk (UDP, deretter TCP)** | Automatisk, **UDP (lavest forsinkelse)**, **TCP (ingen tapte pakker)** | Hvordan dronen får videoen fra kameraet. Velg TCP når bildet hakker mellom kameraet og dronen. |
| **Buffer** | **Ingen (lavest forsinkelse)** | Ingen, 100 ms, 300 ms, 1000 ms | Jevner ut et hakkende kamera. Det legger til så mye forsinkelse. |

## Når kameraet ikke svarer

Dronen venter på et nettverkskamera i stedet for å stoppe. Ved oppstart starter den strømmen så snart kameraet svarer, og når et kamera slutter å sende under flyvningen, kobler den seg til igjen av seg selv. I dobbel strøm og med RC-bytte fortsetter det andre kameraet å strømme imens. Raden til kameraet viser årsaken:

| Melding | Hva du bør sjekke |
| --- | --- |
| **Ingen svar fra** kameraadressen | Kabelen, strømmen til kameraet, og at dronen har en adresse i samme område som kameraet. Se [Koble til kameraet](https://docs.uavmatrix.com/nb/uavcast-pro/camera/network-camera/#connect-the-camera). |
| **Kameraet avviste innloggingen** | Brukernavnet og passordet. |
| **Kameraet svarer, men har ingen video på denne adressen** | Den delen av adressen som kommer etter IP-adressen. Den er forskjellig for hver kameramodell. |
| **Kameraet svarte, men ingen video kom i tide** | Prøv igjen. Hvis det skjer igjen, sett **Forbindelse** til TCP. |
| **Kameraet sender et videoformat som ikke kan brukes** | Sett kameraet til H.264 eller H.265 i kameraets egne innstillinger. |
| **Kameraet sluttet å sende** | Kabelen og strømmen til kameraet. |

## Passordet

Passordet til kameraet lagres bare på dronen. Det sendes aldri tilbake til nettleseren og skrives aldri i loggene, så det kan ikke leses fra nettgrensesnittet etterpå. For å endre det åpner du **Rediger** og skriver inn det nye. Et tomt felt beholder det lagrede passordet, og **Fjern det** sletter det.

## Begrensninger

- Lyd fra et nettverkskamera sendes ikke videre. For lyd legger du til en mikrofon på dronen: se [Lyd](https://docs.uavmatrix.com/nb/uavcast-pro/camera/audio/).
- Kameraer blir ikke funnet automatisk. Du skriver inn adressen eller velger kameramodellen.
- Bare RTSP-kameraer. For et kamera som sender noe annet, bruk en [egendefinert pipeline](https://docs.uavmatrix.com/nb/uavcast-pro/camera/custom-pipeline/).

## Relatert

- [Kamerainnstillinger](https://docs.uavmatrix.com/nb/uavcast-pro/camera/)
- [To kameraer: bytte med RC-kanal og dobbel strøm](https://docs.uavmatrix.com/nb/uavcast-pro/camera/multi-camera/)
- [Opptak og flygjennomgang](https://docs.uavmatrix.com/nb/uavcast-pro/camera/recordings/)
- [Feilsøking: ingen video i bakkestasjonen](https://docs.uavmatrix.com/nb/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/nb/uavcast-pro/camera/network-camera/
