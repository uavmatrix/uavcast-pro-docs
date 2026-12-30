# NTRIP / RTK-korreksjoner

> Strøm RTCM3-korreksjoner fra en NTRIP-caster over 4G/LTE til flykontrolleren din for RTK fast-posisjonering. Innstillinger for caster, mountpoint, VRS og GGA.

UAVcast-Pro har en innebygd NTRIP-klient. Den kobler seg til en NTRIP v1- eller v2-caster over dronens internettforbindelse, mottar RTCM3-korreksjoner og sender dem videre til flykontrolleren som MAVLink `GPS_RTCM_DATA`, på samme måte som «Inject GPS» i Mission Planner, men fra dronen selv. Du trenger ingen bakkestasjon eller basestasjon på stedet. Åpne den under **Flykontroller → NTRIP / RTK**.

## Før du begynner

- En RTK-kapabel GPS på flykontrolleren: en flerfrekvensmottaker med bærebølgefase, for eksempel u-blox F9P, Holybro H-RTK, CUAV C-RTK, Here3+ eller Septentrio Mosaic. En vanlig M8/M10-GPS ignorerer korreksjoner.
- En konto hos en NTRIP-caster: et nasjonalt CORS-nettverk, en kommersiell tjeneste (Trimble, Hexagon, Topcon og andre) eller [RTK2go](http://rtk2go.com/). Du trenger vert, port, mountpoint, og vanligvis brukernavn og passord.
- Internett på dronen og en tilkoblet flykontroller.

## Sett opp NTRIP-klienten

1. Gå til **Flykontroller → NTRIP / RTK**.
2. Under **Caster** skriver du inn **Caster-vert** (for eksempel `ntrip.example.com`) og **Port** (`2101` for de fleste casterne).
3. Skriv inn **Brukernavn** og **Passord** under **Autentisering**. Velg **Test tilkobling** for å sjekke dem: *Casteren godtok legitimasjonen.*
4. Velg **Bla gjennom mountpoints**, velg den nærmeste i listen, og velg **Velg**. Eller skriv den inn i **Mountpoint**.
5. Hvis mountpointet er en VRS- eller «nærmeste base»-strøm (kolonnen **NMEA** sier **Påkrevd**), lar du **Send GGA oppstrøms** være på.
6. Slå på **Aktiver NTRIP-klient**.

**Status**-kortet endres til **Strømmer korreksjoner** og viser **Totalt mottatt**, **Gjennomstrømning**, **Siste RTCM-ramme** og **Nylige meldingstyper**. Med klar himmel går **RTK-fiks i flykontrolleren** fra **3D-fiks** til **RTK float** og så til **RTK fast**, vanligvis i løpet av et minutt eller to.

![NTRIP / RTK-fanen med statuspanelet som viser Deaktivert og null tellere, og kortet for GPS-kvalitet](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Flykontroller → NTRIP / RTK før en caster er satt opp: status Deaktivert, tellere på null og ingen GPS-løsning.*

## Innstillinger

| Innstilling | Standard | Verdier | Merknader |
| --- | --- | --- | --- |
| **Aktiver NTRIP-klient** | Av | På, av |  |
| **Caster-vert** | tom | vertsnavn eller IP-adresse | Påkrevd. |
| **Port** | `2101` | 1–65535 | Noen TLS-casterer bruker 2102 eller 443. |
| **Mountpoint** | tom | casterens mountpoint-navn | Påkrevd. Bruk **Bla gjennom mountpoints** for å lese casterens kildetabell. |
| **Bruk TLS (HTTPS)** | Av | På, av | For casterer som krever TLS. De fleste offentlige casterer bruker vanlig TCP. |
| **Brukernavn** / **Passord** | tom |  | La stå tomt for anonyme casterer. RTK2go vil ha en ekte e-postadresse som brukernavn, og ingen passord. |
| **Send GGA oppstrøms** | På | På, av | Sender posisjonen din som NMEA `$GPGGA`, slik at VRS- og «nærmeste mountpoint»-casterer kan lage korreksjoner for stedet ditt. |
| **Sendeintervall (sekunder)** | `10` | sekunder | Hvor ofte GGA sendes. |
| **Posisjonskilde** | **Live posisjon fra flykontrolleren** | **Live posisjon fra flykontrolleren**, **Fast manuell posisjon** |  |
| **Breddegrad** / **Lengdegrad** / **Høyde (m)** | `0` |  | Manuell posisjon. Brukes også som reserve til flykontrolleren har en GPS-løsning. |

## Les kortet for GPS-kvalitet

**GPS-kvalitet** viser den live løsningen fra flykontrolleren, pluss en måling som ikke er avhengig av mottakerens egen beregning:

- **Fikstype** og **Satellitter**.
- **Horisontal nøyaktighet** og **Vertikal nøyaktighet**: mottakerens egne anslag.
- **Posisjonsstabilitet (1σ)**: hvor mye posisjonen faktisk beveger seg mens dronen står stille, målt over et kort vindu. Den viser **I bevegelse** i flyging.
- **Siste korreksjon**: tid siden den siste RTCM-rammen ble videresendt. Hvis dette fortsetter å øke, har korreksjonene stoppet.

Hvis du ser **Ingen RTK-status fra mottakeren**, har flykontrolleren aldri rapportert RTK-status. Vanligvis er GPS-en ikke RTK-kapabel. Korreksjonene blir likevel videresendt.

## Over en mobilforbindelse

Korreksjoner er små (typisk 1 til 5 kbit/s), så de får lett plass ved siden av telemetri og video. Etter et kort brudd i internettforbindelsen kobler klienten seg til igjen i løpet av sekunder. En stille casterforbindelse oppdages innen 15 sekunder og åpnes på nytt.

[Dashbordet](https://docs.uavmatrix.com/nb/uavcast-pro/dashboard/) viser tilstanden til klienten på raden **RTK-korreksjoner**.

## Feilsøking

| Symptom | Sjekk |
| --- | --- |
| Status **Feil**, **Svar fra caster** viser `401` | Feil brukernavn eller passord, eller kontoen har ikke tilgang til dette mountpointet. |
| **Tilkoblet**, men ingen RTCM-rammer | Mountpointet krever GGA. Slå på **Send GGA oppstrøms**, og sjekk at flykontrolleren har en 3D-løsning, eller sett en manuell posisjon. |
| RTCM kommer inn, men løsningen står på **3D-fiks** | GPS-en er ikke RTK-kapabel, eller mountpointets GNSS-systemer stemmer ikke med mottakeren din. Sjekk kolonnen **GNSS** i kildetabellen. |
| **RTK float**, aldri **RTK fast** | Basen er for langt unna (sikt på under 20 til 30 km), dårlig himmelsikt eller flerveisutbredelse. Prøv et nærmere mountpoint. |

**Logg for NTRIP-tjenesten** nederst på siden viser hver tilkobling, gjenkobling og svar fra casteren.

Flere sjekker: [RTK-korreksjoner kommer ikke frem](https://docs.uavmatrix.com/nb/troubleshooting/rtk-corrections-not-arriving/).

Source: https://docs.uavmatrix.com/nb/uavcast-pro/flight-controller/ntrip-rtk/
