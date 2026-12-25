# QGroundControl

> Primiți telemetria UAVcast-Pro și video-ul H.264 live în QGroundControl pe Windows, macOS sau Linux: conectare automată UDP 14550, sursa video UDP h.264 pe portul 5600, modul de latență mică și remedieri.

QGroundControl ascultă MAVLink pe portul UDP 14550 implicit, deci o dronă UAVcast-Pro apare imediat ce sosește telemetria. Pentru video, setați o dată sursa video pe **UDP h.264 Video Stream**, pe portul 5600. QGroundControl are GStreamer integrat, deci nu trebuie instalat nimic altceva. Funcționează la fel pe Windows, macOS și Linux; pentru tablete vedeți [Android](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/android/).

## Înainte de a începe

- Pe dronă, o destinație pe pagina [Stații la sol](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/) cu adresa IP a acestui calculator (adresa VPN prin 4G), cu **Activează telemetria** pornit și, pentru video, **Activează video-ul** pornit.
- Camera transmite în **Cameră → Setările camerei**.
- QGroundControl de pe [qgroundcontrol.com](https://qgroundcontrol.com/).

## Telemetria

Porniți QGroundControl. În câteva secunde de la primul pachet apare vehiculul, iar bara de instrumente arată modul de zbor și bateria.

![Vizualizarea Fly din QGroundControl conectată la un vehicul ArduPilot: bara de instrumente cu Not Ready și Stabilize, o misiune cu cinci puncte de traseu pe hartă și No GPS Lock for Vehicle, iar fereastra video din colțul din stânga jos afișează WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Telemetria funcționează: bara de instrumente arată starea vehiculului și modul de zbor (Not Ready, Stabilize). Este o configurare de banc fără GPS, de aceea apare No GPS Lock for Vehicle. Fereastra video (stânga jos) afișează WAITING FOR VIDEO până când configurați video-ul mai jos.*

Nu apare nimic? Verificați că este activată conectarea automată UDP: iconița **Q** → **Application Settings**, apoi **AutoConnect to the following devices** → bifați **UDP** (implicit). În funcție de versiunea QGroundControl, lista AutoConnect este pe pagina **Comm Links** sau pe pagina **General**. Dacă ați setat pe dronă un **Port de telemetrie** diferit de 14550, adăugați în schimb o legătură: **Application Settings** → **Comm Links** → **Add**, alegeți **UDP**, portul ales, apoi **Connect**.

## Video

1. Faceți clic pe iconița **Q** (sus, în stânga) → **Application Settings**.
2. Deschideți pagina **Video**. În versiunile mai vechi, video-ul este o secțiune **Video** de pe pagina **General**.
3. Setați **Source** pe **UDP h.264 Video Stream**.
4. Verificați adresa UDP. Valoarea implicită `0.0.0.0:5600` ascultă pe portul 5600, care corespunde **Port video** implicit de pe dronă. Dacă ați schimbat **Port video** pe dronă, folosiți acel port aici. Versiunile actuale numesc câmpul **UDP URL**; cele mai vechi afișează un număr de **UDP Port**.
5. Reveniți la vizualizarea **Fly**. Video-ul apare în fereastra mică din colț. Faceți clic pe ea ca să schimbați între video și hartă.

*Ilustrație QGroundControl Application Settings: pagina Video, cu Source setat pe UDP h.264 Video Stream, adresa UDP 0.0.0.0:5600 și Low Latency Mode.*

*Ilustrație QGroundControl, simplificat. (1) Iconița Q → Application Settings, (2) Video, (3) Source UDP h.264 Video Stream, (4) UDP URL cu portul 5600.*

### Modul de latență mică

În aceleași setări video, activați **Low Latency Mode**. QGroundControl elimină atunci cadrele târzii în loc să le bufferizeze, ceea ce reduce vizibil întârzierea pe o legătură bună. Pe o legătură 4G slabă poate face imaginea să se blocheze; dezactivați-l din nou dacă se întâmplă asta.

## Firewall

- **Windows**: permiteți QGroundControl pe rețelele **Private** și **Public** când Windows întreabă. Adaptoarele VPN (ZeroTier, Tailscale) sunt adesea încadrate ca Public. Ca să deschideți porturile manual, vedeți [Mission Planner: firewall-ul Windows](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/mission-planner/#allow-mission-planner-through-the-windows-firewall); se aplică aceleași reguli.
- **macOS**: permiteți conexiunile de intrare pentru QGroundControl când macOS le cere.
- **Linux**: dacă `ufw` este activ, rulați `sudo ufw allow 14550/udp` și `sudo ufw allow 5600:5602/udp`.

## A doua cameră și sunetul

QGroundControl redă un singur flux video. Cu [fluxul dublu](https://docs.uavmatrix.com/ro/uavcast-pro/camera/multi-camera/) pornit, camera 2 merge pe portul 5601: schimbați portul UDP în `5601` ca să o urmăriți sau deschideți camera 2 într-o fereastră GStreamer ([Windows](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/gstreamer-linux/), [macOS](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/gstreamer-macos/)) lângă QGroundControl.

QGroundControl ignoră sunetul. Redați-l cu GStreamer pe portul video + 2 (`5602`).

## Probleme frecvente

| Simptom | Cauză și remediere |
| --- | --- |
| *Waiting For Vehicle Connection* | Nicio telemetrie nu ajunge la acest calculator. Verificați IP-ul destinației (IP-ul VPN prin 4G), **Activează telemetria** și firewall-ul. |
| Telemetria funcționează, fereastra video spune că nu există video | **Activează video-ul** este oprit, camera nu rulează, sursa nu este **UDP h.264 Video Stream** sau UDP 5600 este blocat. |
| Video-ul apare, apoi îngheață prin 4G | Pierdere de pachete. Reduceți rata de biți de pe dronă, setați **Rata de recuperare a fluxului** la 15–30 de cadre și dezactivați **Low Latency Mode**. |
| Vehiculul apare de două ori | Două destinații indică acest calculator sau o a doua legătură dublează conectarea automată. Eliminați una. |
| Video-ul se oprește când porniți un test GStreamer | Doar un program poate asculta pe un port UDP. Închideți unul dintre ele. |

Mai multe verificări: [Niciun video în QGroundControl sau Mission Planner](https://docs.uavmatrix.com/ro/troubleshooting/no-video-in-gcs/).

Source: https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/qgroundcontrol/
