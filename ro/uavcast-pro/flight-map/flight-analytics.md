# Analiza zborului

> Trasați grafic telemetria MAVLink live sau un fișier .tlog înregistrat în Analiza zborului din UAVcast-Pro. Alegeți până la 10 parametri, comparați-i în timp și analizați un zbor direct pe dronă.

Analiza zborului trasează valori MAVLink în timp, fie live de la controlerul de zbor, fie dintr-un fișier `.tlog` înregistrat. Folosiți-o ca să verificați vibrațiile, scăderea tensiunii bateriei, menținerea altitudinii sau valorile semnalului, fără să copiați jurnalele pe un PC. Deschideți **Harta de zbor → Analiza zborului**.

![Fila Analiza zborului cu Niciun fișier de jurnal încărcat, butonul Deschide fișierul de jurnal, comutatorul Live și panoul Parametri](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--flight-analytics.webp)

*Analiza zborului înainte de a încărca un jurnal. Deschide fișierul de jurnal încarcă un .tlog.*

## Trasarea telemetriei live

1. Selectați **Live**. Lista de parametri se completează pe măsură ce sosesc mesajele. Dacă rămâne la *Se așteaptă date MAVLink*, conectați mai întâi controlerul de zbor.
2. Căutați în **Parametri** și bifați valorile de trasat. Puteți trasa până la **10** o dată.
3. Activați **Acumulează datele** ca să păstrați fiecare punct (*Se stochează toate punctele de date*). Dezactivat, graficul păstrează o fereastră glisantă (*Ultimele … puncte*).

## Analiza unui jurnal înregistrat

1. Selectați **Deschide fișierul de jurnal**.
2. În **Selectează fișierul de jurnal**, alegeți un `.tlog` înregistrat. Jurnalele de telemetrie vin din [Înregistrări](https://docs.uavmatrix.com/ro/uavcast-pro/camera/recordings/) (implicit, câte unul pentru fiecare zbor armat).
3. Bifați parametrii de trasat. **Durată** și numărul de **Parametri** din fișier apar în partea de sus.

**Șterge tot** elimină toți parametrii trasați.

## De unde vin jurnalele

Telemetria se înregistrează pe dronă conform setării **Înregistrează telemetria** din **Cameră → Înregistrări → Setări**: **Când este armată** (implicit), **Mereu, cât timp este conectată** sau **Oprit**. Aceleași fișiere `.tlog` se deschid în Mission Planner, MAVExplorer și UAV Log Viewer.

Fila laterală **Înregistrări** din Harta de zbor listează aceleași jurnale de telemetrie, cu **Mesaje**, **Altitudine max** și **Distanță**, și vă permite să **Descarcă .tlog**, **Șterge** sau **Redă** un jurnal. Redarea trimite telemetria înregistrată pe hartă, ca și cum drona ar zbura.

Source: https://docs.uavmatrix.com/ro/uavcast-pro/flight-map/flight-analytics/
