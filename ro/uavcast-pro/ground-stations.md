# Stațiile de control la sol

> Adăugați destinații pentru stațiile la sol în UAVcast-Pro ca să trimiteți telemetria MAVLink (UDP 14550) și video-ul H.264 (UDP 5600) către Mission Planner, QGroundControl sau mai multe PC-uri.

O destinație îi spune UAVcast-Pro unde să trimită telemetria și video-ul. Fiecare este o adresă IP, plus un port de telemetrie și un port video. UAVcast-Pro trimite simultan către fiecare destinație activată, prin UDP, astfel încât Mission Planner de pe un laptop și QGroundControl de pe o tabletă pot primi drona amândouă. Deschideți **Stații la sol** din bara laterală.

![Pagina Stații la sol cu două carduri de destinație și butonul Adaugă destinație](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Două carduri de destinație: unul dezactivat și gol, și unul activat, cu telemetria și video-ul pornite.*

## Adăugarea unei destinații

1. Selectați **Adaugă destinație**. Apare un card nou. (O instalare nouă are deja un card gol.)
2. Introduceți un **Nume**, de exemplu `Pilot laptop`.
3. Introduceți adresa IPv4 a calculatorului stației la sol în **IP sau gazdă de destinație** și apăsați Enter. O bifă verde înseamnă că este salvată.
4. Verificați **Port de telemetrie** (implicit `14550`) și **Port video** (implicit `5600`). Folosiți porturile pe care le ascultă stația dvs. la sol.
5. Activați **Activează telemetria** și, dacă doriți video, **Activează video-ul**.

Fiecare câmp se salvează când apăsați Enter sau părăsiți câmpul. Nu există buton de salvare. Rutarea telemetriei preia modificarea în câteva secunde.

> **Folosiți o adresă IPv4, nu un nume de gazdă**
>
> Deși eticheta este **IP sau gazdă de destinație**, UAVcast-Pro acceptă doar o adresă IPv4, cum este `192.168.1.20`, sau o adresă VPN, cum este `10.147.17.5`. Numele de gazdă sunt respinse cu *Introduceți o adresă IPv4 validă, de exemplu 192.168.1.10.*

## Ce adresă IP să folosiți

| Unde este stația la sol | Folosiți |
| --- | --- |
| Pe aceeași rețea Wi-Fi sau Ethernet cu drona | Adresa din LAN a stației la sol, de exemplu `192.168.1.20`. |
| Oriunde, prin 4G/LTE | Adresa **VPN** a stației la sol (propria rețea ZeroTier sau Tailscale). Vedeți [VPN](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/vpn/). |
| Mai multe calculatoare | O destinație pentru fiecare calculator. |

## Setările destinației

| Setare | Implicit | Valori | Note |
| --- | --- | --- | --- |
| **Activează punctul final** | Pornit | Pornit, Oprit | Comutatorul principal. Dezactivat oprește telemetria, video-ul și sunetul către această destinație, dar îi păstrează setările. |
| **Nume** | gol | până la 49 de caractere | Apare pe card și în panoul de control. |
| **IP sau gazdă de destinație** | gol | adresă IPv4 | Obligatorie înainte să puteți porni telemetria sau video-ul. |
| **Port de telemetrie** | `14550` | 1–65535 | Portul UDP pe care stația la sol ascultă pentru MAVLink. |
| **Port video** | `5600` | 1–65535 | Portul UDP pentru video RTP H.264 (camera 1). |
| **Port video (Camera 2)** | gol = Port video + 1 | 1–65535 | Apare doar când [fluxul dublu](https://docs.uavmatrix.com/ro/uavcast-pro/camera/multi-camera/) este activat. |
| **Activează video-ul** | Oprit | Pornit, Oprit | Trimite fluxul camerei către această destinație. |
| **Activează telemetria** | Oprit | Pornit, Oprit | Trimite MAVLink către această destinație și acceptă de la ea comenzi înapoi. |
| **Doar citire** | Oprit | Pornit, Oprit | Necesită **Activează telemetria**. Stația la sol primește telemetria, dar nu poate modifica nimic pe vehicul: comenzile, armarea, schimbările de mod, scrierile de parametri, scrierile de misiune, suprascrierea RC și controlul manual din ea sunt blocate. Aceasta se aplică din UAVcast-Pro 6.5.3; în versiunile mai vechi, Doar citire nu blochează scrierile de parametri. |

Sunetul, când activați **Trimite sunetul către stațiile de sol** pe pagina Cameră, merge către fiecare destinație care primește video, pe **Port video + 2** (de exemplu `5602`). Vedeți [Audio](https://docs.uavmatrix.com/ro/uavcast-pro/camera/audio/).

Astfel, fiecare destinație ocupă trei porturi video: **Port video**, + 1 (camera 2) și + 2 (sunet). Dacă două destinații indică același calculator, distanțați porturile video cu 3, de exemplu `5600` și `5603`. Vedeți [Două stații pe un singur calculator](https://docs.uavmatrix.com/ro/guides/multiple-ground-stations/#3-two-stations-on-one-computer).

## Configurarea părții de recepție

Alegeți programul pe care îl folosiți la sol. Fiecare pagină are setările exacte, pasul pentru firewall și remedierile pentru erorile obișnuite.

| Stația la sol | Telemetrie | Video | Pagina |
| --- | --- | --- | --- |
| Mission Planner (Windows) | UDP 14550 | Sursă GStreamer pe 5600 | [Mission Planner](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/mission-planner/) |
| QGroundControl (Windows, macOS, Linux) | UDP 14550, se conectează singur | UDP h.264 pe 5600 | [QGroundControl](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/qgroundcontrol/) |
| Tabletă sau telefon Android | QGroundControl, UDP 14550 | UDP h.264 pe 5600 | [Android](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/android/) |
| GStreamer pe Windows | – | `gst-launch-1.0` pe 5600 | [GStreamer pe Windows](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/gstreamer-windows/) |
| GStreamer pe Linux | – | `gst-launch-1.0` pe 5600 | [GStreamer pe Linux](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/gstreamer-linux/) |
| GStreamer pe macOS | – | `gst-launch-1.0` pe 5600 | [GStreamer pe macOS](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC, sau preluarea RTSP de pe dronă | – | Fișier SDP sau RTSP pe 8554 | [VLC și RTSP](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/vlc-and-rtsp/) |

### Ce trimite drona

| Flux | Format | Port pe stația la sol |
| --- | --- | --- |
| Telemetrie | MAVLink prin UDP | **Port de telemetrie** (implicit `14550`) |
| Video cameră 1 | H.264 în RTP, tipul sarcinii utile 96, prin UDP | **Port video** (implicit `5600`) |
| Video cameră 2 (flux dublu) | H.264 în RTP, tipul sarcinii utile 96, prin UDP | **Port video (Camera 2)** (implicit Port video + 1, `5601`) |
| Sunet (opțional) | Opus în RTP, tipul sarcinii utile 97, 48 kHz, prin UDP. Cu [AAC](https://docs.uavmatrix.com/ro/uavcast-pro/camera/audio/#aac): tipul sarcinii utile 98 | Port video + 2 (`5602`) |

Drona trimite fiecare flux către destinație. Nimic nu trebuie să se conecteze la dronă, dar firewall-ul stației la sol trebuie să lase pachetele UDP să intre.

## Mai multe stații la sol

Adăugați câte o destinație pentru fiecare calculator. Dacă două stații la sol rulează pe **același** calculator (de exemplu QGroundControl și un instrument de jurnalizare), dați-le porturi de telemetrie diferite, cum sunt `14550` și `14551`, și setați fiecare aplicație pe portul ei.

Folosiți **Doar citire** pentru observatori, operatorii de sarcină utilă sau un al doilea ecran: ei văd tot, dar nu pot comanda vehiculul.

## Aprobarea unei legături directe din Fleet Manager

Când drona este asociată cu Fleet Manager, puteți lăsa o stație la sol MavCraft să ajungă la ea prin legătura directă a dronei. O cerere în așteptare apare pe această pagină, la **Direct link**: selectați **Allow** și confirmați codul din șase cifre ca să o aprobați. Vedeți [Conectarea unei stații de sol la Fleet Manager](https://docs.uavmatrix.com/ro/fleet-manager/connect-gcs/).

## Verificați că datele circulă

- Rândul **Stație de sol** din [Panoul de control](https://docs.uavmatrix.com/ro/uavcast-pro/dashboard/) afișează *Se trimite · 16 pachete/s* sau *Se trimite către 2 · … pachete/s*.
- **Controler de zbor → Conexiune → Verificarea conexiunii** listează fiecare destinație cu rata de pachete.
- *1 configurat · se așteaptă controlerul de zbor* înseamnă că destinația este în regulă, dar telemetria de la controlerul de zbor nu a sosit încă.

Utilizatorii cu drept de citire văd această pagină, dar nu o pot modifica.

## Depanare

- [Nicio telemetrie în stația la sol](https://docs.uavmatrix.com/ro/troubleshooting/no-telemetry-in-gcs/)
- [Niciun video în QGroundControl sau Mission Planner](https://docs.uavmatrix.com/ro/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/
