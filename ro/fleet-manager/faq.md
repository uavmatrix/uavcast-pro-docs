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

### Am nevoie de VPN?

Doar pentru a trimite video și telemetria de la drone către stațiile de sol prin Fleet Manager. Harta, telemetria, comenzile, misiunile, terminalul și accesul de la distanță la UAVcast-Pro funcționează toate fără el. Consultați [Rețea și VPN](https://docs.uavmatrix.com/ro/fleet-manager/network/).

### O stație de sol poate primi mai multe drone?

Da. Fiecare [atribuire de flux](https://docs.uavmatrix.com/ro/fleet-manager/network/stream-bindings/) primește propriul bloc de porturi pe acea stație de sol, cu loc pentru a doua cameră și pentru audio. Prima dronă folosește 5600 / 14550.

### Pot folosi în continuare propria rețea ZeroTier sau Tailscale?

Da, dacă nu aveți nevoie de atribuirile de fluxuri din Fleet Manager. Puteți refuza VPN-ul la asociere. Dacă îl acceptați, o dronă deja într-o rețea Tailscale este mutată în rețeaua organizației. O dronă din ZeroTier își păstrează rețeaua ZeroTier și se alătură rețelei organizației alături de aceasta; ZeroTier este părăsit doar când dezasociați drona.

### Funcționează cu ArduPilot și PX4?

Fleet Manager funcționează cu orice controler de zbor MAVLink cu care vorbește UAVcast-Pro, ArduPilot sau PX4: harta în timp real, telemetria, starea, terminalul și atribuirile de fluxuri sunt aceleași. Comenzile de mod de zbor folosesc modurile ArduPilot pentru Copter, Plane, Rover și Sub, iar lista comenzilor de misiune urmează denumirea ArduPilot. Așadar, pe PX4 schimbați modurile și planificați misiunile din stația de sol.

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

Fiecare dronă are propriul certificat TLS de client, fiecare organizație are propriul VPN criptat, iar rolurile sunt aplicate pe server. Consultați [Securitate și confidențialitate](https://docs.uavmatrix.com/ro/fleet-manager/security/).

Source: https://docs.uavmatrix.com/ro/fleet-manager/faq/
