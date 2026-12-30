# Applikationsindstillinger, logfiler og backup

> Skift UAVcast-Pros webport og sprog, download logfiler til support med fejlsøgningstilstand, og lav backup, gendan eller nulstil indstillingsdatabasen fra siden Applikation.

Siden **Applikation** rummer alt om selve UAVcast-Pro: licensen, opdateringer, indstillinger for grænsefladen, download af logfiler og indstillingsdatabasen. Den er kun synlig for administratorer, og det er den eneste side, der virker, før enheden er licenseret. Åbn **Administration → Applikation**.

![Applikationssiden med Licensadministration og Opdater applikation til venstre og kortene Indstillinger, Logning og Database til højre](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application.webp)

*Administration → Applikation.*

| Kort | Beskrevet i |
| --- | --- |
| **Licensadministration** | [Licens og aktivering](https://docs.uavmatrix.com/da/get-started/license-activation/) |
| **Opdater applikation** | [Opdater UAVcast-Pro](https://docs.uavmatrix.com/da/get-started/updating/) |
| **Indstillinger**, **Logning**, **Database** | Denne side |

## Indstillinger

| Indstilling | Standard | Værdier | Noter |
| --- | --- | --- | --- |
| **Tag en rundtur** |  |  | Starter rundturen i grænsefladen forfra. |
| **Mørkt tema** | Til | Til, fra | Gemmes pr. browser. Findes også i temaskifteren i topbaren. |
| **Serverport** | `80` | 1–65535 | Porten til webgrænsefladen. Se nedenfor. |
| **Sprog** | Browserens sprog, ellers engelsk | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 | Også i brugermenuen nederst i sidepanelet. |

### Skift porten til webgrænsefladen

1. Skriv den nye port i **Serverport**.
2. Vælg **Send og genstart serveren**. En dialog viser den **Ny URL**, for eksempel `http://192.168.1.50:8080`.
3. Vent et par sekunder, og åbn den nye URL.

Bogmærker og links til den gamle adresse holder op med at virke. Når porten er ændret, vises advarslen *Serverporten er ændret fra standardporten 80.* Fra UAVcast-Pro 6.5.3 bliver porten bevaret, når du opdaterer. Tidligere versioner nulstiller den til 80.

## Logning

UAVcast-Pro logger hver tjeneste for sig. Download logfilerne, når noget går galt, og send dem til support.

1. Slå **Fejlsøgningstilstand** til for flere detaljer. Gentag problemet.
2. Under **Vælg logfiler, der skal downloades**, lad **Alle logfiler** stå, eller vælg én tjeneste.
3. Under **Vælg tidsinterval** vælger du et vindue, der dækker problemet (fra **Seneste 10 minutter** til **Hele tiden**).
4. Vælg **Download**. Du får en zip-fil.
5. Send den til [support@uavmatrix.com](mailto:support@uavmatrix.com) med en kort beskrivelse af, hvad der skete. Slå **Fejlsøgningstilstand** fra igen bagefter.

Downloaden indeholder en øjebliksfil `diagnostics.txt` med indstillinger, serielle porte og strøm- og USB-hændelser. Den gør supporten hurtigere.

| Logfil | Dækker |
| --- | --- |
| **Mavlink-manager**, **Mavlink-publisher** | Forbindelse til flycontrolleren, routing til jordstationer |
| **Kameraserver**, **Kameradetektor** | Videopipeline, kameradetektion |
| **Modemmanager**, **Modemdetektor** | Modemforbindelse, APN-forsøg |
| **VPN-manager** | ZeroTier og Tailscale |
| **NTRIP-klient** | RTK-korrektioner |
| **DNS-manager** | Opdateringer af Dynamisk DNS |
| **Licensadministration** | Aktivering og licenstjekket hver 4. time |
| **Programopdatering**, **Programinstallation** | Opdateringer og installationer |
| **Backend API-server** | Den interne API |

**Slet alle logfiler** sletter alle logfiler. Det kan ikke fortrydes. Gør det, før du gentager et problem, hvis du vil have en ren logfil. På dronen ligger logfilerne i `/opt/uavcast-pro/logs`.

Alle sider har desuden en konsol med **Handlingslogfiler**, der viser den løbende logfil for sidens tjeneste.

## Database

Alle indstillinger (jordstationer, flycontroller, kamera, modem, VPN, NTRIP, brugere, dashboards, injektorer og licensdata) ligger i én SQLite-database, `/opt/uavcast-pro/uavcast.db`.

| Handling | Hvad den gør |
| --- | --- |
| **Sikkerhedskopiér database** | Downloader databasen som `uavcast_backup.db`. |
| **Gendan database** | Uploader en `.db`-backup og erstatter de aktuelle indstillinger, også brugerne. |
| **Nulstil database** | Nulstiller indstillingerne for jordstationer, flycontroller, kamera, VPN og Dynamisk DNS til standard. Brugere, licens, modem, NTRIP, optageindstillinger, dashboards, injektorer og parringen med Fleet Manager bliver bevaret. Kan ikke fortrydes. |

Brug backups til at gemme en kendt god konfiguration før ændringer, eller til at sætte en anden drone op på samme måde. Genstart efter en gendannelse, så alle tjenester starter med de gendannede indstillinger.

> **Gendannelse på anden hardware**
>
> Licensdataene i databasen er knyttet til den enhed, de kommer fra. Efter du har gendannet en backup på en anden Raspberry Pi eller et andet SD-kort, skal du aktivere licensen på den nye enhed. Gendannelsen henter også brugerne og adgangskoderne fra backuppen.

Source: https://docs.uavmatrix.com/da/uavcast-pro/application-settings/
