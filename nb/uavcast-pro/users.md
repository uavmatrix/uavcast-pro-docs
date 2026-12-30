# Brukere og tilgang

> Sikre nettgrensesnittet i UAVcast-Pro med administratorinnlogging, legg til brukere med kun lesetilgang som kan se telemetri og video, men ikke styre dronen, og endre eller tilbakestille passord.

En fersk installasjon av UAVcast-Pro har ingen brukere og ingen innlogging: alle som kan åpne nettgrensesnittet, har full administratortilgang. Legg til en administratorbruker for å slå på innloggingen. Deretter kan du legge til brukere med **Kun lesing** for observatører, kunder eller nyttelastoperatører som skal se alt, men ikke endre noe. Åpne **Administrasjon → Brukere**.

![Brukersiden med dialogen Legg til ny bruker åpen, med felt for brukernavn, passord, bekreft passord og rolle](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/users.webp)

*Administrasjon → Brukere med dialogen Legg til ny bruker åpen.*

## Slå på innloggingen

1. Gå til **Brukere** og velg **Legg til bruker**.
2. Skriv inn et **Brukernavn** (minst 3 tegn), et **Passord** (minst 6 tegn) og **Bekreft passord**.
3. Velg **Opprett bruker**. Den første brukeren er alltid en **Administrator** (*Den første brukeren må være administrator*).

Fra nå av får alle besøkende en innloggingsside. En innlogging varer i 7 dager i den nettleseren, eller til du velger **Logg ut** i brukermenyen nederst i sidepanelet.

> **Nettgrensesnittet bruker vanlig HTTP**
>
> Innlogging og innstillinger sendes ukryptert. Det er greit på ditt eget LAN eller inne i en [VPN](https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/vpn/), men videresend aldri portene til nettgrensesnittet til internett.

## Roller

| Kan… | **Administrator** | **Kun lesing** |
| --- | --- | --- |
| Se sidene Dashbord, Datastrømmer, Flykontroller, Flykart, Bakkestasjoner og Kamera | Ja | Ja |
| Se direkte video og telemetri, vise dashbord og opptak | Ja | Ja |
| Endre alle innstillinger | Ja | Nei |
| Armere, avarmere, endre modus, starte eller tømme oppdrag | Ja | Nei |
| Starte eller stoppe opptak | Ja | Nei |
| Åpne Modem, Virtuelt privat nettverk, Dynamisk DNS, Nettverk, Flåtestyring, Brukere og App | Ja | Nei (skjult) |

Du kan ikke lage en **Kun lesing**-bruker før det finnes en administrator (*Opprett først en administratorbruker før du legger til brukere med kun lesetilgang*).

Brukere med kun lesetilgang i nettgrensesnittet er noe annet enn bryteren **Kun lesing** på en destinasjon for bakkestasjon, som blokkerer kommandoer fra et program på bakkestasjonen. Se [Bakkestasjoner](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/).

## Endre passord

Velg **Endre passord**, skriv inn det **Nåværende passordet** og det **Nytt passord** to ganger, og velg **Oppdater passord**. Passord lagres som bcrypt-hasher.

## Slett en bruker

Velg **Slett** på brukerens rad og bekreft.

- Du kan ikke slette din egen konto så lenge andre brukere finnes.
- Hvis du sletter den **siste** brukeren, slås innloggingen av igjen: *Etter sletting er applikasjonen åpen uten autentisering, til en ny bruker blir opprettet.*

## Glemt administratorpassordet

Det finnes ingen tilbakestillingslenke, fordi dronen ikke har e-post, og passordgjenoppretting kan ikke gjøres selv.

- Hvis en annen administrator fortsatt kan logge inn, kan de slette brukeren din under **Brukere** og opprette den på nytt.
- Hvis ingen med administratorrollen kan logge inn, kontakt support på **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Oppgi lisensnøkkelen din (eller e-postadressen du kjøpte den med), enhetens vertsnavn eller navn slik det vises under **App → Lisensbehandler → Aktiverte enheter**, versjonen av UAVcast-Pro, og om du kan nå enheten over SSH.

Source: https://docs.uavmatrix.com/nb/uavcast-pro/users/
