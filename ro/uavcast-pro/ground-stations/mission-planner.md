# Mission Planner

> Conectați Mission Planner la o dronă UAVcast-Pro: MAVLink prin UDP 14550, video H.264 live în HUD cu sursa GStreamer exactă, firewall-ul Windows, a doua cameră și erorile frecvente.

Mission Planner primește telemetria UAVcast-Pro pe portul UDP 14550 și afișează video-ul live în HUD printr-o sursă GStreamer pe portul 5600. Telemetria necesită un singur clic; video-ul necesită lipirea unui pipeline o singură dată, pe care Mission Planner îl reține.

## Înainte de a începe

- Pe dronă, o destinație pe pagina [Stații la sol](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/) cu adresa IP a acestui PC (adresa VPN prin 4G), cu **Activează telemetria** pornit și, pentru video, **Activează video-ul** pornit.
- Camera transmite în **Cameră → Setările camerei**.
- Un Mission Planner actual pe Windows. Aflați IP-ul acestui PC cu `ipconfig` într-o linie de comandă.

## Conectarea telemetriei

1. În colțul din dreapta sus al Mission Planner, alegeți **UDP** din lista derulantă a conexiunilor. Rata de baud este ignorată.
2. Selectați **Connect**.
3. Când vi se cere portul de ascultare, lăsați `14550` (sau **Port de telemetrie** pe care l-ați setat pe dronă) și selectați **OK**.
4. Mission Planner descarcă parametrii, iar drona apare pe hartă.

![Vizualizarea Flight Data din Mission Planner conectată prin UDP: caseta din dreapta sus arată UDP și legătura UDP14550-1-QUADRO, iar butonul afișează DISCONNECT; HUD-ul arată DISARMED, Unhealthy AHRS și GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Conectat. Caseta din dreapta sus arată UDP și legătura UDP14550-1-QUADRO, iar butonul acum afișează DISCONNECT. Este o configurare de banc fără GPS, de aceea HUD-ul arată DISARMED, Unhealthy AHRS și GPS: No Fix.*

## Afișarea video-ului în HUD

1. Faceți clic dreapta pe HUD (orizontul artificial) și alegeți **Video → Set GStreamer Source**.

2. Lipiți acest pipeline și selectați **OK**:

   ```text
   udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
   ```

3. Video-ul înlocuiește fundalul HUD-ului în câteva secunde. Datele de zbor rămân deasupra lui.

*Ilustrație Mission Planner: meniul clic dreapta pe HUD, cu Video evidențiat și elementul de submeniu Set GStreamer Source.*

*Ilustrație Mission Planner, simplificat. (1) Faceți clic dreapta pe HUD, (2) Video, (3) Set GStreamer Source, apoi lipiți pipeline-ul.*

Mission Planner folosește propria copie de GStreamer pentru HUD, deci pentru asta nu aveți nevoie de instalarea separată din [GStreamer pe Windows](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/gstreamer-windows/). Dacă Mission Planner vă propune să descărcați GStreamer, acceptați.

Păstrați exact sfârșitul pipeline-ului, cum este arătat: Mission Planner are nevoie de `video/x-raw,format=BGRA ! appsink name=outsink` ca să deseneze imaginea. Schimbați doar portul.

### Latență mai mică

`rtpjitterbuffer` netezește pachetele care sosesc târziu, cu prețul a aproximativ 200 ms de întârziere. Pe o legătură bună o puteți reduce:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink sync=false
```

Pe o legătură 4G slabă, păstrați buffer-ul de jitter implicit; imaginea se întrerupe mai puțin.

## Permiteți Mission Planner prin firewall-ul Windows

Windows întreabă prima dată când Mission Planner ascultă pe rețea. Permiteți-l pe rețelele **Private** și **Public**. Un adaptor ZeroTier sau Tailscale este adesea încadrat ca **Public**, deci bifarea doar a Private blochează VPN-ul.

Dacă ați închis solicitarea, deschideți porturile într-un PowerShell de administrator:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAVcast-Pro video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## A doua cameră (flux dublu)

Cu [fluxul dublu](https://docs.uavmatrix.com/ro/uavcast-pro/camera/multi-camera/) pornit, camera 2 merge pe **Port video (Camera 2)**, implicit `5601`. HUD-ul Mission Planner arată o singură sursă. Fie comutați sursa HUD pe portul 5601 când aveți nevoie de camera 2, fie urmăriți camera 2 într-o fereastră GStreamer separată: vedeți [GStreamer pe Windows](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/gstreamer-windows/).

Sunetul (Port video + 2) este ignorat de Mission Planner. Redați-l cu GStreamer.

## Probleme frecvente

| Simptom | Cauză și remediere |
| --- | --- |
| Se conectează pe Wi-Fi, nimic prin 4G | Destinația folosește IP-ul din LAN. Folosiți IP-ul VPN al acestui PC. |
| *No heartbeat packets received* | Drona nu trimite către acest PC: IP greșit, **Activează telemetria** oprit sau firewall-ul blochează UDP 14550. |
| Telemetria funcționează, HUD-ul rămâne negru | **Activează video-ul** este oprit pentru această destinație, camera nu rulează sau UDP 5600 este blocat. Testați cu [GStreamer pe Windows](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/gstreamer-windows/). |
| Video-ul îngheață sau apare pătat în gri | Pierdere de pachete. Reduceți rata de biți de pe dronă și setați **Rata de recuperare a fluxului** la 15–30 de cadre. |
| Video-ul se oprește când se deschide alt program | Doar un program poate asculta pe un port UDP. Închideți fereastra GStreamer sau QGroundControl care folosește și ea portul 5600. |

Mai multe verificări: [Niciun video în QGroundControl sau Mission Planner](https://docs.uavmatrix.com/ro/troubleshooting/no-video-in-gcs/) și [Nicio telemetrie în stația la sol](https://docs.uavmatrix.com/ro/troubleshooting/no-telemetry-in-gcs/).

Source: https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/mission-planner/
