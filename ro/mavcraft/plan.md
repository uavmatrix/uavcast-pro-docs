# Vizualizarea Plan

> Construiți o misiune în vizualizarea Plan a MavCraft GCS, scrieți-o pe vehicul, porniți sau reluați-o, verificați statisticile, adăugați modele de releveu și geofence-uri și puneți harta misiunii în cache pentru zbor offline.

Vizualizarea Plan este locul unde construiți o misiune: punctele de traseu, decolarea, aterizarea și revenirea pe care le zboară un vehicul. Deschideți-o cu butonul **Plan** din bara din stânga.

> **Software în alfa**
>
> MavCraft GCS este în alfa. Verificați fiecare misiune pe hartă și în listă înainte s-o scrieți și testați-o mai întâi în simulator.

## Prezentare generală

![Vizualizarea Plan: harta din partea de sus, cu o misiune de șase elemente desenată peste imagini prin satelit ale orașului Mestia, Georgia, și lista misiunii într-un panou dedesubt, cu butonul Scrie și filele Misiune, Geofence și Punct de adunare în bara de instrumente](https://docs.uavmatrix.com/img/mavcraft/plan-overview.webp)

Harta umple partea de sus a ecranului. **Lista misiunii** rulează de-a lungul părții de jos: un rând pentru fiecare element, cu comanda, parametrii, poziția, altitudinea și cadrul, și distanța, panta, azimutul și timpul estimat față de elementul de dinainte. Primul rând, **Home**, este mereu acolo.

Puteți planifica fără vehicul. Adăugați, mutați și salvați puncte de traseu fără nimic conectat. **Citește** și **Scrie** cer un vehicul pe care MavCraft îl poate vedea, așa că rămân inactive până se conectează unul. Un plan pe care l-ați schimbat arată un marcaj **Nesalvat**.

## Crearea unei misiuni

- **Adăugați un punct de traseu:** faceți clic pe hartă. Punctul de traseu se pune la capătul misiunii, la altitudinea și cadrul implicit setate în bara de instrumente.
- **Adăugați alte elemente:** folosiți **+Decolare**, **+Punct de traseu**, **+Aterizare** sau **+RTL** din bara de instrumente, sau butonul **+** de pe un rând ca să adăugați un element după el.
- **Editați un rând:** schimbați-i comanda din listă sau scrieți-i valorile direct în rând.
- **Reordonați:** trageți un rând de mânerul lui până la un nou loc din listă. Puteți și selecta un rând și folosi săgețile **Mută în sus** și **Mută în jos**.
- **Ștergeți:** selectați un rând și apăsați **Delete**, sau folosiți butonul de ștergere de pe rând.

Home rămâne mereu primul. Un punct de traseu la 0° 0° nu are poziție: MavCraft îl marchează așa, pentru că ArduPilot l-ar zbura ca „unde se află vehiculul acum”. Faceți clic pe marcajul rândului respectiv, apoi trageți-l în locul dorit.

## Scrierea misiunii pe vehicul

![Detaliu cu rândurile listei misiunii, cu un indicator Scris pe vehicul 1, butoanele Citește și Scrie deasupra lor și coloanele Comandă, P1 până la P4, Lat, Lon și Alt](https://docs.uavmatrix.com/img/mavcraft/plan-mission-list.webp)

Apăsați **Scrie** din bara de instrumente ca să trimiteți misiunea vehiculului conectat. **Citește** face invers: încarcă misiunea vehiculului pe hartă.

![Bara de instrumente din Plan cu filele Misiune, Geofence și Punct de adunare, un indicator verde Scris pe vehicul 1, 6 elemente, 19:16, și butoanele Citește și Scrie](https://docs.uavmatrix.com/img/mavcraft/plan-write-chip.webp)

Indicatorul de lângă butoane spune ce are vehiculul:

- **Se scrie pe vehicul, cu o bară de progres:** elementele sunt trimise. Indicatorul le numără pe măsură ce pleacă.
- **Scris pe vehicul, cu numărul de elemente și ora:** vehiculul are acest plan.
- **Nu este încă pe vehicul:** planul de pe ecran s-a schimbat de când a fost scris sau citit. Apăsați **Scrie** ca să-l trimiteți.
- **Are alt plan:** planul vehiculului a fost înlocuit dintr-o altă stație la sol sau dintr-un script. Citiți-l sau scrieți-l pe acesta.
- **Nescris, cu un motiv:** vehiculul a refuzat un element. Motivul spune ce nu este în regulă, de exemplu „element invalid” sau „cadrul de altitudine nu este acceptat”. Faceți clic pe mesaj ca să selectați elementul la care se referă, schimbați-l și scrieți din nou.

## Pornirea unei misiuni

Porniți misiunea scrisă din secțiunea **Acțiuni** a panoului **Vehicul** din vizualizarea Zbor. Pornește misiunea cere o confirmare înainte să ruleze. **Armează și pornește misiunea** armează întâi vehiculul, dacă nu este armat.

- **Reluați misiunea:** dacă vehiculul s-a oprit pe parcurs, de exemplu după RTL sau o aterizare, cardul **Reia misiunea** din vizualizarea Zbor propune să continue de la un punct de traseu pe care îl alegeți. Mutați punctul cu săgețile, apoi continuați. Dacă nu a fost atins încă niciun punct de traseu, cardul spune că misiunea va porni de la început.
- **Anulați aterizarea:** cât timp vehiculul este armat, în AUTO și zboară un element de aterizare, apare **Anulează aterizarea**. Vehiculul urcă până la altitudinea de anulare a aterizării și zboară din nou aterizarea. Este doar pentru ArduPlane și QuadPlane.
- **Schimbați viteza:** vizualizarea Zbor poate schimba viteza de croazieră în zbor. ArduPlane o acceptă în AUTO, GUIDED sau AVOID_ADSB. Copter o acceptă în AUTO, GUIDED, RTL, FOLLOW sau AVOID_ADSB. O creștere de 5 m/s sau mai mult cere confirmare.
- **Orbitează aici:** faceți clic dreapta pe un punct de pe hartă și alegeți **Orbitează aici…** ca să setați raza, sensul, viteza și altitudinea lui. Are nevoie de un vehicul în zbor care poate orbita.

## Statisticile misiunii

Numărul de elemente de la capătul barei de instrumente deschide panoul de statistici (tooltip-ul spune „Arată statisticile misiunii”). Acesta calculează ce ia misiunea înainte să zburați.

![Grupul Timp de zbor din panoul de statistici: total 12:23, croazieră 11:18, urcare 0:12, coborâre 0:53, mențineri și întârzieri 0:00 și revenire la punctul de start 0:00](https://docs.uavmatrix.com/img/mavcraft/plan-stats-flight-time.webp)

- **Timp de zbor:** totalul și cât din el este croazieră, urcare, coborâre, mențineri și întârzieri, plus revenirea la punctul de start.
- **Traseu:** distanța, cât din ea se zboară spre punctul de start, punctul cel mai îndepărtat de punctul de start și altitudinea față de punctul de start și față de sol.
- **Baterie:** capacitatea consumată și cât rămâne la aterizare. Asta cere capacitatea bateriei setată în **Setup › Baterie**. Curentul mediu vine din zborurile acestui vehicul de cel puțin un minut, sau puteți scrie propria valoare.
- **Altele:** numărul de elemente foto, cum se încheie misiunea și ratele de urcare și coborâre.

Altitudinile față de sol au nevoie de altitudinea terenului, setată la **Setări hartă**. Fără ea, MavCraft socotește înălțimile terenului ca altitudini față de punctul de start.

## Releveu, geofence și punct de adunare

- **+Releveu:** adaugă un model de releveu. **Grilă** zboară benzi înainte și înapoi peste o zonă. **Coridor** zboară benzi de-a lungul unui drum, al unui râu sau al unei linii electrice. **Structură** zboară inele în jurul unei clădiri sau al unui turn, strat cu strat. Un tip de vehicul care nu poate zbura misiuni de releveu arată aceste opțiuni ca indisponibile.
- **Geofence:** fila **Geofence** desenează zone de păstrare, zone de evitare și cercuri. Zonele de păstrare sunt locurile unde vehiculul trebuie să rămână. Zonele de evitare sunt locurile unde nu trebuie să ajungă. Stabiliți ce face vehiculul la geofence în panoul **Siguranță**. Vezi [Panourile de setări](https://docs.uavmatrix.com/ro/mavcraft/settings/).
- **Punct de adunare:** fila **Punct de adunare** adaugă puncte de adunare. Faceți clic pe hartă ca să plasați fiecare.

![Fila Geofence din bara de instrumente din Plan, cu butoanele Citește și Scrie, cele patru butoane Zonă de păstrare, Cerc de păstrare, Zonă de evitare și Cerc de evitare, și mesajul că nu există încă zone setate](https://docs.uavmatrix.com/img/mavcraft/plan-fence-tab.webp)

Filele Geofence și Punct de adunare au propriile butoane **Citește**, **Scrie**, **Încarcă** și **Salvează**.

## Punerea misiunii în cache pentru utilizare offline

**Pune în cache misiunea** (pictograma de nor din bara de instrumente) descarcă plăcile hărții și terenul din jurul misiunii, ca s-o zburați fără internet. Un punct pe buton arată dacă zona este în cache (verde) sau parțial în cache (chihlimbariu). Elementul de verificare dinaintea zborului pentru utilizare offline, din **Plan › Pune în cache misiunea**, listează ce lipsește.

Source: https://docs.uavmatrix.com/ro/mavcraft/plan/
