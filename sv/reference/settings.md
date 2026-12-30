# Inställningsreferens

> Alla UAVcast-Pro-inställningar på en sida med exakt etikett, standardvärde och intervall: flygkontroll, NTRIP, markstationer, kamera, inspelning, modem, VPN.

Alla inställningar i UAVcast-Pro:s webbgränssnitt, grupperade per sida, med etiketten exakt som appen visar den och standardvärdet på en ny installation. Ändringar tillämpas direkt om inget annat anges. Funktionssidorna förklarar varje område i detalj. Den här sidan är till för att slå upp värden.

## Flygkontroller → Anslutning

| Inställning | Standard | Värden och anmärkningar |
| --- | --- | --- |
| **Länk aktiverad** | På | Slår av eller på länken till flygkontrollen. |
| **Länktyp** | **USB** | **USB** (flygkontrollens egen USB-port) eller **UART / seriell** (TELEM-port på GPIO-stiften eller en USB-seriell kabel). |
| **Port** | **Automatisk** | Automatisk hittar flygkontrollen och följer den om enhetsnumret ändras. **Egen sökväg…** tar en enhet, till exempel `/dev/ttyAMA0`. |
| **Baudrate** | **Automatisk** | Måste matcha `SERIALx_BAUD` på flygkontrollen. Automatisk provar 57600, 115200, 921600, 1500000, 460800, 230400 och 500000. Används inte för USB. |

Knappar: **Identifiera automatiskt** (söker igenom alla portar och hastigheter och sparar resultatet), **Anslut**, **Starta om länken**, **Stoppa**. Ändringar tillämpas direkt, utan omstart.

## Flygkontroller → NTRIP / RTK

| Inställning | Standard | Värden och anmärkningar |
| --- | --- | --- |
| **Aktivera NTRIP-klient** | Av |  |
| **Casterns värd** | tomt | Värdnamnet för NTRIP-casten. |
| **Port** | `2101` | Vissa TLS-casters använder 2102 eller 443. |
| **Mountpoint** | tomt | Välj med **Bläddra bland mountpoints**. |
| **Använd TLS (HTTPS)** | Av | För casters som kräver TLS. |
| **Användarnamn** / **Lösenord** | tomt | rtk2go.com: e-postadress som användarnamn, inget lösenord. |
| **Skicka GGA uppströms** | På | Krävs av VRS- och casters med närmaste mountpoint. |
| **Sändningsintervall (sekunder)** | `10` |  |
| **Positionskälla** | **Live-position från flygkontrollern** | Eller **Fast manuell position** (**Latitud**, **Longitud**, **Höjd (m)**), som också används som reserv före den första GPS-fixen. |

## Flygkontroller → Injektorer

| Inställning | Standard | Värden och anmärkningar |
| --- | --- | --- |
| **Indatatyp** |  | **HTTP**, **UDP** eller **Seriell**. Kan inte ändras efter skapandet. |
| **MAVLink sysid** | `1` | Samma som flygkontrollen. |
| **MAVLink compid** | `194` | Användarens nyttolast. |
| **Namnprefix** | tomt | Upp till 8 ASCII-tecken, läggs före varje signalnamn. |
| **Hastighetsgräns (Hz per signal)** |  | Högsta antal mätvärden per sekund per signalnamn. |
| **Protokoll** (UDP, Seriell) |  | **Key=Value (radavgränsad)** eller **JSON** (`{name, value}`). |
| **Port** / **Bindningsadress** (UDP) |  | Välj en ledig port, till exempel 14600. `0.0.0.0` = alla gränssnitt, `127.0.0.1` = endast lokalt. |
| **Enhetssökväg** / **Baudrate** (Seriell) |  | Till exempel `/dev/ttyUSB0`. Baudhastigheten måste matcha avsändaren. |

## Markstationer

Ett kort per mål.

| Inställning | Standard för ett nytt mål | Värden och anmärkningar |
| --- | --- | --- |
| **Namn** | tomt | Upp till 50 tecken. |
| **Mål-IP eller värd** | tomt | En IPv4-adress. Krävs innan video eller telemetri kan slås på. |
| **Telemetriport** | `14550` | 1–65535. |
| **Videoport** | `5600` | 1–65535. |
| **Videoport (kamera 2)** | tomt (= Videoport + 1) | Visas bara när **Dubbel ström** är på. |
| **Aktivera slutpunkt** | På | Av stoppar allt till det här målet: telemetri, video och ljud. |
| **Aktivera video** | **Av** |  |
| **Aktivera telemetri** | **Av** |  |
| **Endast läsning** | Av | Markstationen tar emot telemetri men kan inte ändra något på farkosten. Detta gäller från UAVcast-Pro 6.5.3. I tidigare versioner blockerar Endast läsning inte parameterskrivningar. |

## Kamera → Kamerainställningar

