# Nicio telemetrie în QGroundControl sau Mission Planner

> Controlerul de zbor este conectat în UAVcast-Pro, dar QGroundControl sau Mission Planner tot așteaptă? Verificați Activează telemetria, IP-ul, UDP 14550 și VPN-ul.

UAVcast-Pro arată controlerul de zbor ca **Conectat**, dar QGroundControl afișează *Waiting for vehicle connection*, sau Mission Planner expiră cu *No heartbeat packets received*. Drona aude controlerul de zbor; telemetria pur și simplu nu ajunge la stația dumneavoastră la sol.

Dacă UAVcast-Pro însuși arată **Fără heartbeat**, rezolvați mai întâi: [Heartbeat MAVLink lipsă](https://docs.uavmatrix.com/ro/troubleshooting/no-mavlink-heartbeat/).

| Ce vedeți | Cauza probabilă | Începeți la |
| --- | --- | --- |
| Panou de control: Stație de sol Nimic configurat sau Nu se trimite | Nicio destinație, sau Activează telemetria este oprit | [Verificarea 1](https://docs.uavmatrix.com/ro/troubleshooting/no-telemetry-in-gcs/#check-1) |
| Panoul spune Se trimite, dar GCS nu vede nimic | IP greșit, firewall sau GCS ascultă pe alt port | [Verificarea 2](https://docs.uavmatrix.com/ro/troubleshooting/no-telemetry-in-gcs/#check-2) |
| A funcționat pe Wi-Fi, nimic prin 4G | Destinația este o adresă locală, nu adresa VPN | [Verificarea 3](https://docs.uavmatrix.com/ro/troubleshooting/no-telemetry-in-gcs/#check-3) |
| Se conecta înainte prin TCP 5760, s-a oprit după o actualizare | TCP 5760 a fost închis în v6.5.0 | [Verificarea 4](https://docs.uavmatrix.com/ro/troubleshooting/no-telemetry-in-gcs/#check-4) |
| Telemetria se vede, dar comenzile și schimbările de mod nu fac nimic | Doar citire este activat pentru această destinație | [Verificarea 5](https://docs.uavmatrix.com/ro/troubleshooting/no-telemetry-in-gcs/#check-5) |

## Verificarea 1: telemetria este trimisă?

1. Deschideți **Panou de control** și citiți rândul **Stație de sol** din cardul de stare.

   - **Nimic configurat**: nu există o destinație. Adăugați una la pasul 2.
   - **Nu se trimite**: există o destinație, dar nimic nu pleacă.
   - **Se trimite către … · n pachete/s**: telemetria pleacă din dronă. Mergeți la verificarea 2.

2. Mergeți la **Stații la sol**. Apăsați **Adaugă destinație** dacă lista este goală.

3. Pe cardul calculatorului dumneavoastră, activați **Activează punctul final** și **Activează telemetria**. Atât video-ul, cât și telemetria sunt oprite pe o destinație nouă.

4. Introduceți adresa IPv4 a calculatorului în **IP sau gazdă de destinație** și lăsați **Port de telemetrie** la `14550`.

![Secțiunea de telemetrie a unei destinații cu Activează telemetria pornit și Doar citire oprit](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--telemetry-enabled.webp)

*Stații la sol: o destinație cu Activează telemetria pornit.*

> **Adresele nevalide sunt ignorate**
>
> UAVcast-Pro acceptă doar adrese IPv4, precum `192.168.1.10`. Dacă încercați să salvați un nume de gazdă, primiți *Introduceți o adresă IPv4 validă, de exemplu 192.168.1.10.* O adresă lipsă sau nevalidă este lăsată afară din routerul de telemetrie, iar **Verificarea conexiunii** de pe pagina Controler de zbor o listează.

## Verificarea 2: stația la sol ascultă

UAVcast-Pro trimite MAVLink prin UDP la adresa și portul setate. Stația la sol trebuie să asculte pe acel port.

- **QGroundControl** ascultă implicit pe UDP 14550. Dacă ați schimbat **Port de telemetrie**, adăugați un comm link UDP pe același port în **Application Settings → Comm Links**.
- **Mission Planner**: alegeți **UDP** din lista de conexiune din dreapta sus, apăsați **Connect** și acceptați portul `14550`.
- Doar un program poate asculta pe un port. Închideți MAVProxy, un al doilea QGroundControl sau alt instrument care ar putea ține portul 14550.
- Permiteți UDP 14550 de intrare în firewall. Comenzile sunt în [Niciun video, verificarea 3](https://docs.uavmatrix.com/ro/troubleshooting/no-video-in-gcs/#check-3).

## Verificarea 3: folosiți adresa VPN prin mobil

Prin 4G drona nu poate ajunge la o adresă locală precum `192.168.1.20`. Puneți adresa VPN a calculatorului (VPN-ul Fleet Manager, Tailscale sau ZeroTier) în **IP sau gazdă de destinație**.

De pe calculator, faceți ping la adresa VPN a dronei. Dacă ping-ul eșuează, VPN-ul este problema: vezi [VPN conectat, dar nu se poate ajunge la dronă](https://docs.uavmatrix.com/ro/troubleshooting/vpn-cant-reach-drone/).

## Verificarea 4: TCP 5760 nu mai funcționează

Din versiunea v6.5.0, routerul de telemetrie nu mai acceptă conexiuni TCP pe portul 5760, astfel că primesc date doar stațiile la sol pe care le adăugați și le activați. Dacă vă conectați înainte la Mission Planner prin TCP 5760, adăugați calculatorul ca destinație și conectați-vă prin UDP.

## Verificarea 5: comenzile sunt ignorate

Dacă telemetria se vede, dar armarea, schimbările de mod sau încărcările de misiuni nu fac nimic, verificați **Doar citire** pe destinația respectivă. Doar citire blochează tot ce ar schimba vehiculul (comenzile, schimbările de mod, scrierea parametrilor și a misiunilor), astfel că stația la sol poate doar să urmărească. Aceasta se aplică din UAVcast-Pro 6.5.3; în versiunile anterioare, **Doar citire** nu blochează scrierea parametrilor. Unele stații la sol afișează avertismente în acest mod, deoarece unele cereri ale lor rămân fără răspuns.

## Încă nimic?

[Descărcați jurnalele](https://docs.uavmatrix.com/ro/troubleshooting/collect-logs/) cu **Manager Mavlink** selectat și trimiteți-le la **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Menționați ce stație la sol folosiți și adresa ei IP.

Vezi și: [Stații la sol](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/) · [Porturi și protocoale](https://docs.uavmatrix.com/ro/reference/ports-and-protocols/)

Source: https://docs.uavmatrix.com/ro/troubleshooting/no-telemetry-in-gcs/
