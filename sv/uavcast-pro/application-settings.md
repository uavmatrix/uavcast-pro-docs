# Applikationsinställningar, loggar och säkerhetskopior

> Ändra webbporten och språket för UAVcast-Pro, ladda ner loggar för support med felsökningsläget och säkerhetskopiera, återställ eller nollställ inställningsdatabasen från sidan Applikation.

Sidan **Applikation** innehåller allt om UAVcast-Pro självt: licensen, uppdateringar, gränssnittsinställningar, loggnedladdningar och inställningsdatabasen. Den syns bara för administratörer, och det är den enda sidan som fungerar innan enheten är licensierad. Öppna **Hantering → Applikation**.

![Sidan Applikation med Licenshantering och Uppdatera applikation till vänster, och korten Inställningar, Loggning och Databas till höger](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application.webp)

*Hantering → Applikation.*

| Kort | Beskrivs i |
| --- | --- |
| **Licenshantering** | [Licensiering och aktivering](https://docs.uavmatrix.com/sv/get-started/license-activation/) |
| **Uppdatera applikation** | [Uppdatera UAVcast-Pro](https://docs.uavmatrix.com/sv/get-started/updating/) |
| **Inställningar**, **Loggning**, **Databas** | Den här sidan |

## Inställningar

| Inställning | Standard | Värden | Kommentar |
| --- | --- | --- | --- |
| **Ta en rundtur** |  |  | Startar om den guidade rundturen i gränssnittet. |
| **Mörkt tema** | På | På, av | Sparas per webbläsare. Finns också i temaväxlaren i den översta raden. |
| **Serverport** | `80` | 1–65535 | Port för webbgränssnittet. Se nedan. |
| **Språk** | Webbläsarens språk, annars engelska | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 | Finns också i användarmenyn längst ned i sidofältet. |

### Ändra webbgränssnittets port

1. Ange den nya porten i **Serverport**.
2. Välj **Skicka och starta om servern**. En dialogruta visar **Ny URL**, till exempel `http://192.168.1.50:8080`.
3. Vänta några sekunder och öppna den nya URL:en.

Bokmärken och länkar till den gamla adressen slutar fungera. En ändrad port visar varningen *Serverporten har ändrats från standardporten 80.* Från UAVcast-Pro 6.5.3 behålls porten när du uppdaterar. Tidigare versioner återställde den till 80.

## Loggning

UAVcast-Pro loggar varje tjänst för sig. Ladda ner loggarna när något går fel och skicka dem till supporten.

1. Slå på **Felsökningsläge** för mer detaljer. Återskapa problemet.
2. Under **Välj loggar att ladda ner** behåller du **Alla loggar** eller väljer en enskild tjänst.
3. Under **Välj tidsintervall** väljer du ett intervall som täcker problemet (från **Senaste 10 minuterna** till **Hela tiden**).
4. Välj **Ladda ner**. Du får en zip-fil.
5. Skicka den till [support@uavmatrix.com](mailto:support@uavmatrix.com) tillsammans med en kort beskrivning av vad som hände. Slå av **Felsökningsläge** igen efteråt.

Nedladdningen innehåller en ögonblicksbild i `diagnostics.txt` (inställningar, seriella portar samt ström- och USB-händelser) som snabbar upp supporten.

| Logg | Omfattar |
| --- | --- |
| **Mavlink-hanterare**, **Mavlink-publicerare** | Anslutningen till flygkontrollen, vidarebefordran till markstationer |
| **Kameraserver**, **Kameradetektor** | Videopipeline, kameradetektering |
| **Modemhanterare**, **Modemdetektor** | Modemanslutningen, APN-försök |
| **VPN-hanterare** | ZeroTier och Tailscale |
| **NTRIP-klient** | RTK-korrigeringar |
| **DNS-hanterare** | Uppdateringar av dynamisk DNS |
| **Licenshantering** | Aktivering och licenskontrollen var fjärde timme |
| **Applikationsuppdaterare**, **Applikationsinstallerare** | Uppdateringar och installationer |
| **Backend-API-server** | Det interna API:et |

**Rensa alla loggar** tar bort alla loggfiler. Det går inte att ångra. Gör det innan du återskapar ett problem om du vill ha en ren logg. På drönaren ligger loggarna i `/opt/uavcast-pro/logs`.

Varje sida har dessutom en konsol, **Åtgärdsloggar**, som visar liveloggen för sidans tjänst.

## Databas

Alla inställningar (markstationer, flygkontroll, kamera, modem, VPN, NTRIP, användare, paneler, injektorer och licensdata) finns i en och samma SQLite-databas, `/opt/uavcast-pro/uavcast.db`.

| Åtgärd | Vad den gör |
| --- | --- |
| **Säkerhetskopiera databasen** | Laddar ner databasen som `uavcast_backup.db`. |
| **Återställ databasen** | Laddar upp en `.db`-säkerhetskopia och ersätter de nuvarande inställningarna, användarna inkluderade. |
| **Nollställ databasen** | Återställer markstationer, flygkontroll, kamera, VPN och dynamisk DNS till standardvärdena. Användare, licens, modem, NTRIP, inspelningsinställningar, paneler, injektorer och parkopplingen med Fleet Manager behålls. Går inte att ångra. |

Använd säkerhetskopior för att spara en känd fungerande konfiguration innan du ändrar något, eller för att sätta upp en andra drönare på samma sätt. Starta om efter en återställning så att varje tjänst startar med de återställda inställningarna.

> **Återställning på annan hårdvara**
>
> Licensdatan i databasen är kopplad till enheten den kom från. Efter att du har återställt en säkerhetskopia på en annan Pi eller ett annat SD-kort aktiverar du licensen på den nya enheten. Återställningen tar också med användarna och lösenorden från säkerhetskopian.

Source: https://docs.uavmatrix.com/sv/uavcast-pro/application-settings/
