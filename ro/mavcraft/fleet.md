# Flotă

> Folosiți panoul Flotă din vizualizarea Zbor a MavCraft GCS ca să selectați, să comandați și să zburați mai multe drone, să conduceți o formație și să trimiteți un singur plan unei flote.

MavCraft GCS este în alfa. Așteptați-vă la erori și testați cu grijă orice flux de lucru nou înainte să vă bazați pe el.

Panoul **Flotă** listează fiecare vehicul pe care l-ați asociat cu MavCraft GCS. Alegeți unul sau mai multe vehicule din el, apoi trimiteți-le comenzi, zburați-le în formație sau dați-le același plan.

## Panoul Flotă

![Panoul Flotă din vizualizarea Zbor, cu patru vehicule: Copter 1 este activ și armat la 42 m, cu 76 la sută baterie; Copter 2 este și el armat și selectat; Copter 3 este dezarmat în Orbitare, cu un avertisment de baterie; Copter 4 este armat, cu o legătură învechită. Bara de comenzi se află jos, în panou](https://docs.uavmatrix.com/img/mavcraft/fleet-panel.webp)

Fiecare rând arată un vehicul:

- Numele său, cu **ACTIV** și o coroană pe vehiculul activ.
- Modul de zbor, altitudinea față de punctul de start și distanța până la punctul de start, sau un avertisment precum *Baterie la 31%*.
- **ARMAT** sau **Dezarmat**, nivelul bateriei și un punct pentru legătură: verde când datele sunt actuale, chihlimbariu când sunt învechite, roșu când legătura s-a pierdut.

Antetul panoului arată câte vehicule sunt selectate din totalul lor.

## Selectarea și activarea unui vehicul

- Faceți clic pe un rând ca să selectați vehiculul respectiv. Shift-clic sau Ctrl-clic adaugă un vehicul la selecție.
- Faceți dublu clic pe un rând, sau apăsați Enter pe el, ca să faceți vehiculul respectiv **activ**. HUD-ul, Setup-ul și Parametrii urmăresc vehiculul activ, în afară de cazul în care țineți HUD-ul pe un vehicul cu **Menține HUD pe acest vehicul**.
- **Selectează tot** alege fiecare vehicul. **Golește** golește selecția.
- Cu două sau mai multe vehicule selectate, **Salvează ca grup** dă un nume selecției. Grupurile salvate apar ca etichete deasupra rândurilor: faceți clic pe o etichetă ca să selectați membrii ei, iar butonul ei de ștergere scoate grupul.
- Faceți clic dreapta pe un rând ca să deschideți meniul lui.

![Meniul clic dreapta pentru Copter 2 din panoul Flotă: Arată pe hartă, Fă activ, Menține HUD pe acest vehicul, Urmărește-mă, Conduce o formație, Setup, Parametri, Video, Nume și culoare, Pictograma vehiculului, Etichete vehicul, Grupuri, Mod, Revenire la lansare, Aterizare, Oprește și menține, Deconectează și Dezasociază](https://docs.uavmatrix.com/img/mavcraft/fleet-menu.webp)

Meniul are aceste acțiuni pentru un singur vehicul:

- **Arată pe hartă** centrează harta pe vehicul și o urmărește.
- **Fă activ**, **Menține HUD pe acest vehicul**, **Setup**, **Parametri** și **Video**.
- **Urmărește-mă…** și **Conduce o formație**.
- **Nume și culoare**, **Pictograma vehiculului**, **Etichete vehicul** și **Grupuri**.
- **Mod**, **Revenire la lansare**, **Aterizare** și **Oprește și menține**, care acționează doar asupra acestui vehicul.
- **Deconectează** încetează să mai asculte vehiculul, dar îl păstrează asociat. **Dezasociază** îl scoate din flotă.

## Comandarea selecției

Bara de comenzi din partea de jos a panoului trimite comenzi vehiculelor selectate. Dacă nu este selectat nimic, trimite comenzi întregii flote, iar eticheta spune asta (*Comandă, toate cele 4 vehicule*).

![Bara de comenzi a flotei pentru două vehicule selectate: butoanele Armează, Decolare, Misiune, Mod, RTL, Aterizare și Dezarmează pe un rând; dedesubt un buton Formație și o bară roșie Ține apăsat ca să oprești tot](https://docs.uavmatrix.com/img/mavcraft/fleet-command-bar.webp)

Butoanele sunt **Armează**, **Decolare**, **Misiune**, **Mod**, **RTL**, **Aterizare** și **Dezarmează**. **Mod** listează modurile de zbor pe care le au în comun toate țintele, apoi pe cele pe care le au doar unele dintre ele.

Fiecare comandă deschide o previzualizare înainte ca ceva să fie trimis. Previzualizarea spune ce se întâmplă cu fiecare vehicul, de exemplu *Aterizează aici de la 40 m*, și listează orice vehicul care este sărit și de ce, cum ar fi *Deja dezarmat*. Puteți eșalona altitudinile, astfel încât fiecare vehicul să urce cu un pas mai sus decât cel dinainte, și puteți seta un interval de pornire în secunde, ca vehiculele să pornească unul după altul. Glisați ca să trimiteți.

**Ține apăsat ca să oprești tot** oprește fiecare vehicul armat acolo unde se află. Țineți apăsat o secundă.

## Zborul în formație

O formație are un lider și aripi. Liderul zboară ca de obicei, iar aripile își păstrează locurile în jurul lui.

![Dialogul Zboară în formație: Copter 1 ca lider, forma V selectată, distanța 15 m și straturile de altitudine de 5 m. Copter 2 este bifat ca aripă la stratul 1 și cu 5 m mai sus; Copter 3 este bifat dar nu zboară; Copter 4 nu este bifat. Un glisor de jos spune Glisează ca să pornești cu 1 aripă](https://docs.uavmatrix.com/img/mavcraft/fleet-formation.webp)

Ca să porniți o formație:

1. Selectați vehiculele, două sau mai multe, și alegeți **Formație** din bara de comenzi. Sau faceți clic dreapta pe un vehicul și alegeți **Conduce o formație**.
2. Alegeți **Liderul**. Vehiculul activ este ales primul.
3. Alegeți o formă: V, Linie alăturată, Coloană, Eșalon dreapta, Eșalon stânga, Romb, Cutie sau Cerc.
4. Setați **Distanța**, de la 5 la 200 m între locurile vecine, și **Straturile de altitudine**, de la 0 la 20 m, ca două aripi să nu zboare niciodată la aceeași înălțime.
5. Bifați aripile. O aripă trebuie să fie armată și în zbor, cu o poziție, ca să se alăture. Un vehicul care nu este pregătit spune de ce, cum ar fi *Nu zboară*.
6. Glisați ca să porniți.

De atunci, aripile trec în Ghidat și urmăresc poziția și direcția liderului. Zborul către un punct, Misiunea și Menținerea trimise grupului merg către lider, iar aripile îl urmează. Revenirea, aterizarea și schimbările de mod merg către fiecare vehicul. O aripă iese din formație când modul ei se schimbă sau când îi trimiteți o comandă proprie. Avioanele zboară într-un punct din fața locului lor și accelerează sau încetinesc ca să-l păstreze.

**Oprește** din bara formației, din panoul Flotă, încheie formația, iar aripile rămân pe loc până le trimiteți o comandă. Dacă liderul se pierde sau se dezarmează, fiecare aripă staționează.

## Trimiterea unui singur plan către o flotă

În vizualizarea Plan, butonul **Către flotă** din bara de instrumente trimite un singur plan mai multor vehicule, fiecare pe propriul traseu. Are nevoie de două sau mai multe vehicule în flotă.

![Bara de instrumente din Plan, cu filele Misiune, Geofence și Punct de adunare, butoanele Citește și Scrie, butonul Către flotă cu o pictogramă de grup și un buton Zboară parțial vizibil](https://docs.uavmatrix.com/img/mavcraft/fleet-to-fleet.webp)

Fiecare vehicul primește propria copie a planului. Alegeți cum se împart traseele:

- **Unul lângă altul** dă fiecărui vehicul întregul plan, mutat lateral față de următorul, cu un spațiu între trasee.
- **Benzi împărțite** împarte punctele de traseu, astfel încât fiecare vehicul zboară propria serie de benzi de releveu.

Puteți seta și pasul de altitudine între vehicule, intervalul de pornire în secunde și distanța la care trebuie să rămână traseele unul de altul. Înainte ca ceva să fie trimis, MavCraft verifică traseele unul față de altul în timp și avertizează dacă două vehicule se apropie mai mult decât distanța de păstrat.

## Adăugarea unei drone

![Antetul panoului Flotă: titlul Flotă, un contor 2 din 4 selectate, butoanele Golește și Selectează tot, un buton + Adaugă, și pictogramele de minimizare și de deschidere într-o fereastră](https://docs.uavmatrix.com/img/mavcraft/fleet-add.webp)

Faceți clic pe **+ Adaugă** din antetul panoului Flotă ca să conectați încă un vehicul lângă cele deja conectate. Introduceți ID-ul Connect, portul UDP, adresa TCP sau portul USB. Același formular se deschide cu **Adaugă vehicul** din panoul Conexiuni.

Vehiculele pe care MavCraft le aude pe o legătură, dar care nu sunt în flotă, apar la **Vehicul nou văzut**. Doar vehiculele pe care le adăugați primesc comenzi. Un vehicul care are același ID de sistem cu alt vehicul vă cere să-i dați un ID nou.

## Minimizarea și scoaterea în fereastră

Antetul panoului Flotă mai are două butoane:

- **Minimizează** mută flota în bara de navigare.
- **Deschide flota în fereastra ei** arată panoul într-o fereastră separată. Selecția și setările de urmărire rămân sincronizate între fereastra principală și fereastra Flotă.

Pentru comenzile din zbor care acționează asupra vehiculelor selectate, vezi [Comenzi de zbor](https://docs.uavmatrix.com/ro/mavcraft/flight-controls/).

Source: https://docs.uavmatrix.com/ro/mavcraft/fleet/