| Inställning | Standard | Värden och anmärkningar |
| --- | --- | --- |
| **Aktivera kamera?** | Ja |  |
| **Markera kamera** | Raspberry Pi-kamera | Identifierade CSI- och USB-kameror. |
| **Upplösning** | 640×480 | Bara storlekar som kameran stöder erbjuds. |
| **Markera FPS** | **Auto** | Kameran förhandlar fram värdet. |
| **Bitrate:** | `0` (auto) | 0–10000 kbps. |
| **Återhämtningshastighet för ström** | **Auto** | Intervall för nyckelbilder. Auto = en nyckelbild per sekund. Snabbare nivåer återhämtar sig snabbare efter paketförlust och använder mer bandbredd. |
| **Rotation:** / **Inställningar för spegling** | 0°, ingen spegling | **Horisontell spegling**, **Vertikal spegling**. |
| **Aktivera live-förhandsvisning?** | Ja | Förhandsvisning på den här sidan och i Flygkartan. |
| **Anpassad pipeline** | testpipeline | Åsidosätter målen under Markstationer. Utelämna prefixet `gst-launch-1.0`. |
| **Aktivera kamerabyte via RC-kanal** | Av |  |
| **RC-kanal** | 7 | PWM < 1500 = Kamera 1, PWM > 1500 = Kamera 2. |
| **Matcha kamera 1:s upplösning** | Av | Kamera 2 spelar in i kamera 1:s upplösning. |
| **Dubbel ström** | Av | Strömmar båda kamerorna samtidigt. |
| **Ljud** | Av | Ljud från en mikrofon i förhandsvisningen. |
| **Ljudenhet** | **Auto (kamerans mikrofon om en finns)** | Eller en inspelningsenhet, eller **Testton (ingen mikrofon behövs)**. |
| **Format** (ljud) | **Opus** | Eller [AAC](https://docs.uavmatrix.com/sv/uavcast-pro/camera/audio/#aac), för strömningsservrar och spelare utan stöd för Opus. Kräver v6.6.5 eller nyare. |
| **Bitrate** (ljud) | 64 kbps |  |
| **Skicka ljud till markstationer** | Av | RTP (Opus eller AAC) till varje videomål på Videoport + 2. |

## Kamera → Inspelningar → Inställningar

| Inställning | Standard | Värden och anmärkningar |
| --- | --- | --- |
| **Lagringsplats** | **Intern lagring** | En USB-enhet eller SSD, eller **Eller en annan mapp**. |
| **Håll ledigt** | 2 GB | 0.5–1000 GB. |
| **Ta bort äldsta inspelningar när utrymmet tryter** | På | Av = inspelningen stoppas när disken är full. |
| **Ta bort inspelningar äldre än** | 0 dagar | 0 behåller dem tills utrymmet behövs. |
| **Spela in automatiskt när armerad** | På |  |
| **Spela in kamera 1** / **Spela in kamera 2** | På / På | Kamera 2 bara med dubbel ström. |
| **Fillängd** | 1 min | 1–30 minuter per fil. |
| **Spela in telemetri** | **Medan armerad** | **Alltid när ansluten** eller **Av**. |

## Modem

| Inställning | Standard | Värden och anmärkningar |
| --- | --- | --- |
| **Aktivera mobilmodem?** | Ja |  |
| **Modemtyp** | **Traditionellt (PPP)** | Eller **HiLink**. |
| **Access Point Name (APN, valfritt)** | tomt (**Automatisk**) | Lämna tomt för att identifiera den automatiskt. |
| **Användarnamn (valfritt)** / **Lösenord (valfritt)** | tomt | De flesta operatörer behöver inget av dem. |
| **PIN-kod (valfritt)** | tomt | SIM-kortets PIN-kod, om inte PIN-koden är avstängd. |

## Virtuellt privat nätverk

| Inställning | Standard | Värden och anmärkningar |
| --- | --- | --- |
| **Aktivera VPN** | Nej |  |
| **Tjänster** | **ZeroTier** | **ZeroTier** eller **Tailscale**. |
| **Nätverks-ID** (ZeroTier) | tomt | Från din egen ZeroTier-kontroller. |
| **Autentiseringsnyckel** / **Värdnamn (valfritt)** (Tailscale) | tomt | Eller logga in med **Webbinloggning**, eller fliken **Fleet Manager** efter parkoppling. |

## Dynamisk DNS

| Inställning | Standard | Värden och anmärkningar |
| --- | --- | --- |
| **Aktivera dynamisk DNS?** | Nej |  |
| **DNS-system** | `noip` | `generic` (med **DNS-URL**), `noip`, `dyndns`, `duck`. |
| Användarnamn, **Lösenord**, **Alias** | tomt | Från din DNS-leverantör. |

## Nätverk

| Inställning | Standard | Värden och anmärkningar |
| --- | --- | --- |
| **Nätverksprioritet** | systemets routing | **WiFi-prioritet (inomhusläge)**, **Modemprioritet (utomhusläge)** eller **Auto (systemstandard)**. |

## Flotthantering

| Inställning | Standard | Värden och anmärkningar |
| --- | --- | --- |
| **Enhetsnamn** | tomt | Visas i Fleet Manager. Utan det används värdnamnet. |

## Användare

| Inställning | Värden och anmärkningar |
| --- | --- |
| **Roll** | **Admin - Full åtkomst** eller **Endast läsning - endast visning**. Den första användaren måste vara admin. |

## Applikation

| Inställning | Standard | Värden och anmärkningar |
| --- | --- | --- |
| **Serverport** | `80` | 80 eller högre. **Skicka och starta om servern** tillämpar den; adressen blir `http://<device>:<port>/`. |
| **Språk** | Webbläsarens språk | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 |
| **Mörkt tema** |  |  |
| **Loggning**: logglista / tidsintervall | **Alla loggar** / **Senaste 2 timmarna** | Se [Samla in loggar](https://docs.uavmatrix.com/sv/troubleshooting/collect-logs/). |

**Databas** erbjuder **Säkerhetskopiera databasen**, **Återställ databasen** (en `.db`-fil) och **Nollställ databasen**, som raderar alla inställningar.

Source: https://docs.uavmatrix.com/sv/reference/settings/
