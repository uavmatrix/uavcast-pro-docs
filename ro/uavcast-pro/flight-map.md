# Harta de zbor

> Urmăriți drona live pe Harta de zbor UAVcast-Pro, cu cockpit HUD, ferestre video, armare și dezarmare, moduri de zbor, RTL, orbitare, failsafe GCS și mesajele controlerului de zbor.

Harta de zbor este o stație la sol bazată pe browser, integrată în UAVcast-Pro. Afișează drona pe o hartă, cu traseul ei, misiunea activă și poziția de start, un cockpit HUD, video live și mesajele controlerului de zbor. Puteți arma și dezarma, schimba modul de zbor, porni o misiune sau declanșa RTL ori orbitarea, toate în spatele unor casete de confirmare. Deschideți **Harta de zbor → Vedere hartă**.

Este gândită pentru monitorizare și comenzi simple de pe orice telefon, tabletă sau laptop. Pentru planificarea completă a misiunilor și lucrul cu parametrii, continuați să folosiți Mission Planner sau QGroundControl alături de ea.

![Harta de zbor cu harta, cockpitul HUD în dreapta și fila Stare cu carduri pentru legătură, baterie, controlerul de zbor, telemetrie, GPS și atitudine](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map.webp)

*Harta de zbor → Vedere hartă pe o unitate de banc fără fix GPS, deci harta nu arată poziția dronei.*

## Structura ecranului

- **Harta** (stânga): drona cu direcția, traseul, marcajul punctului de start și misiunea. **Sateliți** arată numărul de sateliți; **Panoramare automată** ține drona în centru. Schimbați straturile cu butonul de straturi (**Hartă stradală**, **Satelit** și altele). Dacă drona nu are fix, vedeți **Fără fix GPS**: *Sunt necesari cel puțin 4 sateliți*.
- **Bara de sus**: butoanele de **Înregistrare** (**Telemetrie**, **CAM 1**, **CAM 2**), spațiul liber pentru înregistrare, rata de actualizare a telemetriei (de la **1 Hz** la **10 Hz**), rata curentă de date și un buton care deschide harta într-o fereastră proprie.
- **Cockpit** (dreapta): un HUD de atitudine cu benzi de viteză și altitudine, modul de zbor curent, starea de armare, tensiunea bateriei și ultimul mesaj de pre-armare.
- **File laterale**: **Stare**, **Cadran**, **Acțiuni**, **Mesaje** și **Înregistrări**. Trageți de marginea panoului ca să-l redimensionați; faceți dublu clic pe ghidaj ca să-l resetați.
- **Ferestre video**: câte una pentru fiecare flux de cameră activ. Le puteți trage, maximiza, minimiza sau ascunde; ferestrele ascunse se andochează ca file în partea de jos a hărții.

