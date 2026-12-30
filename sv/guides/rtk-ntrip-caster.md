# RTK-GPS över 4G med en NTRIP-caster

> Strömma RTCM3-korrigeringar från en NTRIP-caster över LTE till flygkontrollen med UAVcast-Pro för RTK fixed, utan basstation på plats.

UAVcast-Pro kan hämta RTCM3-korrigeringar från en NTRIP-caster över drönarens egen internetlänk och skicka dem vidare till flygkontrollen. Du får RTK float- eller RTK fixed-positionering utan att bära med dig en basstation eller en separat radio. Alla standard-NTRIP-casters, v1 eller v2, fungerar.

```text
NTRIP-caster ──RTCM3 över TCP/TLS──► UAVcast-Pro ──MAVLink GPS_RTCM_DATA──► flygkontroll ──► RTK GPS
      ▲                                    │
      └──────── GGA-position (VRS) ────────┘
```

**Du behöver:**

- En RTK-kapabel GPS på flygkontrollen, till exempel en u-blox F9P-modul, Here3+ eller Septentrio Mosaic. Vanliga M8N/M10-navigeringsmoduler kan inte göra RTK.
- UAVcast-Pro med flygkontrollen **Ansluten** och internet på drönaren.
- Ett casterkonto: ett nationellt CORS-nätverk, en kommersiell tjänst (Trimble, Hexagon, Topcon …) eller den kostnadsfria gemenskapscastern rtk2go.com.

## 1. Ange casterns uppgifter

1. Öppna **Flygkontroller → NTRIP / RTK**.
2. Ange **Casterns värd** och **Port** (vanligtvis `2101`).
3. Slå på **Använd TLS (HTTPS)** bara om din leverantör kräver det. Kommersiella casters gör det ofta, publika sällan.
4. Ange **Användarnamn** och **Lösenord**. För rtk2go.com använder du din e-postadress som användarnamn och lämnar lösenordet tomt.
5. Klicka på **Testa anslutningen**. Vänta på **Caster godkände inloggningsuppgifterna.**

## 2. Välj en mountpoint

1. Klicka på **Bläddra bland mountpoints**. UAVcast-Pro hämtar casterns lista.
2. Välj den mountpoint som ligger närmast där du flyger. Listan visar **Format**, **GNSS**, **Land**, **Plats** och om den kräver en position (**NMEA**: **Krävs**).
3. Klicka på **Välj**. Namnet hamnar i **Mountpoint**.

![Casterkortet med Aktivera NTRIP-klient, casterns värd, porten 2101, mountpointfältet, knappen Bläddra bland mountpoints och Använd TLS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip-caster.webp)

*Casterkortet. Bläddra bland mountpoints, bredvid fältet Mountpoint, öppnar listan över mountpoints.*

## 3. Skicka din position (VRS och casters med närmaste mountpoint)

VRS och casters med närmaste mountpoint bygger korrigeringar för just din plats, så de behöver din position som en NMEA GGA-sats.

1. Lämna **Skicka GGA uppströms** på (standard) med **Sändningsintervall (sekunder)** på 10.
2. Behåll **Positionskälla** på **Live-position från flygkontrollern**.
3. Ange **Latitud**, **Longitud** och **Höjd (m)** under den manuella positionen också. UAVcast-Pro använder den tills flygkontrollen har en GPS-fix.

För en enda fast basstation gör GGA ingen skada, men du kan stänga av den.

## 4. Starta strömmen

Slå på **Aktivera NTRIP-klient**. Inom några sekunder ska statuspanelen visa:

1. **Status**: **Strömmar korrigeringar**, med **Casterns svar** som `ICY 200 OK`.
2. **Vidarebefordrade RTCM-meddelanden** som stiger och **Senaste RTCM-ram** på *just nu*.
3. **Senaste meddelandetyper** med dina konstellationer, till exempel 1005, 1077, 1087 och 1097.
4. RTK-fixmärket går från **3D-fix** till **RTK float** och sedan till **RTK fixed** under fri sikt.

![Fliken NTRIP / RTK med statuspanelen som visar Inaktiverad och nollräknare, och GPS-kvalitetskortet som visar Ingen fix](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Statuspanelen och GPS-kvalitetskortet, här visade innan en caster är inställd (Inaktiverad, ingen GPS-fix). När korrigeringarna flödar är det här fälten att titta på.*

Kortet **GPS-kvalitet** lägger till mottagarens rapporterade noggrannhet och en uppmätt **Positionsstabilitet (1σ)** som inte förlitar sig på mottagarens egen skattning. Översikten visar tillståndet under **RTK-korrigeringar** och fixtypen under **GPS**.

## Förinställningar

```text
Casterns värd   rtk2go.com
Port            2101
TLS             av
Användarnamn    you@example.com
Lösenord        (tomt)
Mountpoint      närmaste från Bläddra bland mountpoints
```

```text
Casterns värd   leverantörens värdnamn
Port            2101 (ibland 2102 eller 443)
TLS             enligt leverantören
Användarnamn    leverantörens konto
Lösenord        leverantörens lösenord
Mountpoint      leverantörens VRS-mountpoint
GGA uppströms   på, 10 s, live-position från flygkontrollen
```

## Bra att veta

- Korrigeringarna går över samma MAVLink-länk som telemetrin, så länken till flygkontrollen måste vara uppe.
- Efter ett kort internetavbrott återupptas korrigeringarna inom några sekunder. Om casten tystnar ansluter UAVcast-Pro på egen hand igen.
- Noggrannheten minskar med avståndet till basstationen. Välj närmaste mountpoint, eller använd en VRS-tjänst.

## Felsökning

Fastnat på **Ansluter**, ett `401`-svar, inga RTCM-data eller ingen RTK-fix: [RTK-korrigeringarna kommer inte fram](https://docs.uavmatrix.com/sv/troubleshooting/rtk-corrections-not-arriving/). Alla inställningar på den här sidan beskrivs i [NTRIP / RTK](https://docs.uavmatrix.com/sv/uavcast-pro/flight-controller/ntrip-rtk/).

Source: https://docs.uavmatrix.com/sv/guides/rtk-ntrip-caster/
