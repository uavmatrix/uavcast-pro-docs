# Comenzi de zbor

> Folosiți gadgetul Comenzi de zbor din vizualizarea Zbor a MavCraft GCS ca să puneți pe pauză sau să continuați un vehicul, să schimbați altitudinea sau viteza, să anulați o aterizare și să reluați o misiune oprită.

MavCraft GCS este în alfa. Așteptați-vă la erori și testați cu grijă comenzile din zbor înainte să vă bazați pe ele.

Gadgetul **Comenzi de zbor** este un rând mic de butoane din zbor, din vizualizarea Zbor. Acționează asupra vehiculelor selectate în panoul [Flotă](https://docs.uavmatrix.com/ro/mavcraft/fleet/) sau asupra vehiculului activ, dacă nu este selectat niciunul.

## Gadgetul Comenzi de zbor

![Rândul Comenzi de zbor: un buton Pauză portocaliu, un buton de altitudine care arată 42 m cu o săgeată sus-jos, și un buton de viteză care arată 6.5 m/s cu un indicator. Rândul are un fundal întunecat, rotunjit](https://docs.uavmatrix.com/img/mavcraft/flight-controls-row.webp)

Rândul este un gadget din vizualizarea Zbor. Se află în colțul din dreapta sus, chiar în stânga lui **+ Gadget**, iar vizualizarea Zbor îl pornește o singură dată. Butoanele lui arată valori live: altitudinea și viteza vehiculului pe care îl controlați.

- Îl eliminați ca orice gadget. Ca să-l adăugați la loc, alegeți **Gadget**, apoi **Comenzi de zbor**. Există un singur rând pe vizualizarea Zbor.
- Îl mutați, îi dați stil sau îl blocați ca orice alt gadget. Rândul își ia lățimea de la butoanele sale și nu poate fi redimensionat.
- Faceți clic dreapta pe rând și alegeți **Editează comenzile de zbor** ca să adăugați, să eliminați sau să trageți butoane. Puteți adăuga și propriile butoane de acțiune, apăsate cu aceeași confirmare ca la un panou de control.
- Fiecare fel de vehicul își are propria listă: multicoptere, avioane, avioane VTOL, rovere și bărci, submarine și alte vehicule. **Resetează pentru ...** readuce o listă la valorile implicite.

Rândul arată comenzile integrate de mai jos. O comandă apare doar dacă vehiculele selectate o pot folosi.

| Comandă | Apare când | Funcționează când |
| --- | --- | --- |
| Pauză, apoi Continuă | Vehiculul are un mod Menținere | Pauză: este armat și nu este deja pus pe pauză. Continuă: este pus pe pauză |
| Altitudine | Vehiculul poate schimba altitudinea | Este armat și în zbor |
| Viteză | Vehiculul poate schimba viteza | Este armat |
| Rază | Vehiculul este un avion | Mereu |
| Anulează aterizarea | Vehiculul activ zboară o aterizare dintr-o misiune | Mereu |

## Pauză și Continuare

![Rândul Comenzi de zbor când un vehicul este pus pe pauză: butonul Pauză s-a schimbat într-un buton portocaliu Continuă cu o pictogramă de redare, urmat de butonul de altitudine care arată 42 m și de butonul de viteză care arată 6.5 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-paused.webp)

**Pauză** oprește vehiculele selectate acolo unde se află. Într-o misiune, **Continuă** reia misiunea. Cât timp un vehicul este pus pe pauză, butonul lui Pauză devine **Continuă**, iar butonul rămâne evidențiat.

Acolo unde modul de zbor al vehiculului poate opri pe loc, Pauză îl menține în acel mod. În celelalte moduri, Pauză trece vehiculul în modul lui Menținere. Continuă cere o previzualizare și un glisor, ca celelalte comenzi care trimit ceva vehiculului.

Pauză cere implicit un al doilea clic. Puteți schimba asta din **Editează comenzile de zbor**.

## Schimbarea altitudinii

![Panoul Schimbă altitudinea: o valoare Acum 42 m, un buton minus, un câmp cu 42 și unitatea m, un buton plus, rândul Deasupra punctului de start și un buton portocaliu Mergi la 42 m](https://docs.uavmatrix.com/img/mavcraft/flight-controls-altitude.webp)

Faceți clic pe butonul de altitudine ca să deschideți **Schimbă altitudinea**. Panoul arată altitudinea actuală ca **Acum** și ținta deasupra punctului de start, în unitatea pe care o folosiți. Setați-o cu butoanele **−** și **+** sau scrieți-o, apoi apăsați **Mergi la** noua înălțime. Când ținta este chiar altitudinea actuală, panoul o spune, iar butonul este dezactivat.

Cu mai multe vehicule selectate, panoul pornește de la cel mai înalt. Comanda trece prin aceeași previzualizare ca celelalte comenzi de flotă, ca să verificați fiecare vehicul înainte să glisați ca să trimiteți.

Altitudinea poate fi setată și să crească sau să scadă cu un pas fix la fiecare clic, în loc să deschidă panoul. Alegeți **Pași** pentru asta din **Editează comenzile de zbor**.

## Schimbarea vitezei

![Panoul Viteză față de sol: o valoare Acum 6.5 m/s, un buton minus, un câmp cu 7 și unitatea m/s, un buton plus, și un buton portocaliu Setează 7 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-speed.webp)

Faceți clic pe butonul de viteză ca să deschideți panoul de viteză. Are titlul **Viteză față de sol** pentru majoritatea vehiculelor sau **Viteza aerului** pentru avioane și arată valoarea actuală ca **Acum**. Setați ținta cu **−** și **+** sau scrieți-o, apoi apăsați **Setează** cu noua viteză.

O schimbare de viteză se ia doar în Auto sau Ghidat. În orice alt mod, previzualizarea avertizează că *Nu se ia în ...*, așa că schimbați mai întâi modul.

## Raza (avioane)

Butonul **Rază** apare doar pentru avioane. Setează raza cercului pe care zboară avioanele când orbitează: în Orbitare, Ghidat, Revenire și în orbitările din misiuni. Setați-o și înainte de decolare.

## Orbitează aici

**Orbitează aici** nu este pe rând. Faceți clic dreapta pe un punct de pe hartă și alegeți **Orbitează aici…**. Un card cere raza, sensul, viteza și altitudinea, iar un cerc pe hartă arată orbita, pe care o puteți trage ca s-o redimensionați.

Doar vehiculele care pot orbita un punct oferă această comandă. Pentru un multicopter, joystickul de Gaz tot urcă și coboară în modul cerc, așa că țineți-l centrat cât timp vehiculul orbitează. Previzualizarea spune când un vehicul zboară mai întâi în Ghidat până în centru și abia apoi către cerc.

## Anularea aterizării

**Anulează aterizarea** apare doar cât timp vehiculul activ zboară partea de aterizare a unei misiuni. Este o ratare a apropierii: vehiculul urcă până la altitudinea de anulare a aterizării și zboară din nou aterizarea. Cere implicit un al doilea clic.

Butonul apare doar pentru vehiculele care pot ratarea apropierii, cum ar fi ArduPlane și QuadPlane.

## Reluarea misiunii

**Reia misiunea** este un card din vizualizarea Zbor. Apare după ce o misiune s-a oprit, de exemplu după Revenire, Aterizare sau o dezarmare, și urmărește unde s-a oprit vehiculul:

- Cât timp vehiculul este încă armat, cardul oferă **Continuă misiunea de la WP** și un număr de punct de traseu.
- Odată ce vehiculul este dezarmat, alegeți **Reia de la** un punct de traseu, cu un selector. Cardul poate apoi **Încarcă misiunea de la WP** și spune *Armează vehiculul, apoi pornește misiunea*.
- Când vehiculul a aterizat după ultimul punct de traseu, cardul spune *Aterizat după ultimul punct de traseu* și întreabă dacă să scoată misiunea de pe vehicul. **Păstrează** o lasă acolo.

Reluarea sare peste punctele de traseu deja parcurse și păstrează setările de decolare, de viteză și de cameră ale planului.

Source: https://docs.uavmatrix.com/ro/mavcraft/flight-controls/
