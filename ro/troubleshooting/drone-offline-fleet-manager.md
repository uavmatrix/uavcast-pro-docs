# Drona apare Offline în Fleet Manager

> UAV-ul asociat apare Offline sau Reasociere necesară în Fleet Manager? Verificați internetul dronei, portul de ieșire 8883, Gestionarea flotei din UAVcast-Pro și licența.

UAV-ul este asociat, dar Fleet Manager îl afișează ca **Offline** (gri pe harta flotei), telemetria lui este înghețată sau are insigna **Reasociere necesară**.

Fleet Manager marchează un UAV ca offline când nu a primit nimic de la el timp de 20 de secunde. Drona vorbește cu Fleet Manager printr-o conexiune MQTT criptată, prin propria conexiune la internet.

| Ce vedeți | Cauza probabilă | Începeți la |
| --- | --- | --- |
| Offline, iar Gestionarea flotei din UAVcast-Pro spune Deconectat | Drona nu are internet sau portul 8883 este blocat | [Verificarea 1](https://docs.uavmatrix.com/ro/troubleshooting/drone-offline-fleet-manager/#check-1) |
| Insigna Reasociere necesară sau Drona trebuie reasociată | Drona are un certificat vechi | [Verificarea 2](https://docs.uavmatrix.com/ro/troubleshooting/drone-offline-fleet-manager/#check-2) |
| Offline imediat după reinstalarea sau resetarea UAVcast-Pro | Asocierea a fost ștearsă de pe dronă | [Verificarea 3](https://docs.uavmatrix.com/ro/troubleshooting/drone-offline-fleet-manager/#check-3) |
| Online, dar fără poziție sau baterie | Controlerul de zbor nu este conectat la UAVcast-Pro | [Verificarea 4](https://docs.uavmatrix.com/ro/troubleshooting/drone-offline-fleet-manager/#check-4) |

## Verificarea 1: conexiunea dronei la Fleet Manager

1. Deschideți UAVcast-Pro pe dronă și mergeți la **Gestionarea flotei**. **Conexiune la Fleet** afișează **Conectat** sau **Deconectat**, precum și **Ultima conectare**.
2. Dacă este **Deconectat**, verificați că drona are internet: rândul **Celular** din **Panou de control**, sau `curl -I https://fleet-manager.uavmatrix.com` pe dispozitiv. Reparați mai întâi legătura cu [Modem conectat, dar fără internet](https://docs.uavmatrix.com/ro/troubleshooting/modem-no-internet/).
3. Drona trebuie să poată deschide o **conexiune TCP de ieșire pe portul 8883** (MQTT peste TLS). Unele rețele de companie, rețelele Wi-Fi publice și câteva planuri SIM IoT permit doar porturile web. Încercați altă rețea sau cereți furnizorului să deschidă portul 8883.
4. Verificați data și ora de pe dispozitiv cu `date`. Conexiunea folosește certificate, care eșuează pe un dispozitiv cu ceasul greșit.
5. Asigurați-vă că licența de pe dronă este încă activă (**Aplicație → Manager de licențe**).

## Verificarea 2: reasociere necesară

Fleet Manager s-a schimbat în modul în care se conectează dronele, iar UAV-urile asociate înainte de această schimbare trebuie asociate încă o dată. Nu se pierde nimic: UAV-ul își păstrează numele și istoricul, iar nu trebuie să îl ștergeți în Fleet Manager.

1. În UAVcast-Pro de pe dronă, deschideți **Gestionarea flotei** și apăsați **Deconectează-te de la Fleet**, apoi confirmați.
2. Apăsați **Conectare la Fleet Manager**. Apare un **Cod de asociere** din 8 cifre, cu un cronometru.
3. În Fleet Manager, mergeți la **Flotă → Asociază dispozitiv**, alegeți organizația și introduceți codul.

## Verificarea 3: drona și-a pierdut asocierea

O reinstalare cu resetarea bazei de date, **Resetează baza de date** sau **Deconectează-te de la Fleet** șterge asocierea de pe dronă, deci ea încetează să raporteze. Asociați-o din nou, ca la verificarea 2. Asocierea în aceeași organizație refolosește intrarea UAV existentă.

## Verificarea 4: online, dar fără telemetrie

Poziția, bateria și modul de zbor vin de la controlerul de zbor. Dacă UAV-ul este online, dar aceste câmpuri sunt goale, UAVcast-Pro nu aude controlerul de zbor: vezi [Heartbeat MAVLink lipsă](https://docs.uavmatrix.com/ro/troubleshooting/no-mavlink-heartbeat/).

## Încă offline?

[Descărcați jurnalele](https://docs.uavmatrix.com/ro/troubleshooting/collect-logs/) de pe dronă cu **Toate jurnalele** selectat și trimiteți-le la **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, cu numele UAV-ului și organizația. Alte probleme din Fleet Manager sunt descrise în [Depanarea Fleet Manager](https://docs.uavmatrix.com/ro/fleet-manager/troubleshooting/).

Vezi și: [Asocierea cu Fleet Manager din UAVcast-Pro](https://docs.uavmatrix.com/ro/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/ro/troubleshooting/drone-offline-fleet-manager/
