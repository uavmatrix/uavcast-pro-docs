# Glosar

> Explicații simple ale termenilor din documentația UAVcast-Pro și Fleet Manager: MAVLink, GCS, heartbeat, APN, HiLink, NTRIP, RTCM, VRS, ZeroTier, Tailscale.

### AGL / AMSL

Altitudinea deasupra solului (aici: deasupra punctului de decolare) și deasupra nivelului mediu al mării. UAVcast-Pro folosește acești termeni din v6.5.0, în locul REL și MSL.

### APN (numele punctului de acces)

Numele gateway-ului operatorului mobil prin care se conectează un modem mobil. UAVcast-Pro îl detectează automat când **Access Point Name (opțional)** este gol.

### ArduPilot

Firmware de pilot automat open-source pentru multicoptere, avioane, VTOL, rovere și bărci. UAVcast-Pro funcționează cu ArduPilot și cu orice alt controler de zbor MAVLink, cum este PX4. Butoanele sale pentru modurile de zbor folosesc numele modurilor ArduPilot.

### Cheie de autentificare

O cheie Tailscale care autentifică un dispozitiv într-un tailnet fără browser. Fleet Manager folosește cheile de autentificare ca să pună stațiile la sol pe VPN-ul organizației.

### Rata de biți

Câți biți pe secundă produce codificatorul video. Trebuie să încapă în uplink-ul conexiunii dvs., cu o marjă.

### Cameră CSI

O cameră conectată la conectorul cu bandă plată al Raspberry Pi, cum este Camera Module 3.

### Destinație

În UAVcast-Pro, o intrare de stație la sol din **Stații la sol**: o adresă IP cu un port de telemetrie și un port video.

### Flux dublu

Transmiterea a două camere către stația la sol în același timp, pe două porturi video.

### Fleet Manager

Panoul de control web al UAVmatrix pentru monitorizarea și controlul mai multor drone UAVcast-Pro dintr-o singură organizație.

### GCS (stație de control la sol)

Programul, și calculatorul pe care rulează, cu care monitorizați și comandați drona: QGroundControl, Mission Planner, MAVProxy.

### Failsafe GCS

O setare a controlerului de zbor care face drona să acționeze singură (revenire, aterizare, loiter) când nu mai aude stația la sol.

### GGA

O propoziție NMEA cu poziția dvs. Casterele VRS și cele cu punctul de montare cel mai apropiat au nevoie de ea ca să calculeze corecțiile pentru locația dvs.

### H.264

Formatul de compresie video pe care îl trimite UAVcast-Pro. Toate stațiile la sol obișnuite îl pot decoda.

### Heartbeat

Mesajul MAVLink pe care controlerul de zbor îl trimite aproximativ o dată pe secundă ca să spună „Sunt aici”. *Fără heartbeat* înseamnă că legătura nu transportă MAVLink citibil.

### Modem HiLink

Un modem USB cu router încorporat, care se conectează singur și apare în Linux ca adaptor de rețea.

### Injector

Un ascultător UAVcast-Pro (HTTP, UDP sau serial) care transformă valorile dvs. de senzori în mesaje MAVLink `NAMED_VALUE_FLOAT`.

### Cadru cheie

Un cadru video complet de la care decodorul poate porni. Cadrele cheie mai dese se recuperează mai repede după pierderi de pachete. Se setează cu **Rata de recuperare a fluxului**.

### MAVLink

Protocolul de mesaje dintre controlerele de zbor și stațiile la sol.

### Punct de montare

Un flux de corecții cu nume, de pe un caster NTRIP, legat de obicei de o stație de bază sau de un serviciu VRS.

### MQTT

Protocolul de mesaje prin care dronele vorbesc cu Fleet Manager, criptat cu TLS pe portul 8883.

### NTRIP / caster NTRIP

Un protocol, și serverul care îl folosește, pentru transmiterea corecțiilor GNSS prin internet.

### Cod de asociere

Codul de 8 cifre pe care UAVcast-Pro îl afișează când conectați o dronă la Fleet Manager. Este valabil 5 minute, o singură dată.

### Doar citire (destinație)

O destinație de stație la sol care primește telemetria, dar nu poate schimba nimic la vehicul: comenzile, schimbările de mod, scrierile de parametri și de misiuni din ea sunt blocate. Asta se aplică din UAVcast-Pro 6.5.3; în versiunile mai vechi, Doar citire nu blochează scrierea parametrilor.

### Doar citire (utilizator)

Un rol de utilizator UAVcast-Pro care poate vedea paginile, dar nu poate schimba setările sau controla drona.

### RTCM3

Formatul standard de mesaje pentru corecțiile GNSS.

### RTK, RTK Float și RTK Fixed

Poziționare cinematică în timp real cu corecții. Float este o soluție aproximativă; Fixed este soluția la nivel de centimetru.

### RTP / UDP

Transportul pe care UAVcast-Pro îl folosește pentru video și telemetrie: rapid, fără retransmisii, ceea ce ține latența mică.

### SERIALx_PROTOCOL / SERIALx_BAUD

Parametri ArduPilot care stabilesc ce vorbește un port serial (2 = MAVLink2) și cu ce viteză.

### Atribuire de flux

În Fleet Manager, o legătură care trimite video-ul și telemetria unei drone către o stație la sol, pe porturile ei proprii.

### sysid / compid

ID-ul de sistem MAVLink (ce vehicul) și ID-ul de componentă (ce parte din el). Controlerul de zbor are de obicei sysid 1, compid 1.

### Tailnet

O rețea privată Tailscale.

### Tailscale

Un VPN bazat pe WireGuard. UAVcast-Pro se poate alătura tailnet-ului dvs. sau rețelei organizației Fleet Manager.

### UAVnet

Controlerul de rețea ZeroTier găzduit de UAVmatrix, la uavnet.uavmatrix.com. Este scos treptat din uz în favoarea VPN-ului Fleet Manager; utilizatorii existenți trebuie să treacă la Fleet Manager.

### VRS (stație de referință virtuală)

Un serviciu de corecții care calculează corecțiile pentru poziția dvs. dintr-o rețea de stații de bază. Are nevoie de GGA trimis în amonte.

### ZeroTier

Un VPN peer-to-peer. UAVcast-Pro se poate alătura propriei rețele ZeroTier.

Source: https://docs.uavmatrix.com/ro/reference/glossary/
