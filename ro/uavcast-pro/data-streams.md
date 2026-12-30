# Fluxuri de date

> Creați panouri Data Streams în UAVcast-Pro cu grafice, cadrane și carduri pentru orice câmp MAVLink sau valoare de senzor NAMED_VALUE_FLOAT, cu praguri, istoric și import sau export JSON.

Fluxuri de date vă lasă să construiți propriile panouri live de telemetrie. Adăugați carduri numerice, grafice liniare, cadrane, indicatoare cu bară și indicatoare de stare, apoi legați fiecare de orice valoare MAVLink trimisă de controlerul de zbor sau de orice semnal `NAMED_VALUE_FLOAT` de la un senzor sau de la un [injector](https://docs.uavmatrix.com/ro/uavcast-pro/flight-controller/injectors/). Panourile sunt salvate pe dronă, deci toți cei care deschid interfața web văd aceleași panouri. Deschideți **Fluxuri de date** din bara laterală.

Utilizări tipice: un ecran pentru operatorul sarcinii utile, cu citirile senzorilor, un panou al legăturii LTE, cu RSRP și SINR, sau un panou pentru baterie și alimentare, pentru zboruri lungi.

![Pagina Fluxuri de date, cu mesajul Niciun panou încă și butonul Creează panou](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/mission-data.webp)

*Fluxuri de date înainte de primul panou: Creează panou pornește unul.*

## Crearea unui panou

1. Selectați **Creează panou** (sau **Panou nou**, dacă aveți deja unul), dați-i un **Nume** și selectați **Creează**.
2. Selectați **Editează** ca să intrați în modul de editare, apoi **Adaugă widget** și alegeți un tip.
3. Pe fila **Sursă**, căutați un semnal și alegeți-l. Un punct verde înseamnă că sosesc eșantioane.
4. Setați titlul, unitățile și zecimalele la **Afișare**, limitele și pragurile de culoare la **Interval** și opțiunile graficului la **Grafic**. Selectați **Salvează**.
5. Trageți și redimensionați widget-urile, apoi selectați **Gata**.

Doar administratorii pot crea și edita panouri. Utilizatorii cu acces doar la citire le pot vedea.

## Tipuri de widget

| Tip | Arată |
| --- | --- |
| **Card numeric** | Valoarea curentă, mare, cu prefix și sufix opționale. |
| **Sparkline** | O linie mică de tendință sub valoare. |
| **Grafic liniar** | Unul sau mai multe semnale pe o fereastră de timp. |
| **Cadran** | Valoarea pe o scală rotundă, cu praguri colorate. |
| **Indicator bară** | Valoarea ca o bară între minim și maxim. |
| **Stare** | O stare colorată, după praguri, de exemplu OK / avertisment / alarmă. |
| **Tabel de valori denumite** | Fiecare semnal `NAMED_VALUE_FLOAT`, cu **Valoare**, **Vechime** și **Sursă**. **Filtru** acceptă un fragment de text sau un `*.glob`. |

Un widget afișează **Învechit** dacă nu a sosit niciun eșantion timp de 5 secunde, și *Încă nu există eșantioane* dacă semnalul nu a fost văzut niciodată.

## Semnale

- **Câmpuri MAVLink**: fiecare câmp numeric trimis de controlerul de zbor (atitudine, VFR HUD, baterie, GPS, poziție de start, RTK, failsafe, heartbeat și valorile de stare) apare automat, cu nume ușor de citit și cu unități acolo unde sunt cunoscute.
- **Valori denumite**: semnale `NAMED_VALUE_FLOAT`, afișate ca `NAME@sysid:compid`, de exemplu `LTE_RSRP@1:194`.

Puteți scrie un semnal care încă nu trimite și apăsați Enter ca să îl adăugați, astfel încât panoul să poată fi construit înainte de a conecta senzorul. Folosiți pictograma creion de la o sursă selectată ca să îi dați un nume afișat.

## Opțiuni de grafic

| Opțiune | Valori |
| --- | --- |
| **Fereastră** | **1 min**, **5 min**, **15 min**, **1 oră** sau **Personalizată (secunde)** |
| **Curbă** | **Liniară**, **Netedă (monotonă)**, **Pas**, **Pas înainte**, **Pas după** sau **Spline de bază** |
| Altele | **Arată legenda**, **Arată grila**, **Grosimea liniei**, **Umplere zonă**, **Arată punctele de date**, **Linii de referință pentru praguri**, **Etichetă axa Y** |

## Istoric

UAVcast-Pro păstrează pe dronă un istoric scurt pentru fiecare semnal (până la 3600 de eșantioane pe semnal, adică aproximativ o oră la 1 Hz). Astfel, graficele sunt pline imediat ce deschideți un panou, chiar și după reîncărcarea paginii.

## Partajarea panourilor

- **Exportă JSON** copiază panoul în clipboard.
- **Importă JSON** creează un panou din JSON lipit. Folosiți-l ca să copiați un panou pe altă dronă.
- **Duplică** și **Redenumește** sunt în bara de instrumente. **Șterge** elimină un panou și widget-urile lui.
- **Ecran complet** ascunde restul interfeței, pentru un monitor dedicat.

Source: https://docs.uavmatrix.com/ro/uavcast-pro/data-streams/
