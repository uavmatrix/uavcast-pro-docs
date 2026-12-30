# Întrebări frecvente despre Fleet Manager

> Răspunsuri la întrebările frecvente despre Fleet Manager: limitele de drone, licențele, VPN-ul, stațiile de sol, ArduPilot și PX4, păstrarea datelor și mutarea dronelor.

### Ce trebuie ca să folosesc Fleet Manager?

Un cont UAVmatrix, plus drone cu UAVcast-Pro și cu o licență activată. Licența fiecărei drone trebuie să aparțină unui membru al organizației. Consultați [Licențe și locuri](https://docs.uavmatrix.com/ro/fleet-manager/licenses/).

### Fleet Manager costă în plus?

Nu. Fleet Manager este inclus în licența UAVcast-Pro. Nu există un abonament separat, iar membrii echipei nu plătesc nimic.

### Câte drone pot gestiona?

Fleet Manager nu impune el însuși o limită. Fiecare dronă are nevoie de propria activare a licenței UAVcast-Pro, așa că numărul de drone depinde de licențele și locurile pentru dispozitive pe care le aveți.

### Membrii echipei au nevoie de licență?

Nu. Puteți invita oricâți administratori și observatori aveți nevoie. Consultați [Invitarea echipei](https://docs.uavmatrix.com/ro/fleet-manager/team/).

### Ce roluri există?

**Proprietar**, **Administrator** și **Observator**. Nu există rolul „Membru”. Consultați [Roluri și permisiuni](https://docs.uavmatrix.com/ro/fleet-manager/team/roles-and-permissions/).

### De unde vine codul de asociere?

De la dronă. În UAVcast-Pro, deschideți **Gestionarea flotei → Conectează-te la Fleet Manager**. Apare un cod de 8 cifre, valabil 5 minute. Îl introduceți în Fleet Manager la **Flotă → Asociază dispozitiv**. Consultați [Adăugarea primei drone](https://docs.uavmatrix.com/ro/fleet-manager/pair-uav/).

### Fleet Manager funcționează prin 4G/LTE?

Da. Drona se conectează spre exterior la Fleet Manager pe TCP 8883, deci funcționează și în spatele NAT-ului operatorului mobil, fără IP public. Operatorul mobil nu trebuie să blocheze portul 8883.

### Am nevoie de un VPN?

Nu. Fleet Manager nu mai rulează propriul VPN. Afișează dronele pe hartă și le controlează prin conexiunea lor criptată, fără nimic de configurat. Pentru a zbura din MavCraft, conectați-vă prin **Direct link**, care nu are nevoie de VPN. Doar QGroundControl și Mission Planner au nevoie de o rețea până la dronă, iar pentru asta folosiți propriul VPN Tailscale sau ZeroTier al dronei. Consultați [Conectarea unei stații de sol](https://docs.uavmatrix.com/ro/fleet-manager/connect-gcs/).

### O stație de sol poate primi mai multe drone?

Da. În MavCraft, conectați fiecare dronă prin Connect ID. Pentru QGroundControl sau Mission Planner prin propriul VPN, adăugați în UAVcast-Pro câte o destinație pentru fiecare dronă, fiecare cu propriile porturi. Consultați [Transmiterea către mai multe stații de sol](https://docs.uavmatrix.com/ro/guides/multiple-ground-stations/).

### Pot folosi propria rețea ZeroTier sau Tailscale?

Da. Configurați Tailscale sau ZeroTier în UAVcast-Pro, iar Fleet Manager nu o atinge. Asocierea nu mai are un pas pentru VPN, iar Fleet Manager nu mai rulează propriul VPN, deci propria rețea este modul prin care QGroundControl sau Mission Planner ajung la dronă.

### Funcționează cu ArduPilot și PX4?

Fleet Manager funcționează cu orice controler de zbor MAVLink cu care vorbește UAVcast-Pro, ArduPilot sau PX4: harta în timp real, telemetria, starea și terminalul sunt aceleași. Comenzile de mod de zbor folosesc modurile ArduPilot pentru Copter, Plane, Rover și Sub, iar lista comenzilor de misiune urmează denumirea ArduPilot. Așadar, pe PX4 schimbați modurile și planificați misiunile din stația de sol.

### Pot zbura o dronă doar din Fleet Manager?

Fleet Manager poate schimba modurile de zbor, poate armare dronele și poate porni, pune pe pauză și opri misiunile. Nu este făcut pentru comandă manuală cu manșele. Păstrați întotdeauna un pilot cu o stație de sol sau un emițător RC în control și respectați reglementările locale.

### Cât timp este păstrat istoricul zborurilor?

Până la 1 an, implicit. Proprietarii și administratorii o pot reduce la 7, 14, 30, 60 sau 90 de zile sau la 6 luni. Consultați [Istoricul zborurilor](https://docs.uavmatrix.com/ro/fleet-manager/map/flight-history/#how-long-history-is-kept).

### Pot exporta jurnalele de zbor?

Deocamdată nu. Fleet Manager reproduce zborurile pe hartă, dar nu exportă fișiere și nu stochează `.tlog`, DataFlash sau video.

### Fleet Manager trimite alerte prin e-mail?

Încă nu. Starea este afișată în timp real pe hartă, în lista flotei și pe paginile dronelor. Consultați [Indicatoarele de stare și notificările](https://docs.uavmatrix.com/ro/fleet-manager/alerts-and-status/).

### Ce se întâmplă când o dronă își pierde conexiunea?

După 20 de secunde fără date, drona apare ca **OFFLINE**, iar când legătura revine se reconectează singură. Failsafe-urile controlerului de zbor decid ce face aeronava; Fleet Manager nu trimite nicio comandă la pierderea conexiunii.

### Cum mut o dronă într-o altă organizație?

Eliminați-o din organizația actuală (aceasta îi șterge istoricul de acolo), apoi asociați-o în cea nouă. Consultați [Eliminarea sau transferul unei drone](https://docs.uavmatrix.com/ro/fleet-manager/fleet/remove-or-transfer/).

### Licențele au fost cumpărate cu alt e-mail. Ce fac?

Invitați în organizație acel e-mail sau cereți suportului UAVmatrix să adauge e-mailul ca e-mail suplimentar de licență la contul Fleet Manager. Consultați [Licențe cumpărate cu alt e-mail](https://docs.uavmatrix.com/ro/fleet-manager/licenses/#licenses-bought-with-another-email).

### Există o aplicație mobilă?

Există o [vizualizare simplificată](https://docs.uavmatrix.com/ro/fleet-manager/lite-view/), potrivită pentru telefon, în browser.

### Datele mele sunt în siguranță?

Fiecare dronă are propriul certificat TLS de client, comunică cu Fleet Manager prin propria conexiune criptată, iar rolurile sunt aplicate pe server. Consultați [Securitate și confidențialitate](https://docs.uavmatrix.com/ro/fleet-manager/security/).

Source: https://docs.uavmatrix.com/ro/fleet-manager/faq/
