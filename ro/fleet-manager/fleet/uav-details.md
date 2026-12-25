# Detaliile dronei

> Pagina unei drone din Fleet Manager afișează telemetria în timp real și starea calculatorului companion, un terminal SSH și jurnalul MAVLink, plus repornire sau eliminare.

Fiecare dronă are propria pagină. Deschideți-o cu **Detalii** de pe cardul [Flotă](https://docs.uavmatrix.com/ro/fleet-manager/fleet/), din panoul de control sau cu **Vezi drona** la finalul asocierii.

Antetul afișează numele, insigna de stare în timp real, **Reasociere necesară** dacă este cazul, organizația, **ID**-ul dispozitivului și **Ultima activitate**. Proprietarii și administratorii mai văd **Redenumește** și **Elimină**.

Pagina are patru file: **Prezentare generală**, **Terminal**, **Jurnale** și **Acțiuni**.

## Prezentare generală

Date în timp real, trimise în browser pe măsură ce sosesc.

![Fila Prezentare generală a detaliilor dronei, cu cardul Aplicația UAVcast și cardul MAVLink / Controler de zbor](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail.webp)

*Fila Prezentare generală a unui VTOL armat în AUTO: cardul Aplicația UAVcast cu Temp. CPU, CPU, Memorie și Disc, și cardul MAVLink / Controler de zbor cu bateria, GPS-ul, altitudinea și capul.*

**Aplicația UAVcast** descrie calculatorul companion: starea conexiunii (**Conectat**, **Se așteaptă date...** sau **Se conectează...**), **Nume gazdă**, **Timp de funcționare**, **Temp. CPU**, **CPU**, utilizarea **Memorie** și **Disc**, serviciile UAVcast-Pro și starea lor, precum și adresele de rețea ale dronei (LAN și VPN). Are și butoanele pentru [deschiderea UAVcast-Pro de la distanță](https://docs.uavmatrix.com/ro/fleet-manager/fleet/remote-uavcast/): **Deschide prin proxy** și, când drona este în VPN, **Deschide prin VPN**.

**MAVLink / Controler de zbor** arată ce raportează controlerul de zbor: **ARMAT** sau **DEZARMAT**, indicatoarele **FAILSAFE** și **Failsafe GCS**, **Baterie**, **GPS** (sateliți și fixare), **Altitudine** și **Cap**.

> **Urmăriți Temp. CPU pe zilele călduroase**
>
> Un Raspberry Pi care se încălzește încetinește, iar videoul este primul care suferă. Dacă **Temp. CPU** crește în timpul zborului, vezi [Subtensiune și limitarea performanței](https://docs.uavmatrix.com/ro/troubleshooting/undervoltage-and-throttling/).

### Stații de sol conectate

Sub carduri, **Stații de sol conectate** listează stațiile la sol care primesc fluxurile acestei drone, cu comutatoarele **Video** și **Telemetrie** și cu **Pauză** / **Reia**. **Adaugă GCS** (proprietari și administratori) atribuie o altă stație la sol acestei drone. Creează aceeași atribuire de flux ca **Rețea → Atribuiri de fluxuri**, cu următoarele porturi libere de pe stația respectivă, și trimite noua destinație către dronă. Vezi [Atribuirile de fluxuri](https://docs.uavmatrix.com/ro/fleet-manager/network/stream-bindings/).

## Terminal

O sesiune SSH în browser către calculatorul companion, prin conexiunea criptată a Fleet Manager. Nu sunt necesare redirecționarea de porturi și VPN-ul. Doar proprietarii și administratorii. Drona trebuie să fie online.

Selectați **Conectează** ca să deschideți un shell. Butoanele cu comenzi rapide rulează pentru dumneavoastră verificările uzuale: `df -h`, `free -h`, `top -bn1`, `ip a`, `ip r`, `uptime`, `dmesg` și `ps aux`. **Deconectează** închide sesiunea.

![Fila Terminal cu o sesiune SSH care afișează rezultatul df -h și butoanele cu comenzi rapide](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--terminal.webp)

*Fila Terminal conectată la o dronă din teren, după rularea comenzii rapide df -h.*

> **Acesta este un shell în timp real pe aeronavă**
>
> Terminalul este un shell real pe calculatorul companion. Repornirea serviciilor sau a rețelei cât timp drona este în aer poate întrerupe telemetria și videoul. Folosiți-l la sol, dacă nu știți ce face o comandă.

## Jurnale

O vizualizare în timp real a mesajelor de telemetrie și heartbeat pe care drona le trimite către Fleet Manager, cu filtrele **Telemetrie** și **Heartbeat**, **Derulare automată**, **Pauză** și golire. **Descarcă jurnalele** salvează ce este pe ecran într-un fișier text (`mavlink-log-<id>-<time>.txt`), util de trimis prin e-mail către suport, împreună cu numărul tichetului dumneavoastră (tichetele acceptă doar o imagine ca atașament).

Este un jurnal în timp real, nu o arhivă de jurnale de zbor. Fleet Manager stochează telemetria pentru [istoricul zborurilor](https://docs.uavmatrix.com/ro/fleet-manager/map/flight-history/), dar nu stochează și nu exportă fișiere DataFlash sau `.tlog`. Acestea rămân pe controlerul de zbor și în software-ul stației la sol.

![Fila Jurnale cu o listă derulantă de intrări de telemetrie și heartbeat și comutatoarele Telemetrie, Heartbeat și Derulare automată](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--logs.webp)

*Fila Jurnale care afișează intrări TELEMETRY și HEARTBEAT, cu Telemetrie, Heartbeat și Derulare automată pornite.*

## Acțiuni

**Acțiuni de sistem** are **Repornește** (repornește calculatorul companion) și **Oprește** (oprește calculatorul companion). Ambele necesită ca drona să fie online. Pentru confirmare, scrieți numele acțiunii.

Acestea acționează doar asupra calculatorului companion, nu asupra controlerului de zbor. O oprire nu poate fi anulată de la distanță: cineva trebuie să deconecteze și să repornească alimentarea dronei.

![Fila Acțiuni cu cardul Acțiuni de sistem și butoanele Repornește și Oprește](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--actions.webp)

*Fila Acțiuni cu dialogul Confirmă repornirea deschis, care cere scrierea cuvântului reboot pentru confirmare.*

## Redenumire

Selectați **Redenumește**, introduceți noul nume în **Editează drona** și salvați. Numele se sincronizează cu UAVcast-Pro când drona este online.

## Eliminare

**Elimină** șterge drona din organizație și o dezasociază. Vezi [Reasociere, eliminare sau transfer al unei drone](https://docs.uavmatrix.com/ro/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/ro/fleet-manager/fleet/uav-details/