Bara de sus, pe fiecare pagină, arată și **FC conectat**, **Armat**/**Dezarmat**, tipul vehiculului, modul de zbor și **Failsafe GCS activat** sau **Failsafe GCS dezactivat**.

## Armarea și dezarmarea

1. Deschideți fila **Acțiuni** sau folosiți comanda de armare de sub cockpit.
2. Selectați **Armare**. Caseta vă avertizează: *Elicele pot începe să se învârtă. Asigurați-vă că nimeni nu se află lângă dronă și că zona din jurul ei este liberă.*
3. Confirmați cu **Armare**.

Verificările de pre-armare ale controlerului de zbor decid în continuare. Dacă le refuză, vedeți *Drona a refuzat armarea. Verifică mesajul PreArm de pe ecran.* Motivul apare sub cockpit și în **Mesaje**.

**Dezarmare** oprește motoarele imediat. Controlerul de zbor o refuză cât timp drona zboară.

## Schimbarea modului de zbor

Alegeți un mod din comanda modului de zbor. Lista corespunde tipului vehiculului (Copter, Plane, Rover, Sub) și este grupată în **Moduri sigure** (menținerea poziției și stabilizare), **Navigație** (moduri autonome) și **Avansate** (moduri manuale și de urgență). Modurile cu risc mai mare au o pictogramă de avertisment și cer confirmare înainte ca comanda să fie trimisă.

## Fila Acțiuni

| Grup | Butoane | Ce se întâmplă |
| --- | --- | --- |
| **Misiune** | **Citește**, **Ascunde**, **Pornește**, **Șterge** | **Citește** încarcă misiunea de pe controlerul de zbor pe hartă. **Pornește** o lansează (cu confirmare). **Șterge** șterge misiunea de pe controlerul de zbor și așteaptă confirmarea acestuia. |
| **Moduri** | **Orbitare nelimitată**, **RTL** | Schimbări rapide de mod. |
| **Înainte de zbor** | **Calibrare înainte de zbor**, **Deschide misiunea**, **Șterge misiunea** | Calibrarea rulează calibrarea de sol a controlerului de zbor (giroscop, baro). Doar la sol. |
| **Comenzi de urgență** | **Revenire la punctul de decolare**, **Orbitare nelimitată** | În spatele unei confirmări. RTL readuce drona și o aterizează sau o pune pe orbitare, după setările controlerului de zbor. Orbitarea nelimitată învârte drona în jurul poziției curente. |
| **Failsafe** | Comutatorul **Failsafe GCS** | Scrie `FS_GCS_ENABLE` (Copter) și `FS_GCS_ENABL` (Plane) pe controlerul de zbor. |

> **Activați failsafe GCS pentru zborurile pe rețeaua mobilă**
>
> Failsafe-ul GCS se activează când controlerul de zbor nu mai primește heartbeat-uri MAVLink de la o stație la sol. Prin 4G/LTE legătura se poate întrerupe în orice moment. Configurați ce face failsafe-ul (acțiunea `FS_GCS_ENABLE`, `FS_GCS_TIMEOUT`) în stația la sol înainte să vă bazați pe el.

Utilizatorii cu drept de citire văd fila Acțiuni, dar nu o pot folosi (*Utilizatorii cu drept de citire nu pot controla drona*).

## Mesaje

**Mesaje** listează fiecare mesaj text de la controlerul de zbor. **Alerte active** arată problemele curente (de exemplu, eșecurile de pre-armare) separat de **Jurnal de mesaje**. Activați **Doar probleme** ca să ascundeți mesajele de rutină și **Șterge jurnalul** ca să începeți de la zero. Fila afișează o insignă cu numărul de alerte active.

## Filele Stare și Cadran

- **Stare**: carduri pentru **LEGĂTURĂ** (pierdere de pachete, conectată), **CONTROLER DE ZBOR** (starea de armare, modul, vehiculul), rata de date a telemetriei, poziția, **GPS** (fix, sateliți, **ALTITUDINE (AGL)**, **ALTITUDINE (AMSL)**) și **BATERIE**.
- **Cadran**: instrumente rotunde pentru aceleași date.

AGL este înălțimea față de punctul de decolare; AMSL este înălțimea față de nivelul mării.

## Setările hărții

| Setare | Ce face |
| --- | --- |
| **Panoramare automată** | Ține drona în centrul hărții. |
| **Arată direcția aeronavei** | Desenează o linie de direcție pornind de la dronă. |
| **Lungimea urmei** | Numărul de puncte păstrate în urma traseului de zbor. |
| **Culoarea urmei** | Culoarea urmei. **Șterge urma traseului** o elimină. |
| **Arată distanța față de punctul de start** | Afișează distanța până la marcajul punctului de start. |
| **Revine la valorile implicite** | Restabilește toate setările hărții. |

## Ferestre separate

- **Fereastra hărții de zbor**: butonul din dreapta barei de sus deschide harta singură, într-o fereastră nouă (`/flightmapwindow`), dimensionată pentru un al doilea monitor.
- **Fereastra HUD**: din cockpit, deschideți HUD-ul în fereastra lui (`/hud`).

![HUD-ul din cockpit cu indicator de atitudine, benzi de viteză și altitudine, direcție și modul de zbor](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/hud.webp)

*Cockpitul HUD la /hud. Orizontul este întors aici, deoarece controlerul de zbor al acestei unități de banc este montat invers.*

## Rata de actualizare a telemetriei

Selectorul de rată din bara de sus (**1 Hz**, **2 Hz**, **5 Hz**, **10 Hz**) stabilește cât de des trimite UAVcast-Pro telemetria în browser. Nu schimbă ce primesc stațiile dvs. la sol. Folosiți o rată mică pe o conexiune lentă către interfața web.

## Vezi și

- [Fila Planificarea misiunii](https://docs.uavmatrix.com/ro/uavcast-pro/flight-map/mission-planner/)
- [Radio (canale RC)](https://docs.uavmatrix.com/ro/uavcast-pro/flight-map/radio/)
- [Inspectorul MAVLink](https://docs.uavmatrix.com/ro/uavcast-pro/flight-map/inspector/)
- [Analiza zborului](https://docs.uavmatrix.com/ro/uavcast-pro/flight-map/flight-analytics/)
- [Înregistrări și analiza zborului](https://docs.uavmatrix.com/ro/uavcast-pro/camera/recordings/)

Source: https://docs.uavmatrix.com/ro/uavcast-pro/flight-map/
