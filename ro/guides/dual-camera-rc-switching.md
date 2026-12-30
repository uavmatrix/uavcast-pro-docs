# Două camere: comutare prin RC sau flux dublu

> Conectați două camere la UAVcast-Pro și comutați între ele din emițătorul RC, sau transmiteți ambele odată, cu flux dublu. Configurare, porturi și CPU.

UAVcast-Pro lucrează cu două camere, de exemplu o cameră frontală și o cameră orientată în jos sau cu zoom. Alegeți între două moduri:

|  | **Comutare** (implicit) | **Flux dublu** |
| --- | --- | --- |
| Ce primește stația la sol | Un flux video, care arată camera 1 sau camera 2 | Două fluxuri video în același timp |
| Cum alegeți | Insignele camerelor din interfața web sau un canal RC | Ambele sunt mereu în direct |
| Porturi | **Port video** | Camera 1 pe **Port video**, camera 2 pe **Port video (Camera 2)** (implicit: Port video + 1) |
| CPU și lățime de bandă | O singură codificare | Două codificări, cu aproximativ dublul uplink-ului |

## 1. Adăugarea celei de-a doua camere

1. Conectați ambele camere. Două camere CSI pe un Pi 5, o cameră CSI și una USB sau două camere USB, toate funcționează.
2. Deschideți **Cameră → Setări cameră**. Sloturile de camere arată **CAM 1** și **CAM 2**.
3. Faceți clic pe **Adaugă cameră** în al doilea slot și alegeți camera.
4. **Se vor folosi rezoluția și FPS-ul de la Camera 1** în modul de comutare. Dacă camera 2 acceptă rezoluția camerei 1, activați **Potrivește rezoluția Camerei 1**; altfel, camera 2 folosește propria rezoluție și este scalată ca să se potrivească.

Dacă o cameră lipsește din listă, vezi [Camera nu este detectată](https://docs.uavmatrix.com/ro/troubleshooting/camera-not-detected/).

## 2a. Comutarea camerelor din emițător

1. La **Comutare pe canal RC**, activați **Activează comutarea camerei pe canal RC**.
2. Alegeți un canal liber în **Canal RC**. Implicit este canalul 7.
3. Atribuiți un comutator cu două poziții de pe emițător acestui canal.
4. Treceți comutatorul și urmăriți **PWM curent**: sub 1500 µs se selectează camera 1, peste 1500 µs se selectează camera 2.

![Panoul de control al camerei, cu Activezi camera? pe Da, CAM 1 ocupat și un slot gol pentru Adaugă cameră](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Panoul de control al camerei cu o singură cameră. Panoul Comutare pe canal RC apare sub el doar după ce adăugați CAM 2, iar flux dublu este oprit.*

Cât timp comutarea RC este activată, insignele camerelor din interfața web nu schimbă camera. Dezactivați comutarea RC ca să alegeți din nou camerele manual.

## 2b. Transmiterea ambelor camere simultan

1. Activați **Flux dublu**. Insigna arată **Ambele în direct**.
2. Fiecare cameră are acum propria rezoluție, FPS și rată de biți, la **Setări pentru fiecare cameră**.
3. Deschideți **Stații la sol**. Fiecare destinație arată acum **Port video (Camera 2)**. Lăsați-l gol ca să folosiți **Port video** + 1 (5601), sau introduceți un port.
4. Pe stația la sol, primiți al doilea flux pe acest port, de exemplu cu o a doua sursă video în QGroundControl sau cu o fereastră GStreamer. Vezi [Stații la sol și video](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/#set-up-the-receiving-side) pentru QGroundControl, Mission Planner și GStreamer, pe fiecare sistem de operare.

> **Urmăriți CPU-ul**
>
> UAVcast-Pro codifică video prin software. Cu două fluxuri, urmăriți **Încărcarea sistemului**. Când apare **CPU-ul este aproape de limită**, reduceți rezoluția sau rata de biți a unui flux, ori opriți al doilea flux. Pentru flux dublu se recomandă un Raspberry Pi 4 sau 5.

**Harta de zbor** afișează câte o fereastră video pentru fiecare flux activ. Le puteți ascunde sub forma unor file, în partea de jos a hărții.

## Planificarea porturilor

Cu flux dublu activat, fiecare destinație folosește două porturi video, iar sunetul (dacă **Trimite sunetul către stațiile de sol** este activat) folosește portul video + 2. Dacă adăugați mai multe destinații pe același calculator, distanțați porturile lor video cu cel puțin trei, de exemplu 5600 și 5610.

## Înregistrarea ambelor camere

La **Cameră → Înregistrări → Setări**, **Înregistrează camera 2** funcționează doar când flux dublu este activat. Vezi [Înregistrarea zborurilor și revizuirea lor](https://docs.uavmatrix.com/ro/guides/recording-flight-review/).

Source: https://docs.uavmatrix.com/ro/guides/dual-camera-rc-switching/
