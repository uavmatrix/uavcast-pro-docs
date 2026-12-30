# NTRIP RTK-korrektioner ankommer ikke

> NTRIP sidder fast på Forbinder, ingen RTCM videresendes eller ingen RTK fixed? Tjek caster-vært, port, mountpoint, login, GGA upstream og GPS-modtageren.

Under **Flycontroller → NTRIP / RTK** når statussen ikke **Streamer korrektioner**, **Videresendte RTCM-beskeder** står stadig på nul, eller korrektionerne kommer frem, men flycontrolleren kommer aldrig forbi **3D-fix** eller **RTK float**.

Kæden har fire led: internet → caster → UAVcast-Pro → flycontroller → GPS-modtager. Find det første, der går i stykker.

![Fanen NTRIP / RTK med statuspanelet, tællerne og linjen med caster-svar samt kortet GPS-kvalitet](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Flycontroller → NTRIP / RTK på en enhed uden konfigureret caster: status Deaktiveret, tællere på nul og tomt Caster-svar. Sund tilstand er Streamer korrektioner, et caster-svar på 200 og stigende tællere.*

| Hvad du ser | Sandsynlig årsag | Start ved |
| --- | --- | --- |
| Status Forbinder eller Fejl, intet caster-svar | Forkert vært eller port, TLS-uoverensstemmelse, eller intet internet | [Tjek 1](https://docs.uavmatrix.com/da/troubleshooting/rtk-corrections-not-arriving/#check-1) |
| Caster-svar 401 Unauthorized | Forkert brugernavn, adgangskode eller mountpoint | [Tjek 2](https://docs.uavmatrix.com/da/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Loggen siger: caster returned sourcetable | Mountpoint-navnet er forkert | [Tjek 2](https://docs.uavmatrix.com/da/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Forbundet, men ingen RTCM-data, og forbindelsen genoprettes hvert par sekunder | Casteren kræver først en GGA-position | [Tjek 3](https://docs.uavmatrix.com/da/troubleshooting/rtk-corrections-not-arriving/#check-3) |
| RTCM videresendt, men fixet bliver på 3D-fix | Flycontrollerforbindelsen er nede, eller modtageren kan ikke RTK | [Tjek 4](https://docs.uavmatrix.com/da/troubleshooting/rtk-corrections-not-arriving/#check-4) |
| RTK float, aldrig RTK fixed | Frit udsyn til himlen, afstand til basen, eller tid | [Tjek 5](https://docs.uavmatrix.com/da/troubleshooting/rtk-corrections-not-arriving/#check-5) |

## Tjek 1: Nå casteren

1. Tjek **Caster-vært** og **Port**. De fleste offentlige casters bruger almindelig TCP på port `2101`.
2. **Brug TLS (HTTPS)** skal matche casteren. Kommercielle casters (Trimble, Hexagon, Topcon og andre) kræver ofte TLS, normalt stadig på port 2101, nogle gange 2102 eller 443. Offentlige casters bruger normalt ikke TLS.
3. Sørg for, at dronen har internet. **Dashboard → Mobil** skal vise forbundet. Hvis ikke, se [4G-modem tilsluttet, men intet internet](https://docs.uavmatrix.com/da/troubleshooting/modem-no-internet/).
4. Nogle mobilabonnementer blokerer usædvanlige udgående porte. Tilbyder casteren port 443, så prøv den.

## Tjek 2: Login og mountpoint

1. Tryk på **Test forbindelsen**. **Caster accepterede loginoplysningerne.** betyder, at brugernavn og adgangskode er rigtige.
2. Til rtk2go.com bruger du en rigtig e-mailadresse som **Brugernavn**, og lader **Adgangskode** stå tom.
3. Tryk på **Gennemse mountpoints**, og vælg et mountpoint fra listen i stedet for at skrive navnet. Foretræk et, der ligger tæt på, hvor du flyver.

Svarer casteren med sin sourcetable i stedet for data, siger NTRIP-loggen *caster returned sourcetable — check mountpoint*. Mountpoint-navnet er forkert, eller det findes ikke længere.

## Tjek 3: Send GGA opstrøms

VRS- og nærmeste-mountpoint-casters sender kun korrektioner, når de ved, hvor du er. Kolonnen **NMEA** i mountpoint-browseren siger **Påkrævet** for disse mountpoints.

1. Slå **Send GGA upstream** til (er slået til som standard). **Sendeinterval (sekunder)** er 10 som standard.
2. **Positionskilde**: **Live-position fra flycontrolleren** er det rigtige under flyvning. Indtil flycontrolleren melder et GPS-fix, bruger UAVcast-Pro den **Faste manuelle position**, så indtast en breddegrad og længdegrad tæt på dig til bænktests.
3. Hold øje med, at **Seneste GGA sendt** opdateres.

UAVcast-Pro genforbinder selv, når casteren bliver stille, og loggen viser *no data from caster for …s — reconnecting*. Efter et kort internetafbrud genoptages korrektionerne i løbet af få sekunder.

## Tjek 4: Fra UAVcast-Pro til modtageren

Korrektionerne når GPS'en via flycontrollerforbindelsen som MAVLink `GPS_RTCM_DATA`.

1. Flycontrolleren skal være **Forbundet** under **Flycontroller → Forbindelse**. Hvis ikke, se [Intet MAVLink-heartbeat](https://docs.uavmatrix.com/da/troubleshooting/no-mavlink-heartbeat/).
2. Kig på kortet **GPS-kvalitet**. **Ingen RTK-status fra modtageren** betyder, at flycontrolleren aldrig har meldt RTK-status. Den tilsluttede GPS er normalt ikke RTK-kapabel: RTK kræver en modtager med bærebølgefase, for eksempel en u-blox F9P, Here3+ eller Septentrio Mosaic. Et almindeligt M8N- eller M10-navigationsmodul duer ikke til RTK.
3. **Seneste beskedtyper** bør inkludere de konstellationer, din modtager bruger (for eksempel 1077 GPS, 1087 GLONASS, 1097 Galileo, 1127 BeiDou), og en basepositionsbesked (1005 eller 1006).

## Tjek 5: Float, men aldrig Fixed

- Giv antennen frit udsyn til himlen. Træer, bygninger og dronens egen elektronik giver multipath og støj.
- Vent. En kold start kan tage et minut eller to, selv under gode forhold.
- Vælg en tættere basestation. Nøjagtigheden og chancen for et fix falder med afstanden til basestationen.
- **Seneste korrektion** under **GPS-kvalitet** bør blive på få sekunder. Vokser den, bliver korrektioner tabt på forbindelsen.

## Stadig ikke i orden?

[Hent logfilerne](https://docs.uavmatrix.com/da/troubleshooting/collect-logs/) med **NTRIP-klient** valgt, og send dem sammen med din caster-udbyder og din GPS-model til **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Hele opsætningen står i [Opsæt RTK med en NTRIP-caster](https://docs.uavmatrix.com/da/guides/rtk-ntrip-caster/).

Relateret: [NTRIP / RTK-indstillinger](https://docs.uavmatrix.com/da/uavcast-pro/flight-controller/ntrip-rtk/)

Source: https://docs.uavmatrix.com/da/troubleshooting/rtk-corrections-not-arriving/
