# RTK-korrigeringar kommer inte fram

> NTRIP fastnar på Ansluter, ingen RTCM vidarebefordras eller ingen RTK fixed? Kontrollera casterns värd, port, mountpoint, inloggning, GGA uppströms och GPS-mottagaren.

Under **Flygkontroller → NTRIP / RTK** når statusen inte **Strömmar korrigeringar**, **Vidarebefordrade RTCM-meddelanden** står kvar på noll, eller så flödar korrigeringarna men flygkontrollen kommer aldrig förbi **3D-fix** eller **RTK float**.

Kedjan har fyra länkar: internet → caster → UAVcast-Pro → flygkontroll → GPS-mottagare. Hitta den första som brister.

![Fliken NTRIP / RTK med statuspanelen, räknarna och raden för casterns svar, och kortet GPS-kvalitet](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Flygkontroller → NTRIP / RTK på en enhet utan konfigurerad caster: status Inaktiverad, räknarna på noll och Casterns svar tomt. Friskt läge är Strömmar korrigeringar, ett caster-svar med 200 och räknare som stiger.*

| Vad du ser | Trolig orsak | Börja vid |
| --- | --- | --- |
| Status Ansluter eller Fel, inget svar från caster | Fel värd eller port, TLS stämmer inte, eller inget internet | [Kontroll 1](https://docs.uavmatrix.com/sv/troubleshooting/rtk-corrections-not-arriving/#check-1) |
| Casterns svar 401 Unauthorized | Fel användarnamn, lösenord eller mountpoint | [Kontroll 2](https://docs.uavmatrix.com/sv/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Loggen säger caster returned sourcetable | Mountpointnamnet är fel | [Kontroll 2](https://docs.uavmatrix.com/sv/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Ansluten, men ingen RTCM-data och den ansluter om sig några gånger per minut | Casten behöver en GGA-position först | [Kontroll 3](https://docs.uavmatrix.com/sv/troubleshooting/rtk-corrections-not-arriving/#check-3) |
| RTCM vidarebefordras, fixen stannar på 3D-fix | Länken till flygkontrollen är nere, eller mottagaren klarar inte RTK | [Kontroll 4](https://docs.uavmatrix.com/sv/troubleshooting/rtk-corrections-not-arriving/#check-4) |
| RTK float, aldrig RTK fixed | Fri sikt mot himlen, avstånd till basen, eller tid | [Kontroll 5](https://docs.uavmatrix.com/sv/troubleshooting/rtk-corrections-not-arriving/#check-5) |

## Nå caster

1. Kontrollera **Casterns värd** och **Port**. De flesta publika castrar använder vanlig TCP på port `2101`.
2. **Använd TLS (HTTPS)** måste stämma med casterns. Kommersiella castrar (Trimble, Hexagon, Topcon och andra) kräver ofta TLS, oftast fortfarande på port 2101, ibland 2102 eller 443. Publika castrar använder normalt inte TLS.
3. Kontrollera att drönaren har internet. **Översikt → Mobilnät** ska vara anslutet. Om inte, se [Modem anslutet, inget internet](https://docs.uavmatrix.com/sv/troubleshooting/modem-no-internet/).
4. En del mobilabonnemang blockerar ovanliga utgående portar. Om casten erbjuder port 443, prova den.

## Inloggning och mountpoint

1. Tryck på **Testa anslutningen**. **Caster godkände inloggningsuppgifterna.** betyder att användarnamn och lösenord stämmer.
2. För rtk2go.com använder du en riktig e-postadress som **Användarnamn** och lämnar **Lösenord** tomt.
3. Tryck på **Bläddra bland mountpoints** och välj en mountpoint i listan i stället för att skriva namnet. Välj helst en nära där du flyger.

Svarar casten med sin sourcetable i stället för data säger NTRIP-loggen *caster returned sourcetable — check mountpoint*. Mountpointnamnet är fel eller finns inte längre.

## Skicka GGA uppströms

VRS- och närmaste-mountpoint-castrar skickar bara korrigeringar när de vet var du är. Kolumnen **NMEA** i mountpoint-bläddraren säger **Krävs** för de mountpointerna.

1. Slå på **Skicka GGA uppströms** (på som standard). **Sändningsintervall (sekunder)** är 10 som standard.
2. **Positionskälla**: **Live-position från flygkontrollern** är rätt under flygning. Tills flygkontrollen rapporterar en GPS-fix använder UAVcast-Pro **Fast manuell position**, så ange en latitud och longitud nära dig för bänktester.
3. Kontrollera att **Senast skickade GGA** uppdateras.

UAVcast-Pro ansluter om sig självt när casten tystnar, och loggen visar *no data from caster for …s — reconnecting*. Efter ett kort internetavbrott återupptas korrigeringarna inom några sekunder.

## Från UAVcast-Pro till mottagaren

Korrigeringarna når GPS:en via länken till flygkontrollen, som MAVLink `GPS_RTCM_DATA`.

1. Flygkontrollen måste vara **Ansluten** under **Flygkontroller → Anslutning**. Om inte, se [Ingen MAVLink-heartbeat](https://docs.uavmatrix.com/sv/troubleshooting/no-mavlink-heartbeat/).
2. Titta på kortet **GPS-kvalitet**. **Ingen RTK-status från mottagaren** betyder att flygkontrollen aldrig har rapporterat RTK-status. Den anslutna GPS:en är oftast inte RTK-kapabel: RTK kräver en bärvågsfas-RTK-mottagare, till exempel u-blox F9P, Here3+ eller Septentrio Mosaic. En vanlig navigationsmodul M8N eller M10 klarar inte RTK.
3. **Senaste meddelandetyper** bör innehålla de konstellationer din mottagare använder (till exempel 1077 GPS, 1087 GLONASS, 1097 Galileo, 1127 BeiDou) och ett meddelande med basens position (1005 eller 1006).

## RTK float, men aldrig RTK fixed

- Ge antennen fri sikt mot himlen. Träd, byggnader och drönarens egen elektronik ger flervägsutbredning och brus.
- Vänta. En kallstart kan ta en eller två minuter även under bra förhållanden.
- Välj en närmare bas. Noggrannheten och chansen till en fix minskar med avståndet till basstationen.
- **Senaste korrigering** under **GPS-kvalitet** ska ligga kvar på några sekunder. Om den växer förloras korrigeringar på länken.

## Fungerar det fortfarande inte?

[Ladda ner loggarna](https://docs.uavmatrix.com/sv/troubleshooting/collect-logs/) med **NTRIP-klient** valt och skicka dem, tillsammans med din caster-leverantör och GPS-modell, till **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Hela installationen finns i [Ställ in RTK med en NTRIP-caster](https://docs.uavmatrix.com/sv/guides/rtk-ntrip-caster/).

Relaterat: [Inställningar för NTRIP / RTK](https://docs.uavmatrix.com/sv/uavcast-pro/flight-controller/ntrip-rtk/)

Source: https://docs.uavmatrix.com/sv/troubleshooting/rtk-corrections-not-arriving/
