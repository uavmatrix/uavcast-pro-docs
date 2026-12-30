# Lipsește heartbeat-ul MAVLink de la controlerul de zbor

> UAVcast-Pro afișează Fără heartbeat sau Se așteaptă dispozitivul? Verificați cablul USB, cablajul TELEM, SERIAL protocol și rata baud, apoi folosiți Detectare automată.

Pagina **Controler de zbor → Conexiune** afișează **Fără heartbeat**, **Se așteaptă dispozitivul**, **Se detectează rata de baud** sau **Se caută**, iar rândul **Controler de zbor** din panou nu devine niciodată verde. UAVcast-Pro nu aude încă controlerul de zbor.

Pagina are un card live **Verificarea conexiunii**, care testează fiecare pas o dată pe secundă și explică prima problemă pe care o găsește. Citiți-l mai întâi: este de obicei mai rapid decât această pagină.

![Cardul Verificarea conexiunii cu patru rânduri: Controler de zbor conectat prin USB, Date citibile de la controlerul de zbor, controlerul de zbor răspunde și trimite către stația la sol](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--connection-check.webp)

*Verificarea conexiunii pe o legătură funcțională: toți cei patru pași trec. Când legătura eșuează, primul pas care nu merge este marcat și explicat.*

| Ce vedeți | Cauza probabilă | Începeți la |
| --- | --- | --- |
| Se așteaptă dispozitivul sau Controler de zbor conectat prin USB: Nedetectat | Lipsește cablul de date sau placa nu are alimentare | [Verificarea 1](https://docs.uavmatrix.com/ro/troubleshooting/no-mavlink-heartbeat/#check-1) |
| Semnal pe fir, dar fără date citibile | Rată baud greșită, TX și RX inversate sau portul nu este setat pe MAVLink | [Verificarea 2](https://docs.uavmatrix.com/ro/troubleshooting/no-mavlink-heartbeat/#check-2) |
| Datele citibile arată un procent mare de date deteriorate | Fir slăbit sau lung, lipsă de masă sau zgomot electric | [Verificarea 3](https://docs.uavmatrix.com/ro/troubleshooting/no-mavlink-heartbeat/#check-3) |
| Portul apare ca folosit de alt program | Alt program ține portul serial | [Verificarea 4](https://docs.uavmatrix.com/ro/troubleshooting/no-mavlink-heartbeat/#check-4) |
| Starea Oprit sau Legătura s-a oprit | Legătura este oprită | [Verificarea 5](https://docs.uavmatrix.com/ro/troubleshooting/no-mavlink-heartbeat/#check-5) |

## Verificarea 1: controlerul de zbor este văzut deloc?

**Prin USB:**

1. Asigurați-vă că un controler de zbor este alimentat și că cablul USB merge la calculatorul companion.
2. Încercați alt cablu. Multe cabluri USB doar încarcă și nu transportă date. Dacă placa se aprinde, dar **Controler de zbor conectat prin USB** spune **Nedetectat**, cablul este cauza obișnuită.
3. La **Tip legătură**, alegeți **USB** și lăsați **Port** pe **Automat**. Automat găsește controlerul de zbor și îl urmărește dacă numărul dispozitivului se schimbă.

**Printr-un port TELEM (UART / Serial):**

1. La **Tip legătură**, alegeți **UART / Serial**.
2. Verificați cablajul: **TX → RX** de la controlerul de zbor la calculatorul companion, **RX → TX** și **GND → GND**. Un fir de masă lipsă este o cauză frecventă.
3. Nu alimentați niciodată Raspberry Pi din portul TELEM. Alimentați-l separat.

> **Portul serial al Raspberry Pi**
>
> Instalatorul activează UART-ul Pi-ului și scoate consola serială din `cmdline.txt`. Pe un Pi 3, 4 sau Zero 2 W, dezactivează și Bluetooth, ca UART-ul complet să fie liber. Dacă ați reinstalat sistemul de operare după UAVcast-Pro, rulați din nou instalatorul.

## Verificarea 2: potriviți setările portului de pe controlerul de zbor

Pe un port TELEM, controlerul de zbor trebuie să vorbească MAVLink la viteza la care ascultă UAVcast-Pro. Conexiunile USB nu folosesc rată baud.

1. Conectați controlerul de zbor la Mission Planner sau QGroundControl prin USB.
2. Deschideți lista completă de parametri și găsiți portul serial pe care l-ați cablat: `SERIAL1` pentru TELEM1, `SERIAL2` pentru TELEM2.
3. Setați `SERIALx_PROTOCOL` la `2` (MAVLink2). Scrieți parametrii și reporniți controlerul de zbor.
4. Notați `SERIALx_BAUD`. În UAVcast-Pro, lăsați **Rată baud** pe **Automat**, sau alegeți aceeași valoare.

Cu **Automat**, UAVcast-Pro încearcă 57600, 115200, 921600, 1500000, 460800, 230400 și 500000 baud și reține rata care a funcționat. Starea arată *Se încearcă … baud (n din 7)* cât timp caută.

> **Lăsați UAVcast-Pro să caute**
>
> Apăsați **Detectare automată**. Aceasta oprește legătura, ascultă pe fiecare port și rată baud, apoi salvează ce găsește. Poate dura până la un minut. Dacă raportează **Niciun controler de zbor găsit**, deschideți **Arată ce s-a încercat** ca să vedeți fiecare port și viteză testate.

## Verificarea 3: date deteriorate

Dacă **Date citibile de la controlerul de zbor** arată un procent *deteriorat*, octeții ajung, dar sunt corupți. De obicei înseamnă un fir slăbit sau lung, un fir de masă lipsă sau zgomot de la motoare și de la cablurile de alimentare.

- Reconectați conectorii și scurtați cablul.
- Duceți firele de semnal departe de ESC-uri și de cablurile bateriei.
- Încercați un `SERIALx_BAUD` mai mic, de exemplu 57600 sau 115200.

## Verificarea 4: port folosit

Lista **Port** marchează porturile pe care le ține un alt program (*folosit de …*). Opriți acel program, de exemplu un MAVProxy sau un al doilea router pornit de dumneavoastră, sau alegeți alt port.

## Verificarea 5: legătura este pornită?

În partea de sus a paginii, **Legătură activată** trebuie să fie pornită. Dacă starea spune **Legătura s-a oprit**, apăsați **Conectează**. Setările se aplică imediat, fără repornire.

## Încă fără heartbeat?

[Descărcați jurnalele](https://docs.uavmatrix.com/ro/troubleshooting/collect-logs/) cu **Manager Mavlink** selectat. Fișierul `diagnostics.txt` inclus listează dispozitivele seriale, procesele care le țin și evenimentele USB și de alimentare din kernel, adică ce are nevoie suportul pentru problemele de legătură.

Odată ce controlerul de zbor arată **Conectat**, dar stația la sol încă așteaptă, mergeți la [Nicio telemetrie în stația la sol](https://docs.uavmatrix.com/ro/troubleshooting/no-telemetry-in-gcs/).

Vezi și: [Conexiunea cu controlerul de zbor](https://docs.uavmatrix.com/ro/uavcast-pro/flight-controller/) · [Cerințe hardware](https://docs.uavmatrix.com/ro/get-started/hardware-requirements/)

Source: https://docs.uavmatrix.com/ro/troubleshooting/no-mavlink-heartbeat/
