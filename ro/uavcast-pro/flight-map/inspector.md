# Inspectorul MAVLink

> Folosiți Inspectorul MAVLink din UAVcast-Pro ca să vedeți fiecare mesaj de la controlerul de zbor, cu rata sa, ID-ul sistemului și ID-ul componentei, și să depanați telemetria și injectorii.

Inspectorul listează fiecare mesaj MAVLink primit de UAVcast-Pro, grupat pe vehicul, cu rata sa și ultimele valori ale câmpurilor. Folosiți-l ca să verificați că controlerul de zbor trimite ce vă așteptați, ca să aflați numele exacte ale câmpurilor unui mesaj sau ca să confirmați că un [injector](https://docs.uavmatrix.com/ro/uavcast-pro/flight-controller/injectors/) produce mesaje `NAMED_VALUE_FLOAT`. Deschideți **Harta de zbor → Inspector**.

![Inspectorul MAVLink cu starea conexiunii și lista de mesaje pentru sistemul 1, cu numele mesajelor, ratele în Hz și numărul de mesaje](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--inspector.webp)

*Harta de zbor → Inspector cu mesajele de la controlerul de zbor (sistemul 1) și ATTITUDE deschis.*

## Ce vedeți

**Starea conexiunii MAVLink**, în partea de sus: **Conexiune**, **Vehicul**, **Sateliți GPS**, **Total mesaje** și **ID sistem**.

**Inspector de mesaje** mai jos: un grup pentru fiecare vehicul (*Vehicul (ID sistem: 1)*), iar în el câte un rând pentru fiecare mesaj, cu:

- numele mesajului,
- **COMP**: ID-ul componentei care l-a trimis (1 = pilot automat, 194 = valoarea implicită pentru injectori),
- rata în **Hz** și numărul de mesaje primite.

Deschideți un mesaj ca să vedeți câmpurile și valorile curente.

## Verificări frecvente

| Întrebare | Ce căutați |
| --- | --- |
| Trimite GPS-ul date? | `GPS_RAW_INT` între 2 și 10 Hz și `GPS_RTK` dacă folosiți [RTK](https://docs.uavmatrix.com/ro/uavcast-pro/flight-controller/ntrip-rtk/). |
| De ce este telemetria lentă în stația la sol? | Rate mici pentru `ATTITUDE`, `VFR_HUD` sau `GLOBAL_POSITION_INT`. Creșteți ratele de flux `SRx_` de pe portul MAVLink al controlerului de zbor. |
| Funcționează injectorul meu? | `NAMED_VALUE_FLOAT` sub COMP 194 (sau ID-ul de componentă pe care l-ați setat). |

Dacă lista afișează *Se așteaptă mesaje...*, legătura cu controlerul de zbor nu este conectată. Vedeți [Controlerul de zbor](https://docs.uavmatrix.com/ro/uavcast-pro/flight-controller/).

Source: https://docs.uavmatrix.com/ro/uavcast-pro/flight-map/inspector/
