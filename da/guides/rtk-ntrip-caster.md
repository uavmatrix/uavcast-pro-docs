# RTK GPS over 4G med en NTRIP-caster

> Stream RTCM3-korrektioner fra en NTRIP-caster over LTE til din flycontroller med UAVcast-Pro og få RTK fixed, uden basestation på stedet.

UAVcast-Pro kan hente RTCM3-korrektioner fra en NTRIP-caster via dronens egen internetforbindelse og sende dem videre til flycontrolleren. Du får RTK float- eller RTK fixed-positionering uden at medbringe en basestation eller en separat radio. Enhver standard NTRIP v1- eller v2-caster virker.

```text
NTRIP caster ──RTCM3 over TCP/TLS──► UAVcast-Pro ──MAVLink GPS_RTCM_DATA──► flycontroller ──► RTK GPS
      ▲                                    │
      └──────── GGA position (VRS) ────────┘
```

**Du skal bruge:**

- En RTK-kapabel GPS på flycontrolleren, for eksempel et u-blox F9P-modul, Here3+ eller Septentrio Mosaic. Almindelige M8N/M10-navigationsmoduler kan ikke lave RTK.
- UAVcast-Pro med flycontrolleren **Forbundet** og internet på dronen.
- En casterkonto: et nationalt CORS-netværk, en kommerciel tjeneste (Trimble, Hexagon, Topcon …) eller den gratis community-caster rtk2go.com.

## 1. Indtast casteren

1. Åbn **Flycontroller → NTRIP / RTK**.
2. Indtast **Caster-vært** og **Port** (normalt `2101`).
3. Slå **Brug TLS (HTTPS)** til, men kun hvis din udbyder kræver det. Kommercielle casters gør ofte det, offentlige sjældent.
4. Indtast **Brugernavn** og **Adgangskode**. Til rtk2go.com bruger du din e-mailadresse som brugernavn og lader adgangskoden stå tom.
5. Tryk på **Test forbindelsen**. Vent på **Caster accepterede loginoplysningerne.**

## 2. Vælg et mountpoint

1. Tryk på **Gennemse mountpoints**. UAVcast-Pro henter casterens liste.
2. Vælg det mountpoint, der ligger tættest på, hvor du flyver. Listen viser **Format**, **GNSS**, **Land**, **Placering** og om det kræver en position (**NMEA**: **Påkrævet**).
3. Tryk på **Vælg**. Navnet havner i **Mountpoint**.

![Caster-kort med Aktivér NTRIP-klient, caster-vært, port 2101, mountpoint-felt, knappen Gennemse mountpoints og Brug TLS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip-caster.webp)

*Caster-kortet. Gennemse mountpoints, ved siden af feltet Mountpoint, åbner listen over mountpoints.*

## 3. Send din position (VRS- og nærmeste-mountpoint-casters)

VRS- og nærmeste-mountpoint-casters laver korrektioner til din placering, så de har brug for din position som en NMEA GGA-sætning.

1. Lad **Send GGA upstream** være slået til (standard), med **Sendeinterval (sekunder)** på 10.
2. Lad **Positionskilde** stå på **Live-position fra flycontrolleren**.
3. Indtast også **Breddegrad**, **Længdegrad** og **Højde (m)** under den manuelle position. UAVcast-Pro bruger den, indtil flycontrolleren har en GPS-fix.

Til en enkelt fast basestation gør GGA ingen skade, men du kan slå den fra.

## 4. Start streamen

Slå **Aktivér NTRIP-klient** til. Inden for få sekunder skal statuspanelet vise:

1. **Status**: **Streamer korrektioner**, med **Caster-svar** som `ICY 200 OK`.
2. **Videresendte RTCM-beskeder** stiger, og **Seneste RTCM-ramme** står på *lige nu*.
3. **Seneste beskedtyper** med dine konstellationer, for eksempel 1005, 1077, 1087, 1097.
4. RTK-fixbadgen skifter fra **3D-fix** til **RTK float** og derefter til **RTK fixed** under åben himmel.

![Fanen NTRIP / RTK med statuspanelet, der viser Deaktiveret og nul tællere, og GPS-kvalitetskortet, der viser Ingen fix](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Statuspanelet og GPS-kvalitetskortet, vist her før en caster er sat op (Deaktiveret, ingen GPS-fix). Når korrektioner kører, er det disse felter, du skal holde øje med.*

Kortet **GPS-kvalitet** viser modtagerens angivne nøjagtighed og en målt **Positionsstabilitet (1σ)**, som ikke bygger på modtagerens eget estimat. Dashboardet viser tilstanden under **RTK-korrektioner** og fixtypen under **GPS**.

## Forudindstillinger

```text
Caster-vært   rtk2go.com
Port          2101
TLS           fra
Brugernavn    you@example.com
Adgangskode   (tom)
Mountpoint    det nærmeste fra Gennemse mountpoints
```

```text
Caster-vært   udbyderens værtsnavn
Port          2101 (nogle gange 2102 eller 443)
TLS           som udbyderen angiver
Brugernavn    udbyderens konto
Adgangskode   udbyderens adgangskode
Mountpoint    udbyderens VRS-mountpoint
GGA upstream  til, 10 s, live-position fra flycontrolleren
```

## Godt at vide

- Korrektioner sendes over den samme MAVLink-forbindelse som telemetri, så forbindelsen til flycontrolleren skal være oppe.
- Efter et kort internetbrud genoptages korrektionerne i løbet af få sekunder. Hvis casteren bliver stille, genopretter UAVcast-Pro forbindelsen af sig selv.
- Nøjagtigheden falder med afstanden til basestationen. Vælg det nærmeste mountpoint, eller brug en VRS-tjeneste.

## Fejlfinding

Hænger fast på **Forbinder**, et `401`-svar, ingen RTCM-data eller ingen RTK-fix: [RTK-korrektioner kommer ikke frem](https://docs.uavmatrix.com/da/troubleshooting/rtk-corrections-not-arriving/). Alle indstillinger på denne side er beskrevet under [NTRIP / RTK](https://docs.uavmatrix.com/da/uavcast-pro/flight-controller/ntrip-rtk/).

Source: https://docs.uavmatrix.com/da/guides/rtk-ntrip-caster/
