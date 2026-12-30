# Camere de rețea (IP)

> Adăugați în UAVcast-Pro o cameră IP RTSP sau un gimbal ca SIYI, ViewPro, Hikvision, Dahua sau Axis și trimiteți video-ul H.264 sau H.265 către stațiile la sol, fără recodificare.

O cameră de rețea este o cameră IP sau un gimbal care trimite video-ul prin Ethernet, cu RTSP: gimbaluri SIYI și ViewPro, camere termice și camere de supraveghere de la Hikvision, Dahua, Axis și alții. UAVcast-Pro preia acest video și îl trimite ca orice altă cameră: către lista de stații la sol, prin legătura directă, către previzualizarea în direct și către înregistrator. Funcționează singură, cu [comutare pe canal RC și flux dublu](https://docs.uavmatrix.com/ro/uavcast-pro/camera/multi-camera/), și lângă o cameră USB sau CSI.

Video-ul H.264 și H.265 este trimis mai departe așa cum este. Drona nu îl decodează și nu îl codifică, deci adaugă aproape nicio întârziere și aproape nicio încărcare a procesorului.

Camerele de rețea necesită o versiune UAVcast-Pro v6.6.7 sau mai nouă.

## Conectarea camerei

Conectați-o la portul Ethernet al dronei sau la un switch la care este conectată și drona. Drona și ea trebuie să aibă adrese IP din același domeniu de adrese (subrețea). O cameră care are o adresă IP fixă, cum este un gimbal SIYI pe `192.168.144.25`, cere ca portul Ethernet al dronei să fie setat pe o adresă din acel domeniu, de exemplu `192.168.144.20`.

Pe o placă cu NetworkManager (Raspberry Pi OS și majoritatea celorlalte sisteme), setați-l o singură dată prin SSH:

```bash
nmcli -t -f NAME,DEVICE connection show
sudo nmcli connection modify "Wired connection 1" ipv4.method manual ipv4.addresses 192.168.144.20/24 ipv4.gateway ""
sudo nmcli connection up "Wired connection 1"
```

Prima comandă listează numele conexiunilor. În celelalte două folosiți numele care corespunde lui `eth0` sau `end0`.

> **Doar pentru un port Ethernet folosit de cameră**
>
> Aceste comenzi dau portului Ethernet o adresă fixă, fără gateway. Dacă ajungeți azi la dronă sau la internet prin acel port, pierdeți conexiunea. Cu un modem 4G sau Wi-Fi pentru internet, nu se schimbă nimic altceva.

Verificați că drona ajunge la cameră cu `ping 192.168.144.25`.

## Adăugarea camerei

1. Mergeți la **Cameră → Setările camerei**.
2. Faceți clic pe slotul **CAM 1**, sau pe **Adaugă cameră** pentru a doua cameră, și alegeți **Cameră de rețea (RTSP)…**.
3. În **Modelul camerei**, alegeți modelul dvs. de cameră. Atunci se completează **Adresa camerei**. Pentru o cameră IP, înlocuiți `CAMERA-IP` cu adresa IP a camerei. Dacă modelul nu este în listă, introduceți adresa RTSP din manualul ei.
4. Dacă e nevoie de autentificare, introduceți **Nume de utilizator** și **Parolă**.
5. Selectați **Testează conexiunea**. După câteva secunde vedeți **Camera răspunde** cu formatul, dimensiunea și rata de cadre, sau ce nu merge și ce trebuie verificat.
6. Selectați **Adaugă camera**.

![Fereastra camerei de rețea cu adresa camerei, numele de utilizator, o parolă salvată și un test de conexiune reușit care arată H.264, 1280×720 și 30 fps](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-dialog.webp)

*Un test reușit arată ce trimite această cameră. Video-ul H.264 al acestei camere este trimis mai departe așa cum este.*

Fluxul pornește singur. Fiecare cameră de rețea are rândul ei sub sloturile camerei, cu adresa, starea și ce trimite. **Editează** deschide din nou setările.

![Două camere de rețea, Gimbal și Thermal, ambele În direct, cu adresa, formatul, dimensiunea și rata de cadre](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-status.webp)

*Două camere de rețea în flux dublu. Punctul verde și În direct arată că o cameră trimite.*

### Adresele camerelor

**Modelul camerei** cunoaște aceste adrese. Multe camere au un flux principal la dimensiune completă și un flux secundar mai mic. Prin 4G, fluxul secundar este adesea alegerea mai bună.

| Cameră | Adresă |
| --- | --- |
| SIYI A8 mini, ZR10 și altele | `rtsp://192.168.144.25:8554/main.264` |
| SIYI ZT6 | `rtsp://192.168.144.25:8554/video1` (termică), `/video2` (de zi) |
| ViewPro (seria T) | `rtsp://192.168.2.119:554` |
| ViewPro Z10N | `rtsp://192.168.1.160:554` |
| ViewPro Z5S, Z40K | `rtsp://192.168.1.100/stream0` |
| ViewPro Z-Fusion Pro | `rtsp://192.168.1.100:554/majorAV` |
| Hikvision | `rtsp://CAMERA-IP:554/Streaming/channels/101` (flux secundar: `102`) |
| Dahua, Amcrest | `rtsp://CAMERA-IP:554/cam/realmonitor?channel=1&subtype=0` (flux secundar: `subtype=1`) |
| Axis | `rtsp://CAMERA-IP:554/axis-media/media.amp` |
| Reolink | `rtsp://CAMERA-IP:554/Preview_01_main` (flux secundar: `Preview_01_sub`) |
| Uniview | `rtsp://CAMERA-IP:554/media/video1` |
| TP-Link Tapo | `rtsp://CAMERA-IP:554/stream1` |
| Bosch | `rtsp://CAMERA-IP:554/?inst=1` |
| Vivotek | `rtsp://CAMERA-IP:554/live.sdp` |
| Foscam | `rtsp://CAMERA-IP:554/videoMain` |

Acestea sunt adresele implicite ale producătorilor. O cameră cu setări schimbate sau cu alt firmware poate folosi alta: o arată manualul camerei sau pagina ei de setări.

## Trimitere mai departe sau recodificare

La **Video** alegeți ce face drona cu video-ul camerei:

| Alegere | Ce se întâmplă | Folosiți-o când |
| --- | --- | --- |
| **Trimite mai departe așa cum este** (implicit) | Video-ul ajunge la stațiile la sol exact cum îl trimite ea. Cea mai mică întârziere și aproape nicio încărcare a procesorului. | Aproape întotdeauna. Setați dimensiunea, rata de cadre și rata de biți în cameră. |
| **Codifică din nou pe dronă** | Drona decodează video-ul și îl codifică din nou în H.264, cu **Rezoluție**, **Rata de cadre** și **Rata de biți** alese pe pagina Cameră. Puteți și să răsturnați sau să rotiți imaginea. Folosește procesorul și adaugă puțină întârziere. | Rata de biți a camerei este prea mare pentru legătura dvs. și nu o puteți scădea în cameră, sau stația la sol nu poate reda H.265. |

Cât timp o cameră este trimisă mai departe așa cum este, setările pentru **Rezoluție**, **Rata de cadre**, **Rata de biți**, răsturnare și rotire sunt ascunse pe pagina Cameră, pentru că drona nu schimbă imaginea. Revin când se alege **Codifică din nou pe dronă**.

Video-ul se recodifică întotdeauna în două cazuri:

- Camera trimite MJPEG. Drona îl codifică atunci în H.264. Dacă o cameră poate trimite H.264 sau H.265, alegeți acela în cameră, ca să economisiți procesorul.
- Două camere cu [comutare pe canal RC](https://docs.uavmatrix.com/ro/uavcast-pro/camera/multi-camera/). Comutarea are nevoie de o imagine comună. În flux dublu, fiecare cameră se trimite mai departe așa cum este.

### Camere H.265

H.265 se trimite mai departe ca H.265, deci receptorul trebuie să se aștepte la el:

- **MavCraft GCS** redă H.264 și H.265 pe același port. Nu trebuie schimbat nimic.
- **QGroundControl**: setați **Source** pe **UDP h.265 Video Stream** în loc de **UDP h.264 Video Stream**. Vezi [QGroundControl](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/qgroundcontrol/).
- **Mission Planner**: faceți clic dreapta pe HUD, alegeți **Video → Set GStreamer Source** și lipiți acest pipeline. Vezi [Mission Planner](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/mission-planner/).

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H265, payload=96" ! rtpjitterbuffer ! rtph265depay ! avdec_h265 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Unele browsere nu pot reda H.265. Previzualizarea în direct rămâne neagră, iar pagina Cameră o spune. Stațiile la sol primesc totuși video-ul. Înregistrările unei camere H.265 sunt fișiere H.265: deschideți-le în VLC dacă browserul nu le poate reda.

## Alte setări

| Setare | Implicit | Valori | Observații |
| --- | --- | --- | --- |
| **Nume** | Gol | Text liber | Apare pe slotul camerei și în previzualizare, de exemplu *Gimbal*. |
| **Conexiune** | **Automată (UDP, apoi TCP)** | Automată, **UDP (cea mai mică întârziere)**, **TCP (fără pachete pierdute)** | Cum primește drona video-ul de la cameră. Alegeți TCP când imaginea se rupe între cameră și dronă. |
| **Buffer** | **Niciunul (cea mai mică întârziere)** | Niciunul, 100 ms, 300 ms, 1000 ms | Netezește o cameră care se blochează. Adaugă la fel de multă întârziere. |

## Când o cameră nu răspunde

Drona așteaptă o cameră de rețea în loc să se oprească. La pornire, pornește fluxul de îndată ce o cameră răspunde, iar dacă o cameră cade în zbor, se reconectează singură. În flux dublu și cu comutare pe canal RC, cealaltă cameră continuă să transmită între timp. Rândul camerei arată motivul:

| Mesaj | Ce să verificați |
| --- | --- |
| **Niciun răspuns de la** adresa camerei | Cablul, alimentarea camerei și dacă drona are o adresă din același domeniu de adrese cu ea. Vezi [Conectarea camerei](https://docs.uavmatrix.com/ro/uavcast-pro/camera/network-camera/#connect-the-camera). |
| **Camera a refuzat autentificarea** | Numele de utilizator și parola. |
| **Camera răspunde, dar nu are video la această adresă** | Partea din adresă de după adresa IP. Diferă de la un model de cameră la altul. |
| **Camera a răspuns, dar niciun video nu a sosit la timp** | Încercați din nou. Dacă se întâmplă iar, setați **Conexiune** pe TCP. |
| **Camera trimite un format video care nu poate fi folosit** | Setați-o pe H.264 sau H.265 din setările ei. |
| **Camera a încetat să trimită** | Cablul și alimentarea camerei. |

## Parola

Parola camerei este salvată doar pe dronă. Nu este trimisă niciodată înapoi în browser și nu este scrisă în jurnale, deci nu poate fi citită ulterior din interfața web. Ca s-o schimbați, deschideți **Editează** și introduceți una nouă. Un câmp gol păstrează parola salvată, iar **Șterge parola** o șterge.

## Limite

- Sunetul unei camere de rețea nu este trimis mai departe. Pentru sunet, adăugați un microfon pe dronă: vezi [Audio](https://docs.uavmatrix.com/ro/uavcast-pro/camera/audio/).
- Camerele nu sunt găsite automat. Introduceți adresa sau alegeți modelul camerei.
- Doar camere RTSP. Pentru o cameră care trimite altceva, folosiți un [pipeline personalizat](https://docs.uavmatrix.com/ro/uavcast-pro/camera/custom-pipeline/).

## Vezi și

- [Setări cameră](https://docs.uavmatrix.com/ro/uavcast-pro/camera/)
- [Două camere: comutare pe canal RC și flux dublu](https://docs.uavmatrix.com/ro/uavcast-pro/camera/multi-camera/)
- [Înregistrări și revizuirea zborului](https://docs.uavmatrix.com/ro/uavcast-pro/camera/recordings/)
- [Fără video în QGroundControl sau Mission Planner](https://docs.uavmatrix.com/ro/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/ro/uavcast-pro/camera/network-camera/
