# Depanare

> Rezolvați lipsa video-ului, lipsa heartbeat-ului MAVLink, problemele de modem și VPN, erorile de licență și asocierea cu Fleet Manager. Porniți de la simptomul pe care îl vedeți și urmați verificările.

Porniți de la simptom. Fiecare pagină de mai jos enumeră cauzele probabile în ordinea în care apar în teren, cu verificări numerotate care folosesc denumirile exacte din interfețele UAVcast-Pro și Fleet Manager.

> **Verificați mai întâi panoul de control**
>
> Deschideți **Panou de control** în UAVcast-Pro. Cardul de stare rezumă drona pe un rând (**Toate sistemele sunt normale**, sau numărul de probleme și avertismente) și are câte un rând pentru **Controler de zbor**, **Stație de sol**, **Celular**, **VPN**, **Corecții RTK**, **Video** și **Sursă de alimentare**. Primul rând roșu este de obicei locul de unde începeți.

![Panoul de control UAVcast-Pro cu cardul de stare care arată 2 probleme: GPS (fără fix) și VPN (neconectat)](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Panou de control → card de stare. Rândurile cu probleme devin roșii și sunt numărate în insigna de probleme, aici GPS (fără fix) și VPN (neconectat).*

## Potriviți simptomul

| Ce vedeți | Cauza probabilă | Mergeți la |
| --- | --- | --- |
| Telemetria funcționează, dar zona video din QGroundControl sau Mission Planner este neagră | **Activează video-ul** este oprit pentru această stație la sol, IP greșit sau un firewall | [Niciun video în stația la sol](https://docs.uavmatrix.com/ro/troubleshooting/no-video-in-gcs/) |
| Video-ul îngheață, are pete gri sau întârzie câteva secunde | Rata de biți prea mare pentru legătură sau cadre cheie prea rare | [Video sacadat sau întârziat](https://docs.uavmatrix.com/ro/troubleshooting/choppy-or-delayed-video/) |
| Pagina controlerului de zbor afișează **Fără heartbeat**, **Se așteaptă dispozitivul** sau **Se detectează rata de baud** | Cablu, cablaj, port sau rată baud | [Heartbeat MAVLink lipsă](https://docs.uavmatrix.com/ro/troubleshooting/no-mavlink-heartbeat/) |
| UAVcast-Pro arată controlerul de zbor ca **Conectat**, iar GCS așteaptă o conexiune | Telemetria nu este trimisă către GCS sau GCS nu ascultă | [Nicio telemetrie în stația la sol](https://docs.uavmatrix.com/ro/troubleshooting/no-telemetry-in-gcs/) |
| **Nicio cameră disponibilă** în **Selectează camera** | Stiva camerei CSI lipsește, cablul panglică sau camera USB nu este văzută | [Camera nu este detectată](https://docs.uavmatrix.com/ro/troubleshooting/camera-not-detected/) |
| **Cheie de licență nevalidă**, **Numărul maxim de activări a fost atins** sau **Activarea licenței a eșuat** | Cheie greșită, niciun loc liber pentru dispozitiv sau lipsa internetului | [Licența nu se activează](https://docs.uavmatrix.com/ro/troubleshooting/license-activation-failed/) |
| Modemul arată semnal și operator, dar nimic nu se încarcă | APN, prioritatea rețelei sau datele de pe cartela SIM | [Modem conectat, dar fără internet](https://docs.uavmatrix.com/ro/troubleshooting/modem-no-internet/) |
| Browserul nu ajunge la `http://<device-ip>/` după instalare | Adresă greșită, serviciu care nu rulează sau port schimbat | [Interfața web nu se deschide](https://docs.uavmatrix.com/ro/troubleshooting/web-interface-wont-open/) |
| Instalatorul se oprește cu o eroare | Sistem de operare pe 32 de biți, lipsa internetului sau spațiu redus pe disc | [Instalarea eșuează](https://docs.uavmatrix.com/ro/troubleshooting/installation-fails/) |
| ZeroTier sau Tailscale arată conectat, dar nu puteți face ping sau deschide drona | Membru neautorizat, rețea greșită sau stația la sol nu este pe VPN | [VPN conectat, dar nu se poate ajunge la dronă](https://docs.uavmatrix.com/ro/troubleshooting/vpn-cant-reach-drone/) |
| Starea NTRIP nu este **Trimite corecții**, sau fixul nu ajunge la **RTK fixat** | Setările casterului, GGA sau un receptor care nu poate face RTK | [Corecțiile RTK nu sosesc](https://docs.uavmatrix.com/ro/troubleshooting/rtk-corrections-not-arriving/) |
| **Tensiune prea mică – folosește o sursă mai puternică** sau **Încetinită (căldură sau alimentare)** | Sursă de alimentare sau cablu slab, supraîncălzire | [Subtensiune și limitarea procesorului](https://docs.uavmatrix.com/ro/troubleshooting/undervoltage-and-throttling/) |
| Drona este **Offline** în Fleet Manager | Drona nu are internet, portul MQTT este blocat sau este necesară reasocierea | [Drona apare Offline în Fleet Manager](https://docs.uavmatrix.com/ro/troubleshooting/drone-offline-fleet-manager/) |
| **Cod de asociere nevalid**, **Acest cod de asociere a expirat** sau **Licența nu aparține niciunui membru al acestei organizații** | Codul introdus greșit sau prea vechi, sau licență deținută de cineva din afara organizației | [Codul de asociere nu este valid sau a expirat](https://docs.uavmatrix.com/ro/troubleshooting/pairing-code-invalid/) |

## Încă blocat?

1. [Colectați fișierele de jurnal](https://docs.uavmatrix.com/ro/troubleshooting/collect-logs/). Descărcarea include un instantaneu `diagnostics.txt` cu setările și hardware-ul dumneavoastră, astfel că suportul nu trebuie să le ceară.
2. Trimiteți-le la **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, împreună cu versiunea UAVcast-Pro, hardware-ul folosit și ce ați încercat deja. Puteți întreba și pe [serverul Discord UAVmatrix](https://discord.gg/xwqMTXh).

Răspunsuri scurte la întrebările frecvente găsiți în [Întrebări frecvente](https://docs.uavmatrix.com/ro/troubleshooting/faq/).

Source: https://docs.uavmatrix.com/ro/troubleshooting/
