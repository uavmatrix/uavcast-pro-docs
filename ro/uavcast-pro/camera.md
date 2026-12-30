# Setările camerei

> Configurați o cameră Raspberry Pi sau o cameră web USB în UAVcast-Pro și transmiteți video H.264 cu latență mică prin UDP către QGroundControl sau Mission Planner. Rezoluție, FPS și rată de biți.

UAVcast-Pro captează video de la o cameră CSI Raspberry Pi sau de la o cameră web USB, îl codifică în H.264 și îl trimite ca RTP peste UDP către fiecare stație de sol care are **Activează video-ul** pornit. Mission Planner și QGroundControl îl redau direct de pe portul 5600. O copie a fluxului alimentează previzualizarea în direct din interfața web și înregistratorul de la bord. Deschideți **Cameră → Setări cameră**.

![Panoul camerei, cu CAM 1 setată pe o cameră Raspberry Pi, setări pentru rezoluție, FPS, rată de biți și recuperarea fluxului, și panoul Previzualizare în direct](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Cameră → Setări cameră, cu o cameră Raspberry Pi drept CAM 1, la 1536×864 și 30 FPS, rata de biți Auto. Previzualizarea în direct este oprită aici.*

## Configurarea camerei

1. Conectați camera și mergeți la **Cameră → Setări cameră**.
2. Setați **Activezi camera?** pe **Da**.
3. Faceți clic pe slotul **CAM 1** și alegeți camera. Camerele CSI apar ca *Raspberry Pi Camera - imx708 (CSI)* sau similar, iar camerele USB după nume.
4. Sub **Setările camerei**, alegeți o **Rezoluție** pe care camera o suportă. Dimensiunile nesuportate sunt marcate.
5. Lăsați **Alege FPS** pe **Auto** și **Rata de biți** la `0` (automat), ca punct de plecare.
6. Sub **Setări flux**, bifați **Activezi previzualizarea în direct?** și selectați **Pornește**.
7. În [Stații la sol](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/), activați **Activează video-ul** pentru fiecare stație care trebuie să primească video.

Dacă nicio cameră nu apare în listă, consultați **Jurnale de acțiuni** din partea de jos a paginii. Acolo sunt arătate toate dispozitivele verificate de detectorul de camere și motivul pentru care au fost sărite.

## Setări de referință

| Setare | Implicit | Valori | Observații |
| --- | --- | --- | --- |
| **Activezi camera?** | **Da** | **Da**, **Nu** | **Nu** oprește complet video-ul. |
| **CAM 1** | Cameră Raspberry Pi | Camerele detectate, **Cameră de rețea (RTSP)…**, **Introdu pipeline-ul personalizat** | Alegeți **Cameră de rețea (RTSP)…** pentru o cameră IP sau un gimbal. Vezi [Camere de rețea (IP)](https://docs.uavmatrix.com/ro/uavcast-pro/camera/network-camera/). Alegeți **Introdu pipeline-ul personalizat** ca să scrieți propriul pipeline GStreamer. Vezi [Pipeline personalizat](https://docs.uavmatrix.com/ro/uavcast-pro/camera/custom-pipeline/). |
| **Rezoluție** | `640x480` | Dimensiunile raportate de cameră | Dacă camera nu poate livra dimensiunea cerută, UAVcast-Pro trece la cea mai mare dimensiune suportată și notează în jurnal care a fost folosită. |
| **Alege FPS** | **Auto** | **Auto** sau ratele suportate de cameră la această rezoluție | **Auto** lasă camera să aleagă. |
| **Rata de biți** | `0` (**Auto**) | 0–10000 kbps, din 100 în 100 | Setați o valoare fixă pentru legăturile mobile. |
| **Rata de recuperare a fluxului** | **Auto** | **Auto** (0), 1, 5, 10, 15, 30, 60, 90, 120 de cadre | Intervalul dintre cadrele cheie. Valorile mici revin mai repede după pierderi de pachete și elimină estomparea gri prin VPN, cu prețul lățimii de bandă. |
| **Setări de inversare** | Oprit | **Inversare verticală**, **Inversare orizontală** | Camere CSI. |
| **Rotație** | `0°` | 0°, 90°, 180°, 270° | Camere USB și alte camere care nu sunt CSI. |
| **Activezi previzualizarea în direct?** | Pornit | Pornit, oprit | Previzualizarea de pe această pagină și de pe Harta de zbor. Înregistrarea folosește și ea această copie a fluxului. |

Setările se salvează pe măsură ce le modificați. Dacă un flux care rulează nu preia o modificare, selectați **Repornește** sub **Setări flux**.

## Alegerea setărilor pentru legătură

Nu există o setare unică potrivită: rata de biți trebuie să încapă în cea mai lentă parte a legăturii, cu loc rămas pentru telemetrie. Puncte de plecare pentru o cameră:

| Legătură | Rezoluție | FPS | Rata de biți | Rata de recuperare a fluxului |
| --- | --- | --- | --- | --- |
| Wi-Fi local sau Ethernet | 1920x1080 | 30 | 4000–6000 kbps | Auto |
| 4G/LTE bun | 1280x720 | 30 | 1500–2500 kbps | 30 de cadre |
| 4G slab sau distanță mare | 1280x720 sau 854x480 | 15–20 | 800–1200 kbps | 15 cadre |

Dacă imaginea îngheață sau se estompează în gri după pierderi de pachete, scădeți mai întâi rata de biți, apoi scădeți **Rata de recuperare a fluxului**, ca cadrele cheie să vină mai des.

### Încărcarea CPU

Indicatorul **Încărcarea sistemului** arată cât de tare lucrează codificatorul. Pe un Raspberry Pi 5, fiecare flux se codifică prin software (Pi 5 nu are codificator H.264 hardware), așa că rezoluțiile mari sau două fluxuri pot duce CPU-ul la maximum. Când apare avertismentul *CPU-ul este aproape de limită. Reduce rezoluția sau rata de biți.*, faceți asta înainte de zbor.

## Previzualizarea în direct

**Previzualizarea în direct** redă fluxul în browser, prin serverul media încorporat (WebRTC, pe portul **8889**). Este cu câteva sute de milisecunde în urma fluxului UDP pe care îl primește stația de sol, în funcție de rețea. Folosiți butonul de deschidere într-un tab nou ca să urmăriți pe tot ecranul. Browserele pornesc previzualizarea fără sunet. Activați sunetul din player dacă folosiți [audio](https://docs.uavmatrix.com/ro/uavcast-pro/camera/audio/).

Previzualizarea are nevoie ca browserul să ajungă direct la portul 8889 de pe dronă. Funcționează în rețeaua locală și prin VPN, dar nu prin **Open via Proxy** din Fleet Manager, care transmite doar interfața web. Peste internet, ajungeți la drona de pe adresa ei VPN (Tailscale sau ZeroTier) ca să vedeți previzualizarea.

## Cum se trimite fluxul

| Flux | Transport | Port pe stația de sol |
| --- | --- | --- |
| Video cameră 1 | H.264, RTP peste UDP | **Port video** (implicit `5600`) |
| Video cameră 2 (flux dublu) | H.264, RTP peste UDP | **Port video (Camera 2)**, implicit Port video + 1 (`5601`) |
| Audio (opțional) | Opus sau [AAC](https://docs.uavmatrix.com/ro/uavcast-pro/camera/audio/#aac), RTP peste UDP | Port video + 2 (`5602`) |
| Previzualizare | WebRTC | De la browser la dronă, portul 8889 |

Drona trimite fluxul către stația de sol. Stația de sol nu trebuie să îl ceară, iar pe dronă nimic nu așteaptă conexiuni video de intrare.

## Vezi și

- [Camere de rețea (IP)](https://docs.uavmatrix.com/ro/uavcast-pro/camera/network-camera/)
- [Două camere: comutare pe canal RC și flux dublu](https://docs.uavmatrix.com/ro/uavcast-pro/camera/multi-camera/)
- [Audio](https://docs.uavmatrix.com/ro/uavcast-pro/camera/audio/)
- [Înregistrări și revizuirea zborului](https://docs.uavmatrix.com/ro/uavcast-pro/camera/recordings/)
- [Pipeline GStreamer personalizat](https://docs.uavmatrix.com/ro/uavcast-pro/camera/custom-pipeline/)
- [Depanare: camera nu este detectată](https://docs.uavmatrix.com/ro/troubleshooting/camera-not-detected/)
- [Depanare: video sacadat sau întârziat](https://docs.uavmatrix.com/ro/troubleshooting/choppy-or-delayed-video/)

Source: https://docs.uavmatrix.com/ro/uavcast-pro/camera/
