# NTRIP / RTK-korrektioner

> Stream RTCM3-korrektioner fra en NTRIP-caster over 4G/LTE til din flycontroller for RTK Fixed-positionering. Caster, mountpoint, VRS og GGA-indstillinger.

UAVcast-Pro har en indbygget NTRIP-klient. Den forbinder til en NTRIP v1- eller v2-caster over dronens internetforbindelse, modtager RTCM3-korrektioner og sender dem til flycontrolleren som MAVLink `GPS_RTCM_DATA`, på samme måde som “Inject GPS” i Mission Planner, men fra dronen selv. Du behøver ingen jordstation eller basestation på stedet. Åbn den under **Flycontroller → NTRIP / RTK**.

## Før du går i gang

- En RTK-kompatibel GPS på flycontrolleren: en multifrekvensmodtager med bærebølgefase (carrier-phase), for eksempel u-blox F9P, Holybro H-RTK, CUAV C-RTK, Here3+ eller Septentrio Mosaic. En standard M8/M10-GPS ignorerer korrektionerne.
- En konto hos en NTRIP-caster: et nationalt CORS-netværk, en kommerciel tjeneste (Trimble, Hexagon, Topcon og andre) eller [RTK2go](http://rtk2go.com/). Du skal bruge værten, porten, mountpointet og normalt et brugernavn og en adgangskode.
- Internet på dronen og en tilsluttet flycontroller.

## Opsæt NTRIP-klienten

1. Gå til **Flycontroller → NTRIP / RTK**.
2. Under **Caster** indtaster du **Caster-vært** (for eksempel `ntrip.example.com`) og **Port** (`2101` for de fleste casters).
3. Indtast **Brugernavn** og **Adgangskode** under **Godkendelse**. Vælg **Test forbindelsen** for at kontrollere dem: *Caster accepterede loginoplysningerne.*
4. Vælg **Gennemse mountpoints**, vælg det nærmeste i listen, og vælg **Vælg**. Eller skriv det i **Mountpoint**.
5. Hvis mountpointet er en VRS- eller “nærmeste base”-stream (kolonnen **NMEA** siger **Påkrævet**), lad **Send GGA upstream** være slået til.
6. Slå **Aktivér NTRIP-klient** til.

Kortet **Status** skifter til **Streamer korrektioner** og viser **Modtaget i alt**, **Gennemstrømning**, **Seneste RTCM-ramme** og **Seneste beskedtyper**. Med fri udsigt til himlen går **Flycontrollerens RTK-fix** fra **3D-fix** til **RTK float** og så til **RTK fixed**, normalt inden for et minut eller to.

![Fanen NTRIP / RTK med statuspanelet, der viser Deaktiveret og tællere på nul, og GPS-kvalitetskortet](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Flycontroller → NTRIP / RTK før en caster er sat op: status Deaktiveret, tællere på nul og ingen GPS-fix.*

## Oversigt over indstillinger

| Indstilling | Standard | Værdier | Noter |
| --- | --- | --- | --- |
| **Aktivér NTRIP-klient** | Fra | Til, fra |  |
| **Caster-vært** | tom | værtsnavn eller IP | Påkrævet. |
| **Port** | `2101` | 1–65535 | Nogle TLS-casters bruger 2102 eller 443. |
| **Mountpoint** | tom | mountpointets navn hos casteren | Påkrævet. Brug **Gennemse mountpoints** til at læse casterens sourcetable. |
| **Brug TLS (HTTPS)** | Fra | Til, fra | Til casters, der kræver TLS. De fleste offentlige casters bruger almindelig TCP. |
| **Brugernavn** / **Adgangskode** | tom |  | Lad det være tomt for anonyme casters. RTK2go vil have en rigtig e-mailadresse som brugernavn og ingen adgangskode. |
| **Send GGA upstream** | Til | Til, fra | Sender din position som NMEA `$GPGGA`, så VRS- og nærmeste-mountpoint-casters kan lave korrektioner til din placering. |
| **Sendeinterval (sekunder)** | `10` | sekunder | Hvor ofte GGA sendes. |
| **Positionskilde** | **Live-position fra flycontrolleren** | **Live-position fra flycontrolleren**, **Fast manuel position** |  |
| **Breddegrad** / **Længdegrad** / **Højde (m)** | `0` |  | Manuel position. Bruges også som reserve, indtil flycontrolleren har et GPS-fix. |

## Læs kortet GPS-kvalitet

**GPS-kvalitet** viser det live fix fra flycontrolleren og en måling, der ikke bygger på modtagerens egen estimering:

- **Fixtype** og **Satellitter**.
- **Horisontal nøjagtighed** og **Vertikal nøjagtighed**: modtagerens egen estimering.
- **Positionsstabilitet (1σ)**: hvor meget positionen faktisk bevæger sig, mens dronen står stille, målt over et kort vindue. Den viser **Bevæger sig** i flyvning.
- **Seneste korrektion**: tid siden den seneste RTCM-ramme blev videresendt. Hvis den bliver ved med at vokse, er korrektionerne stoppet.

Hvis du ser **Ingen RTK-status fra modtageren**, har flycontrolleren aldrig rapporteret RTK-status. Normalt er GPS'en ikke RTK-kompatibel. Korrektionerne videresendes stadig.

## Over en mobilforbindelse

Korrektionerne er små (typisk 1 til 5 kbit/s), så de passer fint ved siden af telemetri og video. Efter et kort internetbrud genforbinder klienten inden for få sekunder. En stille casterforbindelse bliver opdaget inden for 15 sekunder og åbnes igen.

[Dashboardet](https://docs.uavmatrix.com/da/uavcast-pro/dashboard/) viser klientens tilstand i rækken **RTK-korrektioner**.

## Fejlfinding

| Symptom | Kontrollér |
| --- | --- |
| Status **Fejl**, **Caster-svar** viser `401` | Forkert brugernavn eller adgangskode, eller kontoen må ikke bruge dette mountpoint. |
| **Forbundet**, men ingen RTCM-rammer | Mountpointet kræver GGA. Slå **Send GGA upstream** til, og sørg for, at flycontrolleren har et 3D-fix, eller angiv en manuel position. |
| RTCM kommer ind, men fixet bliver på **3D-fix** | GPS'en er ikke RTK-kompatibel, eller mountpointets GNSS-systemer passer ikke til din modtager. Kontrollér kolonnen **GNSS** i sourcetable. |
| **RTK float**, aldrig **RTK fixed** | Basen er for langt væk (sigt efter under 20 til 30 km), dårlig udsigt til himlen eller multipath. Prøv et tættere mountpoint. |

**NTRIP-servicelog** nederst på siden viser hver forbindelse, genforbindelse og svar fra casteren.

Flere tjek: [RTK-korrektioner ankommer ikke](https://docs.uavmatrix.com/da/troubleshooting/rtk-corrections-not-arriving/).

Source: https://docs.uavmatrix.com/da/uavcast-pro/flight-controller/ntrip-rtk/
