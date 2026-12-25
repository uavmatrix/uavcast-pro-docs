# RTK-GPS over 4G med en NTRIP-caster

> Send RTCM3-korreksjoner fra en NTRIP-caster over LTE til flykontrolleren med UAVcast-Pro for RTK fast, uten basestasjon på stedet.

UAVcast-Pro kan hente RTCM3-korreksjoner fra en NTRIP-caster over dronens egen internettforbindelse og sende dem videre til flykontrolleren. Du får RTK float- eller RTK fast-posisjonering uten å ta med deg en basestasjon eller en egen radio. Enhver standard NTRIP v1- eller v2-caster fungerer.

```text
NTRIP caster ──RTCM3 over TCP/TLS──► UAVcast-Pro ──MAVLink GPS_RTCM_DATA──► flykontroller ──► RTK GPS
      ▲                                    │
      └──────── GGA-posisjon (VRS) ────────┘
```

**Du trenger:**

- En RTK-kapabel GPS på flykontrolleren, for eksempel en u-blox F9P-modul, Here3+ eller Septentrio Mosaic. Vanlige M8N/M10-navigasjonsmoduler kan ikke gjøre RTK.
- UAVcast-Pro med flykontrolleren **Tilkoblet** og internett på dronen.
- En caster-konto: et nasjonalt CORS-nettverk, en kommersiell tjeneste (Trimble, Hexagon, Topcon …) eller den gratis fellescasteren rtk2go.com.

## 1. Legg inn casteren

1. Åpne **Flykontroller → NTRIP / RTK**.
2. Skriv inn **Caster-vert** og **Port** (vanligvis `2101`).
3. Slå på **Bruk TLS (HTTPS)** bare hvis leverandøren krever det. Kommersielle casterer gjør ofte det, offentlige sjelden.
4. Skriv inn **Brukernavn** og **Passord**. For rtk2go.com bruker du e-postadressen din som brukernavn og lar passordet stå tomt.
5. Trykk på **Test tilkobling**. Vent på at **Casteren godtok legitimasjonen.** vises.

## 2. Velg en mountpoint

1. Trykk på **Bla gjennom mountpoints**. UAVcast-Pro henter listen fra casteren.
2. Velg mountpointen nærmest der du flyr. Listen viser **Format**, **GNSS**, **Land**, **Sted** og om den krever en posisjon (**NMEA**: **Påkrevd**).
3. Trykk på **Velg**. Navnet havner i **Mountpoint**.

![Casterkort med Aktiver NTRIP-klient, vertsfelt for caster, port 2101, mountpoint-felt, knappen Bla gjennom mountpoints og Bruk TLS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip-caster.webp)

*Caster-kortet. Bla gjennom mountpoints, ved siden av feltet Mountpoint, åpner listen over mountpoints.*

## 3. Send posisjonen din (VRS og casterer med nærmeste mountpoint)

VRS- og nærmeste-mountpoint-casterer lager korreksjoner for posisjonen din, så de trenger posisjonen din som en NMEA GGA-setning.

1. La **Send GGA oppstrøms** stå på (standard), med **Sendeintervall (sekunder)** på 10.
2. Behold **Posisjonskilde** på **Live posisjon fra flykontrolleren**.
3. Skriv også inn **Breddegrad**, **Lengdegrad** og **Høyde (m)** under den manuelle posisjonen. UAVcast-Pro bruker den til flykontrolleren har en GPS-fiks.

For en enkelt fast basestasjon gjør GGA ingen skade, men du kan slå det av.

## 4. Start strømmen

Slå på **Aktiver NTRIP-klient**. Etter noen sekunder skal statuspanelet vise:

1. **Status**: **Strømmer korreksjoner**, med **Svar fra caster** som `ICY 200 OK`.
2. **RTCM-meldinger videresendt** som øker, og **Siste RTCM-ramme** på *akkurat nå*.
3. **Nylige meldingstyper** med konstellasjonene dine, for eksempel 1005, 1077, 1087, 1097.
4. Brikken for RTK-fiks går fra **3D-fiks** til **RTK float**, og så **RTK fast** under åpen himmel.

![Fanen NTRIP / RTK med statuspanelet som viser Deaktivert og null tellere, og GPS-kvalitetskortet som viser Ingen fiks](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Statuspanelet og GPS-kvalitetskortet, vist her før en caster er satt opp (Deaktivert, ingen GPS-fiks). Når korreksjoner kommer, er dette feltene å følge med på.*

Kortet **GPS-kvalitet** viser mottakerens rapporterte nøyaktighet og en målt **Posisjonsstabilitet (1σ)** som ikke bruker mottakerens egen beregning. Dashbordet viser tilstanden under **RTK-korreksjoner** og fiksetypen under **GPS**.

## Forhåndsinnstillinger

```text
Caster-vert   rtk2go.com
Port          2101
TLS           av
Brukernavn    du@example.com
Passord       (tomt)
Mountpoint    nærmeste fra Bla gjennom mountpoints
```

```text
Caster-vert   leverandørens vertsnavn
Port          2101 (noen ganger 2102 eller 443)
TLS           som leverandøren oppgir
Brukernavn    leverandørens konto
Passord       leverandørens passord
Mountpoint    leverandørens VRS-mountpoint
GGA oppstrøms på, 10 s, live posisjon fra flykontrolleren
```

## Greit å vite

- Korreksjonene går over samme MAVLink-forbindelse som telemetrien, så forbindelsen til flykontrolleren må være oppe.
- Etter et kort internettbrudd kommer korreksjonene tilbake i løpet av sekunder. Hvis casteren blir stille, kobler UAVcast-Pro seg til på nytt av seg selv.
- Nøyaktigheten synker med avstanden til basestasjonen. Velg nærmeste mountpoint, eller bruk en VRS-tjeneste.

## Feilsøking

Står fast på **Kobler til**, får et `401`-svar, ingen RTCM-data eller ingen RTK-fiks: [RTK-korreksjoner kommer ikke fram](https://docs.uavmatrix.com/nb/troubleshooting/rtk-corrections-not-arriving/). Alle innstillingene på denne siden er beskrevet i [NTRIP / RTK](https://docs.uavmatrix.com/nb/uavcast-pro/flight-controller/ntrip-rtk/).

Source: https://docs.uavmatrix.com/nb/guides/rtk-ntrip-caster/
