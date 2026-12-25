# GPS RTK prin 4G cu un server NTRIP

> Transmiteți corecții RTCM3 de la un server NTRIP, prin LTE, către controlerul de zbor, cu UAVcast-Pro, pentru RTK fixat, fără stație de bază la fața locului.

UAVcast-Pro poate prelua corecții RTCM3 de la un server NTRIP prin legătura de internet proprie a dronei și le trimite controlerului de zbor. Obțineți poziționare RTK Float sau RTK fixat fără să duceți o stație de bază sau o radio separată. Orice server NTRIP standard, v1 sau v2, funcționează.

```text
Server NTRIP ──RTCM3 peste TCP/TLS──► UAVcast-Pro ──MAVLink GPS_RTCM_DATA──► controler de zbor ──► GPS RTK
      ▲                                    │
      └──────── poziția GGA (VRS) ─────────┘
```

**Aveți nevoie de:**

- Un GPS compatibil RTK pe controlerul de zbor, de exemplu un modul u-blox F9P, Here3+ sau Septentrio Mosaic. Modulele de navigație standard M8N/M10 nu pot face RTK.
- UAVcast-Pro cu controlerul de zbor **Conectat** și internet pe dronă.
- Un cont la un server NTRIP: o rețea CORS națională, un serviciu comercial (Trimble, Hexagon, Topcon …) sau serverul comunitar gratuit rtk2go.com.

## 1. Configurarea serverului

1. Deschideți **Controler de zbor → NTRIP / RTK**.
2. Introduceți **Gazdă server** și **Port** (de obicei `2101`).
3. Activați **Folosește TLS (HTTPS)** doar dacă furnizorul dumneavoastră îl cere. Serverele comerciale îl cer adesea, cele publice rar.
4. Introduceți **Nume de utilizator** și **Parolă**. Pentru rtk2go.com, folosiți adresa de e-mail ca nume de utilizator și lăsați parola goală.
5. Apăsați **Testează conexiunea**. Așteptați până apare **Serverul a acceptat datele de autentificare.**

## 2. Alegerea punctului de montare

1. Apăsați **Răsfoiește punctele de montare**. UAVcast-Pro încarcă lista serverului.
2. Alegeți punctul de montare cel mai apropiat de locul unde zburați. Lista arată **Format**, **GNSS**, **Țară**, **Locație** și dacă cere o poziție (**NMEA**: **Obligatoriu**).
3. Apăsați **Selectează**. Numele ajunge în **Punct de montare**.

![Cardul serverului, cu Activează clientul NTRIP, gazda serverului, portul 2101, câmpul pentru punctul de montare, butonul Răsfoiește punctele de montare și Folosește TLS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip-caster.webp)

*Cardul serverului. Răsfoiește punctele de montare, de lângă câmpul Punct de montare, deschide lista punctelor de montare.*

## 3. Trimiterea poziției dumneavoastră (VRS și servere cu punct apropiat)

Serverele VRS și cele cu punctul cel mai apropiat construiesc corecții pentru locația dumneavoastră, deci au nevoie de poziția dumneavoastră sub forma unei propoziții NMEA GGA.

1. Lăsați **Trimite GGA în amonte** pornit (implicit), cu **Interval de trimitere (secunde)** la 10.
2. Lăsați **Sursa poziției** pe **Poziție live de la controlerul de zbor**.
3. Completați și **Latitudine**, **Longitudine** și **Altitudine (m)** din poziția manuală. UAVcast-Pro o folosește până când controlerul de zbor are fix GPS.

Pentru o singură bază fixă, GGA nu strică, dar o puteți dezactiva.

## 4. Pornirea fluxului

Activați **Activează clientul NTRIP**. În câteva secunde, panoul de stare ar trebui să arate:

1. **Stare**: **Trimite corecții**, cu **Răspunsul serverului** ca `ICY 200 OK`.
2. **Mesaje RTCM redirecționate** crescând și **Ultimul cadru RTCM** la *chiar acum*.
3. **Tipuri recente de mesaje** cu constelațiile dumneavoastră de sateliți, de exemplu 1005, 1077, 1087, 1097.
4. Insigna de fix RTK trece de la **Fix 3D** la **RTK float** și apoi la **RTK fixat**, sub cer liber.

![Fila NTRIP / RTK cu panoul de stare arătând Dezactivat și contoare la zero, iar cardul calității GPS arătând Fără fix](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Panoul de stare și cardul calității GPS, arătate aici înainte de configurarea unui server (Dezactivat, fără fix GPS). Odată ce corecțiile curg, acestea sunt câmpurile de urmărit.*

Cardul **Calitatea GPS** adaugă precizia raportată de receptor și o **Stabilitatea poziției (1σ)** măsurată, care nu se bazează pe estimarea receptorului. Panoul de control arată starea la **Corecții RTK** și tipul de fix la **GPS**.

## Presetări

```text
Gazdă server        rtk2go.com
Port                2101
TLS                 dezactivat
Nume de utilizator  you@example.com
Parolă              (gol)
Punct de montare    cel mai apropiat din Răsfoiește punctele de montare
```

```text
Gazdă server        numele gazdei furnizorului
Port                2101 (uneori 2102 sau 443)
TLS                 conform furnizorului
Nume de utilizator  contul furnizorului
Parolă              parola furnizorului
Punct de montare    punctul VRS al furnizorului
GGA în amonte       pornit, 10 s, poziție live de la controlerul de zbor
```

## Lucruri utile de știut

- Corecțiile circulă pe aceeași legătură MAVLink ca telemetria, deci legătura cu controlerul de zbor trebuie să fie activă.
- După o scurtă întrerupere a internetului, corecțiile reiau în câteva secunde. Dacă serverul tace, UAVcast-Pro se reconectează singur.
- Precizia scade odată cu distanța față de stația de bază. Alegeți punctul de montare cel mai apropiat sau folosiți un serviciu VRS.

## Depanare

Blocat la **Se conectează**, un răspuns `401`, fără date RTCM sau fără fix RTK: [Corecțiile RTK nu sosesc](https://docs.uavmatrix.com/ro/troubleshooting/rtk-corrections-not-arriving/). Toate setările din această pagină sunt descrise în [NTRIP / RTK](https://docs.uavmatrix.com/ro/uavcast-pro/flight-controller/ntrip-rtk/).

Source: https://docs.uavmatrix.com/ro/guides/rtk-ntrip-caster/
