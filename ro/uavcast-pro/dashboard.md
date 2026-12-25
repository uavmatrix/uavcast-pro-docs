# Panou de control

> Citiți panoul de control UAVcast-Pro ca să verificați controlerul de zbor, GPS-ul, bateria, legătura cu stația de sol, modemul, VPN-ul, RTK, video-ul și alimentarea, temperatura și limitarea Raspberry Pi.

Panoul de control este lista de verificare dinaintea zborului pentru calculatorul companion. Un singur card de stare arată dacă sunt în regulă controlerul de zbor, GPS-ul, bateria, legătura cu stația de sol, modemul, VPN-ul, RTK, video-ul și alimentarea, cu un rezumat precum *Toate sistemele sunt normale* sau *2 probleme*. Mai jos găsiți informațiile despre sistem, traficul de rețea, memoria și stocarea. Deschideți **Panou de control** din bara laterală.

![Panoul de control UAVcast-Pro, cu cardul de stare care arată 2 probleme, informații despre sistem cu temperatura și graficul traficului de rețea](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Panou de control pe o unitate de test: 2 probleme (fără fix GPS, VPN neconectat), informații despre sistem și trafic de rețea.*

## Cardul de stare

Cardul are trei grupuri. Fiecare rând are un punct colorat: verde înseamnă în regulă, chihlimbar înseamnă avertisment, iar roșu înseamnă problemă.

| Rând | Exemple de valori | Ce faceți dacă nu este verde |
| --- | --- | --- |
| **Controler de zbor** | *Armat*, *Dezarmat*, *Legătura s-a oprit*, *Se conectează…* | Vezi [Controlerul de zbor](https://docs.uavmatrix.com/ro/uavcast-pro/flight-controller/). |
| **GPS** | *Fix 3D · 14 sateliți*, *RTK fixat*, *Fără fix*, *Fără GPS* | Așteptați un fix în aer liber sau verificați cablajul GPS-ului. |
| **Baterie** | tensiunea și procentajul | Încărcați bateria sau verificați configurarea monitorului de baterie al controlerului de zbor. |
| **Stație de sol** | *Se trimite către 2 · 16 pachete/s*, *Nu se trimite*, *1 configurat · se așteaptă controlerul de zbor*, *Nimic configurat* | Vezi [Stații la sol](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/). |
| **Celular** | operatorul și semnalul, *Niciun modem detectat* | Vezi [Modemul mobil](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/cellular-modem/). |
| **VPN** | *Conectat*, *Neconectat*, *Oprit* | Vezi [VPN](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/vpn/). |
| **Corecții RTK** | *Se conectează…*, *Eroare – verifică setările*, *Oprit* | Vezi [NTRIP / RTK](https://docs.uavmatrix.com/ro/uavcast-pro/flight-controller/ntrip-rtk/). |
| **Video** | *Rulează*, *Oprită*, *Oprit* | Vezi [Setările camerei](https://docs.uavmatrix.com/ro/uavcast-pro/camera/). |
| **DNS dinamic** | *Rulează*, *Oprit* | Vezi [DNS dinamic](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/dynamic-dns/). |
| **Sursă de alimentare** | *Stabilă*, *Tensiune prea mică – folosește o sursă mai puternică*, *Încetinită (căldură sau alimentare)*, *Tensiunea a scăzut de la pornire* | Vezi [Alimentarea](https://docs.uavmatrix.com/ro/uavcast-pro/dashboard/#power-and-temperature). |

*Serviciu eșuat – se repornește* pe orice rând înseamnă că serviciul s-a oprit din cauza unei erori și este repornit automat. Dacă apare în continuare, descărcați jurnalele din **Aplicație → Jurnalizare**.

## Alimentare și temperatură

Pe un Raspberry Pi, **Informații sistem** afișează **Putere**, **Limitarea CPU-ului** și **Temperatură**:

- **Tensiune prea mică – folosește o sursă mai puternică**: Raspberry Pi-ul are tensiune insuficientă chiar acum. Asta cauzează resetări USB, deci modemul sau controlerul de zbor pot pica. Reparați sursa înainte de zbor.
- **Tensiunea a scăzut de la pornire**: s-a întâmplat la un moment dat de la pornire. Este cauzată des de vârfurile de emisie ale modemului.
- **Încetinită (căldură sau alimentare)**: CPU-ul este limitat, iar codificarea video suferă prima. Adăugați un radiator sau circulație de aer ori reparați sursa.

Bara de temperatură devine roșie pe măsură ce Raspberry Pi-ul se apropie de pragul de limitare.

## Alte carduri

| Card | Arată |
| --- | --- |
| **Informații sistem** | **Sistem de operare**, **Hardware** (CPU și nuclee), **Timp de funcționare**, alimentarea și **Temperatură**. |
| **Trafic de rețea** | Totalurile și ratele primite și transmise pe fiecare interfață. Alegeți între **Ultimele 50** și **Ultimele 1000** de eșantioane. Este util ca să verificați cât consumă video-ul din modem. |
| **Utilizare memorie** | **Total**, **Consumat** și **Liber**. Datele se colectează la fiecare 10 secunde. |
| **Stocare** | **Total**, **Consumat** și **Liber**, pe fiecare partiție. |

Graficele au nevoie de câteva minute de date după pornire, înainte să afișeze ceva.

## Tur ghidat

La prima deschidere a interfeței web, un tur vă propune să parcurgeți paginile principale. Puteți selecta **Sari peste tur** sau puteți alege **Nu mai afișa niciodată**. Îl porniți din nou din **Aplicație → Setări → Fă un tur**.

Problemele de alimentare, în detaliu: [Subtensiunea și limitarea](https://docs.uavmatrix.com/ro/troubleshooting/undervoltage-and-throttling/).

Source: https://docs.uavmatrix.com/ro/uavcast-pro/dashboard/
