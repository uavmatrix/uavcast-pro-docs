# RTK-korreksjoner kommer ikke frem

> NTRIP står fast på Kobler til, ingen RTCM-meldinger videresendes eller ingen RTK fast? Sjekk caster-verten, porten, mountpoint, legitimasjonen, GGA oppstrøms og GPS-mottakeren.

Under **Flykontroller → NTRIP / RTK** kommer ikke statusen til **Strømmer korreksjoner**, **RTCM-meldinger videresendt** står på null, eller korreksjonene kommer, men flykontrolleren kommer aldri forbi **3D-fiks** eller **RTK float**.

Kjeden har fire ledd: internett → caster → UAVcast-Pro → flykontroller → GPS-mottaker. Finn det første leddet som bryter.

![Fanen NTRIP / RTK med statuspanelet, tellerne og svarlinjen fra caster, og GPS-kvalitetskortet](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Flykontroller → NTRIP / RTK på en enhet uten caster satt opp: status Deaktivert, tellere på null og tomt Caster-svar. Normalt er Strømmer korreksjoner, et caster-svar på 200 og tellere som øker.*

| Det du ser | Sannsynlig årsak | Start på |
| --- | --- | --- |
| Status Kobler til eller Feil, ingen caster-svar | Feil vert eller port, TLS-avvik, eller ingen internett | [Kontroll 1](https://docs.uavmatrix.com/nb/troubleshooting/rtk-corrections-not-arriving/#check-1) |
| Caster-svar 401 Unauthorized | Feil brukernavn, passord eller mountpoint | [Kontroll 2](https://docs.uavmatrix.com/nb/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Loggen sier at caster returned sourcetable | Navnet på mountpointen er feil | [Kontroll 2](https://docs.uavmatrix.com/nb/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Tilkoblet, men ingen RTCM-data, kobler seg til igjen hvert par sekund | Caster trenger en GGA-posisjon først | [Kontroll 3](https://docs.uavmatrix.com/nb/troubleshooting/rtk-corrections-not-arriving/#check-3) |
| RTCM videresendt, fiks står på 3D-fiks | Forbindelsen til flykontrolleren er nede, eller mottakeren har ikke RTK-støtte | [Kontroll 4](https://docs.uavmatrix.com/nb/troubleshooting/rtk-corrections-not-arriving/#check-4) |
| RTK float, aldri RTK fast | Himmelutsikt, avstand til basen, eller tid | [Kontroll 5](https://docs.uavmatrix.com/nb/troubleshooting/rtk-corrections-not-arriving/#check-5) |

## Sjekk 1: Nå caster-en

1. Sjekk **Caster-vert** og **Port**. De fleste offentlige casterne bruker vanlig TCP på port `2101`.
2. **Bruk TLS (HTTPS)** må stemme med casteren. Kommersielle casterne (Trimble, Hexagon, Topcon og andre) krever ofte TLS, vanligvis fortsatt på port 2101, noen ganger 2102 eller 443. Offentlige casterne bruker normalt ikke TLS.
3. Sjekk at dronen har internett. **Dashbord → Mobilnett** skal være tilkoblet. Hvis ikke, se [Modemet har ikke internett](https://docs.uavmatrix.com/nb/troubleshooting/modem-no-internet/).
4. Noen mobilabonnement blokkerer uvanlige porter ut. Hvis casteren tilbyr port 443, prøv den.

## Sjekk 2: Legitimasjon og mountpoint

1. Trykk på **Test tilkobling**. **Casteren godtok legitimasjonen.** betyr at brukernavn og passord er riktige.
2. For rtk2go.com bruker du en ekte e-postadresse som **Brukernavn**, og lar **Passord** stå tomt.
3. Trykk på **Bla gjennom mountpoints**, og velg en mountpoint fra listen i stedet for å skrive navnet. Foretrekk en som ligger nær der du flyr.

Hvis casteren svarer med sourcetable i stedet for data, sier NTRIP-loggen *caster returned sourcetable — check mountpoint*. Navnet på mountpointen er feil, eller finnes ikke lenger.

## Sjekk 3: Send GGA oppstrøms

VRS- og nærmeste-mountpoint-casterne sender korreksjoner først når de vet hvor du er. Kolonnen **NMEA** i mountpoint-listen sier **Påkrevd** for disse mountpointene.

1. Slå på **Send GGA oppstrøms** (er på som standard). **Sendeintervall (sekunder)** er 10 som standard.
2. **Posisjonskilde**: **Live posisjon fra flykontrolleren** er riktig i flyging. Til flykontrolleren rapporterer en GPS-fiks, bruker UAVcast-Pro **Fast manuell posisjon**, så skriv inn en breddegrad og lengdegrad i nærheten for benktester.
3. Se at **Sist sendt GGA** oppdateres.

UAVcast-Pro kobler seg til igjen av seg selv når casteren blir stille, og loggen viser *no data from caster for …s — reconnecting*. Etter et kort internettavbrudd fortsetter korreksjonene innen noen sekunder.

## Sjekk 4: Fra UAVcast-Pro til mottakeren

Korreksjonene når GPS-en gjennom forbindelsen til flykontrolleren, som MAVLink `GPS_RTCM_DATA`.

1. Flykontrolleren må være **Tilkoblet** under **Flykontroller → Tilkobling**. Hvis ikke, se [Ingen MAVLink-heartbeat](https://docs.uavmatrix.com/nb/troubleshooting/no-mavlink-heartbeat/).
2. Se på kortet **GPS-kvalitet**. **Ingen RTK-status fra mottakeren** betyr at flykontrolleren aldri har rapportert RTK-status. Den tilkoblede GPS-en er vanligvis ikke RTK-kapabel: RTK krever en RTK-mottaker med bærebølgefase, for eksempel en u-blox F9P, Here3+ eller Septentrio Mosaic. En vanlig M8N- eller M10-navigasjonsmodul kan ikke gi RTK.
3. **Nylige meldingstyper** bør inneholde konstellasjonene mottakeren din bruker (for eksempel 1077 GPS, 1087 GLONASS, 1097 Galileo, 1127 BeiDou) og en basisposisjonsmelding (1005 eller 1006).

## Sjekk 5: Flyt, men aldri fast

- Gi antennen åpen himmel. Trær, bygninger og dronens egen elektronikk gir flerveisutbredelse (multipath) og støy.
- Vent. En kaldstart kan ta et minutt eller to, selv under gode forhold.
- Velg en nærmere base. Nøyaktigheten og sjansen for fiks synker med avstanden til basestasjonen.
- **Siste korreksjon** under **GPS-kvalitet** bør holde seg på noen få sekunder. Hvis den øker, mistes korreksjoner på forbindelsen.

## Fortsatt ikke i orden?

[Last ned loggene](https://docs.uavmatrix.com/nb/troubleshooting/collect-logs/) med **NTRIP-klient** valgt, og send dem til **[support@uavmatrix.com](mailto:support@uavmatrix.com)** sammen med leverandøren av casteren og GPS-modellen din. Hele oppsettet står i [Sett opp RTK med en NTRIP-caster](https://docs.uavmatrix.com/nb/guides/rtk-ntrip-caster/).

Se også: [NTRIP / RTK-innstillinger](https://docs.uavmatrix.com/nb/uavcast-pro/flight-controller/ntrip-rtk/)

Source: https://docs.uavmatrix.com/nb/troubleshooting/rtk-corrections-not-arriving/
