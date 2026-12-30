# Paringskoden i Fleet Manager er ugyldig eller utløpt

> Fiks Ugyldig paringskode, Denne paringskoden er utløpt og Lisensen eies ikke av noen medlemmer i denne organisasjonen når du parer en UAV med Fleet Manager.

Du skrev inn koden fra UAVcast-Pro i veiviseren **Par enhet** i Fleet Manager, og den ble avvist.

Paring fungerer slik: **UAVcast-Pro viser koden, og du skriver den inn i Fleet Manager**. Koden har 8 sifre og er gyldig i 5 minutter.

![Veiviseren Par UAV i Fleet Manager med feilmeldingen Denne paringskoden er utløpt](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code-expired.webp)

*Fleet Manager avviser en kode: feilen vises som en melding på steget Paringskode, her Denne paringskoden er utløpt.*

| Feil i Fleet Manager | Årsak | Løsning |
| --- | --- | --- |
| **Paringskoden må ha 8 sifre** / **Skriv inn en gyldig 8-sifret kode** | For få sifre, eller bokstaver | [Sjekk 1](https://docs.uavmatrix.com/nb/troubleshooting/pairing-code-invalid/#check-1) |
| **Ugyldig paringskode** | En skrivefeil, eller en kode som aldri fantes | [Sjekk 1](https://docs.uavmatrix.com/nb/troubleshooting/pairing-code-invalid/#check-1) |
| **Denne paringskoden er utløpt** | Mer enn 5 minutter har gått | [Sjekk 2](https://docs.uavmatrix.com/nb/troubleshooting/pairing-code-invalid/#check-2) |
| **Denne paringskoden er allerede brukt** | Koden er brukt én gang | [Sjekk 2](https://docs.uavmatrix.com/nb/troubleshooting/pairing-code-invalid/#check-2) |
| **Lisensen eies ikke av noen medlemmer i denne organisasjonen** | Lisensen på dronen tilhører en konto utenfor organisasjonen | [Sjekk 3](https://docs.uavmatrix.com/nb/troubleshooting/pairing-code-invalid/#check-3) |
| **Ugyldig lisensnøkkel** / **Lisensen er utløpt** / **Lisensen er refundert** | Lisensen på dronen er ikke gyldig i butikken | [Sjekk 4](https://docs.uavmatrix.com/nb/troubleshooting/pairing-code-invalid/#check-4) |
| **Denne UAV-en er allerede paret med en organisasjon** | Paret med en annen organisasjon | [Sjekk 5](https://docs.uavmatrix.com/nb/troubleshooting/pairing-code-invalid/#check-5) |
| **For mange forsøk. Vent et minutt og prøv igjen.** | Grense for antall forsøk etter gjentatte forsøk | Vent ett minutt |

## Sjekk 1: Skriv inn den gjeldende koden

1. I UAVcast-Pro går du til **Flåtestyring** og trykker på **Koble til Fleet Manager**.
2. Kopier de 8 sifrene som vises under **Paringskode**.
3. I Fleet Manager går du til **Flåte → Par enhet**, velger organisasjonen og skriver inn koden under **Skriv inn paringskoden**.

## Sjekk 2: Hent en ny kode

En kode er gyldig i 5 minutter og virker bare én gang. Når **Utløper om** når null, trykker du på **Koble til Fleet Manager** igjen i UAVcast-Pro for å få en ny kode. Hvis UAVcast-Pro ikke kan hente en kode i det hele tatt, viser den *Kan ikke koble til Fleet Manager. Sjekk internettforbindelsen.*: fiks internett på dronen først.

## Sjekk 3: Lisensen eies av noen utenfor organisasjonen

Fleet Manager godtar bare en drone der UAVcast-Pro-lisensen er kjøpt av et medlem av organisasjonen du parer inn i. Koblingen gjøres ut fra e-postadressen til butikkontoen som eier lisensen.

Du kan fikse det på en av disse måtene:

- Inviter kontoen som kjøpte lisensen til organisasjonen (**Team**), og par på nytt.
- Par inn i en organisasjon der eieren av lisensen er medlem.
- Hvis lisensen ble kjøpt med en annen e-postadresse din, be **[support@uavmatrix.com](mailto:support@uavmatrix.com)** om å legge til den adressen som lisens-e-post på Fleet Manager-brukeren din.

Se [Lisenser i Fleet Manager](https://docs.uavmatrix.com/nb/fleet-manager/licenses/).

## Sjekk 4: Lisensen er ikke gyldig

Åpne **App → Lisensbehandler** på dronen og sjekk **Lisensstatus**. En utløpt eller refundert lisens må fornyes på [uavmatrix.com](https://uavmatrix.com/). Hvis UAVcast-Pro selv ikke har en aktiv lisens, kan den ikke be om en kode (*Fant ingen gyldig lisens. Aktiver lisensen først.*). Se [Lisensen aktiveres ikke](https://docs.uavmatrix.com/nb/troubleshooting/license-activation-failed/).

## Sjekk 5: Allerede paret et annet sted

En UAV hører til én organisasjon. For å flytte den må du fjerne den fra den gamle organisasjonen først. Ny paring til samme organisasjon er tillatt, og beholder historikken til UAV-en. Se [Fjern eller overfør en UAV](https://docs.uavmatrix.com/nb/fleet-manager/fleet/remove-or-transfer/).

## Fortsatt avvist?

Send den nøyaktige feilteksten, vertsnavnet til UAV-en og navnet på organisasjonen til **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Se også: [Paring med Fleet Manager i UAVcast-Pro](https://docs.uavmatrix.com/nb/uavcast-pro/fleet-pairing/) · [Par din første UAV](https://docs.uavmatrix.com/nb/fleet-manager/pair-uav/)

Source: https://docs.uavmatrix.com/nb/troubleshooting/pairing-code-invalid/
