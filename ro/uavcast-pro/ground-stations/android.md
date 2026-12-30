# Android și tablete

> Primiți telemetria UAVcast-Pro și video-ul live pe un telefon sau o tabletă Android cu QGroundControl, pe Wi-Fi sau prin 4G cu un VPN, plus varianta cu browserul pentru iPad.

QGroundControl pentru Android primește telemetria UAVcast-Pro pe UDP 14550 și video-ul pe UDP 5600, exact ca versiunea pentru desktop. Prin 4G, instalați pe tabletă aplicația Tailscale sau ZeroTier, ca drona să poată ajunge la ea.

## Configurarea QGroundControl pe Android

1. Instalați **QGroundControl** din [Google Play](https://play.google.com/store/apps/details?id=org.mavlink.qgroundcontrol).

2. Conectați tableta la rețeaua către care trimite drona:

   - **Același Wi-Fi**: găsiți IP-ul tabletei la **Setări → Wi-Fi → (rețeaua dvs.) → Avansate** sau similar.
   - **Prin 4G**: instalați aplicația [ZeroTier One](https://play.google.com/store/apps/details?id=com.zerotier.one) sau [Tailscale](https://play.google.com/store/apps/details?id=com.tailscale.ipn), alăturați-vă aceleiași rețele ca drona (vedeți [VPN](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/vpn/)) și notați adresa VPN a tabletei.

3. Pe dronă, adăugați o destinație pe pagina [Stații la sol](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/) cu IP-ul tabletei, cu **Activează telemetria** și **Activează video-ul** pornite.

4. Deschideți QGroundControl. Vehiculul apare când sosește telemetria.

5. Pentru video: iconița **Q** → **Application Settings** → **Video** (la versiunile mai vechi, secțiunea **Video** din **General**), setați **Source** pe **UDP h.264 Video Stream** și verificați că adresa UDP folosește portul `5600`.

Când funcționează, vizualizarea **Fly** arată drona pe hartă, cu modul de zbor și bateria în bara de instrumente, iar imaginea camerei apare în fereastra video mică din colț. Atingeți fereastra ca să schimbați între video și hartă.

> **Mențineți aplicația VPN conectată**
>
> Android poate opri aplicațiile VPN în fundal ca să economisească bateria. Excludeți ZeroTier sau Tailscale din optimizarea bateriei și mențineți VPN-ul pornit în timpul zborului.

Detaliile despre setările video, modul de latență mică și problemele frecvente sunt pe [pagina QGroundControl](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/qgroundcontrol/).

## iPad, iPhone și alte dispozitive: folosiți browserul

Interfața web UAVcast-Pro rulează în orice browser modern. Pe un iPad sau un telefon, deschideți `http://<drone-ip>` (adresa VPN prin 4G) și folosiți [Harta de zbor](https://docs.uavmatrix.com/ro/uavcast-pro/flight-map/): hartă live, cockpit HUD, video de la cameră, armare/dezarmare și RTL. Video-ul de acolo este previzualizarea live (WebRTC), deci browserul trebuie să ajungă la portul 8889 de pe dronă.

## Probleme frecvente

| Simptom | Remediere |
| --- | --- |
| Vehiculul nu apare niciodată prin 4G | Aplicația VPN de pe tabletă este oprită sau destinația folosește IP-ul Wi-Fi. Folosiți adresa VPN a tabletei. |
| Funcționează până când se stinge ecranul | Android a pus pe pauză aplicația VPN. Dezactivați pentru ea optimizarea bateriei. |
| Telemetria funcționează, fără video | Verificați **Activează video-ul**, camera și setările sursei video din QGroundControl. |

Source: https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/android/
