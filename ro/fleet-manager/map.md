# Harta în timp real

> Urmăriți fiecare dronă din flotă pe o singură hartă în timp real, cu inele de stare, linii de cap, urme de 5 minute, mod de urmărire și straturi OpenAIP ale spațiului aerian.

**Harta flotei** (în bara laterală **Prezentare generală → Harta flotei**) afișează fiecare dronă din organizația selectată pe o singură hartă, actualizată în timp real pe măsură ce sosește telemetria. Este gândită pentru o cameră de control: lăsați-o deschisă și vedeți dintr-o privire care aeronave sunt în aer, încotro se îndreaptă și care au nevoie de atenție.

![Harta flotei cu numeroși marcatori colorați de drone, linii de cap și urme de zbor peste o regiune](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map.webp)

*Harta flotei pe stilul Întunecată peste Portul Rotterdam: fiecare dronă are propria culoare, cu linie de cap și urmă, iar marcatorii gri offline sunt etichetați cu timpul de la ultima activitate.*

## Citirea unui marcator

Fiecare dronă este desenată în propria culoare, cu o iconiță pentru tipul vehiculului: quadcopter, hexacopter, avion, VTOL, rover, barcă sau submarin. Inelele și insignele din jurul marcatorului semnalează probleme:

| Pe marcator | Înseamnă |
| --- | --- |
| Culoarea proprie a dronei, fără inel | Online și în stare bună. |
| Marcator gri, inel gri punctat și insigna cu ceas | **Offline**: nu s-a primit nimic timp de 20 de secunde. |
| Inel portocaliu cu insigna **!** | **FĂRĂ MAVLINK**: UAVcast-Pro este online, dar nu a primit telemetrie de la controlerul de zbor de 10 secunde. Verificați conexiunea cu controlerul de zbor. |
| Inel roșu punctat | **GPS pierdut**: niciun satelit sau nicio fixare. |
| Inel galben punctat | **GPS slab**: mai puțin de 6 sateliți sau doar o fixare 2D. |
| Marcatorul **H** | Poziția de start a dronei, setată la armare. Treceți cu mouse-ul peste el ca să vedeți altitudinea (AMSL). |

