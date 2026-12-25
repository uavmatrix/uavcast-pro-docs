# Niciun video în QGroundControl sau Mission Planner

> Telemetria funcționează, dar video-ul rămâne negru în QGroundControl sau Mission Planner? Verificați camera, Activează video-ul, IP-ul destinației, UDP 5600 și stația la sol.

Telemetria ajunge și drona apare pe hartă, dar zona video rămâne neagră, sau fereastra video din QGroundControl afișează WAITING FOR VIDEO (Se așteaptă video). Parcurgeți verificările în ordine. Majoritatea cazurilor se rezolvă cu verificarea 2 sau 3.

![Vederea Fly din QGroundControl conectată la un vehicul ArduPilot: bara de instrumente cu Not Ready și Stabilize, o misiune cu cinci puncte pe hartă cu No GPS Lock for Vehicle, iar fereastra video din colțul din stânga jos afișează WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Simptomul în QGroundControl: telemetria ajunge (Not Ready și Stabilize în bara de instrumente; No GPS Lock pentru că această configurație de test nu are GPS), dar fereastra video din colțul din stânga jos spune WAITING FOR VIDEO.*

| Ce vedeți | Cauza probabilă | Începeți la |
| --- | --- | --- |
| Video negru în stația la sol și în previzualizarea UAVcast-Pro | Camera nu rulează pe dronă | [Verificarea 1](https://docs.uavmatrix.com/ro/troubleshooting/no-video-in-gcs/#check-1) |
| Previzualizarea funcționează, stația la sol rămâne neagră | Activează video-ul este oprit pentru această stație la sol sau IP-ul este greșit | [Verificarea 2](https://docs.uavmatrix.com/ro/troubleshooting/no-video-in-gcs/#check-2) |
| A funcționat pe Wi-Fi acasă, negru prin 4G | Destinația folosește un IP local în loc de IP-ul VPN | [Verificarea 2](https://docs.uavmatrix.com/ro/troubleshooting/no-video-in-gcs/#check-2) |
| Totul pare corect, dar tot negru pe Windows | Firewall-ul blochează UDP de intrare pe portul 5600 | [Verificarea 3](https://docs.uavmatrix.com/ro/troubleshooting/no-video-in-gcs/#check-3) |
| QGroundControl arată video, Mission Planner nu | Mission Planner nu are setată o sursă GStreamer | [Verificarea 4](https://docs.uavmatrix.com/ro/troubleshooting/no-video-in-gcs/#check-4) |

## Verificarea 1: confirmați că camera transmite pe dronă

Dacă drona nu produce video, nicio setare din stația la sol nu ajută.

1. Deschideți interfața web UAVcast-Pro și mergeți la **Cameră → Setări cameră**.
2. Verificați că **Activezi camera?** este **Da** și că o cameră este aleasă în **Selectează camera**.
3. Verificați că camera rulează: rândul **Video** din panou trebuie să spună **Rulează**. Dacă este oprită, apăsați **Pornește** pe pagina Cameră (butonul scrie **Repornește** cât timp camera rulează).
4. Activați **Activezi previzualizarea în direct?** și uitați-vă la **Previzualizare în direct**. Dacă vedeți o imagine, camera funcționează și puteți trece la verificarea 2.
5. Dacă **Selectează camera** afișează **Nicio cameră disponibilă**, mergeți la [Camera nu este detectată](https://docs.uavmatrix.com/ro/troubleshooting/camera-not-detected/).

![Pagina Setări cameră din UAVcast-Pro cu CAM 1 activat și panoul Previzualizare în direct care afișează No Video Available](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Cameră → Setări cameră cu CAM 1 activat. Previzualizarea în direct afișează No Video Available până când este bifat Activezi previzualizarea în direct?*

> **Previzualizarea nu este fluxul către stația la sol**
>
> Previzualizarea din browser trece prin serverul media integrat (WebRTC pe portul 8889). Stația la sol primește un flux H.264 separat, prin UDP. O previzualizare care funcționează arată că camera funcționează, dar nu că fluxul UDP ajunge la laptopul dumneavoastră.

Dacă **Jurnale de acțiuni** de pe pagina Cameră spune că o cameră *does not support* o rezoluție, alegeți altă valoare la **Rezoluție**. UAVcast-Pro revine la cea mai mare dimensiune acceptată și înregistrează în jurnal ce a folosit.

## Verificarea 2: verificați destinația din stația la sol

UAVcast-Pro trimite video doar către destinațiile la care video-ul este activat. Comutatoarele pentru telemetrie și video sunt separate, iar **ambele sunt oprite pe o destinație nouă**.

1. Mergeți la **Stații la sol** și găsiți cardul calculatorului pe care rulează stația dumneavoastră la sol.
2. Asigurați-vă că **Activează punctul final** și **Activează video-ul** sunt amândouă pornite.
3. Verificați **IP sau gazdă de destinație**. Trebuie să fie adresa IPv4 a calculatorului cu stația la sol, așa cum o vede drona. Nu se acceptă nume de gazdă.
4. Verificați că **Port video** este `5600`, sau portul pe care îl ascultă stația dumneavoastră la sol.
5. Câmpurile se salvează când ieșiți din ele sau apăsați Enter. O bifă verde confirmă salvarea.

![Port video 5600 și comutatorul Activează video-ul pornit](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--video-enabled.webp)

*Stații la sol: o destinație cu Activează video-ul pornit și Port video 5600.*

> **Zburați prin 4G? Folosiți IP-ul VPN**
>
> Prin legătura mobilă drona nu poate ajunge la adresa locală a laptopului (precum `192.168.1.20`). Folosiți adresa pe care laptopul o are în VPN (VPN-ul Fleet Manager, Tailscale sau ZeroTier). Pe Windows, rulați `ipconfig` și căutați adaptorul Tailscale sau ZeroTier.

Folosiți Fleet Manager? Destinațiile se creează automat când adăugați o legătură de flux, iar fiecare dronă suplimentară de pe aceeași stație la sol primește propriile porturi. Verificați portul video afișat la legătură, nu 5600. Vezi [Legăturile de flux](https://docs.uavmatrix.com/ro/fleet-manager/network/stream-bindings/).

## Verificarea 3: permiteți UDP 5600 prin firewall

Video-ul ajunge ca trafic UDP de intrare. Pe Windows acesta este blocat implicit, chiar dacă telemetria trece, deoarece stația la sol a cerut o excepție.

**Windows**

Deschideți **PowerShell ca administrator** și rulați:

```powershell
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600 -Action Allow
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
```

Adaptoarele ZeroTier și Tailscale sunt adesea clasate ca rețea *Public*. O regulă creată așa se aplică tuturor profilurilor.

**Linux**

```bash
sudo ufw allow 5600/udp comment 'UAV Video'
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
```

**macOS**

Firewall-ul macOS permite UDP de intrare pentru aplicațiile pe care le aprobați. Dacă ați apăsat *Refuză* când QGroundControl a pornit prima dată, permiteți-l din nou în **Setări sistem → Rețea → Firewall → Opțiuni**.

## Verificarea 4: configurați video-ul în stația la sol

**QGroundControl**

1. Apăsați iconița **Q**, apoi **Application Settings**.
2. Deschideți setările video (**Video**, sau **General → Video** în versiunile mai vechi).
3. Setați **Source** la **UDP h.264 Video Stream** și verificați că adresa UDP folosește portul `5600` (**UDP URL** `0.0.0.0:5600` în versiunile actuale, **UDP Port** `5600` în cele mai vechi).
4. Reveniți la vederea Fly. Fereastra video ar trebui să arate o imagine în câteva secunde.

**Mission Planner**

Mission Planner afișează video în HUD. Dacă rămâne negru, setați sursa manual:

1. Faceți clic dreapta pe HUD și alegeți **Video → Set GStreamer Source**.
2. Lipiți acest pipeline și confirmați:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

## Verificarea 5: testați fluxul fără stația la sol

Aceasta scoate software-ul stației la sol din ecuație. Dacă se deschide o fereastră cu video, drona, rețeaua și firewall-ul sunt în regulă, iar problema este în setările stației la sol.

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Windows: alegeți instalarea Complete**
>
> Când instalați GStreamer (runtime MSVC 64-bit), alegeți **Complete**. Instalarea Typical lasă afară decodorul H.264, iar comanda eșuează cu `no element "avdec_h264"`.

Închideți testul înainte să deschideți din nou stația la sol: doar un program poate asculta pe portul 5600 în același timp. Instrucțiunile pas cu pas pentru receptor: [Mission Planner](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/qgroundcontrol/) și GStreamer pe [Windows](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/gstreamer-linux/) sau [macOS](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/gstreamer-macos/).

> **Video acum, dar sacadat prin 4G?**
>
> Vezi [Video sacadat, întârziat sau gri pe 4G](https://docs.uavmatrix.com/ro/troubleshooting/choppy-or-delayed-video/).

## Încă fără video?

[Descărcați jurnalele](https://docs.uavmatrix.com/ro/troubleshooting/collect-logs/) cu **Server cameră** selectat în lista de jurnale și trimiteți-le la **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, împreună cu versiunea UAVcast-Pro, modelul camerei și stația la sol pe care o folosiți.

Vezi și: [Setări cameră](https://docs.uavmatrix.com/ro/uavcast-pro/camera/) · [Stații la sol](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/)

Source: https://docs.uavmatrix.com/ro/troubleshooting/no-video-in-gcs/
