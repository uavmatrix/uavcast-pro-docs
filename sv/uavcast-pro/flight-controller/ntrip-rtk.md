# NTRIP / RTK-korrigeringar

> Strömma RTCM3-korrigeringar från en NTRIP-caster över 4G/LTE till din flygkontroll för RTK Fixed-positionering. Inställningar för caster, mountpoint, VRS och GGA.

UAVcast-Pro har en inbyggd NTRIP-klient. Den ansluter till en NTRIP v1- eller v2-caster över drönarens internetlänk, tar emot RTCM3-korrigeringar och skickar dem till flygkontrollen som MAVLink `GPS_RTCM_DATA`, på samma sätt som ”Inject GPS” i Mission Planner gör, men från drönaren själv. Du behöver ingen markstation eller basstation på plats. Öppna den under **Flygkontroller → NTRIP / RTK**.

## Innan du börjar

- En RTK-kapabel GPS på flygkontrollen: en flerfrekvensmottagare med bärvågsfas, till exempel u-blox F9P, Holybro H-RTK, CUAV C-RTK, Here3+ eller Septentrio Mosaic. En vanlig M8/M10-GPS ignorerar korrigeringarna.
- Ett konto hos en NTRIP-caster: ett nationellt CORS-nätverk, en kommersiell tjänst (Trimble, Hexagon, Topcon och andra) eller [RTK2go](http://rtk2go.com/). Du behöver värdnamn, port, mountpoint och oftast ett användarnamn och lösenord.
- Internet på drönaren och en ansluten flygkontroll.

## Ställ in NTRIP-klienten

1. Gå till **Flygkontroller → NTRIP / RTK**.
2. Under **Caster** anger du **Casterns värd** (till exempel `ntrip.example.com`) och **Port** (`2101` för de flesta casters).
3. Ange **Användarnamn** och **Lösenord** under **Autentisering**. Välj **Testa anslutningen** för att kontrollera dem: *Caster godkände inloggningsuppgifterna.*
4. Välj **Bläddra bland mountpoints**, välj den närmaste i listan och välj **Välj**. Eller skriv den i **Mountpoint**.
5. Om mountpointen är en VRS- eller ”närmaste basstation”-ström (kolumnen **NMEA** säger **Krävs**) behåller du **Skicka GGA uppströms** på.
6. Slå på **Aktivera NTRIP-klient**.

Kortet **Status** byter till **Strömmar korrigeringar** och visar **Totalt mottaget**, **Dataflöde**, **Senaste RTCM-ram** och **Senaste meddelandetyper**. Med fri sikt går **Flygkontrollens RTK-fix** från **3D-fix** till **RTK float** och sedan till **RTK fixed**, vanligtvis inom en eller två minuter.

![Fliken NTRIP / RTK med statuspanelen som visar Inaktiverad och nollräknare, samt kortet GPS-kvalitet](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Flygkontroller → NTRIP / RTK innan en caster är inställd: status Inaktiverad, räknarna på noll och ingen GPS-fix.*

## Inställningsreferens

| Inställning | Standard | Värden | Kommentar |
| --- | --- | --- | --- |
| **Aktivera NTRIP-klient** | Av | På, av |  |
| **Casterns värd** | tomt | värdnamn eller IP-adress | Krävs. |
| **Port** | `2101` | 1–65535 | Vissa TLS-casters använder 2102 eller 443. |
| **Mountpoint** | tomt | casterns mountpoint-namn | Krävs. Använd **Bläddra bland mountpoints** för att läsa casterns källtabell. |
| **Använd TLS (HTTPS)** | Av | På, av | För casters som kräver TLS. De flesta öppna casters använder vanlig TCP. |
| **Användarnamn** / **Lösenord** | tomt |  | Lämna tomt för anonyma casters. RTK2go vill ha en riktig e-postadress som användarnamn och inget lösenord. |
| **Skicka GGA uppströms** | På | På, av | Skickar din position som NMEA `$GPGGA` så att VRS- och närmaste-mountpoint-casters kan räkna ut korrigeringar för din plats. |
| **Sändningsintervall (sekunder)** | `10` | sekunder | Hur ofta GGA skickas. |
| **Positionskälla** | **Live-position från flygkontrollen** | **Live-position från flygkontrollen**, **Fast manuell position** |  |
| **Latitud** / **Longitud** / **Höjd (m)** | `0` |  | Manuell position. Används också som reserv tills flygkontrollen har en GPS-fix. |

## Läs kortet GPS-kvalitet

**GPS-kvalitet** visar den levande fixen från flygkontrollen, plus en mätning som inte bygger på mottagarens egen uppskattning:

- **Fixtyp** och **Satelliter**.
- **Horisontell noggrannhet** och **Vertikal noggrannhet**: mottagarens egen uppskattning.
- **Positionsstabilitet (1σ)**: hur mycket positionen faktiskt rör sig när drönaren står stilla, mätt över ett kort fönster. Den visar **Rör sig** i flygning.
- **Senaste korrigering**: tiden sedan den senaste RTCM-ramen vidarebefordrades. Om den fortsätter att växa har korrigeringarna upphört.

Om du ser **Ingen RTK-status från mottagaren** har flygkontrollen aldrig rapporterat någon RTK-status. Oftast är GPS:en inte RTK-kapabel. Korrigeringarna vidarebefordras ändå.

## Över en mobillänk

Korrigeringarna är små (vanligtvis 1 till 5 kbit/s), så de ryms utan problem bredvid telemetri och video. Efter ett kort internetavbrott ansluter klienten om inom några sekunder. En tyst casteranslutning upptäcks inom 15 sekunder och öppnas på nytt.

[Översikten](https://docs.uavmatrix.com/sv/uavcast-pro/dashboard/) visar klientens status på raden **RTK-korrigeringar**.

## Felsökning

| Symptom | Kontrollera |
| --- | --- |
| Status **Fel**, **Casterns svar** visar `401` | Fel användarnamn eller lösenord, eller så är kontot inte tillåtet på den här mountpointen. |
| **Ansluten**, men inga RTCM-ramar | Mountpointen kräver GGA. Slå på **Skicka GGA uppströms** och se till att flygkontrollen har en 3D-fix, eller ange en manuell position. |
| RTCM kommer in, men fixen står kvar på **3D-fix** | GPS:en är inte RTK-kapabel, eller mountpointens GNSS-system stämmer inte med din mottagare. Kontrollera kolumnen **GNSS** i källtabellen. |
| **RTK float**, aldrig **RTK fixed** | Basen är för långt bort (sikta på under 20 till 30 km), dålig sikt mot himlen eller flervägsutbredning. Prova en närmare mountpoint. |

**NTRIP-tjänstens logg** längst ned på sidan visar varje anslutning, ny anslutning och casterns svar.

Fler kontroller: [RTK-korrigeringar kommer inte fram](https://docs.uavmatrix.com/sv/troubleshooting/rtk-corrections-not-arriving/).

Source: https://docs.uavmatrix.com/sv/uavcast-pro/flight-controller/ntrip-rtk/
