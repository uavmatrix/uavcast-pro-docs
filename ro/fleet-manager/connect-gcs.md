# Conectarea unei stații de sol

> După asociere, Fleet Manager afișează drona fără VPN și fără nimic de configurat. Zburați din MavCraft prin legătura directă a dronei sau din QGroundControl ori Mission Planner prin propriul VPN al dronei.

Odată ce o dronă este [asociată](https://docs.uavmatrix.com/ro/fleet-manager/pair-uav/), Fleet Manager o afișează deja pe harta în timp real, îi transmite telemetria și vă permite să o controlați — fără VPN și fără nimic de configurat. Această conexiune trece prin propria legătură criptată a dronei, așa că, pentru majoritatea echipelor, **nu mai trebuie făcut nimic aici**: Fleet Manager este stația dvs. de sol, în browser.

Restul paginii vă interesează doar dacă vreți să zburați drona și dintr-un software de control la sol separat, de pe propriul calculator.

> **VPN-ul Fleet Manager a fost retras**
>
> Fleet Manager nu mai rulează un VPN privat pentru organizația dvs. Dronele ajung la Fleet Manager prin propria lor conexiune criptată, iar o stație de sol se conectează fie prin legătura directă a dronei, fie prin propriul VPN al dronei, ca mai jos. VPN-ul Tailscale sau ZeroTier al dronei, configurat în UAVcast-Pro, funcționează în continuare.

## Zborul din MavCraft

[MavCraft](https://docs.uavmatrix.com/ro/mavcraft/) este aplicația UAVmatrix de control la sol pentru Windows, macOS și Linux. Se conectează direct la dronă prin **Direct link** — fără VPN, fără redirecționare de porturi și fără nimic de deschis pe router.

1. **Copiați Connect ID-ul dronei.** În Fleet Manager, deschideți **Connect GCS** din bara laterală. Fiecare dintre dronele dvs. afișează un **Connect ID**, codul care identifică legătura sa directă. Copiați Connect ID-ul dronei pe care vreți să o zburați.
2. **Adăugați conexiunea în MavCraft.** În MavCraft, adăugați o conexiune și lipiți Connect ID-ul. (Deschiderea cardului **Open in MavCraft** al unei drone din Fleet Manager completează Connect ID-ul automat.)
3. **Aprobați stația de sol pe dronă.** Deschideți UAVcast-Pro, mergeți la **Ground Control Stations** și, sub **Direct link**, selectați **Allow** pentru stația de sol care așteaptă. Confirmați codul din 6 cifre pe care îl afișează MavCraft.

MavCraft primește acum video și telemetria dronei prin legătura directă. Fiecare stație de sol este aprobată pe fiecare dronă, astfel că o persoană nu ajunge niciodată la drona unui alt operator.

## Zborul din QGroundControl sau Mission Planner

QGroundControl și Mission Planner ajung la o dronă printr-o rețea privată, nu prin legătura directă. Fleet Manager nu mai oferă această rețea, deci folosiți **propriul VPN** al dronei:

1. **Porniți un VPN în UAVcast-Pro.** Pe dronă, deschideți UAVcast-Pro și activați **Tailscale** sau **ZeroTier** în setările VPN. Vedeți [Ajungeți la drona prin 4G cu un VPN](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/vpn/).

2. **Puneți stația de sol în aceeași rețea.** Alăturați laptopul cu QGroundControl sau Mission Planner aceluiași tailnet Tailscale sau aceleiași rețele ZeroTier, ca să aibă o adresă privată comună cu drona.

3. **Trimiteți fluxurile către ea.** În UAVcast-Pro, deschideți **Ground Control Stations** și adăugați adresa VPN a laptopului ca destinație, cu porturile lui de telemetrie și video. Vedeți [Trimiterea telemetriei și a video-ului dronei la stația la sol](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/).

4. **Conectați software-ul de control la sol.**

   - **QGroundControl:** telemetria pe UDP 14550 se conectează automat. Pentru video, deschideți **Application Settings → Video**, setați **Source** la **UDP h.264 Video Stream** și portul UDP la cel setat în UAVcast-Pro.
   - **Mission Planner:** alegeți **UDP** din lista de conexiune, selectați **Connect** și introduceți portul de telemetrie.

Pentru mai multe drone pe un singur laptop și pentru aranjarea porturilor, vedeți [Transmiterea către mai multe stații la sol](https://docs.uavmatrix.com/ro/guides/multiple-ground-stations/).

Source: https://docs.uavmatrix.com/ro/fleet-manager/connect-gcs/