Starea de armare sau dezarmare nu este afișată de marcator. Deschideți fereastra sau folosiți [panoul de control](https://docs.uavmatrix.com/ro/fleet-manager/fleet/remote-control/) ca să vedeți **Armat**.

Eticheta de lângă marcator arată `Name • FLIGHTMODE`, cu **FĂRĂ MAVLINK**, **FĂRĂ GPS** sau **GPS SLAB** adăugate când este cazul, sau `Name • OFFLINE • 5 mins ago` pentru o dronă offline.

### Linia de cap și urma

- **Linia de cap** este o linie punctată în culoarea dronei, care arată unde este orientat nasul. Este ascunsă când drona este offline.
- **Urma de zbor** arată ultimele **5 minute** ale traseului, ca o linie punctată în culoarea dronei (gri când drona este offline). Un punct nou se adaugă aproximativ la fiecare 11 m de deplasare.

## Fereastra dronei

Selectați un marcator ca să deschideți fereastra lui: nume, organizație și stare, apoi **Baterie**, **Altitudine**, **Mod**, **Armat**, **GPS** (sateliți și tipul fixării: Fără fixare, 2D, 3D, DGPS sau RTK), **Semnal** și, când drona este offline, **Ultima activitate**. Apare și ultimul mesaj de stare de la controlerul de zbor, care este adesea cel mai rapid mod de a citi o eroare de pre-armare.

**Semnalul** este timpul dus-întors dintre Fleet Manager și dronă, măsurat la fiecare 10 secunde: excelent sub 100 ms, bun sub 300 ms, acceptabil sub 600 ms, slab peste această valoare sau după trei ping-uri pierdute.

![Fereastra unei drone pe hartă, cu rânduri pentru baterie, altitudine, mod, armare, GPS și semnal, plus butoanele Urmărește, Istoric și Comenzi](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--popup.webp)

*Fereastra unei drone de recunoaștere armate în AUTO: Baterie 71 %, Altitudine 85.5 m, GPS 20 sateliți (3D), Semnal 61 ms (Excelent), cu butoanele Urmărește, Istoric și Comenzi.*

Trei butoane:

- **Urmărește** păstrează drona în cadru. Vezi mai jos.
- **Istoric** deschide [istoricul zborurilor](https://docs.uavmatrix.com/ro/fleet-manager/map/flight-history/) pentru această dronă.
- **Comenzi** deschide [Panoul de control dronă](https://docs.uavmatrix.com/ro/fleet-manager/fleet/remote-control/).

## Urmărirea unei drone

Selectați **Urmărește** în fereastră. Harta se apropie (cel puțin la nivelul de zoom 14) și se centrează pe dronă, apoi se mută doar când drona ajunge aproape de marginea ecranului, ca harta să nu tremure. Apare un banner **Se urmărește *nume***; selectați **X** din el sau **Nu mai urmări**, ca să opriți. Și deschiderea **Istoric** oprește urmărirea.

![Harta urmărind o singură dronă, cu bannerul Se urmărește în partea de sus](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--follow.webp)

*Modul de urmărire pe un avion cu aripă fixă care cartografiază un coridor, cu bannerul Se urmărește și urma din spate.*

## Drone fără GPS

Dronele online, dar care nu au încă o poziție, apar într-o casetă **drone fără GPS** de pe hartă. Selectați una ca să-i deschideți panoul de control. Contorul **n drone pe hartă** vă arată câte sunt trasate.

## Setările hărții

Selectați butonul cu rotița din dreapta sus ca să deschideți **Setările hărții**. Alegerile dumneavoastră sunt salvate în acest browser.

| Secțiune | Opțiune | Implicit |
| --- | --- | --- |
| **Straturi suprapuse** | **Straturi de spațiu aerian**: spațiu aerian restricționat, aeroporturi, heliporturi | Oprit |
| **Filtru drone** | **Toate dronele**, **Numai online** sau **Numai offline** | Toate dronele |
| **Opțiuni pentru marcatori** | **Linia de cap** | Pornit |
|  | **Etichetă marcator**: eticheta cu numele de pe marcatori | Pornit |
|  | **Mereu vizibilă**: afișează eticheta permanent, nu doar la trecerea cu mouse-ul | Pornit |
|  | **Urma de zbor**: traseul recent (ultimele 5 min) | Pornit |
| **Stilul hărții** | **Satelit**, **Luminoasă** sau **Întunecată** | Întunecată |

![Panoul Setările hărții cu straturi suprapuse, filtru de drone, opțiuni pentru marcatori și stil de hartă](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--settings.webp)

*Panoul Setările hărții cu Straturile de spațiu aerian pornite, Filtrul drone pe Numai online și Stilul hărții Satelit.*

> **Pentru o hartă aglomerată**
>
> Dacă aveți peste 20 de drone într-o zonă, dezactivați **Mereu vizibilă**, ca etichetele să apară doar la trecerea cu mouse-ul, și folosiți **Numai online** ca să ascundeți aeronavele parcate.

## Straturile spațiului aerian

**Straturi de spațiu aerian** desenează peste hartă spațiul aerian restricționat, aeroporturile și heliporturile din OpenAIP. Stratul apare de la nivelul de zoom 7 în sus. Este un singur strat combinat; nu puteți activa categoriile separat.

> **Nu înlocuiește verificările oficiale ale spațiului aerian**
>
> Stratul de spațiu aerian servește pentru orientarea situațională. Verificați NOTAM-urile și harta națională a dronelor sau serviciul UTM înainte de fiecare zbor.

Source: https://docs.uavmatrix.com/ro/fleet-manager/map/
