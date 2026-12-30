# Podešavanja kamere

> Podesite Raspberry Pi kameru ili USB veb-kameru u programu UAVcast-Pro i strimujte H.264 video sa malim kašnjenjem preko UDP-a ka QGroundControl ili Mission Planner. Rezolucija, FPS i protok.

UAVcast-Pro snima video sa Raspberry Pi CSI kamere ili USB veb-kamere, kodira ga kao H.264 i šalje kao RTP preko UDP-a svakoj zemaljskoj stanici na kojoj je uključeno **Uključi video**. Mission Planner i QGroundControl ga puštaju direktno na portu 5600. Kopija strima hrani pregled uživo u veb-interfejsu i snimač na dronu. Otvorite **Kamera → Podešavanja kamere**.

![Panel za upravljanje kamerom sa CAM 1 podešenom na Raspberry Pi kameru, podešavanjima za rezoluciju, FPS, protok i oporavak strima, i panelom Pregled uživo](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Kamera → Podešavanja kamere sa Raspberry Pi kamerom kao CAM 1, na 1536×864 i 30 FPS, protok automatski. Pregled uživo je ovde isključen.*

## Podesite kameru

1. Povežite kameru i idite na **Kamera → Podešavanja kamere**.
2. Podesite **Uključiti kameru?** na **Da**.
3. Kliknite slot **CAM 1** i izaberite kameru. CSI kamere se prikazuju kao *Raspberry Pi Camera - imx708 (CSI)* ili slično; USB kamere po svom nazivu.
4. U delu **Podešavanja kamere** izaberite **Rezolucija** koju kamera podržava. Veličine koje kamera ne podržava su obeležene.
5. Ostavite **Izaberite FPS** na **Auto** i **Protok** na `0` (automatski) za početak.
6. Ispod **Podešavanja strima** označite **Uključiti pregled uživo?** i izaberite **Pokreni**.
7. Na [Zemaljskim stanicama](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/) uključite **Uključi video** za svaku zemaljsku stanicu koja treba da dobija video.

Ako kamera ne postoji na listi, pogledajte **Zapisi akcija** na dnu stranice: prikazuju svaki uređaj koji je detektor kamere proverio i zašto je preskočen.

## Podešavanja

| Podešavanje | Podrazumevano | Vrednosti | Napomene |
| --- | --- | --- | --- |
| **Uključiti kameru?** | **Da** | **Da**, **Ne** | **Ne** potpuno zaustavlja video. |
| **CAM 1** | Raspberry Pi kamera | Pronađene kamere, **Mrežna kamera (RTSP)…**, **Unesite prilagođeni pipeline** | Izaberite **Mrežna kamera (RTSP)…** za IP kameru ili gimbal. Pogledajte [Mrežne kamere (IP)](https://docs.uavmatrix.com/sr/uavcast-pro/camera/network-camera/). Izaberite **Unesite prilagođeni pipeline** da napišete sopstveni GStreamer pipeline. Pogledajte [Prilagođeni pipeline](https://docs.uavmatrix.com/sr/uavcast-pro/camera/custom-pipeline/). |
| **Rezolucija** | `640x480` | Veličine koje kamera prijavljuje | Ako kamera ne može da da tu veličinu, UAVcast-Pro prelazi na najveću podržanu veličinu i u zapisu beleži koju je koristio. |
| **Izaberite FPS** | **Auto** | **Auto** ili brzine koje kamera podržava na toj rezoluciji | **Auto** prepušta izbor kameri. |
| **Protok** | `0` (**Auto**) | 0–10000 kbps, u koracima od 100 | Za mobilne veze postavite fiksnu vrednost. |
| **Brzina oporavka prenosa** | **Auto** | **Auto** (0), 1, 5, 10, 15, 30, 60, 90, 120 kadrova | Interval ključnih kadrova. Manje vrednosti brže se oporavljaju posle gubitka paketa i otklanjaju sivo razmazivanje preko VPN-a, uz veći utrošak propusnosti. |
| **Podešavanja preslikavanja** | Isključeno | **Vertikalno preslikavanje**, **Horizontalno preslikavanje** | CSI kamere. |
| **Rotacija** | `0°` | 0°, 90°, 180°, 270° | USB i ostale kamere koje nisu CSI. |
| **Uključiti pregled uživo?** | Uključeno | Uključeno, isključeno | Pregled na ovoj stranici i na mapi leta. Snimanje takođe koristi ovu kopiju strima. |

Podešavanja se čuvaju čim ih promenite. Ako pokrenuti strim ne prihvati promenu, izaberite **Ponovo pokreni** pod **Podešavanja strima**.

## Izbor podešavanja za vašu vezu

Ne postoji jedno ispravno podešavanje: protok mora da stane u najsporiji deo veze, uz ostatak za telemetriju. Polazne vrednosti za jednu kameru:

| Veza | Rezolucija | FPS | Protok | Brzina oporavka prenosa |
| --- | --- | --- | --- | --- |
| Lokalni Wi-Fi ili Ethernet | 1920x1080 | 30 | 4000–6000 kbps | Auto |
| Dobar 4G/LTE | 1280x720 | 30 | 1500–2500 kbps | 30 kadrova |
| Slab 4G ili veliki domet | 1280x720 ili 854x480 | 15–20 | 800–1200 kbps | 15 kadrova |

Ako slika zamrzne ili posle gubitka paketa postane sivo razmazana, prvo smanjite protok, pa zatim smanjite **Brzina oporavka prenosa** da ključni kadrovi dolaze češće.

### Opterećenje procesora

Indikator **Opterećenje sistema** pokazuje koliko enkoder radi. Na Raspberry Pi 5 svaki strim se kodira softverski (Pi 5 nema H.264 enkoder), pa visoke rezolucije ili dva strima mogu da iscrpe procesor. Kad se pojavi upozorenje *CPU is near its limit. Lower the resolution or bitrate.*, to uradite pre leta.

## Pregled uživo

**Pregled uživo** pušta strim u pregledaču preko ugrađenog medijskog servera (WebRTC na portu **8889**). Kasni nekoliko stotina milisekundi za UDP strim koji prima zemaljska stanica, u zavisnosti od mreže. Dugmetom za otvaranje u novom tabu gledajte na celom ekranu. Pregledači pokreću pregled bez zvuka; uključite zvuk u plejeru ako koristite [zvuk](https://docs.uavmatrix.com/sr/uavcast-pro/camera/audio/).

Pregled zahteva da pregledač dosegne port 8889 na dronu direktno. Radi na LAN-u i preko VPN-a, ali ne radi kroz **Open via Proxy** u aplikaciji Fleet Manager, koja prenosi samo veb-interfejs. Preko interneta do drona dolazite preko njegove VPN adrese (Tailscale ili ZeroTier) da biste videli pregled.

## Kako se strim šalje

| Strim | Način slanja | Port na zemaljskoj stanici |
| --- | --- | --- |
| Video kamere 1 | H.264, RTP preko UDP-a | **Video port** (podrazumevano `5600`) |
| Video kamere 2 (dvostruki prenos) | H.264, RTP preko UDP-a | **Video port (kamera 2)**, podrazumevano Video port + 1 (`5601`) |
| Zvuk (opciono) | Opus ili [AAC](https://docs.uavmatrix.com/sr/uavcast-pro/camera/audio/#aac), RTP preko UDP-a | Video port + 2 (`5602`) |
| Pregled | WebRTC | Pregledač ka dronu, port 8889 |

Dron šalje strim zemaljskoj stanici. Zemaljska stanica ga ne mora zahtevati, a na dronu ništa ne sluša dolazne video veze.

## Povezano

- [Mrežne kamere (IP)](https://docs.uavmatrix.com/sr/uavcast-pro/camera/network-camera/)
- [Dve kamere: prebacivanje preko RC kanala i dvostruki prenos](https://docs.uavmatrix.com/sr/uavcast-pro/camera/multi-camera/)
- [Zvuk](https://docs.uavmatrix.com/sr/uavcast-pro/camera/audio/)
- [Snimci i pregled leta](https://docs.uavmatrix.com/sr/uavcast-pro/camera/recordings/)
- [Prilagođeni GStreamer pipeline](https://docs.uavmatrix.com/sr/uavcast-pro/camera/custom-pipeline/)
- [Rešavanje problema: kamera nije pronađena](https://docs.uavmatrix.com/sr/troubleshooting/camera-not-detected/)
- [Rešavanje problema: isprekidan ili kasni video](https://docs.uavmatrix.com/sr/troubleshooting/choppy-or-delayed-video/)

Source: https://docs.uavmatrix.com/sr/uavcast-pro/camera/
