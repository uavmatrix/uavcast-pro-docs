# Fila Planificarea misiunii

> Planificați o misiune cu puncte de traseu în fila Planificarea misiunii din UAVcast-Pro, setați cadrul și raza altitudinii, salvați-o ca fișier .waypoints și încărcați-o pe controlerul de zbor ArduPilot.

Fila Planificarea misiunii vă permite să planificați în browser o misiune simplă cu puncte de traseu și să o încărcați pe controlerul de zbor prin UAVcast-Pro, de oriunde este accesibilă interfața web. Misiunile se salvează în același format `.waypoints` (QGC WPL 110) pe care îl folosesc Mission Planner și QGroundControl, deci le puteți muta între programe. Deschideți **Harta de zbor → Planificarea misiunii**.

![Fila Planificarea misiunii cu o hartă prin satelit, un tabel de puncte de traseu gol și butoanele Salvează, Deschide, Încarcă, Citește și Șterge](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--mission-planner.webp)

*Harta de zbor → Planificarea misiunii înainte de a adăuga vreun punct de traseu. Faceți clic pe hartă ca să adăugați unul.*

## Planificarea unei misiuni

1. Faceți clic pe hartă acolo unde trebuie să fie primul punct de traseu. Prima dată, **Setează valorile implicite** cere **Altitudine implicită (metri)**, **Raza punctului de traseu (metri)** și **Cadrul altitudinii**. Selectați **Continuă**.
2. Continuați să faceți clic pentru a adăuga puncte de traseu. Trageți un marcaj ca să-l mutați.
3. Ajustați fiecare punct din tabel: **Alt (m)**, **Sistem** și **Rază (m)**. Eliminați un punct din coloana **Acțiune**.
4. Verificați **Puncte de traseu** și **Distanță** pentru lungimea totală a traseului.

| Implicit | Valoare | Opțiuni |
| --- | --- | --- |
| **Altitudine implicită (metri)** | `100` | orice |
| **Raza punctului de traseu (metri)** | `30` | orice |
| **Cadrul altitudinii** | **Relativă** | **Relativă** (față de punctul de start), **Absolută** (față de nivelul mării), **Teren** (față de sol; necesită date despre teren pe controlerul de zbor) |

În tabel, cadrele sunt scurtate la **Rel**, **Abs** și **Ter**. Punctele de traseu se trimit ca `MAV_CMD_NAV_WAYPOINT`.

## Încărcarea pe controlerul de zbor

1. Sub **Controler de zbor**, selectați **Încarcă**.
2. Confirmați **Încarcă misiunea**. Caseta vă avertizează că aceasta înlocuiește misiunea de pe controlerul de zbor.
3. Vedeți *Misiunea a fost încărcată pe controlerul de zbor*.

- **Citește** descarcă în planificator misiunea care se află pe controlerul de zbor.
- **Șterge** elimină punctele de traseu din planificator.

Ca să zburați misiunea, folosiți **Pornește** din fila **Acțiuni** din Harta de zbor sau treceți pe AUTO de la emițător ori de la stația la sol.

## Salvarea și deschiderea fișierelor

Sub **Fișiere**:

- **Salvează** descarcă misiunea ca `mission.waypoints`.
- **Deschide** deschide un fișier `.waypoints` sau `.txt` în format QGC WPL, de exemplu unul salvat din Mission Planner.

## Limite

Acest planificator lucrează doar cu puncte de traseu simple. **Deschide** păstrează poziția, altitudinea, cadrul și raza fiecărui rând, dar transformă fiecare rând într-un punct de traseu simplu: comenzile de decolare, aterizare, orbitare și DO (declanșarea camerei, servo) nu se păstrează, iar o comandă fără poziție devine un punct de traseu la 0, 0. Pentru comenzile de decolare și aterizare, comenzile DO, grilele de relevare, geofence-urile și punctele de adunare, planificați și încărcați direct din Mission Planner sau QGroundControl.

Source: https://docs.uavmatrix.com/ro/uavcast-pro/flight-map/mission-planner/
