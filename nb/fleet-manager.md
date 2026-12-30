# Fleet Manager

> UAVmatrix Fleet Manager viser alle UAVcast-Pro-droner på ett live kart, med fjernstyring, oppdrag, bakkestasjonstilkoblinger og teamroller.

UAVmatrix Fleet Manager er en nettapp på [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) for å styre mange droner fra ett sted. Hver drone som kjører UAVcast-Pro, kan pares til organisasjonen din. Deretter ser du den på et live kart, åpner terminalen, sender kommandoer, laster opp oppdrag og sender video og telemetri til bakkestasjonene pilotene dine bruker.

![Fleet Manager-dashbordet med statistikkort, statuslisten for droner og siste aktivitet](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard.webp)

*Dashbord: statistikkort, listen Status for droner og Siste aktivitet fra flere teammedlemmer.*

## Dette kan du gjøre med den

[Legg til den første dronenPar en UAVcast-Pro-drone med en 8-sifret kode på omtrent to minutter.](https://docs.uavmatrix.com/nb/fleet-manager/pair-uav/)[Følg flåten liveAlle droner på ett kart, med statusringer, en sporlinje på 5 minutter og følgemodus.](https://docs.uavmatrix.com/nb/fleet-manager/map/)[Styr droner på avstandFlymoduser, armering og avarmering, oppdrag og kalibrering før flyging, fra nettleseren.](https://docs.uavmatrix.com/nb/fleet-manager/fleet/remote-control/)[Koble til en bakkestasjonFly fra MavCraft over dronens direkte forbindelse, eller fra QGroundControl eller Mission Planner over din egen VPN.](https://docs.uavmatrix.com/nb/fleet-manager/connect-gcs/)[Inviter teamet dittRoller for eier, administrator og observatør per organisasjon.](https://docs.uavmatrix.com/nb/fleet-manager/team/)[Planlegg oppdragTegn waypoints, lagre oppdrag for organisasjonen og last dem opp til hvilken som helst drone.](https://docs.uavmatrix.com/nb/fleet-manager/missions/)

## Slik henger det sammen

Fleet Manager snakker aldri direkte med flykontrolleren. UAVcast-Pro på dronens følgedatamaskin gjør det, og holder én kryptert forbindelse til Fleet Manager:

1. **Paring.** UAVcast-Pro ber Fleet Manager om en paringskode. Du skriver koden inn i Fleet Manager. Deretter gir Fleet Manager dronen sitt eget klientsertifikat.
2. **Kontrollkanal.** Dronen kobler seg til MQTT-megleren til Fleet Manager over TLS på port **8883**, og autentiserer seg med sertifikatet. Telemetri, heartbeats, kommandoer, terminaløkter og fjerntilgang til nettgrensesnittet i UAVcast-Pro går alle over denne forbindelsen. Den fungerer gjennom NAT og mobilnett, fordi dronen alltid kobler seg utover.
3. **Bakkekontrollprogramvare (valgfritt).** For også å fly dronen fra programvare på din egen datamaskin, kobler MavCraft seg til over dronens direkte forbindelse, og QGroundControl eller Mission Planner over dronens egen VPN. Fleet Manager trenger ingenting av dette for å vise og styre dronen. Se [Koble til en bakkestasjon](https://docs.uavmatrix.com/nb/fleet-manager/connect-gcs/).

## Begreper

| Begrep | Hva det betyr i Fleet Manager |
| --- | --- |
| **Organisasjon** | Firmaet eller teamet ditt. Droner, oppdrag og medlemmer hører til én organisasjon. Hver bruker kan eie én organisasjon og være medlem av et hvilket som helst antall andre. |
| **UAV** | En drone (eller rover, båt eller annet kjøretøy) som kjører UAVcast-Pro, paret til én organisasjon om gangen. Fleet Manager identifiserer den med en enhets-ID som UAVcast-Pro lager av CPU-serienummeret og oppstartsdisken til følgedatamaskinen. Den beholder dermed identiteten sin etter omstart og nettverksbytte. |
| **Paring** | Kobler en UAV til en organisasjon med en 8-sifret kode som UAVcast-Pro viser. Koden gjelder i 5 minutter. |
| **Bakkestasjon (GCS)** | En laptop eller PC som kjører MavCraft, QGroundControl, Mission Planner eller lignende, og som mottar en drones video og telemetri. Se [Koble til en bakkestasjon](https://docs.uavmatrix.com/nb/fleet-manager/connect-gcs/). |
| **Connect ID** | Koden som identifiserer en drones direkte forbindelse. Lim den inn i MavCraft for å fly dronen uten VPN. |
| **Roller** | **Eier**, **Administrator** eller **Observatør**, satt per organisasjon. Observatører kan se på. Administratorer og eieren kan pare, styre og konfigurere. Se [Roller og tillatelser](https://docs.uavmatrix.com/nb/fleet-manager/team/roles-and-permissions/). |
| **Lisenser og plasser** | Hver paret UAV trenger en aktiv UAVcast-Pro-lisens som eies av et medlem av organisasjonen. Teammedlemmer bruker ikke opp plasser. Se [Lisenser](https://docs.uavmatrix.com/nb/fleet-manager/licenses/). |
| **Status og varsler** | Tilkoblet, frakoblet, manglende MAVLink og GPS-advarsler på kartet og i flåtelisten, pluss systemmeldinger. Se [Statusindikatorer og varsler](https://docs.uavmatrix.com/nb/fleet-manager/alerts-and-status/). |

## Det du trenger

Fleet Manager er inkludert i UAVcast-Pro-lisensen din: ingen eget abonnement, og ingen ekstra plasser.

> Fleet Manager følger med en UAVcast-Pro-lisens. Hver drone du parer, trenger én.
>
> [Kjøp UAVcast-Pro](https://uavmatrix.com/nb/checkout) · [Se planer og priser](https://uavmatrix.com/nb/products)

- En UAVmatrix-konto (den samme du bruker på [uavmatrix.com](https://uavmatrix.com/) for å kjøpe lisenser).
- Minst én følgedatamaskin med UAVcast-Pro installert og lisensen aktivert. Se [Installasjon](https://docs.uavmatrix.com/nb/get-started/installation/) og [Aktiver lisensen din](https://docs.uavmatrix.com/nb/get-started/license-activation/).
- Internett på dronen, med utgående HTTPS (443) og TCP **8883** åpne.

## Kom i gang

1. [Sett opp organisasjonen din](https://docs.uavmatrix.com/nb/fleet-manager/set-up-organization/)
2. [Legg til den første dronen](https://docs.uavmatrix.com/nb/fleet-manager/pair-uav/)
3. [Koble til en bakkestasjon](https://docs.uavmatrix.com/nb/fleet-manager/connect-gcs/)
4. [Inviter teamet ditt](https://docs.uavmatrix.com/nb/fleet-manager/team/)

Source: https://docs.uavmatrix.com/nb/fleet-manager/
