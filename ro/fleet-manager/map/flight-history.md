# Istoricul zborurilor

> Redați zborul înregistrat al unei drone pe harta Fleet Manager, citiți durata, altitudinea și viteza maxime, salvați zboruri cu nume și stabiliți cât timp se păstrează telemetria.

Fleet Manager înregistrează telemetria fiecărei drone o dată pe secundă, cât timp este conectată: poziția, altitudinea, viteza, capul, bateria, modul de zbor, starea de armare și GPS-ul. **Istoricul zborurilor** redă această înregistrare pe hartă.

## Deschiderea istoricului unei drone

Pe **Harta flotei**, selectați marcatorul dronei și apoi **Istoric** din fereastra care apare. Panoul ***nume* - Istoricul zborurilor** se deschide în partea de jos a hărții.

![Panoul istoricului zborurilor sub hartă, cu selectorul de sesiuni, comenzile de redare, statistici și traseul zborului redat](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--history.webp)

*Istoricul zborurilor pentru o dronă de inspecție: sesiunea salvată Inspecția palelor de turbină selectată, redarea la 4x, și Durată, Alt. max., Viteză max. și Baterie medie.*

## Alegerea unei sesiuni

**Selectați sesiunea de zbor** afișează:

1. Mai întâi **Zborurile salvate** (cu o iconiță de marcaj), cele pe care echipa le-a denumit.
2. Apoi, câte o intrare pentru fiecare **zi** cu telemetrie înregistrată, pentru ultimele 30 de zile.

O zi grupează toată telemetria din acea dată, așa că mai multe zboruri din aceeași zi apar ca o singură sesiune. Salvați porțiunea care vă interesează ca zbor cu nume, ca s-o găsiți rapid din nou.

## Redarea

- Redați sau puneți pe pauză, mergeți înapoi sau înainte cu 5 % din sesiune ori săriți la început sau la sfârșit. Trageți de cronologie ca să derulați.
- Viteze: **0.5x**, **1x** (timp real), **2x**, **4x**, **8x**, **10x** și **20x**.
- Tastatură: **Space** redare/pauză, **←** / **→** pas înapoi sau înainte, **Esc** închide.

Pe hartă, un marcator verde **Pornește** și unul roșu **Sfârșit** încadrează zborul. Porțiunea deja redată este desenată cu turcoaz, restul cu linie punctată gri, iar o iconiță de dronă etichetată cu altitudinea se mișcă pe traseu.

Panoul cu statistici afișează **Durată**, **Alt. max.**, **Viteză max.** și **Baterie medie**, iar **Poziția curentă** afișează **Alt.**, **Viteză**, **Cap** și **Mod** în punctul de redare.

## Salvarea, redenumirea și ștergerea zborurilor

Proprietarii și administratorii pot salva, redenumi și șterge zboruri cu nume. Observatorii le pot reda.

- **Salvează și denumește acest zbor** salvează intervalul de timp curent sub un nume (până la 100 de caractere), de exemplu „Recunoaștere peste Câmpul A”. Două zboruri salvate nu se pot suprapune: **Există deja o sesiune salvată pentru acest interval de timp**.
- **Redenumește zborul** schimbă numele.
- **Șterge zborul salvat** elimină doar numele. **Ștergeți zborul salvat?** explică faptul că telemetria în sine nu este ștearsă.

## Cât timp se păstrează istoricul

Proprietarii și administratorii stabilesc păstrarea pe organizație în **Setări → Istoric** (**Istoric de telemetrie**):

- **Păstrare:** 7, 14, 30, 60 sau 90 de zile, **6 luni** sau **1 an**. Valoarea implicită și cea maximă este 1 an.
- **Șterge acum** șterge imediat datele mai vechi de 7, 14, 30, 60 sau 90 de zile (implicit 30), după confirmarea **Șterge istoricul vechi**.
- **Șterge istoricul dronei** (pictograma de coș pentru fiecare dronă) sau **Selectează tot** → **Șterge selectatele (n)** golește istoricul pentru dronele alese.
- Cardurile afișează **Spațiu utilizat**, **Total înregistrări** și **Păstrare**.

Fleet Manager șterge datele care au depășit perioada de păstrare, o dată pe zi. Datele mai vechi sunt comprimate după 7 zile, astfel încât un an de istoric pentru o flotă mare rămâne practic.

![Fila Istoric din setări, cu selectorul de păstrare, opțiunile de ștergere și lista de istoric pe dronă](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--history.webp)

*Setări → Istoric pentru o organizație cu 46 de drone: Spațiu utilizat, Total înregistrări, Păstrare 90 de zile și lista pe dronă cu butoanele de ștergere.*

> **Fără export de jurnale**
>
> Fleet Manager nu exportă istoricul zborurilor ca fișier și nu stochează videoclipuri sau jurnalele controlerului de zbor (`.tlog`, DataFlash). Păstrați-le din software-ul stației la sol sau de pe cardul SD al controlerului de zbor. Pentru înregistrările video de pe dronă, vezi [Înregistrările și analiza zborului](https://docs.uavmatrix.com/ro/guides/recording-flight-review/).

Eliminarea unei drone șterge întregul ei istoric, inclusiv zborurile salvate. Vezi [Reasociere, eliminare sau transfer al unei drone](https://docs.uavmatrix.com/ro/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/ro/fleet-manager/map/flight-history/
