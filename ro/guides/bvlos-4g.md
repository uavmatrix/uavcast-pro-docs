# Zbor dincolo de linia vizuală prin 4G

> Zburați o dronă prin 4G/LTE cu UAVcast-Pro, un modem mobil și propriul VPN Tailscale sau ZeroTier, cu telemetrie și video în direct în QGroundControl sau Mission Planner.

Acest ghid duce o dronă de la banc până la un zbor pe rețeaua mobilă: telemetrie și video în direct în QGroundControl sau Mission Planner, oriunde ambele capete au acoperire. Prin 4G drona nu are o adresă publică la care laptopul să poată ajunge, așa că drona și laptopul intră în același VPN — propriul tailnet Tailscale sau propria rețea ZeroTier — iar niciuna dintre părți nu are nevoie de IP public sau de redirecționare de porturi.

[Fleet Manager](https://docs.uavmatrix.com/ro/fleet-manager/) afișează și controlează drona fără niciun VPN; acest ghid este pentru cazul în care vreți și o stație de sol proprie, pe lângă el.

**Durată:** aproximativ o oră. **Aveți nevoie de:**

- Un calculator companion (Raspberry Pi 4 sau 5, sau altă [placă suportată](https://docs.uavmatrix.com/ro/reference/supported-hardware/)) cu UAVcast-Pro [instalat](https://docs.uavmatrix.com/ro/get-started/installation/) și [licența activată](https://docs.uavmatrix.com/ro/get-started/license-activation/).
- Un controler de zbor MAVLink (ArduPilot sau PX4), un cablu de date USB sau cablajul TELEM.
- Un modem USB 4G/LTE și o cartelă SIM cu date. Dezactivați mai întâi PIN-ul SIM dintr-un telefon, vă scutește de necazuri.
- O cameră, dacă vreți video.
- Un laptop cu QGroundControl sau Mission Planner și [clientul Tailscale](https://tailscale.com/download) sau ZeroTier.
- Propriul tailnet Tailscale sau rețeaua ZeroTier, cu un cont în care puteți autentifica dispozitive.

> **Reguli pentru zborul dincolo de linia vizuală directă**
>
> Zborul dincolo de linia vizuală directă (BVLOS) necesită autorizare în majoritatea țărilor. UAVcast-Pro vă oferă legătura; aprobarea operațională, evaluarea riscurilor și failsafe-urile sunt responsabilitatea dumneavoastră.

## Cum se leagă componentele

```text
Flight controller ──USB/UART── UAVcast-Pro ──4G──► internet ──► laptop
                                    │                               │
                                    └──── your VPN (Tailscale/ZeroTier) ────┘
                           telemetry and video to the laptop's VPN address
```

Drona trimite MAVLink și video H.264 către adresa VPN a laptopului. VPN-ul face laptopul accesibil prin 4G, ca și cum ambele ar fi în aceeași rețea locală.

## 1. Conectarea controlerului de zbor

1. Conectați controlerul de zbor la calculatorul companion prin USB sau cablați un port TELEM (TX→RX, RX→TX, GND→GND) și activați MAVLink pe acel port (`SERIALx_PROTOCOL = 2` la ArduPilot, `MAV_x_CONFIG` la PX4).
2. În UAVcast-Pro, deschideți **Controler de zbor → Conexiune**. Alegeți **USB** sau **UART / Serial** la **Tip legătură** și lăsați **Port** și **Rată baud** pe **Automat**.
3. Așteptați starea **Conectat** și un vehicul afișat la **Vehicul**. Dacă rămâne la **Fără heartbeat**, vedeți [Heartbeat MAVLink lipsă](https://docs.uavmatrix.com/ro/troubleshooting/no-mavlink-heartbeat/).

## 2. Configurarea modemului

1. Conectați modemul și deschideți **Modem**.
2. Setați **Activezi modemul celular?** pe **Da** și alegeți **Tip modem**: **HiLink** pentru modemurile care funcționează ca adaptor de rețea USB (de exemplu Huawei E3372h), **Tradițional (PPP)** pentru celelalte.
3. Pentru un modem tradițional, lăsați **Access Point Name (opțional)** gol. UAVcast-Pro găsește APN-ul cartelei SIM și îl reține.
4. La **Informații despre modem**, așteptați un operator și o adresă IPv4.
5. Mergeți la **Rețele** și alegeți **Prioritate modem (mod exterior)**, ca traficul să iasă prin modem chiar dacă există Wi-Fi în apropiere.

Detalii: [Modem mobil](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/cellular-modem/). Dacă modemul se conectează, dar nu se încarcă nimic: [Modem conectat, fără internet](https://docs.uavmatrix.com/ro/troubleshooting/modem-no-internet/).

## 3. Punerea dronei pe un VPN

1. În UAVcast-Pro, deschideți setările **VPN** și setați **Activează VPN** pe **Da**.
2. Alegeți **Tailscale** sau **ZeroTier** și autentificați drona: pentru Tailscale, folosiți **Autentificare web → Generează URL de conectare** sau o **Cheie de autentificare**; pentru ZeroTier, introduceți **ID rețea** și autorizați drona în controlerul ZeroTier.
3. Așteptați până când **Informații VPN** afișează **Conectat**, cu o adresă `100.x.y.z` (Tailscale) sau `10.x` (ZeroTier).

Detalii: [Ajungeți la drona prin 4G cu un VPN](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/vpn/) și [Acces la distanță cu Tailscale](https://docs.uavmatrix.com/ro/guides/remote-access-tailscale/).

## 4. Puneți laptopul în același VPN

1. Instalați clientul Tailscale sau ZeroTier pe laptop și alăturați-vă aceluiași tailnet sau aceleiași rețele.
2. Notați adresa VPN a laptopului: `tailscale ip` (sau aplicația Tailscale), ori adresa adaptorului ZeroTier.
3. Testare: `ping <drone VPN IP>` de pe laptop. Acum puteți deschide interfața web a dronei la `http://<drone VPN IP>/`.

## 5. Trimiterea telemetriei și a video-ului către laptop

1. În UAVcast-Pro, deschideți **Ground Control Stations** și apăsați **Adaugă destinație**.
2. La **IP sau gazdă de destinație**, introduceți adresa VPN a laptopului, nu adresa Wi-Fi.
3. Setați portul de telemetrie și cel video. Valorile implicite sunt `14550` și `5600`. Porniți **Activează telemetria** și **Activează video-ul**.
4. Pe laptop, permiteți UDP de intrare pe aceste porturi în firewall (comenzile sunt în [Niciun video, verificarea 3](https://docs.uavmatrix.com/ro/troubleshooting/no-video-in-gcs/#check-3)).

## 6. Pornirea camerei

1. Deschideți **Cameră → Setări cameră**, setați **Activezi camera?** pe **Da** și alegeți camera la **Selectează camera**.
2. Pentru LTE, porniți cu **Rezoluție** 1280×720, **Alege FPS** 15–20 și **Rata de biți** în jur de 1000–1500 kbps.
3. Setările se salvează pe măsură ce le modificați. Apăsați **Pornește** dacă camera nu rulează încă.

## 7. Deschiderea stației de sol

- **QGroundControl** se conectează singur la UDP 14550. Pentru video, setați **Source** la **UDP h.264 Video Stream** pe portul video al destinației, în setările video.
- **Mission Planner**: alegeți **UDP**, apăsați **Connect** și introduceți portul de telemetrie al destinației. Pentru video, setați sursa GStreamer așa cum este descris pe pagina [Mission Planner](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/mission-planner/).

## 8. Testarea pe 4G înainte de zbor

1. Opriți Wi-Fi-ul calculatorului companion sau duceți drona departe de el, astfel încât singura cale să fie modemul.
2. Verificați **Panou de control**: **Celular** conectat, **VPN** conectat, **Stație de sol** *Se trimite*, **Video** pornit.
3. Urmăriți legătura 10 minute la sol, ideal la locul de decolare. Căutați înghețări ale video-ului și goluri în telemetrie.
4. La **Controler de zbor → Conexiune**, verificați **Informații failsafe GCS**. Dacă apare **Atenție – failsafe dezactivat**, activați failsafe-ul GCS pe controlerul de zbor (ArduPilot: `FS_GCS_ENABL` la Plane, `FS_GCS_ENABLE` la Copter; PX4: `NAV_DLL_ACT`) și alegeți acțiunea pe care o execută, astfel încât drona să acționeze singură când legătura se pierde.

> **Înregistrați fiecare zbor**
>
> Activați **Înregistrează automat când este armată** din **Cameră → Înregistrări → Setări**. Primiți video și un jurnal de telemetrie pentru fiecare zbor, pentru analiză ulterioară: [Înregistrarea zborurilor și revizuirea lor](https://docs.uavmatrix.com/ro/guides/recording-flight-review/).

> **UAVnet se închide**
>
> UAVnet, controlerul ZeroTier găzduit de UAVmatrix, este în curs de retragere. Dacă dronele dumneavoastră folosesc astăzi o rețea UAVnet, treceți-le pe propria rețea Tailscale sau ZeroTier, așa cum este descris mai sus.

## Pașii următori

- [Transmiterea către mai multe stații la sol](https://docs.uavmatrix.com/ro/guides/multiple-ground-stations/)
- [Adăugarea corecțiilor RTK de la un server NTRIP](https://docs.uavmatrix.com/ro/guides/rtk-ntrip-caster/)
- Gestionați mai multe drone? [Configurarea unei flote cu Fleet Manager](https://docs.uavmatrix.com/ro/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/ro/guides/bvlos-4g/
