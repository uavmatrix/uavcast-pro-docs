# Conectarea controlerului de zbor

> Conectați un Pixhawk sau alt controler de zbor ArduPilot ori PX4 la UAVcast-Pro prin USB sau UART, cu detectare automată a portului și a ratei baud și cu verificarea conexiunii în timp real.

UAVcast-Pro citește MAVLink de la controlerul de zbor (ArduPilot, PX4 sau alt autopilot MAVLink) prin USB sau printr-un UART (portul TELEM) și îl trimite mai departe către fiecare stație de sol adăugată. Cu **Port** și **Rată baud** pe **Automat**, valoarea implicită, îl găsește singur, reține ce a funcționat și se reconectează după o repornire, o defecțiune USB sau o pornire târzie. Îl găsiți la **Controler de zbor → Conexiune**.

![Pagina Conexiune a controlerului de zbor, cu starea Conectat, cardul Verificarea conexiunii cu patru pași reușiți și Inspectorul MAVLink](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Controler de zbor → Conexiune, cu o legătură USB la un Pixhawk.*

## Conectarea prin USB

1. Conectați portul USB al controlerului de zbor la calculatorul companion, cu un cablu care transmite date.
2. Mergeți la **Controler de zbor → Conexiune** și selectați **USB** la **Tip legătură**.
3. Lăsați **Port** pe **Automat**. Conexiunile USB nu folosesc rată baud.
4. Dacă panoul de stare arată **Legătura s-a oprit**, selectați **Conectează**.

În câteva secunde, starea arată **CONECTAT**, cu tipul vehiculului și ID-ul sistemului, de exemplu *Connected to Quadrotor (system 1) on ArduPilot fmuv2 (ttyACM0)*.

## Conectarea printr-un port TELEM (UART)

1. Cablați portul TELEM: **TX → RX** (TX-ul controlerului de zbor către RX-ul calculatorului companion), **RX → TX** și **GND → GND**. Nu conectați 5 V dacă ambele plăci au propria alimentare.
2. Pe controlerul de zbor, setați portul pe MAVLink 2. Pentru TELEM2 este `SERIAL2_PROTOCOL = 2`. Notați `SERIAL2_BAUD`.
3. În UAVcast-Pro, selectați **UART / Serial** la **Tip legătură**.
4. Lăsați **Port** și **Rată baud** pe **Automat** sau alegeți portul (pe un Raspberry Pi, UART-ul GPIO este marcat **recomandat**) și rata baud care se potrivește cu `SERIALx_BAUD`.
5. Selectați **Conectează**, dacă legătura este oprită.

Modificările se aplică imediat. Nu trebuie să reporniți nimic.

> **Rata baud automată**
>
> În modul automat, UAVcast-Pro încearcă 57600, 115200, 921600, 1500000, 460800, 230400 și 500000 baud, începând cu ultima rată care a funcționat. Dacă heartbeat-urile se opresc 20 de secunde, în timp ce datele încă sosesc (de exemplu după ce modificați `SERIALx_BAUD`), caută din nou.

## Setări de referință

| Setare | Implicit | Valori | Observații |
| --- | --- | --- | --- |
| **Legătură activată** | Pornită | Pornită, oprită | Oprirea eliberează portul serial și oprește telemetria către toate stațiile de sol. |
| **Tip legătură** | **USB** | **USB**, **UART / Serial** | Stabilește în ce porturi caută **Automat**. |
| **Port** | **Automat** | **Automat**, un port detectat, **Cale personalizată…** | Automat preferă calea stabilă `/dev/serial/by-id/…` și urmărește dispozitivul dacă i se schimbă numărul. Cale personalizată acceptă orice dispozitiv, de exemplu `/dev/ttyAMA0`. Porturile folosite de alt program arată *în uz de …*. |
| **Rată baud** | **Automat** | **Automat** sau o rată fixă | Ignorată pentru USB. Trebuie să se potrivească cu `SERIALx_BAUD`, dacă este fixă. |

## Citirea panoului de stare

| Stare | Înseamnă |
| --- | --- |
| **Conectat** | Sosesc heartbeat-uri. **Conectat de**, **Ultimul heartbeat** și **Reconectări automate** arată starea legăturii. |
| **Se așteaptă dispozitivul** | Portul nu există. Controlerul de zbor este deconectat, fără alimentare sau încă pornește. |
| **Se detectează rata de baud** | Se încearcă rate baud (*Trying 115200 baud (2 of 7)*). |
| **Fără heartbeat** | Portul este deschis, dar nu sosește MAVLink valid: rată baud greșită, TX și RX inversate sau portul nu este setat pe MAVLink. |
| **Se reconectează** | Legătura a căzut și revine singură. |
| **Se caută** | **Detectare automată** scanează fiecare port și fiecare viteză. Poate dura până la un minut. |
| **Oprit** / **Oprită** | Legătura este oprită sau stopată. Selectați **Conectează**. |

### Verificarea conexiunii

Cardul **Verificarea conexiunii**, actualizat în fiecare secundă, urmărește datele de la cablu până la stația de sol. Primul rând care nu este verde reprezintă problema:

1. **Controler de zbor conectat prin USB** (USB) sau **Port serial disponibil** (UART). *Nedetectat* înseamnă, de obicei, un cablu USB doar pentru încărcare sau lipsa alimentării.
2. **Semnal pe fir**: pe port sosesc octeți.
3. **Date citibile de la controlerul de zbor**: octeții se decodează ca MAVLink. *% deteriorat* indică un fir slab sau lung, o masă lipsă sau zgomot de la cablurile de alimentare.
4. **Controlerul de zbor răspunde**: heartbeat-uri de la vehicul.
5. **Se trimite către stația de sol**: pachete pe secundă către fiecare destinație activată, sau *Nicio stație de sol configurată*.

### Detectarea automată

**Detectare automată** oprește legătura, ascultă pe fiecare port serial și la fiecare rată baud, salvează portul și viteza găsite și pornește legătura cu ele. Folosiți-o când nu știți ce port sau ce rată baud folosește controlerul de zbor. **Arată ce s-a încercat** listează fiecare încercare.

## Panoul Inspector MAVLink

Coloana din dreapta arată starea vehiculului în timp real: conexiunea, **Informații failsafe GCS**, **Informații vehicul** (tip, controler, mod de zbor, armat), **Starea bateriei**, **Informații GPS** și datele de zbor. Dacă panoul afișează **Atenție – failsafe dezactivat**, controlerul de zbor nu are failsafe GCS. Activați-l (`FS_GCS_ENABLE` pe ArduPilot) înainte să zburați printr-o legătură mobilă.

## Securitate: fără port de telemetrie deschis

UAVcast-Pro nu acceptă conexiuni de telemetrie de intrare. Serverul TCP de pe portul 5760, pe care îl deschide de obicei mavlink-router, este oprit. Astfel, telemetria ajunge doar la stațiile de sol adăugate în [Stații la sol](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/) și doar cât timp **Activează telemetria** este pornit.

> **Venit de la o versiune mai veche**
>
> Versiunile anterioare foloseau implicit `/dev/ttyACM0`, la 57600 baud, și acceptau conexiuni TCP pe portul 5760. Din v6.4.3, fiecare dispozitiv trece o singură dată pe **Automat**, iar vechiul port și vechea rată baud sunt încercate primele. Din v6.5.0, TCP 5760 este închis: adăugați calculatorul ca stație de sol și conectați-vă prin UDP.

## Vezi și

- [Corecții NTRIP / RTK](https://docs.uavmatrix.com/ro/uavcast-pro/flight-controller/ntrip-rtk/)
- [Injectori: trimiteți datele proprii de la senzori în MAVLink](https://docs.uavmatrix.com/ro/uavcast-pro/flight-controller/injectors/)
- [Stații la sol](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/)
- [Depanare: fără heartbeat MAVLink](https://docs.uavmatrix.com/ro/troubleshooting/no-mavlink-heartbeat/)

Source: https://docs.uavmatrix.com/ro/uavcast-pro/flight-controller/
