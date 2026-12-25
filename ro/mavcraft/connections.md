# Conexiuni

> Conectați MavCraft GCS prin USB, UDP sau TCP, sau la o dronă UAVcast prin 4G sau 5G, cu Connect ID-ul ei. Adăugați vehicule, salvați flote și încercați demo-ul.

Deschideți panoul **Conexiuni** făcând clic pe indicatorul de legătură din bara de sus. Acesta arată la ce sunteți conectat și tot de aici vă conectați, adăugați vehicule și încercați demo-ul.

![Panoul Conexiuni, conectat la o legătură UDP](https://docs.uavmatrix.com/ro/assets/images/drawer-link-01990e5146102dbd78e867cfed374fa8.webp)

## Două moduri de conectare

Secțiunea **Conectare** are două file:

- **Local:** un vehicul din apropiere, prin USB, un radio de telemetrie, Wi-Fi sau un port de rețea de pe acest calculator.
- **UAVcast 4G/5G:** o dronă cu UAVcast-Pro oriunde pe internet, prin 4G sau 5G, fără redirecționare de porturi și fără VPN.

## Conectarea unei legături locale

![Panoul Conectare din fila Local: un buton Găsește vehiculul, caseta Conectează la pornire și alegerile de conexiune manuală Serial, UDP și TCP, cu un port de ascultare și un buton Conectează](https://docs.uavmatrix.com/img/mavcraft/connections-local.webp)

1. Deschideți **Conexiuni** și rămâneți pe fila **Local**.

2. Faceți clic pe **Găsește vehiculul**. MavCraft caută un vehicul pe UDP 14550, pe TCP 5760 și pe piloții automați USB sau pe radiourile de telemetrie. Bifați **Conectează la pornire** dacă vreți ca asta să se întâmple de fiecare dată când se deschide aplicația.

3. Sau alegeți o legătură din **Recente**, ori deschideți **Conexiune manuală** și alegeți tipul:

   - **Serial:** alegeți portul și rata baud (de la 9600 la 921600).
   - **UDP:** portul de ascultare (14550 este cel obișnuit).
   - **TCP:** gazda și portul. Simulatorul ascultă pe TCP 5760.

## Conectarea la o dronă UAVcast (4G/5G)

Mai întâi, pe dronă:

![Pagina Stații la sol din UAVcast-Pro: comutatorul Legătură directă este pornit, iar caseta Connect ID are un buton Copiază](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-direct-link.webp)

1. În UAVcast-Pro, deschideți **Stații la sol**.
2. Porniți **Legătură directă** și copiați **Connect ID**-ul dronei. Are 64 de caractere, folosind cifrele de la 0 la 9 și literele de la a la f.

Apoi, în MavCraft:

![Panoul Conectare prin legătură, cu fila UAVcast 4G/5G selectată: o casetă Connect ID, un câmp Nume, butonul Adaugă vehicul dezactivat și legătura Arată Connect ID al acestui calculator](https://docs.uavmatrix.com/img/mavcraft/connections-uavcast.webp)

1. Deschideți **Conexiuni** și alegeți fila **UAVcast 4G/5G**.
2. Lipiți Connect ID-ul. Dați dronei un nume, dacă doriți, și apăsați **Conectează**.
3. MavCraft arată **Se așteaptă aprobarea** și un cod de aprobare. În UAVcast-Pro, la **Stații la sol › Legătură directă**, introduceți acest cod în cererea afișată și permiteți conexiunea.

![Solicitarea de aprobare din UAVcast-Pro: o cerere MavCraft care vrea să se conecteze, cu șase casete pentru codul de 6 cifre și butoanele Refuză, Permite doar vizualizarea și Permite](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-approve.webp)

După ce permiteți, telemetria și video-ul pornesc singure. Indicatorul arată dacă drumul este **Direct** sau **Releu**. Releul se folosește doar când un drum direct este blocat, iar legătura rămâne criptată în ambele cazuri.

Dacă aveți nevoie de un cod, puteți copia și Connect ID-ul acestui calculator cu **Arată Connect ID al acestui calculator**. Permiteți doar o cerere care arată codul pe care îl așteptați, pentru că numele pot fi falsificate.

> **notă**
>
> Pornirea Legăturii directe pe dronă necesită un cont de administrator în UAVcast-Pro. Legătura rămâne oprită pe o dronă fără unul.

## Adăugarea unui vehicul

Faceți clic pe **Adaugă vehicul** ca să zburați cu mai multe vehicule deodată. Vehiculele deja conectate rămân conectate. Cel nou se alătură singur flotei, pe legătura lui: un Connect ID din fila UAVcast sau un port UDP, o adresă TCP ori un port USB din fila Local.

Fiecare vehicul are nevoie de propria legătură. Dacă două vehicule au același ID de sistem, MavCraft vă propune să dați unuia dintre ele un ID nou, ceea ce repornește pilotul automat al dronei respective. Drona trebuie mai întâi dezarmată.

## Cardul de stare

![Cardul de stare cât timp sunteți conectat: o etichetă Conectat cu un buton Deconectează, un buton de salvare și Adaugă vehicul, și un rând de legătură UDP cu meniul său ⋯](https://docs.uavmatrix.com/img/mavcraft/connections-status.webp)

Cardul de stare din partea de sus arată câte legături sunt deschise și câte vehicule sunt OK, în așteptare sau pierdute. Fiecare legătură este un rând:

- **Filtrează vehiculele** găsește un vehicul după nume sau după legătură.
- Meniul **⋯** de pe un rând are acțiunile legăturii respective, cum ar fi copierea Connect ID-ului sau închiderea legăturii.
- Faceți **dublu clic** pe un nume ca să-l redenumiți.
- **Deconectează tot** închide toate legăturile.

## Flote salvate

![Secțiunea Flote salvate, cu o flotă numită Echipa de releveu, trei legături și butoane pentru salvarea ei într-un fișier, ștergerea ei și deschiderea ei, plus Deschide fișierul flotei](https://docs.uavmatrix.com/ro/img/mavcraft/settings/link-fleets.webp)

**Flote salvate** păstrează un set de legături sub un singur nume, ca să deschideți mai multe vehicule împreună. Conectați dronele, apoi apăsați butonul de salvare de lângă **Adaugă vehicul**. Faceți clic pe **Deschide** ca să vă conectați din nou la toate, sau salvați flota într-un fișier și deschideți-l pe alt calculator.

## Poziția dumneavoastră

![Secțiunea Poziția dumneavoastră: sursa GPS pe serial/USB, portul serial, baud 9600, fără poziție încă și Poziție pierdută după 3 secunde](https://docs.uavmatrix.com/ro/img/mavcraft/settings/link-position.webp)

Îi spune MavCraft unde sunteți **dumneavoastră**. Funcția Urmărește-mă și trackerele de antenă au nevoie de ea. Alegeți o **Sursă**:

- **GPS pe serial/USB:** un receptor GPS conectat la acest calculator.
- **NMEA prin TCP** sau **UDP:** o aplicație de pe telefon care trimite GPS-ul său prin Wi-Fi.
- **Locația acestui calculator:** simplu, dar adesea precis doar la zeci de metri.

**Poziție pierdută după** este cât timp așteaptă Urmărește-mă o poziție nouă înainte ca vehiculul să se oprească și să staționeze.

## Demo

![Secțiunea Demo din panoul Conexiuni: butonul Pornește modul demo și un buton care deschide mai multe simulatoare, cu o scurtă descriere](https://docs.uavmatrix.com/img/mavcraft/connections-demo.webp)

**Demo** pornește patru drone simulate care zboară singure pe o misiune, cu video, avertismente și trafic aerian simulat. Nimic de aici nu atinge hardware real. Puteți prelua oricând controlul: schimbați modul, armați sau încărcați o misiune. Conectarea unui vehicul real încheie demo-ul.

- **Pornește modul demo** pornește demo-ul cu patru drone.
- Sub **Mai multe simulatoare** puteți porni un singur simulator ArduCopter sau PX4, un roi de la 2 la 20 de multicoptere sau un zbor cu balon ori cu rachetă.
- Pentru un roi, alegeți numărul de multicoptere, așezarea la sol (linie, grilă sau cerc) și distanța dintre ele, de la 3 la 50 m.

Demo-ul se marchează singur peste tot unde rulează. Opriți-l din același loc.

## Avansat

**Avansat** conține setările pe care majoritatea oamenilor nu le schimbă niciodată.

### Stația la sol

![Setările stației la sol: ID sistem MAVLink 255, Emite heartbeat pornit, Doar vizualizare pe acest dispozitiv oprit](https://docs.uavmatrix.com/ro/img/mavcraft/settings/link-ground-station.webp)

- **ID sistem MAVLink:** ID-ul cu care trimite această aplicație, de la 1 la 255. 255 este ID-ul obișnuit al stației la sol. Folosiți altul când două stații la sol controlează același vehicul.
- **Emite heartbeat:** îi spune vehiculului că există o stație la sol. [Failsafe-ul GCS](https://docs.uavmatrix.com/ro/mavcraft/settings/safety/#gcs-link) are nevoie de el.
- **Doar vizualizare pe acest dispozitiv:** oprește această aplicație din a trimite orice care modifică vehiculul. Pe o legătură UDP sau TCP simplă, asta o impune doar MavCraft, nu vehiculul.

### Redirecționarea MAVLink

![Setările de redirecționare MAVLink: Activează oprit și gazda localhost:14445](https://docs.uavmatrix.com/ro/img/mavcraft/settings/link-forwarding.webp)

Trimite mai departe tot ce trimite vehiculul către un alt program, de exemplu QGroundControl sau propriul dumneavoastră script. Scrieți adresa și portul programului în **Nume gazdă**.

```python
from pymavlink import mavutil

link = mavutil.mavlink_connection("udpin:0.0.0.0:14445")
link.wait_heartbeat()
print("Vehicle", link.target_system)
```

### Cursor-on-Target (TAK)

![Setările Cursor-on-Target: Trimite vehiculele oprit, adresa 239.2.3.1:6969, indicativul UAV și Arată ca Prietenos](https://docs.uavmatrix.com/ro/img/mavcraft/settings/link-cot.webp)

Arată vehiculele dumneavoastră pe hartă în ATAK, WinTAK și iTAK.

1. Porniți **Trimite vehiculele**.
2. Lăsați adresa `239.2.3.1:6969` dacă dispozitivele TAK sunt în aceeași rețea. Altfel, scrieți adresa unui dispozitiv TAK sau a intrării UDP a unui server TAK.
3. Alegeți **Indicativ**. La el se adaugă ID-ul vehiculului, de exemplu UAV-1.

### Ratele de telemetrie

![Setările ratelor de telemetrie: Rate Auto, circa 3.7 kB/s de la vehicul](https://docs.uavmatrix.com/ro/img/mavcraft/settings/link-rates.webp)

Cât de des trimite vehiculul datele sale. **Auto** este potrivit pentru majoritatea legăturilor. Alegeți **Personalizat** pentru un radio lent și coborâți ratele până când estimarea se încadrează. Un radio la 57600 baud transportă circa 5 kB/s. **Vehicul** lasă ratele așa cum le are vehiculul.

### Semnarea mesajelor

![Setările semnării mesajelor: un câmp pentru parolă cu Creează cheia și Cheie aleatorie, cheia, Trimite cheia la vehicul, Elimină cheia de pe vehicul, Semnează legăturile mele și Acceptă mesajele nesemnate](https://docs.uavmatrix.com/ro/img/mavcraft/settings/link-signing.webp)

Cu semnarea pornită, doar o stație la sol cu aceeași cheie poate comanda vehiculul.

1. Conectați-vă printr-o legătură de încredere, cum ar fi USB.
2. Scrieți o parolă și faceți clic pe **Creează cheia**, sau faceți clic pe **Cheie aleatorie**.
3. Faceți clic pe **Trimite cheia la vehicul**.
4. Porniți **Semnează legăturile mele** și conectați-vă din nou.

Aceeași parolă dă aceeași cheie în Mission Planner. Păstrați o copie a ei. Dacă pierdeți cheia, conectați-vă la un vehicul ArduPilot prin USB, care funcționează fără ea, și eliminați cheia de acolo.

Source: https://docs.uavmatrix.com/ro/mavcraft/connections/
