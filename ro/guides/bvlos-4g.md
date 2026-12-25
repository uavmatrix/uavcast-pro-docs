# Zbor dincolo de linia vizuală prin 4G

> Zburați o dronă prin 4G/LTE cu UAVcast-Pro, un modem mobil și VPN-ul Fleet Manager, cu telemetrie și video în direct în QGroundControl sau Mission Planner.

Acest ghid vă duce de la banc până la un zbor pe rețeaua mobilă: telemetrie și video în direct în QGroundControl sau Mission Planner, oriunde ambele capete au acoperire. Folosește VPN-ul care vine cu [Fleet Manager](https://docs.uavmatrix.com/ro/fleet-manager/), inclus în licența UAVcast-Pro, astfel încât niciuna dintre părți nu are nevoie de IP public sau de redirecționare de porturi.

**Durată:** aproximativ o oră. **Aveți nevoie de:**

- Un calculator companion (Raspberry Pi 4 sau 5, sau altă [placă suportată](https://docs.uavmatrix.com/ro/reference/supported-hardware/)) cu UAVcast-Pro [instalat](https://docs.uavmatrix.com/ro/get-started/installation/) și [licența activată](https://docs.uavmatrix.com/ro/get-started/license-activation/).
- Un controler de zbor MAVLink (ArduPilot sau PX4), un cablu de date USB sau cablajul TELEM.
- Un modem USB 4G/LTE și o cartelă SIM cu date. Dezactivați mai întâi PIN-ul SIM dintr-un telefon, vă scutește de necazuri.
- O cameră, dacă vreți video.
- Un laptop cu QGroundControl sau Mission Planner și [clientul Tailscale](https://tailscale.com/download).
- O [organizație în Fleet Manager](https://docs.uavmatrix.com/ro/fleet-manager/set-up-organization/) în care sunteți Proprietar sau Administrator.

> **Reguli pentru zborul dincolo de linia vizuală**
>
> Zborul dincolo de linia vizuală (BVLOS) necesită autorizare în majoritatea țărilor. UAVcast-Pro vă oferă legătura de date; aprobarea operațională, evaluarea riscurilor și failsafe-urile sunt responsabilitatea dumneavoastră.

## Cum se leagă componentele

```text
Controler de zbor ──USB/UART── UAVcast-Pro ──4G──► internet ──► laptop
                                    │                               │
                                    └──── Fleet Manager VPN ────────┘
                  telemetrie și video pe porturile atribuirii de flux
```

Drona trimite MAVLink și video H.264 către adresa VPN a laptopului dumneavoastră. VPN-ul face laptopul accesibil prin 4G, ca și cum ambele ar fi în aceeași rețea locală.

> **Preferați un VPN propriu?**
>
> Puteți folosi, în locul Fleet Manager, propria rețea ZeroTier sau tailnet-ul Tailscale: vezi [VPN](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/vpn/) și [Acces la distanță cu Tailscale](https://docs.uavmatrix.com/ro/guides/remote-access-tailscale/). Pașii 1, 2 și 7 până la 9 de mai jos rămân aceiași.

## 1. Conectarea controlerului de zbor

1. Conectați controlerul de zbor la calculatorul companion prin USB, sau cablați un port TELEM (TX→RX, RX→TX, GND→GND) și activați MAVLink pe acel port (`SERIALx_PROTOCOL = 2` la ArduPilot, `MAV_x_CONFIG` la PX4).
2. În UAVcast-Pro, deschideți **Controler de zbor → Conexiune**. Alegeți **USB** sau **UART / Serial** în câmpul **Tip legătură** și lăsați **Port** și **Rată baud** pe **Automat**.
3. Așteptați până apare starea **Conectat** și un vehicul afișat la **Vehicul**. Dacă rămâne la **Fără heartbeat**, vezi [Fără heartbeat MAVLink](https://docs.uavmatrix.com/ro/troubleshooting/no-mavlink-heartbeat/).

## 2. Configurarea modemului

1. Conectați modemul și deschideți **Modem**.
2. Setați **Activezi modemul celular?** pe **Da** și alegeți **Tip modem**: **HiLink** pentru modemurile care funcționează ca adaptor de rețea USB (de exemplu Huawei E3372h), **Tradițional (PPP)** pentru celelalte.
3. Pentru un modem tradițional, lăsați **Access Point Name (opțional)** gol. UAVcast-Pro găsește APN-ul cartelei SIM și îl reține.
4. La **Informații despre modem**, așteptați un operator și o adresă IPv4.
5. Mergeți la **Rețele** și alegeți **Prioritate modem (mod exterior)**, ca traficul să iasă prin modem chiar dacă există Wi-Fi în apropiere.

Detalii: [Modem mobil](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/cellular-modem/). Dacă modemul se conectează, dar nu se încarcă nimic: [Modem conectat, fără internet](https://docs.uavmatrix.com/ro/troubleshooting/modem-no-internet/).

## 3. Activarea VPN-ului în Fleet Manager

În Fleet Manager, deschideți **Rețea**. Dacă apare **Activează rețeaua VPN**, selectați-o. Aceasta creează rețeaua privată a organizației dumneavoastră. Vezi [Rețea și VPN](https://docs.uavmatrix.com/ro/fleet-manager/network/).

## 4. Asocierea dronei și trecerea ei pe VPN

1. În UAVcast-Pro, mergeți la **Administrare → Gestionarea flotei** și selectați **Conectare la Fleet Manager**. Notați codul de 8 cifre.
2. În Fleet Manager, mergeți la **Flotă → Asociază dispozitiv**, introduceți codul și confirmați dispozitivul.
3. La pasul **Conexiune VPN**, lăsați bifată opțiunea **Activează VPN pentru această dronă** și selectați **Finalizează asocierea**.
4. Drona apare la **Rețea → Dispozitive conectate**, cu tipul **UAV** și o adresă `100.x.y.z`.

Ghidul complet: [Adăugarea primei drone în Fleet Manager](https://docs.uavmatrix.com/ro/fleet-manager/pair-uav/).

## 5. Trecerea laptopului pe VPN

1. Instalați Tailscale pe laptop. Nu aveți nevoie de un cont Tailscale: Fleet Manager rulează propriul server VPN.
2. În Fleet Manager, la **Rețea → Dispozitive**, copiați **Comandă de conectare GCS** din secțiunea **Conectează un dispozitiv** și rulați-o pe laptop cu drepturi de administrator (`sudo` pe macOS și Linux).
3. Laptopul apare la **Dispozitive conectate**. În coloana **Tip**, apăsați **Configurează**, alegeți **Stație de control la sol (GCS)** și selectați **Finalizează configurarea**.
4. Test: `ping <drone VPN IP>` de pe laptop. Acum puteți deschide interfața web a dronei la `http://<drone VPN IP>/`.

Detalii și capturi de ecran: [Conectarea unei stații la sol](https://docs.uavmatrix.com/ro/fleet-manager/connect-gcs/).

## 6. Trimiterea telemetriei și a video-ului către laptop

1. În Fleet Manager, mergeți la **Rețea → Atribuiri de fluxuri** și selectați **Adaugă atribuire**.
2. Alegeți drona și laptopul, apoi selectați **Creează atribuirea**. Fleet Manager trimite destinația către dronă, iar aceasta apare pe pagina **Stații la sol** a dronei, cu o iconiță de nor.
3. Citiți porturile de video și de telemetrie ale atribuirii în coloana **Porturi**. Pentru prima dronă de pe un laptop, acestea sunt cele implicite, `5600` și `14550`.
4. Pe laptop, permiteți UDP de intrare pe aceste porturi în firewall (comenzile sunt în [Nu există video în stația la sol, verificarea 3](https://docs.uavmatrix.com/ro/troubleshooting/no-video-in-gcs/#check-3)).

## 7. Pornirea camerei

1. Deschideți **Cameră → Setări cameră**, setați **Activezi camera?** pe **Da** și alegeți camera din **Selectează camera**.
2. Pentru LTE, porniți cu **Rezoluție** 1280×720, **Alege FPS** 15–20 și **Rată de biți:** în jur de 1000–1500 kbps.
3. Setările se salvează pe măsură ce le schimbați. Apăsați **Pornește** dacă camera nu rulează încă.

## 8. Deschiderea stației la sol

- **QGroundControl** se conectează singur la UDP 14550. Pentru video, setați **Source** la **UDP h.264 Video Stream** pe portul video al atribuirii, în setările video.
- **Mission Planner**: alegeți **UDP**, apăsați **Connect** și introduceți portul de telemetrie al atribuirii. Pentru video, setați sursa GStreamer așa cum este descris pe pagina [Mission Planner](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/mission-planner/).

## 9. Testare pe 4G înainte de zbor

1. Opriți Wi-Fi-ul calculatorului companion sau duceți drona departe de el, astfel încât singura cale să fie modemul.
2. Verificați **Panou de control**: **Celular** conectat, **VPN** conectat, **Stație de sol** *Se trimite*, **Video** pornit.
3. Urmăriți legătura 10 minute la sol, de preferat la locul de decolare. Căutați înghețări ale video-ului și întreruperi ale telemetriei.
4. La **Controler de zbor → Conexiune**, verificați **Informații failsafe GCS**. Dacă apare **Atenție – failsafe dezactivat**, activați failsafe-ul GCS pe controlerul de zbor (ArduPilot: `FS_GCS_ENABL` la Plane, `FS_GCS_ENABLE` la Copter; PX4: `NAV_DLL_ACT`) și alegeți acțiunea pe care o execută, astfel încât drona să acționeze singură când legătura se pierde.

> **Înregistrați fiecare zbor**
>
> Activați **Înregistrează automat când este armată** din **Cameră → Înregistrări → Setări**. Primiți video și un jurnal de telemetrie pentru fiecare zbor, pentru analiză ulterioară: [Înregistrarea zborurilor și revizuirea lor](https://docs.uavmatrix.com/ro/guides/recording-flight-review/).

> **UAVnet se închide**
>
> UAVnet, controlerul ZeroTier găzduit de UAVmatrix, se va opri în favoarea Fleet Manager. Dacă dronele dumneavoastră folosesc astăzi o rețea UAVnet, treceți-le pe VPN-ul Fleet Manager, așa cum este descris mai sus.

## Pașii următori

- [Transmiterea către mai multe stații la sol](https://docs.uavmatrix.com/ro/guides/multiple-ground-stations/)
- [Adăugarea corecțiilor RTK de la un server NTRIP](https://docs.uavmatrix.com/ro/guides/rtk-ntrip-caster/)
- Gestionați mai multe drone? [Configurarea unei flote cu Fleet Manager](https://docs.uavmatrix.com/ro/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/ro/guides/bvlos-4g/
