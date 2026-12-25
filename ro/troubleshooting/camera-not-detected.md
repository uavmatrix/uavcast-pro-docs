# Camera nu este detectată

> UAVcast-Pro afișează Nicio cameră disponibilă? Verificați cablul panglică CSI, rpicam-hello, suportul de cameră pe Ubuntu și v4l2-ctl pentru camerele USB.

**Cameră → Setări cameră** afișează **Nicio cameră disponibilă** în **Selectează camera**, camera pe care o doriți lipsește din listă sau **Jurnale de acțiuni** spune *No camera detected*.

| Ce vedeți | Cauza probabilă | Începeți la |
| --- | --- | --- |
| Lipsește o cameră CSI Raspberry Pi (cablu panglică) | Cablu, conector sau stiva camerei | [Verificarea 1](https://docs.uavmatrix.com/ro/troubleshooting/camera-not-detected/#check-1) |
| Cameră CSI pe Ubuntu | Ubuntu nu are implicit stiva de camere Raspberry Pi | [Verificarea 2](https://docs.uavmatrix.com/ro/troubleshooting/camera-not-detected/#check-2) |
| Lipsește o cameră USB | Nu este văzută de Linux sau nu este un dispozitiv de captură video | [Verificarea 3](https://docs.uavmatrix.com/ro/troubleshooting/camera-not-detected/#check-3) |
| Camera apare în listă, dar video-ul nu pornește | Rezoluție nesuportată sau alt program o folosește | [Verificarea 4](https://docs.uavmatrix.com/ro/troubleshooting/camera-not-detected/#check-4) |

## Verificarea 1: camera CSI de la Raspberry Pi

1. Opriți Pi-ul. Reconectați cablul panglică la ambele capete, cu contactele în sensul corect, și închideți clemele conectorului. Un Pi 5 și un Pi Zero 2 W au nevoie de cablul mai îngust, cu 22 de pini.

2. Porniți Pi-ul și rulați pe el:

   ```bash
   rpicam-hello --list-cameras
   ```

   Pe imaginile mai vechi de Raspberry Pi OS, comanda este `libcamera-hello --list-cameras`.

3. Dacă camera nu apare aici, Linux nu o vede. Încercați alt cablu sau altă cameră înainte de a schimba ceva în UAVcast-Pro.

4. Dacă apare, reporniți camera de pe pagina Cameră (**Repornește**, sau **Oprește** și apoi **Pornește**) și deschideți din nou **Selectează camera**. Fiecare cameră CSI apare ca o intrare separată, de exemplu *CSI Camera 0 - imx708 (libcamera)*.

> **Două camere CSI**
>
> Pentru două camere, driverul de cameră are nevoie de mai multă memorie. Din versiunea v6.2.2, instalatorul mărește automat memoria CMA din `config.txt` pentru configurațiile cu mai multe camere. Reporniți după instalare dacă ați adăugat a doua cameră mai târziu.

## Verificarea 2: camera CSI pe Ubuntu sau Debian

UAVcast-Pro folosește `rpicam-vid` pentru camerele CSI. Instalatorul instalează `rpicam-apps` (sau `rpicam-apps-core`) pe Raspberry Pi OS și Debian. Pe Ubuntu, stiva de camere Raspberry Pi nu este împachetată, iar jurnalul spune *CSI camera not available: Ubuntu requires building libcamera from source. USB cameras are supported.*

Folosiți Raspberry Pi OS pe 64 de biți dacă aveți nevoie de o cameră CSI, sau folosiți o cameră USB pe Ubuntu.

## Verificarea 3: cameră USB

1. Conectați camera direct la calculatorul companion, nu printr-un hub fără alimentare.

2. Rulați:

   ```bash
   v4l2-ctl --list-devices
   ```

3. Dacă lipsește camera, Linux nu o vede. Verificați `lsusb` și încercați alt port și alt cablu.

4. Dacă apare, reporniți camera cu **Repornește** de pe pagina Cameră și deschideți din nou **Selectează camera**.

Majoritatea webcamerelor UVC funcționează, de exemplu Logitech C920 și C615. Camerele care emit doar un format pe care encoderul nu îl poate prelua, sau dispozitivele care nu sunt de captură video (unele plăci de captură), nu apar în listă.

## Verificarea 4: camera apare, dar video-ul nu pornește

- Dacă jurnalul spune *Camera … does not support …x… - streaming at …x… instead*, alegeți în **Rezoluție** o valoare pe care o acceptă camera.
- Închideți orice alt program care folosește camera. Doar un program o poate deschide în același timp.
- Dacă **Activezi camera?** afișează *Permisiuni insuficiente*, actualizați la v6.5.2 sau mai nouă, unde problema este rezolvată.

## Încă nu este detectată?

[Descărcați jurnalele](https://docs.uavmatrix.com/ro/troubleshooting/collect-logs/) cu **Toate jurnalele** selectat, adăugați rezultatul comenzii `rpicam-hello --list-cameras` sau `v4l2-ctl --list-devices` și trimiteți totul la **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Vezi și: [Setări cameră](https://docs.uavmatrix.com/ro/uavcast-pro/camera/) · [Hardware suportat](https://docs.uavmatrix.com/ro/reference/supported-hardware/)

Source: https://docs.uavmatrix.com/ro/troubleshooting/camera-not-detected/
