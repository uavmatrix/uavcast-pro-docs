# Indicatoarele de stare și notificările

> Ce înseamnă indicatoarele OFFLINE, FĂRĂ MAVLINK, GPS, failsafe și baterie din Fleet Manager, plus anunțurile de sistem, pagina de stare și alertele.

Fleet Manager afișează problemele chiar acolo unde vă uitați deja: pe hartă, în lista flotei și pe pagina fiecărei drone. Pagina de față enumeră fiecare indicator și ce trebuie făcut în acest caz.

## Indicatoarele dronei

| Indicator | Unde apare | Ce înseamnă | Primul lucru de verificat |
| --- | --- | --- | --- |
| **OFFLINE**, marcaj gri cu o insignă de ceas | Flotă, hartă, pagina dronei | Nu s-a primit nimic de la UAVcast-Pro timp de 20 de secunde | Legătura la internet a dronei și portul 8883. Consultați [Drona este offline în Fleet Manager](https://docs.uavmatrix.com/ro/troubleshooting/drone-offline-fleet-manager/). |
| **FĂRĂ MAVLINK**, cerc portocaliu cu **!** | Hartă | UAVcast-Pro este online, dar nu a primit date de la controlerul de zbor timp de 10 secunde | Alimentarea controlerului de zbor și cablul. Consultați [Lipsește heartbeat-ul MAVLink](https://docs.uavmatrix.com/ro/troubleshooting/no-mavlink-heartbeat/). |
| Cerc roșu întrerupt, **FĂRĂ GPS** | Hartă | Niciun satelit sau nicio poziție fixă | Vederea spre cer a antenei, cablul GPS. |
| Cerc galben întrerupt, **GPS SLAB** | Hartă | Mai puțin de 6 sateliți sau doar o poziție 2D | Așteptați mai mulți sateliți înainte de zbor. |
| Bateria în galben / roșu | Carduri din flotă | Sub 50 % / sub 20 % | Planificați aterizarea. |
| **ARMAT** | Pagina dronei, panoul de control, fereastra de pe hartă | Motoarele sunt armate | Tratați drona ca fiind activă. |
| **FAILSAFE** | Pagina dronei, panoul de control | Controlerul de zbor este în failsafe | Mesajele controlerului de zbor, afișate în fereastra de pe hartă și în **Jurnale**. |
| **Failsafe GCS** / **Failsafe-ul GCS nu este activat.** | Pagina dronei, panoul de control | Failsafe-ul stației de sol a fost declanșat sau nu este configurat | Setați `FS_GCS_ENABLE` înainte de zborurile BVLOS. |
| **Reasociere necesară** | Flotă, pagina dronei | Drona folosește un certificat de conexiune vechi | [Reasociați drona](https://docs.uavmatrix.com/ro/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone). |
| **Semnal** slab | Fereastra de pe hartă | Timpul dus-întors până la dronă depășește 600 ms sau au fost ratate trei ping-uri | Acoperirea mobilă sau o legătură congestionată. |

Indicatoarele se actualizează în timp real cât timp pagina este deschisă. Fleet Manager verifică dronele offline la fiecare 5 secunde.

![Detaliu al hărții cu marcaje pentru OFFLINE, FĂRĂ MAVLINK și GPS SLAB](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--indicators.webp)

*Detaliu cu patru marcaje: o dronă fără probleme, una OFFLINE cu insignă de ceas, una FĂRĂ MAVLINK cu cerc portocaliu și una GPS SLAB cu cerc galben întrerupt.*

## Jurnalul de activitate

Modificările făcute de echipă (asocierea, eliminarea dronelor, atribuirile de fluxuri, invitațiile, schimbările de rol și VPN-ul) sunt înregistrate la **Activitate recentă** din [Panoul de control](https://docs.uavmatrix.com/ro/fleet-manager/dashboard/), împreună cu persoana care le-a făcut.

## Anunțuri de sistem

Atunci când UAVmatrix are o lucrare de întreținere programată sau un incident, în partea de sus a fiecărei pagini apare un banner: albastru pentru informații, chihlimbariu pentru avertisment și roșu pentru situații critice. Dacă îl închideți, bannerul rămâne ascuns până când deschideți Fleet Manager într-o sesiune nouă de browser.

## Pagina de stare

**Sistem → Stare** (pagina **Starea sistemului**) arată dacă Fleet Manager funcționează normal: **Toate sistemele funcționează** sau **Întâmpinăm unele probleme**, cu **Incidente active**. **Incidente anterioare** listează ultimele incidente rezolvate, cu **Rezoluție**. Verificați-o mai întâi când mai multe drone trec offline deodată.

![Pagina Starea sistemului, cu Toate sistemele funcționează și o listă de incidente anterioare](https://docs.uavmatrix.com/img/screenshots/fleet-manager/status.webp)

*Starea sistemului, cu Toate sistemele funcționează și două Incidente anterioare marcate Rezolvat.*

## Alerte prin e-mail și webhook

Fleet Manager nu trimite încă alerte prin e-mail, SMS sau webhook pentru evenimentele dronelor (de exemplu bateria descărcată sau o dronă care trece offline). Țineți harta sau lista flotei deschise în centrul de control și bazați-vă pe failsafe-urile controlerului de zbor pentru baterie și pentru pierderea legăturii.

Source: https://docs.uavmatrix.com/ro/fleet-manager/alerts-and-status/
