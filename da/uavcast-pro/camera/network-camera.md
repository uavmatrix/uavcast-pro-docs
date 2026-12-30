# Netværkskameraer (IP)

> Tilføj et RTSP IP-kamera eller gimbal som SIYI, ViewPro, Hikvision, Dahua eller Axis til UAVcast-Pro, og send H.264- eller H.265-videoen til dine jordstationer uden at kode den igen.

Et netværkskamera er et IP-kamera eller en gimbal, der sender sin video over Ethernet med RTSP: SIYI- og ViewPro-gimbals, termiske kameraer og overvågningskameraer fra Hikvision, Dahua, Axis og andre. UAVcast-Pro tager videoen og sender den videre ligesom andre kameraer: til din jordstationsliste, over den direkte forbindelse, til live-forhåndsvisningen og til optageren. Det kan køre alene, med [RC-skift og dobbelt stream](https://docs.uavmatrix.com/da/uavcast-pro/camera/multi-camera/), og ved siden af et USB- eller CSI-kamera.

H.264- og H.265-video videresendes uændret. Dronen afkoder og koder den ikke, så den tilføjer næsten ingen forsinkelse og næsten ingen CPU-belastning.

Netværkskameraer kræver UAVcast-Pro v6.6.7 eller nyere.

## Tilslut kameraet

Slut kameraet til dronens Ethernet-port eller til en switch, som dronen også er tilsluttet. Dronen og kameraet skal have adresser i samme interval. Et kamera med en fast adresse, for eksempel et SIYI-gimbal på `192.168.144.25`, kræver at dronens Ethernet-port sættes til en adresse i det interval, for eksempel `192.168.144.20`.

På et board med NetworkManager (Raspberry Pi OS og de fleste andre systemer) sætter du det én gang over SSH:

```bash
nmcli -t -f NAME,DEVICE connection show
sudo nmcli connection modify "Wired connection 1" ipv4.method manual ipv4.addresses 192.168.144.20/24 ipv4.gateway ""
sudo nmcli connection up "Wired connection 1"
```

Den første kommando viser forbindelsesnavnene. Brug navnet, der hører til `eth0` eller `end0`, og indsæt det i de to andre kommandoer.

> **Kun for en Ethernet-port, der bruges til kameraet**
>
> Kommandoerne giver Ethernet-porten en fast adresse uden gateway. Hvis du i dag når dronen eller internettet via den port, mister du forbindelsen. Med et 4G-modem eller Wi-Fi til internettet ændrer intet sig.

Tjek at dronen når kameraet med `ping 192.168.144.25`.

## Tilføj kameraet

1. Gå til **Kamera → Kameraindstillinger**.
2. Klik på pladsen **CAM 1**, eller på **Tilføj kamera** for et andet kamera, og vælg **Netværkskamera (RTSP)…**.
3. Vælg dit kamera under **Kameramodel**. Det udfylder **Kameraadresse**. Til et IP-kamera erstatter du `CAMERA-IP` med kameraets IP-adresse. Står dit kamera ikke på listen, skriver du RTSP-adressen fra dets manual.
4. Kræver kameraet login, så indtast **Brugernavn** og **Adgangskode**.
5. Vælg **Test forbindelsen**. Efter nogle sekunder ser du **Kameraet svarer** med formatet, størrelsen og billedhastigheden, eller hvad der er galt, og hvad du skal kontrollere.
6. Vælg **Tilføj kamera**.

![Dialog for netværkskamera med kameraadressen, brugernavnet, en gemt adgangskode og en bestået forbindelsestest, der viser H.264, 1280×720 og 30 fps](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-dialog.webp)

*En bestået test viser, hvad kameraet sender. H.264-videoen fra dette kamera videresendes uændret.*

Streamen starter af sig selv. Hvert netværkskamera har sin egen række under kamerapladserne med adresse, status og hvad det sender. **Rediger** åbner indstillingerne igen.

![To netværkskameraer, Gimbal og Thermal, begge Live, med adresse, format, størrelse og billedhastighed](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-status.webp)

*To netværkskameraer i dobbelt stream. Den grønne prik og Live betyder, at kameraet sender.*

### Kameraadresser

**Kameramodel** kender disse adresser. Mange kameraer har en hovedstream i fuld størrelse og en mindre substream. Over 4G er substreamen ofte det bedre valg.

| Kamera | Adresse |
| --- | --- |
| SIYI A8 mini, ZR10 og andre | `rtsp://192.168.144.25:8554/main.264` |
| SIYI ZT6 | `rtsp://192.168.144.25:8554/video1` (termisk kamera), `/video2` (dagkamera) |
| ViewPro (T-serien) | `rtsp://192.168.2.119:554` |
| ViewPro Z10N | `rtsp://192.168.1.160:554` |
| ViewPro Z5S, Z40K | `rtsp://192.168.1.100/stream0` |
| ViewPro Z-Fusion Pro | `rtsp://192.168.1.100:554/majorAV` |
| Hikvision | `rtsp://CAMERA-IP:554/Streaming/channels/101` (substream: `102`) |
| Dahua, Amcrest | `rtsp://CAMERA-IP:554/cam/realmonitor?channel=1&subtype=0` (substream: `subtype=1`) |
| Axis | `rtsp://CAMERA-IP:554/axis-media/media.amp` |
| Reolink | `rtsp://CAMERA-IP:554/Preview_01_main` (substream: `Preview_01_sub`) |
| Uniview | `rtsp://CAMERA-IP:554/media/video1` |
| TP-Link Tapo | `rtsp://CAMERA-IP:554/stream1` |
| Bosch | `rtsp://CAMERA-IP:554/?inst=1` |
| Vivotek | `rtsp://CAMERA-IP:554/live.sdp` |
| Foscam | `rtsp://CAMERA-IP:554/videoMain` |

Det er producenternes standardadresser. Et kamera med ændrede indstillinger eller anden firmware kan bruge en anden: kameraets manual eller dets egen indstillingsside angiver den.

## Videresend eller kod igen

Under **Video** vælger du, hvad dronen gør med kameraets video:

| Valg | Hvad sker der | Brug det, når |
| --- | --- | --- |
| **Videresend uændret** (standard) | Videoen går til jordstationerne, præcis som kameraet sender den. Lavest forsinkelse og næsten ingen CPU-belastning. | Næsten altid. Indstil størrelse, billedhastighed og bitrate i selve kameraet. |
| **Kod igen på dronen** | Dronen afkoder videoen og koder den til H.264 igen med den **Opløsning**, **Billedhastighed** og **Bitrate**, du vælger på kamerasiden. Du kan også vende eller dreje billedet. Bruger CPU og tilføjer lidt forsinkelse. | Kameraets bitrate er for høj til din forbindelse, og du kan ikke sænke den i kameraet, eller jordstationen kan ikke afspille H.265. |

Mens en kamera videresendes uændret, er dets **Opløsning**, **Billedhastighed** og **Bitrate** samt indstillingerne for vending og rotation skjult på siden Kamera, fordi dronen ikke ændrer billedet. De vises igen, når du vælger **Kod igen på dronen**.

Videoen kodes altid igen i to tilfælde:

- Kameraet sender MJPEG. Dronen koder den så til H.264. Kan kameraet sende H.264 eller H.265, så vælg det i kameraet for at spare CPU.
- To kameraer med [RC-skift](https://docs.uavmatrix.com/da/uavcast-pro/camera/multi-camera/). Skift kræver ét fælles billedformat. I dobbelt stream videresendes hvert kamera uændret.

### H.265-kameraer

H.265 videresendes som H.265, så modtageren skal forvente det:

- **MavCraft GCS** afspiller H.264 og H.265 på samme port. Intet at ændre.
- **QGroundControl**: Sæt **Source** til **UDP h.265 Video Stream** i stedet for **UDP h.264 Video Stream**. Se [QGroundControl](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/qgroundcontrol/).
- **Mission Planner**: Højreklik på HUD’et, vælg **Video → Set GStreamer Source**, og indsæt denne pipeline. Se [Mission Planner](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/mission-planner/).

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H265, payload=96" ! rtpjitterbuffer ! rtph265depay ! avdec_h265 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Nogle browsere kan ikke afspille H.265. Live-forhåndsvisningen bliver så sort, og kamerasiden siger det. Dine jordstationer får stadig videoen. Optagelser fra et H.265-kamera er H.265-filer: afspil dem i VLC, hvis din browser ikke kan.

## Flere indstillinger

| Indstilling | Standard | Værdier | Noter |
| --- | --- | --- | --- |
| **Navn** | Tomt | Fri tekst | Vises på kamerapladsen og i forhåndsvisningen, for eksempel *Gimbal*. |
| **Forbindelse** | **Automatisk (UDP, derefter TCP)** | Automatisk, **UDP (lavest forsinkelse)**, **TCP (ingen tabte pakker)** | Hvordan dronen får videoen fra kameraet. Vælg TCP, hvis billedet hakker mellem kamera og drone. |
| **Buffer** | **Ingen (lavest forsinkelse)** | Ingen, 100 ms, 300 ms, 1000 ms | Udjævner et hakkende kamera. Det tilføjer så meget forsinkelse. |

## Når kameraet ikke svarer

Dronen venter på et netværkskamera i stedet for at stoppe. Ved opstart starter den streamen, så snart kameraet svarer, og hvis et kamera holder op med at sende under flyvningen, genopretter den forbindelsen af sig selv. I dobbelt stream og ved RC-skift streamer det andet kamera i mellemtiden videre. Kameraets række viser årsagen:

| Meddelelse | Hvad du skal kontrollere |
| --- | --- |
| **Intet svar fra** kameraets adresse | Kablet, kameraets strøm, og at dronen har en adresse i samme interval som kameraet. Se [Tilslut kameraet](https://docs.uavmatrix.com/da/uavcast-pro/camera/network-camera/#connect-the-camera). |
| **Kameraet afviste login'et** | Brugernavn og adgangskode. |
| **Kameraet svarer, men har ingen video på denne adresse** | Den del af adressen efter IP-adressen. Den er forskellig for hver kameramodel. |
| **Kameraet svarede, men ingen video kom i tide** | Prøv igen. Sker det igen, så sæt **Forbindelse** til TCP. |
| **Kameraet sender et videoformat, der ikke kan bruges** | Sæt kameraet til H.264 eller H.265 i dets egne indstillinger. |
| **Kameraet holdt op med at sende** | Kablet og kameraets strøm. |

## Adgangskoden

Kameraets adgangskode gemmes kun på dronen. Den sendes aldrig tilbage til browseren og skrives aldrig i logfilerne, så den kan ikke læses i webgrænsefladen bagefter. For at ændre den åbner du **Rediger** og skriver den nye. Et tomt felt beholder den gemte adgangskode, og **Fjern den** sletter den.

## Begrænsninger

- Lyd fra et netværkskamera videresendes ikke. Til lyd tilføjer du en mikrofon på dronen: se [Lyd](https://docs.uavmatrix.com/da/uavcast-pro/camera/audio/).
- Kameraer findes ikke automatisk. Du indtaster adressen eller vælger kameramodellen.
- Kun RTSP-kameraer. Til et kamera, der sender noget andet, bruger du en [brugerdefineret pipeline](https://docs.uavmatrix.com/da/uavcast-pro/camera/custom-pipeline/).

## Relateret

- [Kameraindstillinger](https://docs.uavmatrix.com/da/uavcast-pro/camera/)
- [To kameraer: RC-skift og dobbelt stream](https://docs.uavmatrix.com/da/uavcast-pro/camera/multi-camera/)
- [Optagelser og flyvegennemgang](https://docs.uavmatrix.com/da/uavcast-pro/camera/recordings/)
- [Fejlfinding: ingen video i jordstationen](https://docs.uavmatrix.com/da/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/da/uavcast-pro/camera/network-camera/
