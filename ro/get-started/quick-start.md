# Pornire rapidă

> Conectați un controler de zbor MAVLink la UAVcast-Pro și obțineți telemetrie și video live în Mission Planner sau QGroundControl, întâi pe rețeaua locală, apoi prin 4G/LTE.

Acest ghid duce o dronă cu UAVcast-Pro instalat până la telemetrie și video live în Mission Planner sau QGroundControl. Mai întâi lucrați pe rețeaua locală, unde sunt mai puține lucruri care pot merge prost, apoi treceți pe 4G/LTE. Partea locală durează aproximativ 10 minute.

## Înainte de a începe

- UAVcast-Pro instalat și dispozitivul repornit. Vezi [Instalare](https://docs.uavmatrix.com/ro/get-started/installation/).
- Cheia de licență. Vezi [Licență și activare](https://docs.uavmatrix.com/ro/get-started/license-activation/).
- Controlerul de zbor conectat la calculatorul companion prin USB sau printr-un port TELEM, și alimentat.
- O cameră conectată (opțional).
- Un laptop cu Mission Planner sau QGroundControl, pe **aceeași rețea** cu drona. Notați adresa IP a laptopului (`ipconfig` pe Windows, `ip a` pe Linux, **System Settings → Network** pe macOS).

## 1. Activați licența

> Aveți nevoie de o licență UAVcast-Pro ca să activați drona. Cumpărați una din magazinul UAVmatrix.
>
> [Cumpărați UAVcast-Pro](https://uavmatrix.com/ro/checkout) · [Vedeți planurile și prețurile](https://uavmatrix.com/ro/products)

1. Deschideți `http://<drone-ip>` într-un browser. Ajungeți la **Aplicație**.
2. Lipiți cheia în **Introdu cheia de licență** și selectați **Validează**.

Bara laterală se deblochează. Acum mergeți la **Utilizatori**, selectați **Adaugă utilizator** și creați un cont de administrator, ca interfața web să nu fie deschisă oricui din rețea.

## 2. Conectați controlerul de zbor

1. Mergeți la **Controler de zbor → Conexiune**.
2. La **Tip legătură**, alegeți **USB** sau **UART / Serial**, potrivit cablajului.
3. Lăsați **Port** și **Rată baud** pe **Automat**.
4. Dacă panoul de stare afișează **Legătura s-a oprit**, selectați **Conectează**.
5. Așteptați până când starea se schimbă în **Conectat**. **Informații MAVLink** se completează cu tipul vehiculului, modul de zbor, GPS-ul și bateria, iar bara de sus afișează **FC conectat**.

![Pagina Conexiune a controlerului de zbor, cu conexiunea USB activă, verificarea conexiunii cu patru pași reușiți și MAVLink Inspector](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Controler de zbor → Conexiune cu o legătură USB funcțională.*

Blocat la **Se așteaptă dispozitivul**, **Se detectează rata de baud** sau **Fără heartbeat**? Selectați **Detectare automată** și citiți panoul **Verificarea conexiunii**: el arată primul lucru care nu este în regulă. Mai multe în [Controler de zbor](https://docs.uavmatrix.com/ro/uavcast-pro/flight-controller/).

## 3. Trimiteți telemetria și video-ul pe laptop

1. Mergeți la **Stații la sol**. Există deja un card de destinație gol.
2. Introduceți un **Nume**, de exemplu `Laptop`.
3. La **IP sau gazdă de destinație**, introduceți adresa IPv4 a laptopului, de exemplu `192.168.1.20`, și apăsați Enter. O bifă verde înseamnă că a fost salvată.
4. Lăsați **Port de telemetrie** pe `14550` și **Port video** pe `5600`.
5. Porniți comutatorul **Activează telemetria**.
6. Porniți comutatorul **Activează video-ul** dacă aveți o cameră.

Câmpurile se salvează când părăsiți câmpul respectiv. Nu există un buton de salvare.

## 4. Porniți camera

Treceți peste acest pas dacă nu aveți cameră.

1. Mergeți la **Cameră → Setările camerei**.
2. Setați **Activezi camera?** la **Da**.
3. Faceți clic pe slotul **CAM 1** și alegeți camera, de exemplu *Raspberry Pi Camera - imx708 (CSI)* sau webcamera USB.
4. Sub **Setările camerei**, alegeți o **Rezoluție**. Începeți cu `1280x720` sau cu cea mai apropiată dimensiune pe care o oferă camera.
5. Lăsați **Alege FPS** pe **Auto** și **Rata de biți** pe `0` (auto).
6. Sub **Setări flux**, bifați **Activezi previzualizarea în direct?** și selectați **Pornește**. **Previzualizare în direct** arată imaginea.

## 5. Deschideți stația la sol

**QGroundControl**

QGroundControl ascultă implicit pe UDP 14550, deci drona apare singură în câteva secunde.

Pentru video: faceți clic pe pictograma **Q** → **Application Settings** → **Video** (în versiunile mai vechi, secțiunea **Video** din **General**). Setați **Source** pe **UDP h.264 Video Stream** și păstrați portul UDP implicit `5600`. Video-ul apare în vizualizarea Fly.

**Mission Planner**

În colțul din dreapta sus alegeți **UDP**, selectați **Connect** și acceptați portul `14550`.

![Vizualizarea Flight Data din Mission Planner conectată prin UDP: caseta de conexiune din dreapta sus arată UDP, legătura UDP14550-1-QUADRO și butonul DISCONNECT; HUD-ul arată DISARMED, Unhealthy AHRS și GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Mission Planner conectat prin UDP 14550: caseta de conexiune (dreapta sus) arată legătura și DISCONNECT. Montaj de test fără GPS, de aceea HUD-ul arată Unhealthy AHRS și GPS: No Fix.*

Pentru video: faceți clic dreapta pe HUD → **Video** → **Set GStreamer Source** și lipiți:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Ghiduri complete, cu capturi de ecran și soluții: [Mission Planner](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/qgroundcontrol/), [Android](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/android/), și GStreamer pe [Windows](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/gstreamer-linux/) sau [macOS](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/gstreamer-macos/).

> **Firewall-ul Windows**
>
> Windows blochează UDP-ul de intrare, dacă aplicația nu a cerut o excepție. Dacă telemetria sau video-ul nu ajung, permiteți Mission Planner sau QGroundControl prin firewall pentru rețelele **private și publice**, sau deschideți UDP 14550 și 5600.

Acum aveți telemetrie și video pe rețeaua locală. Pe panoul de control, rândul **Stație de sol** arată *Se trimite · … pachete/s*.

## 6. Zburați prin 4G/LTE

Pe o rețea mobilă, drona nu are o adresă la care laptopul să ajungă, așa că amândouă intră în același VPN. VPN-ul Fleet Manager este inclus în licența dvs.

1. Conectați modemul. La **Modem**, setați **Tip modem** pe **HiLink** sau **Tradițional (PPP)**. Lăsați **Access Point Name (opțional)** gol: UAVcast-Pro găsește APN-ul. Vezi [Modem mobil](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/cellular-modem/).
2. Autentificați-vă în [Fleet Manager](https://fleet-manager.uavmatrix.com/), deschideți **Rețea** și selectați **Activează rețeaua VPN** dacă nu este activată încă.
3. Asociați drona: în UAVcast-Pro, mergeți la **Administrare → Gestionarea flotei → Conectare la Fleet Manager**, apoi introduceți codul în Fleet Manager, la **Flotă → Asociază dispozitiv**. Lăsați bifat **Activează VPN pentru această dronă**.
4. Puneți laptopul pe VPN: instalați Tailscale și rulați **Comandă de conectare GCS** din pagina **Rețea** a Fleet Manager, apoi marcați laptopul ca **Stație de control la sol (GCS)**.
5. În **Rețea → Atribuiri de fluxuri**, adăugați o atribuire de la dronă la laptop. Fleet Manager trimite destinația către dronă, iar coloana **Porturi** arată pe ce porturi să ascultați.
6. La **Rețele**, selectați **Prioritate modem (mod exterior)**, ca traficul să treacă prin modem când Wi-Fi-ul cade.

Ghid complet: [Zborul dincolo de raza vizuală prin 4G](https://docs.uavmatrix.com/ro/guides/bvlos-4g/). Aveți deja propria rețea Tailscale sau ZeroTier? Alăturați drona și laptopul la ea și folosiți adresa VPN a laptopului ca destinație: vezi [VPN](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/vpn/).

> **Setați un failsafe GCS înainte de zborul prin LTE**
>
> Legăturile mobile se pot întrerupe. Asigurați-vă că din controlerul de zbor este configurat un failsafe GCS (`FS_GCS_ENABLE` pe ArduPilot, `NAV_DLL_ACT` pe PX4). Bara de sus afișează **Failsafe GCS activat** sau **Failsafe GCS dezactivat**.

## Pașii următori

- [Două camere, comutare RC și dual stream](https://docs.uavmatrix.com/ro/uavcast-pro/camera/multi-camera/)
- [Înregistrați fiecare zbor pe dronă](https://docs.uavmatrix.com/ro/uavcast-pro/camera/recordings/)
- [Corecții RTK prin 4G cu NTRIP](https://docs.uavmatrix.com/ro/uavcast-pro/flight-controller/ntrip-rtk/)
- [Asociați drona cu Fleet Manager](https://docs.uavmatrix.com/ro/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/ro/get-started/quick-start/
