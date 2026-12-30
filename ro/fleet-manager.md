# Fleet Manager

> UAVmatrix Fleet Manager urmărește fiecare dronă cu UAVcast-Pro pe o hartă în timp real, cu control de la distanță, misiuni, conexiuni cu stațiile de sol și roluri în echipă.

UAVmatrix Fleet Manager este o aplicație web la [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/), pentru conducerea mai multor drone dintr-un singur loc. Fiecare dronă cu UAVcast-Pro poate fi asociată organizației. După aceea vedeți drona pe o hartă în timp real, îi deschideți terminalul, trimiteți comenzi, încărcați misiuni și direcționați video și telemetria către stațiile de sol folosite de piloți.

![Panoul de control Fleet Manager cu carduri de statistici, lista Starea dronelor și Activitate recentă](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard.webp)

*Panou de control: carduri de statistici, lista Starea dronelor și Activitate recentă de la mai mulți membri ai echipei.*

## Ce puteți face cu aplicația

[Adăugarea primei droneAsociați o dronă cu UAVcast-Pro printr-un cod de 8 cifre, în aproximativ două minute.](https://docs.uavmatrix.com/ro/fleet-manager/pair-uav/)[Urmăriți flota în timp realFiecare dronă pe aceeași hartă, cu inele de stare, un traseu de 5 minute și modul de urmărire.](https://docs.uavmatrix.com/ro/fleet-manager/map/)[Controlați dronele de la distanțăModuri de zbor, armare și dezarmare, misiuni și calibrare înainte de zbor din browser.](https://docs.uavmatrix.com/ro/fleet-manager/fleet/remote-control/)[Conectarea unei stații de solZburați din MavCraft prin Direct link sau din QGroundControl ori Mission Planner prin propriul VPN.](https://docs.uavmatrix.com/ro/fleet-manager/connect-gcs/)[Invitați-vă echipaRoluri de Proprietar, Administrator și Observator pentru fiecare organizație.](https://docs.uavmatrix.com/ro/fleet-manager/team/)[Planificați misiuniTrasați punctele de traseu, salvați misiunile pentru organizație și încărcați-le pe orice dronă.](https://docs.uavmatrix.com/ro/fleet-manager/missions/)

## Cum funcționează împreună

Fleet Manager nu comunică niciodată direct cu controlerul de zbor. Aceasta este treaba UAVcast-Pro de pe calculatorul companion al dronei, care menține o singură conexiune criptată către Fleet Manager:

1. **Asocierea.** UAVcast-Pro cere un cod de asociere de la Fleet Manager. Introduceți codul în Fleet Manager. Apoi Fleet Manager oferă dronei propriul certificat de client.
2. **Canalul de control.** Drona se conectează la brokerul MQTT al Fleet Manager prin TLS, pe portul **8883**, autentificată cu acel certificat. Telemetria, heartbeat-urile, comenzile, sesiunile de terminal și accesul de la distanță la interfața web UAVcast-Pro trec prin această conexiune. Funcționează prin NAT și rețele mobile, pentru că drona se conectează întotdeauna spre exterior.
3. **Software de control la sol (opțional).** Ca să zburați drona și din software-ul de pe propriul calculator, MavCraft se conectează prin **Direct link**, iar QGroundControl sau Mission Planner prin propriul VPN al dronei. Fleet Manager nu are nevoie de niciuna dintre acestea ca să afișeze și să controleze drona. Consultați [Conectarea unei stații de sol](https://docs.uavmatrix.com/ro/fleet-manager/connect-gcs/).

## Concepte

| Termen | Ce înseamnă în Fleet Manager |
| --- | --- |
| **Organizație** | Compania sau echipa. Dronele, misiunile și membrii aparțin unei singure organizații. Fiecare utilizator poate deține o organizație și poate fi membru în oricâte alte organizații. |
| **UAV** | O dronă (sau rover, barcă ori alt vehicul) cu UAVcast-Pro, asociată la o singură organizație în același timp. Fleet Manager o identifică printr-un ID de dispozitiv pe care UAVcast-Pro îl derivă din seria procesorului calculatorului companion și din discul de pornire, astfel că își păstrează identitatea după reporniri și schimbări de rețea. |
| **Asociere** | Legarea unei drone de o organizație, cu un cod de 8 cifre afișat de UAVcast-Pro. Codul este valabil 5 minute. |
| **Stație de sol (GCS)** | Un laptop sau PC cu MavCraft, QGroundControl, Mission Planner sau similar, care primește video și telemetria unei drone. Consultați [Conectarea unei stații de sol](https://docs.uavmatrix.com/ro/fleet-manager/connect-gcs/). |
| **Connect ID** | Codul care identifică legătura directă a unei drone. Lipiți-l în MavCraft ca să zburați drona fără VPN. |
| **Roluri** | **Proprietar**, **Administrator** sau **Observator**, setate pe organizație. Observatorii pot urmări; administratorii și proprietarul pot asocia, controla și configura. Consultați [Roluri și permisiuni](https://docs.uavmatrix.com/ro/fleet-manager/team/roles-and-permissions/). |
| **Licențe și locuri** | Fiecare dronă asociată are nevoie de o licență UAVcast-Pro activă, deținută de un membru al organizației. Membrii echipei nu consumă locuri. Consultați [Licențe](https://docs.uavmatrix.com/ro/fleet-manager/licenses/). |
| **Stare și alerte** | Stare online, offline, fără MAVLink și avertismente GPS pe hartă și în lista flotei, plus anunțuri de sistem. Consultați [Indicatoarele de stare și notificările](https://docs.uavmatrix.com/ro/fleet-manager/alerts-and-status/). |

## Ce aveți nevoie

Fleet Manager este inclus în licența UAVcast-Pro: fără abonament separat, fără locuri suplimentare.

> Fleet Manager este inclus cu o licență UAVcast-Pro. Fiecare dronă asociată are nevoie de una.
>
> [Cumpărați UAVcast-Pro](https://uavmatrix.com/ro/checkout) · [Vedeți planurile și prețurile](https://uavmatrix.com/ro/products)

- Un cont UAVmatrix (același pe care îl folosiți la [uavmatrix.com](https://uavmatrix.com/) pentru a cumpăra licențe).
- Cel puțin un calculator companion cu UAVcast-Pro instalat și cu licența activată. Consultați [Instalarea](https://docs.uavmatrix.com/ro/get-started/installation/) și [Activarea licenței](https://docs.uavmatrix.com/ro/get-started/license-activation/).
- Internet pe dronă, cu HTTPS de ieșire (443) și TCP **8883** deschise.

## Pentru început

1. [Configurarea organizației](https://docs.uavmatrix.com/ro/fleet-manager/set-up-organization/)
2. [Adăugarea primei drone](https://docs.uavmatrix.com/ro/fleet-manager/pair-uav/)
3. [Conectarea unei stații de sol](https://docs.uavmatrix.com/ro/fleet-manager/connect-gcs/)
4. [Invitarea echipei](https://docs.uavmatrix.com/ro/fleet-manager/team/)

Source: https://docs.uavmatrix.com/ro/fleet-manager/
