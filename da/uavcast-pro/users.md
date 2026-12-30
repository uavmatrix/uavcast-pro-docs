# Brugere og adgang

> Sikr UAVcast-Pro-webgrænsefladen med et admin-login, tilføj brugere med kun visning, der kan se telemetri og video, men ikke styre dronen, og skift eller nulstil adgangskoder.

En nyinstalleret UAVcast-Pro har ingen brugere og intet login: alle, der kan åbne webgrænsefladen, har fulde administratorrettigheder. Tilføj en administratorbruger for at slå login til. Derefter kan du tilføje brugere med **Kun visning** til observatører, kunder eller nyttelastoperatører, der skal kunne se alt, men ikke ændre noget. Åbn **Administration → Brugere**.

![Brugersiden med dialogen Tilføj ny bruger åben, med felter til brugernavn, adgangskode, bekræft adgangskode og rolle](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/users.webp)

*Administration → Brugere med dialogen Tilføj ny bruger åben.*

## Slå login til

1. Gå til **Brugere**, og vælg **Tilføj bruger**.
2. Indtast et **Brugernavn** (mindst 3 tegn), en **Adgangskode** (mindst 6 tegn) og **Bekræft adgangskode**.
3. Vælg **Opret bruger**. Den første bruger er altid en **Administrator** (*Den første bruger skal være administrator*).

Fra nu af får hver besøgende en loginside. Et login varer 7 dage i den pågældende browser, eller indtil du vælger **Log ud** i brugermenuen nederst i sidepanelet.

> **Webgrænsefladen bruger almindelig HTTP**
>
> Login og indstillinger sendes ukrypteret. Det er fint på dit eget LAN eller inde i et [VPN](https://docs.uavmatrix.com/da/uavcast-pro/connectivity/vpn/), men videresend aldrig webgrænsefladens port til internettet.

## Roller

| Kan… | **Administrator** | **Kun visning** |
| --- | --- | --- |
| Se siderne Dashboard, Datastrømme, Flycontroller, Flykort, Jordstationer og Kamera | Ja | Ja |
| Se live video og telemetri, se dashboards og optagelser | Ja | Ja |
| Ændre enhver indstilling | Ja | Nej |
| Armer, afarmer, skift flyvetilstand, start eller ryd missioner | Ja | Nej |
| Start eller stop optagelser | Ja | Nej |
| Åbne Modem, Virtuelt privat netværk, Dynamisk DNS, Netværk, Flådestyring, Brugere og Applikation | Ja | Nej (skjult) |

Du kan ikke oprette en bruger med **Kun visning**, før der findes en administrator (*Opret først en administratorbruger, før du tilføjer brugere med kun visningsrettigheder*).

Webbrugere med kun visning er noget andet end kontakten **Kun visning** på en jordstationsdestination, som blokerer kommandoer fra et jordstationsprogram. Se [Jordstationer](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/).

## Skift adgangskode

Vælg **Skift adgangskode**, indtast den **Nuværende adgangskode** og den **Ny adgangskode** to gange, og vælg **Opdatér adgangskode**. Adgangskoder gemmes som bcrypt-hashes.

## Slet en bruger

Vælg **Slet** på brugerens række, og bekræft.

- Du kan ikke slette din egen konto, mens der findes andre brugere.
- Hvis du sletter den **sidste** bruger, slås login fra igen: *Efter sletningen er applikationen åben uden godkendelse, indtil der oprettes en ny bruger.*

## Glemt administratorens adgangskode

Der findes intet nulstillingslink, fordi dronen ikke har en e-mail, og gendannelse af adgangskoden kan ikke gøres selv.

- Hvis en anden administrator stadig kan logge ind, kan de slette din bruger under **Brugere** og oprette den igen.
- Hvis ingen med administratorrollen kan logge ind, så kontakt support på **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Medsend din licensnøgle (eller den e-mail, du købte med), enhedens værtsnavn eller navn, som det vises under **Applikation → Licensadministration → Aktiverede enheder**, UAVcast-Pro-versionen og om du kan nå enheden via SSH.

Source: https://docs.uavmatrix.com/da/uavcast-pro/users/
