# Înregistrarea zborurilor și revizuirea lor

> Înregistrați automat video de la cameră și telemetria de pe dronă când este armată, salvați-le pe USB sau SSD și redați video, harta și datele de zbor pe o singură cronologie.

De la v6.5.1, UAVcast-Pro înregistrează direct pe dronă: video de la cameră plus un jurnal de telemetrie, cu un singur clic pe harta de zbor sau automat de fiecare dată când armați. Înregistrarea reutilizează fluxul deja codificat, deci nu costă CPU în plus și nu întrerupe niciodată video-ul în direct către stația la sol. Apoi, playerul de analiză a zborului arată video-ul, traseul pe hartă, vizualizarea din cabină și datele de zbor pe o singură cronologie.

## 1. Alegerea locului unde se salvează înregistrările

1. Conectați o unitate USB sau un SSD, dacă vreți să înregistrați pe el. Înregistrările umplu spațiul repede, iar un SSD USB este mai robust decât un card SD.
2. Deschideți **Cameră → Înregistrări** și fila **Setări**.
3. La **Locația stocării**, alegeți discul sau **Stocare internă**. Apăsați **Caută din nou discuri** dacă unitatea a fost conectată după ce s-a deschis pagina. **Sau alt dosar** vă permite să introduceți o cale și să confirmați cu **Folosește acest dosar**.
4. Setați **Păstrează liber** (implicit 2 GB). Înregistrarea nu umple niciodată discul peste această valoare.

![Fila Setări a înregistrărilor, cu locația stocării, păstrează liber, șterge cele mai vechi înregistrări, șterge înregistrările mai vechi de și înregistrează automat când este armată](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Cameră → Înregistrări → Setări, cu Stocare internă selectată și Înregistrează automat când este armată pornit.*

## 2. Stabiliți când se înregistrează

| Setare | Implicit | Ce face |
| --- | --- | --- |
| **Înregistrează automat când este armată** | Pornit | Pornește când motoarele sunt armate și se oprește când sunt dezarmate. Dacă legătura se pierde în zbor, înregistrarea continuă. |
| **Înregistrează camera 1** / **Înregistrează camera 2** | Pornit | Camera 2 se înregistrează doar când flux dublu este pornit. |
| **Șterge cele mai vechi înregistrări când spațiul se termină** | Pornit | Funcționează ca un dashcam: înregistrarea nu se oprește niciodată din lipsă de spațiu. Când este oprit, înregistrarea se oprește în schimb. |
| **Șterge înregistrările mai vechi de** | 0 zile | 0 păstrează înregistrările până când este nevoie de spațiu. |
| **Lungimea fișierului** | 1 min | Înregistrările se salvează în bucăți de 1–30 de minute. Bucățile mai scurte pierd mai puțin după o pană de curent. |
| **Înregistrează telemetria** | **Când este armată** | **Mereu, cât timp este conectată** înregistrează și la sol, pornind un fișier nou la fiecare armare, dezarmare și oră. **Oprit** înregistrează doar video-ul. |

## 3. Înregistrarea manuală

Pe **Harta de zbor**, butoanele **Înregistrare** pornesc și opresc fiecare cameră (**Înregistrează camera 1**, **Oprește înregistrarea camerei 1**) și jurnalul de telemetrie. Utilizatorii doar cu citire pot urmări, dar nu pot porni înregistrări.

## 4. Găsirea unui zbor

Deschideți **Cameră → Înregistrări → Bibliotecă**. Fiecare zbor apare în listă, cu video-ul, miniatura și telemetria lui. O înregistrare în curs arată insigna **Rec**.

![Biblioteca de înregistrări, cu o bară de spațiu și două zboruri înregistrate, fiecare cu insignele CAM 1 și Telemetrie și un buton Redă](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Cameră → Înregistrări → Bibliotecă, cu două zboruri înregistrate, fiecare cu video de la cameră și telemetrie.*

Din bibliotecă puteți:

- **Redă** un zbor în playerul de analiză a zborului,
- **Descarcă** clipuri video ca MP4,
- **Șterge** o înregistrare: **Șterge doar video-ul** sau **Șterge video-ul și telemetria**.

## 5. Revizuirea zborului

Playerul de analiză a zborului redă video-ul lângă traseul de pe hartă, vizualizarea din cabină și datele de zbor (**Altitudine**, **Viteză**, **Baterie**, **Sateliți**, **Mod**) pe o singură cronologie.

![Playerul de analiză a zborului, cu zona video, harta, vizualizarea din cabină și o cronologie cu comenzi de redare](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Playerul de analiză a zborului: video, hartă și vizualizarea din cabină deasupra unei singure cronologii.*

- Cronologia marchează armările, dezarmările și schimbările de mod de zbor, ca să săriți direct la momentul important.
- Folosiți **Înapoi 10 secunde** și **Înainte 10 secunde**, precum și **Viteza de redare** de la 0,5× la 4×.
- Cu două camere, **Schimbă aspectul video-ului** comută între **Imagine în imagine** și **Unul lângă altul**; **Arată această cameră mare** le inversează.
- Dacă o înregistrare nu are telemetrie, playerul afișează *Nu există jurnal de telemetrie pentru această înregistrare. Telemetria se înregistrează cât timp drona este armată.*

## Lucruri utile de știut

- Înregistrările sunt salvate pe dronă. Descărcați ce vreți să păstrați înainte ca **Șterge cele mai vechi înregistrări când spațiul se termină** să le șteargă.
- Cardul **Stocare** din panoul de control și rezumatul **Stocare înregistrări** arată spațiul liber.
- Înregistrarea continuă cu **Activezi previzualizarea în direct?** oprit.
- Dacă serviciul de înregistrare nu mai răspunde, pagina afișează *Serviciul de înregistrare nu răspunde.* Reporniți serviciul camerei din **Cameră → Setări cameră** și [colectați jurnalele](https://docs.uavmatrix.com/ro/troubleshooting/collect-logs/) dacă se repetă.

Source: https://docs.uavmatrix.com/ro/guides/recording-flight-review/
