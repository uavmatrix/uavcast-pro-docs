# Ingen telemetri i QGroundControl eller Mission Planner

> Flykontrolleren er tilkoblet i UAVcast-Pro, men QGroundControl eller Mission Planner venter fortsatt? Sjekk Aktiver telemetri, IP-adressen, UDP 14550 og VPN.

UAVcast-Pro viser flykontrolleren som **Tilkoblet**, men QGroundControl sier *Waiting for vehicle connection*, eller Mission Planner tidsavbryter med *No heartbeat packets received*. Dronen hører flykontrolleren; telemetrien når bare ikke bakkestasjonen din.

Hvis UAVcast-Pro selv viser **Ingen heartbeat**, fiks det først: [Ingen MAVLink-heartbeat](https://docs.uavmatrix.com/nb/troubleshooting/no-mavlink-heartbeat/).

| Det du ser | Sannsynlig årsak | Start på |
| --- | --- | --- |
| Dashbord: Bakkestasjon Ingen satt opp, eller Sender ikke | Ingen mål, eller Aktiver telemetri er av | [Kontroll 1](https://docs.uavmatrix.com/nb/troubleshooting/no-telemetry-in-gcs/#check-1) |
| Dashbordet sier Sender, men bakkestasjonen ser ingenting | Feil IP-adresse, brannmur, eller bakkestasjonen lytter på en annen port | [Kontroll 2](https://docs.uavmatrix.com/nb/troubleshooting/no-telemetry-in-gcs/#check-2) |
| Fungerte på Wi-Fi, ingenting over 4G | Målet er en lokal IP-adresse i stedet for VPN-adressen | [Kontroll 3](https://docs.uavmatrix.com/nb/troubleshooting/no-telemetry-in-gcs/#check-3) |
| Pleide å koble til over TCP 5760, sluttet etter en oppdatering | TCP 5760 ble stengt i v6.5.0 | [Kontroll 4](https://docs.uavmatrix.com/nb/troubleshooting/no-telemetry-in-gcs/#check-4) |
| Telemetri vises, men kommandoer og modusendringer gjør ingenting | Kun lesing er på for dette målet | [Kontroll 5](https://docs.uavmatrix.com/nb/troubleshooting/no-telemetry-in-gcs/#check-5) |

## Sjekk 1: Blir telemetrien sendt?

1. Åpne **Dashbord** og les raden **Bakkestasjon** i statuskortet.

   - **Ingen satt opp**: det finnes ikke noe mål. Legg til ett i steg 2.
   - **Sender ikke**: det finnes et mål, men ingenting sendes ut.
   - **Sender til … · n pakker/s**: telemetri forlater dronen. Gå til sjekk 2.

2. Gå til **Bakkestasjoner**. Trykk på **Legg til mål** hvis listen er tom.

3. På kortet for datamaskinen din slår du på **Aktiver endepunkt** og **Aktiver telemetri**. Både video og telemetri er av på et nytt mål.

4. Skriv inn datamaskinens IPv4-adresse i **Mål-IP eller vert**, og la **Telemetriport** stå på `14550`.

![Telemetridelen av et mål med Aktiver telemetri på og Kun lesing av](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--telemetry-enabled.webp)

*Bakkestasjoner: et mål med Aktiver telemetri på.*

> **Ugyldige adresser hoppes over**
>
> UAVcast-Pro godtar bare IPv4-adresser, for eksempel `192.168.1.10`. Hvis du prøver å lagre et vertsnavn, får du *Skriv inn en gyldig IPv4-adresse, for eksempel 192.168.1.10.* En adresse som mangler eller er ugyldig, blir utelatt fra telemetriruteren, og **Tilkoblingssjekk** på flykontrollersiden lister den opp.

## Sjekk 2: Pass på at bakkestasjonen lytter

UAVcast-Pro sender MAVLink over UDP til adressen og porten du har satt. Bakkestasjonen må lytte på den porten.

- **QGroundControl** lytter på UDP 14550 som standard. Hvis du har endret **Telemetriport**, legg til en UDP-forbindelse på samme port under **Application Settings → Comm Links**.
- **Mission Planner**: velg **UDP** i nedtrekkslisten øverst til høyre, trykk på **Connect** og godta porten `14550`.
- Bare ett program kan lytte på en port om gangen. Lukk MAVProxy, en andre QGroundControl eller et annet verktøy som kan holde på 14550.
- Tillat innkommende UDP 14550 i brannmuren. Kommandoene står i [Ingen video, sjekk 3](https://docs.uavmatrix.com/nb/troubleshooting/no-video-in-gcs/#check-3).

## Sjekk 3: Bruk VPN-adressen over mobilnett

Over 4G når ikke dronen en lokal adresse som `192.168.1.20`. Legg datamaskinens VPN-adresse (VPN i Fleet Manager, Tailscale eller ZeroTier) i **Mål-IP eller vert**.

Ping dronens VPN-adresse fra datamaskinen. Hvis ping feiler, er det VPN-en som er problemet: se [VPN når ikke dronen](https://docs.uavmatrix.com/nb/troubleshooting/vpn-cant-reach-drone/).

## Sjekk 4: TCP 5760 virker ikke lenger

Fra v6.5.0 tar telemetriruteren ikke imot TCP-forbindelser på port 5760, så bare bakkestasjonene du legger til og slår på, får data. Hvis du pleide å koble Mission Planner til over TCP 5760, legg til datamaskinen din som mål, og koble til over UDP i stedet.

## Sjekk 5: Kommandoene ignoreres

Hvis telemetri vises, men armering, modusendringer eller oppdragsopplastinger ikke gjør noe, sjekk **Kun lesing** på dette målet. Kun lesing blokkerer alt som ville endret fartøyet (kommandoer, modusendringer, skriving av parametere og oppdrag), så bakkestasjonen kan bare se på. Dette gjelder fra UAVcast-Pro 6.5.3. På tidligere versjoner blokkerer ikke Kun lesing skriving av parametere. Noen bakkestasjoner viser advarsler i denne modusen, fordi noen av forespørslene deres ikke får svar.

## Fortsatt ingenting?

[Last ned loggene](https://docs.uavmatrix.com/nb/troubleshooting/collect-logs/) med **Mavlink-behandler** valgt, og send dem til **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Oppgi hvilken bakkestasjon du bruker, og IP-adressen dens.

Se også: [Bakkestasjoner](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/) · [Porter og protokoller](https://docs.uavmatrix.com/nb/reference/ports-and-protocols/)

Source: https://docs.uavmatrix.com/nb/troubleshooting/no-telemetry-in-gcs/
