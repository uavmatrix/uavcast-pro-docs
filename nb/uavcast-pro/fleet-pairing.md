# Par med Fleet Manager

> Koble en drone med UAVcast-Pro til UAVmatrix Fleet Manager: hent paringskoden på dronen, skriv den inn i Fleet Manager, sjekk tilkoblingen, gi nytt navn eller fjern paringen.

Paring kobler en drone som kjører UAVcast-Pro til organisasjonen din i [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/nb/fleet-manager/), skydashbordet for flåten din. Når dronen er paret, har den en sertifikatautentisert, kryptert forbindelse til Fleet Manager, og den kobler seg til igjen av seg selv etter en omstart eller en endring i nettverket. Du starter paringen på dronen og fullfører den i Fleet Manager. Det tar cirka to minutter.

## Før du begynner

- UAVcast-Pro med en **aktivert lisens** på dronen. Paring avvises uten en (*Ingen gyldig lisens funnet. Aktiver lisensen først.*).
- En **administrator** i UAVcast-Pro. **Flåtestyring** er skjult for brukere med kun lesetilgang.
- En Fleet Manager-konto med rollen **Eier** eller **Administrator** i organisasjonen. Lisensen til dronen må tilhøre et medlem av organisasjonen.
- Internett på dronen, med utgående TCP **8883** (MQTT over TLS) og HTTPS (443) tillatt.

## Par dronen

1. Gå til **Administrasjon → Flåtestyring** i nettgrensesnittet til dronen.
2. Velg **Koble til Fleet Manager**. Dronen ber Fleet Manager om en kode og viser en **Paringskode** med en nedtelling under **Utløper om**, og deretter *Venter på at Manager bekrefter paringen...*.
3. I en annen fane logger du inn på [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) og går til **Flåte → Par enhet**.
4. Skriv inn koden fra dronen, og kontroller at enhetsdetaljene (vertsnavn, arkitektur og UAVcast-Pro-versjon) stemmer med dronen foran deg.
5. Fullfør stegene i Fleet Manager (valg av VPN og navn).
6. Tilbake på dronen går siden over til **Fleet-tilkobling** med status **Tilkoblet**.

![Kortet Koble til Fleet Manager med knappen Koble til Fleet Manager](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

*Administrasjon → Flåtestyring på en drone som ikke er paret ennå. Når du velger Koble til Fleet Manager, erstattes dette kortet av den 8-sifrede paringskoden med nedtellingen Utløper om.*

> **Koden er gyldig i 5 minutter**
>
> Hvis den går ut før du skriver den inn, velger du **Koble til Fleet Manager** igjen for å få en ny kode.

Fleet Manager-delen, med organisasjoner, VPN og hva du gjør med dronen når den er i flåten, er beskrevet i [Legg til den første dronen i Fleet Manager](https://docs.uavmatrix.com/nb/fleet-manager/pair-uav/).

## Etter paringen

Kortet **Fleet-tilkobling** viser:

| Felt | Betydning |
| --- | --- |
| **Tilkoblet** / **Frakoblet** | Om dronen snakker med Fleet Manager akkurat nå. |
| **Enhetsnavn** | Navnet som vises i Fleet Manager. Du kan endre det her eller i Fleet Manager. *Administreres av Fleet Manager* betyr at navnet er satt der. |
| **Vertsnavn**, **Enhets-ID** | Hvordan Fleet Manager identifiserer denne dronen. |
| **Manager-URL** | Fleet Manager-instansen dronen er paret med. |
| **Sist tilkoblet** | Når dronen sist nådde Fleet Manager. |

Fleet Manager får fra dronen: live telemetri (posisjon, batteri, GPS, flytilstand), systemstatus for UAVcast-Pro og fjernkontroll av tjenester. Bakkestasjonsmål som Fleet Manager oppretter via strømbindinger, vises under [Bakkestasjoner](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/) med et skyikon.

Hvis du senere vil koble dronen til organisasjonens VPN, bruker du fanen **Fleet Manager** under [Virtuelt privat nettverk](https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/vpn/).

## Fjern paringen

1. Gå til **Administrasjon → Flåtestyring**.
2. Velg **Koble fra Fleet** og bekreft.

Dette fjerner paringen og sertifikatene til dronen. Hvis du vil bruke dronen i Fleet Manager igjen, må du pare den på nytt med en ny kode. Fjern også dronen fra flåten din i Fleet Manager, så den ikke blir stående som frakoblet.

## Feilsøking

| Symptom | Sjekk |
| --- | --- |
| *Ingen gyldig lisens funnet. Aktiver lisensen først.* | Aktiver lisensen under **App**. Se [Lisens og aktivering](https://docs.uavmatrix.com/nb/get-started/license-activation/). |
| Fleet Manager sier at lisensen ikke eies av et medlem av organisasjonen | Lisensen ble kjøpt med en e-postadresse som ikke er medlem. Legg til den adressen i Fleet Manager (se [Lisenser](https://docs.uavmatrix.com/nb/fleet-manager/licenses/)), eller inviter kontoen til organisasjonen. |
| Koden er utløpt | Velg **Koble til Fleet Manager** igjen. |
| Paret, men statusen blir stående på **Frakoblet** | Dronen får ikke kontakt med Fleet Manager på TCP 8883. Noen nettverk blokkerer den. Sjekk internettforbindelsen og brannmuren på dronen. |

Mer hjelp: [Paringskoden er ugyldig](https://docs.uavmatrix.com/nb/troubleshooting/pairing-code-invalid/) og [Drone offline i Fleet Manager](https://docs.uavmatrix.com/nb/troubleshooting/drone-offline-fleet-manager/).

Source: https://docs.uavmatrix.com/nb/uavcast-pro/fleet-pairing/
