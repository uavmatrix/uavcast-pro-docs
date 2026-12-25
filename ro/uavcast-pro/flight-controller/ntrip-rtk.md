# Corecții NTRIP / RTK

> Trimiteți corecții RTCM3 de la un server NTRIP, prin 4G/LTE, către controlerul de zbor, pentru poziționare RTK Fixed. Setări pentru server, punct de montare, VRS și GGA.

UAVcast-Pro are un client NTRIP încorporat. Se conectează la un server NTRIP v1 sau v2 prin conexiunea la internet a dronei, primește corecții RTCM3 și le transmite controlerului de zbor ca mesaje MAVLink `GPS_RTCM_DATA`, la fel ca funcția „Inject GPS” din Mission Planner, dar direct de pe dronă. Nu aveți nevoie de o stație de sol sau de bază la fața locului. Îl deschideți din **Controler de zbor → NTRIP / RTK**.

## Înainte de a începe

- Un GPS compatibil RTK pe controlerul de zbor: un receptor multifrecvență, cu fază a purtătoarei, ca u-blox F9P, Holybro H-RTK, CUAV C-RTK, Here3+ sau Septentrio Mosaic. Un GPS standard M8/M10 ignoră corecțiile.
- Un cont la un server NTRIP: o rețea CORS națională, un serviciu comercial (Trimble, Hexagon, Topcon și altele) sau [RTK2go](http://rtk2go.com/). Aveți nevoie de gazdă, port, punct de montare și, de obicei, de un nume de utilizator și o parolă.
- Internet pe dronă și un controler de zbor conectat.

## Configurarea clientului NTRIP

1. Mergeți la **Controler de zbor → NTRIP / RTK**.
2. Sub **Server**, introduceți **Gazdă server** (de exemplu `ntrip.example.com`) și **Port** (`2101` pentru majoritatea serverelor).
3. Introduceți **Nume de utilizator** și **Parolă** sub **Autentificare**. Selectați **Testează conexiunea** ca să le verificați: *Serverul a acceptat datele de autentificare.*
4. Selectați **Răsfoiește punctele de montare**, alegeți cel mai apropiat din listă și selectați **Selectează**. Sau scrieți-l în **Punct de montare**.
5. Dacă punctul de montare este un flux VRS sau un flux „cea mai apropiată stație de bază” (coloana **NMEA** arată **Obligatoriu**), lăsați **Trimite GGA în amonte** pornit.
6. Activați **Activează clientul NTRIP**.

Cardul **Stare** trece la **Trimite corecții** și arată **Total primit**, **Debit**, **Ultimul cadru RTCM** și **Tipuri recente de mesaje**. Pe cer liber, fixul RTK al controlerului de zbor trece de la **Fix 3D** la **RTK float** și apoi la **RTK fixat**, de obicei în un minut sau două.

![Fila NTRIP / RTK, cu panoul de stare care arată Dezactivat și contoarele la zero, și cardul calității GPS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Controler de zbor → NTRIP / RTK înainte de configurarea unui server: stare Dezactivat, contoare la zero și fără fix GPS.*

## Setări de referință

| Setare | Implicit | Valori | Observații |
| --- | --- | --- | --- |
| **Activează clientul NTRIP** | Oprit | Pornit, oprit |  |
| **Gazdă server** | gol | nume de gazdă sau IP | Obligatoriu. |
| **Port** | `2101` | 1–65535 | Unele servere cu TLS folosesc 2102 sau 443. |
| **Punct de montare** | gol | numele punctului de montare de la server | Obligatoriu. Folosiți **Răsfoiește punctele de montare** ca să citiți sourcetable-ul serverului. |
| **Folosește TLS (HTTPS)** | Oprit | Pornit, oprit | Pentru serverele care cer TLS. Majoritatea serverelor publice folosesc TCP simplu. |
| **Nume de utilizator** / **Parolă** | gol |  | Lăsați gol pentru serverele anonime. RTK2go cere ca nume de utilizator o adresă de e-mail reală și nicio parolă. |
| **Trimite GGA în amonte** | Pornit | Pornit, oprit | Trimite poziția ca NMEA `$GPGGA`, ca serverele VRS și cele cu punctul de montare cel mai apropiat să poată calcula corecțiile pentru locul respectiv. |
| **Interval de trimitere (secunde)** | `10` | secunde | Cât de des se trimite GGA. |
| **Sursa poziției** | **Poziție live de la controlerul de zbor** | **Poziție live de la controlerul de zbor**, **Poziție manuală fixă** |  |
| **Latitudine** / **Longitudine** / **Altitudine (m)** | `0` |  | Poziția manuală. Se folosește și ca rezervă până când controlerul de zbor are un fix GPS. |

## Citirea cardului calității GPS

**Calitatea GPS** arată fixul în timp real de la controlerul de zbor, plus o măsurătoare care nu se bazează pe estimarea proprie a receptorului:

- **Tip fix** și **Sateliți**.
- **Precizie orizontală** și **Precizie verticală**: estimarea proprie a receptorului.
- **Stabilitatea poziției (1σ)**: cât se mișcă de fapt poziția cât timp drona stă pe loc, măsurat pe o fereastră scurtă. În zbor arată **În mișcare**.
- **Ultima corecție**: timpul scurs de la ultimul cadru RTCM trimis mai departe. Dacă acest timp crește constant, corecțiile s-au oprit.

Dacă vedeți **Nicio stare RTK de la receptor**, controlerul de zbor nu a raportat niciodată starea RTK. De obicei, GPS-ul nu este compatibil RTK. Corecțiile sunt trimise mai departe oricum.

## Peste o legătură mobilă

Corecțiile sunt mici (de obicei 1 până la 5 kbit/s), deci încap ușor alături de telemetrie și video. După o scurtă cădere a internetului, clientul se reconectează în câteva secunde. O conexiune tăcută la server este detectată în 15 secunde și redeschisă.

[Panoul de control](https://docs.uavmatrix.com/ro/uavcast-pro/dashboard/) arată starea clientului în rândul **Corecții RTK**.

## Depanare

| Simptom | Verificați |
| --- | --- |
| Starea **Eroare**, iar **Răspunsul serverului** arată `401` | Nume de utilizator sau parolă greșite, sau contul nu are acces la acest punct de montare. |
| **Conectat**, dar fără cadre RTCM | Punctul de montare cere GGA. Activați **Trimite GGA în amonte** și asigurați-vă că controlerul de zbor are un fix 3D, sau setați o poziție manuală. |
| RTCM sosește, dar fixul rămâne **Fix 3D** | GPS-ul nu este compatibil RTK sau sistemele GNSS ale punctului de montare nu se potrivesc cu receptorul. Verificați coloana **GNSS** din sourcetable. |
| **RTK float**, niciodată **RTK fixat** | Stația de bază este prea departe (încercați sub 20–30 km), cerul este slab vizibil sau apar multitrasee. Încercați un punct de montare mai apropiat. |

**Jurnalul serviciului NTRIP** de la baza paginii arată fiecare conectare, reconectare și răspuns al serverului.

Alte verificări: [Corecțiile RTK nu sosesc](https://docs.uavmatrix.com/ro/troubleshooting/rtk-corrections-not-arriving/).

Source: https://docs.uavmatrix.com/ro/uavcast-pro/flight-controller/ntrip-rtk/
