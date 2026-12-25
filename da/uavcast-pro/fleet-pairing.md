# Par med Fleet Manager

> Forbind en drone med UAVcast-Pro til UAVmatrix Fleet Manager: hent parringskoden på dronen, indtast den i Fleet Manager, kontrollér forbindelsen, og omdøb eller fjern parringen.

Parring forbinder en drone med UAVcast-Pro til din organisation i [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/da/fleet-manager/), cloud-dashboardet til din flåde. Når den er parret, holder dronen en certifikatgodkendt, krypteret forbindelse til Fleet Manager og genforbinder sig selv efter en genstart eller en ændring i netværket. Du starter parringen på dronen og afslutter den i Fleet Manager. Det tager omkring to minutter.

## Før du går i gang

- UAVcast-Pro med en **aktiveret licens** på dronen. Parring afvises uden en (*Der er ingen gyldig licens. Aktivér din licens først.*).
- En **administrator**-bruger i UAVcast-Pro. **Flådestyring** er skjult for brugere med kun visning.
- En Fleet Manager-konto med rollen **Ejer** eller **Administrator** i organisationen. Dronens licens skal tilhøre et medlem af organisationen.
- Internet på dronen, med udgående TCP **8883** (MQTT over TLS) og HTTPS (443) tilladt.

## Par dronen

1. Gå til **Administration → Flådestyring** i dronens webgrænseflade.
2. Vælg **Forbind til Fleet Manager**. Dronen beder Fleet Manager om en kode og viser en **Parringskode** med en nedtælling **Udløber om**, og *Venter på, at Manager bekræfter parringen...*.
3. Log ind på [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) i en anden fane, og gå til **Flåde → Par enhed**.
4. Indtast koden fra dronen, og bekræft, at enhedsdetaljerne (værtsnavn, arkitektur, UAVcast-Pro-version) passer til dronen foran dig.
5. Gennemfør trinene i Fleet Manager (valg af VPN og navn).
6. Tilbage på dronen skifter siden til **Fleet-forbindelse** med status **Forbundet**.

![Kortet Forbind til Fleet Manager med knappen Forbind til Fleet Manager](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

*Administration → Flådestyring på en drone, der ikke er parret endnu. Når du vælger Forbind til Fleet Manager, erstatter den kortet med den 8-cifrede parringskode og dens nedtælling Udløber om.*

> **Koden er gyldig i 5 minutter**
>
> Hvis den løber ud, før du indtaster den, skal du vælge **Forbind til Fleet Manager** igen for at få en ny kode.

Fleet Manager-siden, herunder organisationer, VPN og hvad du gør med dronen, når den er i flåden, er beskrevet i [Tilføj din første drone til Fleet Manager](https://docs.uavmatrix.com/da/fleet-manager/pair-uav/).

## Efter parringen

Kortet **Fleet-forbindelse** viser:

| Felt | Betydning |
| --- | --- |
| **Forbundet** / **Afbrudt** | Om dronen i øjeblikket taler med Fleet Manager. |
| **Enhedsnavn** | Navnet, der vises i Fleet Manager. Ret det her eller i Fleet Manager. *Administreret af Fleet Manager* betyder, at navnet er sat der. |
| **Værtsnavn**, **Enheds-ID** | Hvordan Fleet Manager identificerer denne drone. |
| **Manager-URL** | Den Fleet Manager-instans, dronen er parret med. |
| **Sidst forbundet** | Hvornår dronen sidst nåede Fleet Manager. |

Det Fleet Manager får fra dronen: live-telemetri (position, batteri, GPS, flyvetilstand), UAVcast-Pro-systemstatus og fjernstyring af tjenester. Jordstationsdestinationer, som Fleet Manager opretter via stream-bindinger, vises på [Jordstationer](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/) med et cloud-ikon.

For at føje dronen til din organisations VPN senere, brug fanen **Fleet Manager** under [Virtuelt privat netværk](https://docs.uavmatrix.com/da/uavcast-pro/connectivity/vpn/).

## Fjern parringen

1. Gå til **Administration → Flådestyring**.
2. Vælg **Afbryd forbindelsen til Fleet** og bekræft.

Det fjerner parringen og dronens certifikater. For at bruge dronen i Fleet Manager igen skal du parre den igen med en ny kode. Fjern også dronen fra din flåde i Fleet Manager, så den ikke bliver ved med at stå som offline.

## Fejlfinding

| Symptom | Tjek |
| --- | --- |
| *Der er ingen gyldig licens. Aktivér din licens først.* | Aktivér licensen under **Applikation**. Se [Licens og aktivering](https://docs.uavmatrix.com/da/get-started/license-activation/). |
| Fleet Manager siger, at licensen ikke tilhører et medlem af organisationen | Licensen er købt med en e-mail, som ikke er medlem af organisationen. Tilføj den e-mail i Fleet Manager (se [Licenser](https://docs.uavmatrix.com/da/fleet-manager/licenses/)), eller inviter kontoen til organisationen. |
| Koden er udløbet | Vælg **Forbind til Fleet Manager** igen. |
| Parret, men status står stadig på **Afbrudt** | Dronen kan ikke nå Fleet Manager på TCP 8883. Nogle netværk blokerer den. Kontrollér dronens internetforbindelse og firewall. |

Mere hjælp: [Parringskoden er ugyldig](https://docs.uavmatrix.com/da/troubleshooting/pairing-code-invalid/) og [Drone offline i Fleet Manager](https://docs.uavmatrix.com/da/troubleshooting/drone-offline-fleet-manager/).

Source: https://docs.uavmatrix.com/da/uavcast-pro/fleet-pairing/
