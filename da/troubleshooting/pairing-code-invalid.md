# Parringskode ugyldig eller udløbet

> Ret Ugyldig parringskode, Denne parringskode er udløbet og Licensen ejes ikke af nogen medlemmer i denne organisation, når du parrer en UAV med Fleet Manager.

Du indtastede koden fra UAVcast-Pro i Fleet Managers guide **Par enhed**, og den blev afvist.

Parringen virker i denne retning: **UAVcast-Pro viser koden, og du skriver den ind i Fleet Manager**. Koden har 8 cifre og er gyldig i 5 minutter.

![Fleet Manager-guiden Par UAV med fejlmeddelelsen Denne parringskode er udløbet](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code-expired.webp)

*Fleet Manager afviser en kode: fejlen vises som en besked på trinnet Parringskode, her Denne parringskode er udløbet.*

| Fejl i Fleet Manager | Årsag | Løsning |
| --- | --- | --- |
| **Parringskoden skal være på 8 cifre** / **Indtast en gyldig 8-cifret kode** | For få cifre, eller bogstaver | [Tjek 1](https://docs.uavmatrix.com/da/troubleshooting/pairing-code-invalid/#check-1) |
| **Ugyldig parringskode** | En tastefejl, eller en kode der aldrig har eksisteret | [Tjek 1](https://docs.uavmatrix.com/da/troubleshooting/pairing-code-invalid/#check-1) |
| **Denne parringskode er udløbet** | Der er gået mere end 5 minutter | [Tjek 2](https://docs.uavmatrix.com/da/troubleshooting/pairing-code-invalid/#check-2) |
| **Denne parringskode er allerede brugt** | Koden er brugt én gang | [Tjek 2](https://docs.uavmatrix.com/da/troubleshooting/pairing-code-invalid/#check-2) |
| **Licensen ejes ikke af nogen medlemmer i denne organisation** | Dronens licens tilhører en konto uden for organisationen | [Tjek 3](https://docs.uavmatrix.com/da/troubleshooting/pairing-code-invalid/#check-3) |
| **Ugyldig licensnøgle** / **Licensen er udløbet** / **Licensen er blevet refunderet** | Dronens licens er ikke gyldig i butikken | [Tjek 4](https://docs.uavmatrix.com/da/troubleshooting/pairing-code-invalid/#check-4) |
| **Denne UAV er allerede parret med en organisation** | Parret til en anden organisation | [Tjek 5](https://docs.uavmatrix.com/da/troubleshooting/pairing-code-invalid/#check-5) |
| **For mange forsøg. Vent et minut, og prøv igen.** | Hastighedsgrænse efter gentagne forsøg | Vent et minut |

## Tjek 1: Skriv den aktuelle kode

1. Gå i UAVcast-Pro til **Flådestyring**, og tryk på **Forbind til Fleet Manager**.
2. Kopiér de 8 cifre, der vises under **Parringskode**.
3. Gå i Fleet Manager til **Flåde → Par enhed**, vælg organisationen, og indtast koden under **Indtast parringskode**.

## Tjek 2: Få en frisk kode

En kode er gyldig i 5 minutter og virker kun én gang. Når **Udløber om** når nul, trykker du på **Forbind til Fleet Manager** igen i UAVcast-Pro for at få en ny kode. Kan UAVcast-Pro slet ikke få en kode, viser den *Kan ikke oprette forbindelse til Fleet Manager. Tjek din internetforbindelse.* Ret dronens internet først.

## Tjek 3: Licensen ejes af en person uden for organisationen

Fleet Manager accepterer kun en drone, hvis UAVcast-Pro-licensen er købt af et medlem af den organisation, du parrer ind i. Matchet sker på e-mailadressen for butikskontoen, der ejer licensen.

Ret det på en af disse måder:

- Inviter den konto, der købte licensen, til organisationen (**Team**), og par derefter igen.
- Par ind i en organisation, hvor licensejeren er medlem.
- Blev licensen købt med en anden e-mailadresse af dig, så bed **[support@uavmatrix.com](mailto:support@uavmatrix.com)** om at tilføje den adresse som licens-e-mail på din Fleet Manager-bruger.

Se [Licenser i Fleet Manager](https://docs.uavmatrix.com/da/fleet-manager/licenses/).

## Tjek 4: Licensen er ikke gyldig

Åbn **Applikation → Licensadministration** på dronen, og tjek **Licensstatus**. En udløbet eller refunderet licens skal fornyes på [uavmatrix.com](https://uavmatrix.com/). Har UAVcast-Pro selv ingen aktiv licens, kan den ikke anmode om en kode (*Ingen gyldig licens fundet. Aktivér din licens først.*). Se [Licens aktiveres ikke](https://docs.uavmatrix.com/da/troubleshooting/license-activation-failed/).

## Tjek 5: Allerede parret et andet sted

En UAV hører til én organisation. For at flytte den skal du først fjerne den fra den gamle organisation. Parring til samme organisation igen er tilladt og bevarer UAV'ens historik. Se [Fjern eller overfør en UAV](https://docs.uavmatrix.com/da/fleet-manager/fleet/remove-or-transfer/).

## Stadig afvist?

Send den præcise fejltekst, UAV'ens værtsnavn og navnet på organisationen til **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Relateret: [Fleet Manager-parring i UAVcast-Pro](https://docs.uavmatrix.com/da/uavcast-pro/fleet-pairing/) · [Par din første UAV](https://docs.uavmatrix.com/da/fleet-manager/pair-uav/)

Source: https://docs.uavmatrix.com/da/troubleshooting/pairing-code-invalid/
