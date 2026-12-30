# Transmiterea către mai multe stații la sol

> Trimiteți telemetrie și video în direct de la o dronă către mai multe stații QGroundControl sau Mission Planner, cu UAVcast-Pro și observatori doar cu citire.

O dronă, mai multe ecrane: un pilot pe Mission Planner, un operator de sarcină utilă pe QGroundControl, un supervizor care urmărește de la birou. UAVcast-Pro trimite telemetrie și video către fiecare destinație pe care o adăugați, fiecare cu propriile comutatoare.

## Cum funcționează

Fiecare intrare din **Stații la sol** este o destinație: o adresă IPv4, plus un port de telemetrie și un port video. UAVcast-Pro trimite:

- telemetrie MAVLink prin UDP către **Port de telemetrie** (implicit 14550), când **Activează telemetria** este pornit,
- video H.264 prin RTP/UDP către **Port video** (implicit 5600), când **Activează video-ul** este pornit,
- nimic deloc, când **Activează punctul final** este oprit.

Comenzile de la fiecare destinație ajung la controlerul de zbor, cu excepția cazului în care destinația este **Doar citire**.

## 1. Adăugarea unei destinații pentru fiecare stație

1. Deschideți **Stații la sol** și apăsați **Adaugă destinație** o dată pentru fiecare stație.
2. Dați fiecăreia un **Nume** pe care îl recunoașteți în câmp, de exemplu *Pilot – Mission Planner* și *Sarcină utilă – QGC*.
3. Introduceți adresa IPv4 a fiecărui calculator în **IP sau gazdă de destinație**. Peste 4G, folosiți adresele VPN.
4. Activați **Activează telemetria** și **Activează video-ul** acolo unde sunt necesare. O stație care are nevoie doar de telemetrie economisește lățime de bandă dacă video-ul este oprit.

![Pagina Stații la sol, cu două carduri de destinații și butonul Adaugă destinație](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Stații la sol cu două carduri de destinații. Adaugă destinație creează câte un card pentru fiecare stație.*

## 2. Observatori doar cu citire

Pentru oricine trebuie să urmărească, dar nu să piloteze niciodată, activați **Doar citire** pe destinația lui. Stația primește în continuare telemetrie în direct, dar nu poate schimba nimic la vehicul: comenzile, schimbările de mod de zbor, armarea, scrierea parametrilor, scrierea misiunii și suprascrierile RC venite din partea ei sunt blocate. Aceasta se aplică de la UAVcast-Pro 6.5.3. În versiunile anterioare, Doar citire nu blochează scrierea parametrilor. Software-ul stației la sol poate afișa avertismente în acest mod, pentru că unele dintre cererile lui (cum ar fi descărcarea parametrilor sau a misiunii) rămân fără răspuns.

> **Doi piloți, o singură dronă**
>
> Fără Doar citire, fiecare stație poate comanda drona. Stabiliți cine zboară și treceți toate celelalte stații pe doar citire.

## 3. Două stații pe același calculator

Două programe de pe același calculator nu pot asculta pe același port. Adăugați două destinații cu aceeași adresă IP și porturi diferite, de exemplu:

| Destinație | Port de telemetrie | Port video |
| --- | --- | --- |
| Mission Planner | 14550 | 5600 |
| QGroundControl | 14551 | 5603 |

Apoi setați al doilea program să asculte pe aceste porturi (în QGroundControl, adăugați o legătură UDP (comm link) pe 14551 și setați portul UDP al video-ului la 5603).

Distanțați porturile video **din 3 în 3** (5600, 5603, 5606 …). Fiecare destinație își folosește portul video, plus portul video + 1 pentru a doua cameră din [flux dublu](https://docs.uavmatrix.com/ro/guides/dual-camera-rc-switching/) și portul video + 2 pentru [sunet](https://docs.uavmatrix.com/ro/uavcast-pro/camera/audio/). Porturile mai apropiate se suprapun imediat ce activați flux dublu sau sunetul.

## 4. Atenție la uplink

Fiecare destinație video este o copie separată a fluxului. Trei destinații video la 1500 kbps au nevoie de circa 4,5 Mbit/s de uplink de la dronă. Peste 4G, trimiteți video doar către stațiile care au nevoie de el sau reduceți rata de biți la **Cameră → Setări cameră**. **Panou de control → Trafic de rețea** arată ce trimite efectiv modemul.

## 5. Verificați că fiecare stație primește date

Pe **Panou de control**, rândul **Stație de sol** arată *Se trimite către n · x pachete/s*. **Verificarea conexiunii** din **Controler de zbor → Conexiune** listează fiecare ieșire către stația la sol și orice destinație omisă, pentru că adresa ei nu este validă.

## Cu Fleet Manager

Cu Fleet Manager, conectați fiecare dronă în MavCraft prin Connect ID, fără VPN. Pentru QGroundControl sau Mission Planner, configurați VPN-ul propriu al dronei în UAVcast-Pro și adăugați fiecare stație la sol ca destinație, cu porturi proprii. Vezi [Conectarea unei stații de sol](https://docs.uavmatrix.com/ro/fleet-manager/connect-gcs/).

Source: https://docs.uavmatrix.com/ro/guides/multiple-ground-stations/
