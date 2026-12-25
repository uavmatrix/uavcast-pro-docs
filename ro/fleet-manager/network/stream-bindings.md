# Atribuiri de fluxuri

> Trimiteți video și MAVLink de la orice dronă către orice stație la sol prin VPN, aflați cum atribuie Fleet Manager porturile UDP și cum configurați QGroundControl și Mission Planner.

O atribuire de flux îi spune unei drone să trimită videoul și telemetria către o stație la sol, prin VPN-ul organizației dumneavoastră. O dronă poate transmite către mai multe stații la sol, iar o stație la sol poate primi de la mai multe drone. Fleet Manager alege porturile astfel încât fluxurile să nu se suprapună niciodată.

## Înainte de a începe

- [VPN activat](https://docs.uavmatrix.com/ro/fleet-manager/network/#enable-vpn) și drona în VPN (tip **Dronă** în **Dispozitive conectate**).
- Stația la sol [conectată și configurată ca **GCS**](https://docs.uavmatrix.com/ro/fleet-manager/connect-gcs/).
- Rolul **Proprietar sau Administrator**.
- Drona **online**. Fleet Manager trimite noile destinații către UAVcast-Pro imediat și așteaptă confirmarea acesteia.

## Adăugarea unei atribuiri

1. Mergeți la **Rețea → Atribuiri de fluxuri** și selectați **Adaugă atribuire**.
2. În **Adaugă atribuire de flux**, alegeți **Dronă** și **Stație de sol**.
3. Selectați **Creează atribuirea**.

![Dialogul Adaugă atribuire de flux cu selectoare pentru dronă și stația la sol și o notă despre porturile atribuite automat](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--add-binding.webp)

*Dialogul Adaugă atribuire de flux, cu o dronă și o stație la sol selectate, și nota că porturile sunt atribuite automat.*

Atribuirea apare în tabel cu **Video** și **Telemetrie** pornite și cu coloana **Porturi** (video / telemetrie). UAVcast-Pro începe trimiterea în câteva secunde.

Dacă drona nu confirmă în 15 secunde, Fleet Manager anulează atribuirea cu mesajul **Configurația nu a putut fi trimisă dronei - este posibil să fie offline**. Verificați că drona este online și încercați din nou.

## Cum sunt atribuite porturile

Porturile se numără **pe stație la sol**. Fiecare atribuire primește un bloc propriu de porturi UDP pe acea stație, astfel încât dronele nu se suprapun niciodată:

- un port **video** pentru camera 1, urmat de loc pentru **cameră 2** (flux dublu) și pentru **Audio**, pe care UAVcast-Pro le trimite pe porturile următoare după portul video;
- un port de **telemetrie** pentru MAVLink.

Prima atribuire de pe o stație la sol folosește valorile implicite: video **5600** și telemetrie **14550**. Atribuirile ulterioare primesc următorul bloc liber.

Câteva consecințe care merită reținute:

- **Fiecare stație la sol pornește de la valorile implicite.** Aceeași dronă poate avea porturi diferite pe două laptopuri, în funcție de ce mai primește fiecare laptop.
- **Porturile eliberate sunt refolosite.** Eliminarea unei atribuiri eliberează blocul ei pentru următoarea atribuire nouă către acel laptop.
- **Porturile nu urmează drona.** Eliminarea și readăugarea unei atribuiri îi pot da alte porturi. Citiți mereu coloana **Porturi** înainte de a configura software-ul stației la sol.
- Porturile sunt atribuite de Fleet Manager și nu pot fi modificate în aplicație.
- Un **Port video (Camera 2)** setat manual pe dronă se păstrează când Fleet Manager actualizează destinațiile doar din UAVcast-Pro 6.5.3. Pe versiunile anterioare, următoarea actualizare îl șterge.

## Configurarea software-ului stației la sol

Folosiți porturile din coloana **Porturi** a atribuirii. Fluxul sosește de la adresa VPN a dronei.

**QGroundControl**

- **Telemetrie:** QGroundControl ascultă implicit pe UDP 14550, așa că prima dronă se conectează singură. Pentru mai multe drone, deschideți **Setările aplicației → Legături de comunicație**, adăugați o legătură de tipul **UDP** cu portul de telemetrie al atribuirii și conectați-o.
- **Video:** în **Setările aplicației → Video** (sub **General** în versiunile mai vechi), setați **Sursă** la **UDP h.264 Video Stream** și portul UDP la portul video al atribuirii (**URL UDP** `0.0.0.0:<port>` în versiunile actuale). QGroundControl afișează un singur video odată; ca să urmăriți mai multe drone, rulați o a doua instanță sau folosiți un player video pentru celelalte.

**Mission Planner**

- **Telemetrie:** în lista de conexiune din dreapta sus, alegeți **UDP**, selectați **Connect** și introduceți portul de telemetrie al atribuirii. Pentru mai multe drone, conectați-vă o dată pe fiecare port; Mission Planner listează fiecare vehicul după ID-ul de sistem.
- **Video:** faceți clic dreapta pe HUD, alegeți **Video → Set GStreamer Source** și introduceți un pipeline care ascultă pe portul video al atribuirii. Vezi [Mission Planner](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/mission-planner/) pentru pipeline-ul exact.

> **Dați fiecărei drone propriul ID de sistem MAVLink**
>
> Când o stație la sol primește mai multe drone, fiecare controler de zbor are nevoie de un `SYSID_THISMAV` unic (ArduPilot) sau `MAV_SYS_ID` (PX4). În caz contrar, stația la sol le confundă.

Mai multe despre operarea mai multor vehicule dintr-o singură stație: [Streaming către mai multe stații la sol](https://docs.uavmatrix.com/ro/guides/multiple-ground-stations/).

## Pauzarea sau eliminarea unei atribuiri

- Dezactivați **Video** sau **Telemetrie** din tabel ca să opriți acel flux, fără să pierdeți atribuirea sau porturile ei. Faceți asta cât timp drona este online, ca să primească modificarea.
- Selectați pictograma de coș ca să eliminați atribuirea. Porturile devin libere pentru următoarea atribuire către acea stație la sol.

Folosiți caseta de căutare și filtrul **Stare video** (**Tot video**, **Video pornit**, **Video oprit**) ca să găsiți atribuirile dintr-o flotă mare.

![Tabelul Atribuiri de fluxuri cu drone, stații la sol, comutatoarele video și telemetrie și porturile](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Fila Atribuiri de fluxuri: fiecare atribuire listează drona, stația la sol, comutatoarele Video și Telemetrie și porturile ei.*

## Atribuirile de pe pagina dronei

Pe [pagina fiecărei drone](https://docs.uavmatrix.com/ro/fleet-manager/fleet/uav-details/#connected-ground-stations) sunt listate stațiile la sol sub **Stații de sol conectate**, cu aceleași comutatoare și cu **Pauză** / **Reia**. **Adaugă GCS** de acolo creează o atribuire în același fel ca **Adaugă atribuire** de aici, cu următoarele porturi libere de pe acea stație la sol.

## Nu sosește niciun flux?

Vezi [Nicio telemetrie în stația la sol](https://docs.uavmatrix.com/ro/troubleshooting/no-telemetry-in-gcs/) și [Niciun video în stația la sol](https://docs.uavmatrix.com/ro/troubleshooting/no-video-in-gcs/). Cauzele obișnuite sunt un firewall pe laptop care blochează UDP-ul de intrare, software-ul stației la sol care ascultă pe portul greșit sau fluxul oprit în atribuire.

Source: https://docs.uavmatrix.com/ro/fleet-manager/network/stream-bindings/
