# Înregistrări și revizuirea zborului

> Înregistrați video-ul camerei și telemetria MAVLink pe dronă cu UAVcast-Pro, automat la armare, pe cardul SD sau pe un SSD USB, și revizuiți zborurile cu video, hartă și date.

UAVcast-Pro înregistrează fiecare zbor direct pe dronă: video-ul camerei și un jurnal de telemetrie MAVLink (`.tlog`). Înregistrarea folosește fluxul deja codificat, deci nu costă CPU în plus și nu întrerupe niciodată video-ul live către stația de sol. Pentru că fișierele se scriu pe dronă, aveți video la calitate maximă chiar și când legătura mobilă cade. Înregistrările pornesc automat la armare sau manual din Harta de zbor. Necesită v6.5.1 sau mai nou.

Deschideți **Cameră → Înregistrări**. Are două taburi: **Bibliotecă** și **Setări**.

![Biblioteca de înregistrări, cu o bară de stocare și două zboruri înregistrate, cu durate și insigne CAM 1 și Telemetrie](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Cameră → Înregistrări → Bibliotecă, cu două zboruri înregistrate.*

## Înregistrare automată la armare

Este pornită implicit. Înregistrarea începe când motoarele sunt armate și se oprește când sunt dezarmate. Dacă legătura cade în zbor, înregistrarea continuă.

Înainte să vă bazați pe ea:

- Verificați spațiul liber din **Stocare înregistrări** de pe Harta de zbor sau din **Setări**.
- Înregistrarea nu are nevoie de **Activezi previzualizarea în direct?**. Cu înregistrarea pornită, camera păstrează o copie a fluxului în serverul media încorporat, chiar când previzualizarea este oprită.

## Înregistrare manuală

Bara de sus a Hărții de zbor are un grup **Înregistrare**: **CAM 1** (și **CAM 2**, cu flux dublu) ca să porniți și să opriți video-ul, și **Telemetrie** ca să porniți și să opriți un jurnal de telemetrie. Un punct roșu arată ce se înregistrează. Utilizatorii cu acces doar la citire nu pot porni înregistrări.

## Setările de stocare

Deschideți **Cameră → Înregistrări → Setări**.

| Setare | Implicit | Valori | Observații |
| --- | --- | --- | --- |
| **Locația stocării** | **Stocare internă** | Stocare internă, un USB sau SSD detectat, **Sau alt dosar** | Conectați un disc și selectați **Caută din nou discuri** ca să îl vedeți. Stocarea internă este `/opt/uavcast-pro/recordings/video`. |
| **Păstrează liber** | `2` GB | 0.5–1000 GB | Înregistrarea nu umple discul peste această limită. Sistemul are nevoie și el de spațiu. |
| **Șterge cele mai vechi înregistrări când spațiul se termină** | Pornit | Pornit, oprit | Ca la o cameră auto: înregistrarea nu se oprește niciodată din lipsă de spațiu. Oprit: înregistrarea se oprește în schimb. |
| **Șterge înregistrările mai vechi de** | `0` zile | 0–3650 zile | `0` păstrează înregistrările până când spațiul este necesar. |
| **Înregistrează automat când este armată** | Pornit | Pornit, oprit |  |
| **Înregistrează camera 1** | Pornit | Pornit, oprit | Se aplică înregistrării automate. |
| **Înregistrează camera 2** | Pornit | Pornit, oprit | Doar când flux dublu este pornit. |
| **Lungimea fișierului** | `1` min | 1–30 min | Video-ul se salvează în bucăți de această lungime. Bucățile mai scurte pierd mai puțin după o pană de curent. |
| **Înregistrează telemetria** | **Când este armată** | **Când este armată**, **Mereu, cât timp este conectată**, **Oprit** | Jurnalul `.tlog` afișat lângă video. **Mereu** înregistrează și la sol și începe un fișier nou la fiecare armare, dezarmare și oră. |

![Setările de înregistrare cu Stocare internă selectată, 2 GB păstrați liberi, ștergerea celor mai vechi înregistrări și înregistrarea automată la armare pornite](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Stocare internă selectată, cu înregistrare automată la armare.*

> **Înregistrarea pe un SSD USB**
>
> Un SSD USB 3 este mai rapid și mult mai durabil decât un card microSD pentru video continuu. Conectați-l, selectați **Caută din nou discuri**, apoi alegeți-l la **Locația stocării**.

## Fișiere și formate

- Video-ul se scrie în segmente MP4 fragmentate, care rămân redabile dacă alimentarea se întrerupe în zbor. Descărcările sunt în MP4.
- Telemetria este un `.tlog` MAVLink standard, care se poate citi în Mission Planner, MAVExplorer, UAV Log Viewer și în [Analiza zborului](https://docs.uavmatrix.com/ro/uavcast-pro/flight-map/flight-analytics/).
- O înregistrare din bibliotecă este un singur clip, cât timp fișierele sale se succed fără un decalaj mai mare de 15 secunde.

## Revizuirea unui zbor

Selectați **Redă** la o înregistrare ca să deschideți **Revizuire zbor**: video-ul, traseul de pe hartă, vederea din cockpit și datele de zbor, pe o singură linie de timp.

- Linia de timp marchează **Armat**, **Dezarmat** și schimbările de mod de zbor.
- **Înapoi 10 secunde**, **Redă**/**Pauză**, **Înainte 10 secunde** și **Viteza de redare** (0.5× până la 4×).
- Cu două camere, **Schimbă aspectul video-ului** comută între **Imagine în imagine** și **Unul lângă altul**. **Arată această cameră mare** le inversează.
- Panoul de date arată **Altitudine**, **Viteză**, **Baterie**, **Sateliți** și **Mod** pentru momentul curent.
- **Descarcă** salvează clipul ca MP4.

![Playerul de revizuire a zborului, cu zona video, traseul de pe hartă, vederea din cockpit și o linie de timp cu comenzi de redare](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Revizuire zbor: video, hartă, cockpit și telemetrie pe o singură linie de timp.*

Dacă playerul afișează *Niciun jurnal de telemetrie pentru această înregistrare*, telemetria nu se înregistra în acel moment. Implicit, telemetria se înregistrează doar când drona este armată.

## Ștergerea înregistrărilor

Selectați **Șterge** la o înregistrare. Dacă are jurnal de telemetrie, alegeți **Șterge doar video-ul** sau **Șterge video-ul și telemetria**. Ștergerea este definitivă. O înregistrare care încă rulează trebuie oprită mai întâi.

Source: https://docs.uavmatrix.com/ro/uavcast-pro/camera/recordings/
