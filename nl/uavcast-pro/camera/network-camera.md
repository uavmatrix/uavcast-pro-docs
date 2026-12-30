# Netwerkcamera's (IP)

> Voeg een RTSP IP-camera of gimbal zoals SIYI, ViewPro, Hikvision, Dahua of Axis toe aan UAVcast-Pro en stuur de H.264- of H.265-video naar uw grondstations zonder opnieuw te coderen.

Een netwerkcamera is een IP-camera of gimbal die zijn video via RTSP over Ethernet verstuurt: SIYI- en ViewPro-gimbals, thermische camera's en bewakingscamera's van Hikvision, Dahua, Axis en anderen. UAVcast-Pro neemt die video over en stuurt hem door zoals elke andere camera: naar uw lijst met grondstations, via de directe verbinding, naar de live voorvertoning en naar de recorder. Het werkt alleen, met [RC-kanaalwisseling en dubbele stream](https://docs.uavmatrix.com/nl/uavcast-pro/camera/multi-camera/), en naast een USB- of CSI-camera.

H.264- en H.265-video wordt ongewijzigd doorgegeven. De drone decodeert en codeert hem niet, dus hij voegt bijna geen vertraging toe en belast de CPU nauwelijks.

Netwerkcamera's hebben UAVcast-Pro v6.6.7 of nieuwer nodig.

## De camera aansluiten

Sluit de camera aan op de Ethernet-poort van de drone, of op een switch waar de drone ook op is aangesloten. De drone en de camera moeten IP-adressen in hetzelfde bereik hebben. Een camera met een vast adres, zoals een SIYI-gimbal op `192.168.144.25`, heeft een Ethernet-poort van de drone nodig met een adres in dat bereik, bijvoorbeeld `192.168.144.20`.

Op een board met NetworkManager (Raspberry Pi OS en de meeste andere systemen) stelt u dit één keer in via SSH:

```bash
nmcli -t -f NAME,DEVICE connection show
sudo nmcli connection modify "Wired connection 1" ipv4.method manual ipv4.addresses 192.168.144.20/24 ipv4.gateway ""
sudo nmcli connection up "Wired connection 1"
```

Het eerste commando toont de verbindingsnamen. Gebruik de naam die bij `eth0` of `end0` hoort, en vul die in de andere twee commando's in.

> **Alleen voor een Ethernet-poort die voor de camera wordt gebruikt**
>
> Deze commando's geven de Ethernet-poort een vast adres zonder gateway. Als u de drone of het internet nu via die poort bereikt, verliest u die verbinding. Met een 4G-modem of Wi-Fi voor het internet verandert er verder niets.

Controleer met `ping 192.168.144.25` of de drone de camera bereikt.

## Camera toevoegen

1. Ga naar **Camera → Camera-instellingen**.
2. Klik op het **CAM 1**-slot, of op **Camera Toevoegen** voor een tweede camera, en kies **Netwerkcamera (RTSP)…**.
3. Kies uw camera onder **Cameramodel**. Dat vult **Cameraadres** in. Vervang bij een IP-camera `CAMERA-IP` door het IP-adres van de camera. Staat uw camera niet in de lijst, typ dan het RTSP-adres uit de handleiding.
4. Vraagt de camera om een login, vul dan **Gebruikersnaam** en **Wachtwoord** in.
5. Selecteer **Verbinding testen**. Na enkele seconden ziet u **De camera antwoordt** met het formaat, de grootte en de framesnelheid, of wat er niet klopt en wat u moet controleren.
6. Selecteer **Camera toevoegen**.

![Netwerkcamera-dialoog met het cameraadres, de gebruikersnaam, een opgeslagen wachtwoord en een geslaagde verbindingstest met H.264, 1280×720 en 30 fps](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-dialog.webp)

*Een geslaagde test laat zien wat de camera stuurt. De H.264-video van deze camera wordt ongewijzigd doorgegeven.*

De stream start vanzelf. Elke netwerkcamera heeft een eigen rij onder de camera-slots, met zijn adres, status en wat hij stuurt. **Bewerken** opent de instellingen weer.

![Twee netwerkcamera's, Gimbal en Thermal, beide Live, met adres, formaat, grootte en framesnelheid](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-status.webp)

*Twee netwerkcamera's in dubbele stream. De groene stip en Live betekenen dat de camera stuurt.*

### Cameraadressen

**Cameramodel** kent deze adressen. Veel camera's hebben een hoofdstream op volledige grootte en een kleinere substream. Via 4G is de substream vaak de betere keuze.

| Camera | Adres |
| --- | --- |
| SIYI A8 mini, ZR10 en andere | `rtsp://192.168.144.25:8554/main.264` |
| SIYI ZT6 | `rtsp://192.168.144.25:8554/video1` (thermische camera), `/video2` (daglichtcamera) |
| ViewPro (T-serie) | `rtsp://192.168.2.119:554` |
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

Dit zijn de standaardadressen van de fabrikanten. Een camera met gewijzigde instellingen of andere firmware kan een ander adres gebruiken: de handleiding van de camera of de eigen instellingenpagina van de camera vermeldt het.

## Ongewijzigd doorgeven of opnieuw coderen

Onder **Video** kiest u wat de drone met de video van de camera doet:

| Keuze | Wat er gebeurt | Gebruik het wanneer |
| --- | --- | --- |
| **Ongewijzigd doorgeven** (standaard) | De video gaat ongewijzigd naar de grondstations, zoals de camera hem stuurt. Laagste vertraging en nauwelijks CPU-belasting. | Bijna altijd. Stel de grootte, framesnelheid en bitrate in de camera zelf in. |
| **Opnieuw coderen op de drone** | De drone decodeert de video en codeert hem opnieuw naar H.264 met de **Resolutie**, **Selecteer FPS** en **Bitrate** die u op de Camerapagina kiest. U kunt het beeld ook spiegelen of draaien. Kost CPU en voegt een beetje vertraging toe. | De bitrate van de camera is te hoog voor uw verbinding en u kunt die in de camera niet verlagen, of het grondstation kan geen H.265 afspelen. |

Terwijl een camera ongewijzigd wordt doorgegeven, zijn de instellingen voor **Resolutie**, **Selecteer FPS**, **Bitrate**, spiegelen en draaien op de Camera-pagina verborgen, omdat de drone het beeld niet verandert. Ze komen terug als je **Opnieuw coderen op de drone** kiest.

De video wordt in twee gevallen altijd opnieuw gecodeerd:

- De camera stuurt MJPEG. De drone codeert hem dan naar H.264. Kan de camera H.264 of H.265 sturen, kies dat dan in de camera om CPU te besparen.
- Twee camera's met [RC-kanaalwisseling](https://docs.uavmatrix.com/nl/uavcast-pro/camera/multi-camera/). Wisselen vereist één gezamenlijk beeldformaat. In dubbele stream wordt elke camera ongewijzigd doorgegeven.

### H.265-camera's

H.265 wordt als H.265 doorgegeven, dus de ontvanger moet dat verwachten:

- **MavCraft GCS** speelt H.264 en H.265 af op dezelfde poort. Niets aan te passen.
- **QGroundControl**: zet **Source** op **UDP h.265 Video Stream** in plaats van **UDP h.264 Video Stream**. Zie [QGroundControl](https://docs.uavmatrix.com/nl/uavcast-pro/ground-stations/qgroundcontrol/).
- **Mission Planner**: klik met de rechtermuisknop op de HUD, kies **Video → Set GStreamer Source** en voer deze pipeline in. Zie [Mission Planner](https://docs.uavmatrix.com/nl/uavcast-pro/ground-stations/mission-planner/).

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H265, payload=96" ! rtpjitterbuffer ! rtph265depay ! avdec_h265 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Sommige browsers kunnen H.265 niet afspelen. De live voorvertoning blijft dan zwart en de Camerapagina meldt dat. Uw grondstations krijgen de video wel. Opnames van een H.265-camera zijn H.265-bestanden: speel ze af in VLC als uw browser dat niet kan.

## Meer instellingen

| Instelling | Standaard | Waarden | Opmerkingen |
| --- | --- | --- | --- |
| **Naam** | Leeg | Vrije tekst | Wordt getoond op het camera-slot en in de voorvertoning, bijvoorbeeld *Gimbal*. |
| **Verbinding** | **Automatisch (UDP, dan TCP)** | Automatisch, **UDP (laagste vertraging)**, **TCP (geen verloren pakketten)** | Hoe de drone de video van de camera krijgt. Kies TCP als het beeld tussen camera en drone hapert. |
| **Buffer** | **Geen (laagste vertraging)** | Geen, 100 ms, 300 ms, 1000 ms | Maakt een haperende camera vloeiender. Dat voegt zoveel vertraging toe. |

## Als de camera niet antwoordt

De drone wacht op een netwerkcamera in plaats van te stoppen. Bij het opstarten begint hij met de stream zodra de camera antwoordt. Als een camera tijdens de vlucht stopt met sturen, maakt hij zelf weer verbinding. In dubbele stream en bij RC-kanaalwisseling blijft de andere camera intussen streamen. De rij van de camera toont de reden:

| Melding | Wat controleren |
| --- | --- |
| **Geen antwoord van** het cameraadres | De kabel, de voeding van de camera, en of de drone een adres in hetzelfde bereik als de camera heeft. Zie [De camera aansluiten](https://docs.uavmatrix.com/nl/uavcast-pro/camera/network-camera/#connect-the-camera). |
| **De camera weigerde de login** | De gebruikersnaam en het wachtwoord. |
| **De camera antwoordt, maar heeft geen video op dit adres** | Het deel van het adres na het IP-adres. Dat verschilt per cameramodel. |
| **De camera antwoordde, maar er kwam op tijd geen video binnen** | Probeer het opnieuw. Blijft het gebeuren, zet **Verbinding** dan op TCP. |
| **De camera stuurt een videoformaat dat niet gebruikt kan worden** | Zet de camera in de eigen instellingen op H.264 of H.265. |
| **De camera is gestopt met sturen** | De kabel en de voeding van de camera. |

## Het wachtwoord

Het wachtwoord van de camera wordt alleen op de drone opgeslagen. Het wordt nooit naar de browser teruggestuurd en nooit in de logboeken geschreven, dus het is daarna niet uit de webinterface te lezen. Om het te wijzigen, opent u **Bewerken** en typt u het nieuwe. Een leeg veld behoudt het opgeslagen wachtwoord, en **Verwijderen** wist het.

## Beperkingen

- Geluid van een netwerkcamera wordt niet doorgegeven. Voor geluid voegt u een microfoon aan de drone toe: zie [Audio](https://docs.uavmatrix.com/nl/uavcast-pro/camera/audio/).
- Camera's worden niet automatisch gevonden. U voert het adres in of kiest het cameramodel.
- Alleen RTSP-camera's. Voor een camera die iets anders stuurt, gebruikt u een [aangepaste pipeline](https://docs.uavmatrix.com/nl/uavcast-pro/camera/custom-pipeline/).

## Gerelateerd

- [Camera-instellingen](https://docs.uavmatrix.com/nl/uavcast-pro/camera/)
- [Twee camera's: RC-kanaalwisseling en dubbele stream](https://docs.uavmatrix.com/nl/uavcast-pro/camera/multi-camera/)
- [Opnames en vluchtterugblik](https://docs.uavmatrix.com/nl/uavcast-pro/camera/recordings/)
- [Probleemoplossing: geen video in het grondstation](https://docs.uavmatrix.com/nl/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/nl/uavcast-pro/camera/network-camera/
