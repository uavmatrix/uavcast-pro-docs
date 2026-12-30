# Indstillinger

> Alle UAVcast-Pro-indstillinger på én side med præcis label, standard og interval: flycontroller, NTRIP, jordstationer, kamera, optagelse, modem og VPN.

Alle indstillinger i UAVcast-Pro's webgrænseflade, grupperet efter side, med labelen præcis som appen viser den, og standarden på en ny installation. Sider, hvor indstillinger ændres live, anvender dem med det samme, medmindre andet er angivet. Funktionssiderne forklarer hvert område i dybden; denne side er til opslag.

## Flycontroller → Forbindelse

| Indstilling | Standard | Værdier og noter |
| --- | --- | --- |
| **Link aktiveret** | Til | Slår flycontrollerforbindelsen til eller fra. |
| **Linktype** | **USB** | **USB** (flycontrollerens egen USB-port) eller **UART / Serial** (TELEM-porten på GPIO-benene eller et USB-seriel-kabel). |
| **Port** | **Automatisk** | Automatisk finder flycontrolleren og følger den, hvis enhedsnummeret ændrer sig. **Brugerdefineret sti…** tager en enhed som `/dev/ttyAMA0`. |
| **Baudrate** | **Automatisk** | Skal matche `SERIALx_BAUD` på flycontrolleren. Automatisk prøver 57600, 115200, 921600, 1500000, 460800, 230400 og 500000. Bruges ikke til USB. |

Knapper: **Find automatisk** (scanner alle porte og hastigheder og gemmer resultatet), **Forbind**, **Genstart link** og **Stop**. Ændringer træder i kraft med det samme, uden genstart.

## Flycontroller → NTRIP / RTK

| Indstilling | Standard | Værdier og noter |
| --- | --- | --- |
| **Aktivér NTRIP-klient** | Fra |  |
| **Caster-vært** | tom | Værtsnavnet på NTRIP-casteren. |
| **Port** | `2101` | Nogle TLS-casters bruger 2102 eller 443. |
| **Mountpoint** | tom | Vælg med **Gennemse mountpoints**. |
| **Brug TLS (HTTPS)** | Fra | Til casters, der kræver TLS. |
| **Brugernavn** / **Adgangskode** | tom | rtk2go.com: e-mailadressen som brugernavn, ingen adgangskode. |
| **Send GGA upstream** | Til | Kræves af VRS- og nærmeste-mountpoint-casters. |
| **Sendeinterval (sekunder)** | `10` |  |
| **Positionskilde** | **Live-position fra flycontrolleren** | Eller **Fast manuel position** (**Breddegrad**, **Længdegrad**, **Højde (m)**), som også bruges som reserve, før det første GPS-fix. |

## Flycontroller → Injektorer

| Indstilling | Standard | Værdier og noter |
| --- | --- | --- |
| **Inputtype** |  | **HTTP**, **UDP** eller **Seriel**. Kan ikke ændres, når den er oprettet. |
| **MAVLink sysid** | `1` | Samme som flycontrolleren. |
| **MAVLink compid** | `194` | Brugernyttelast. |
| **Navnepræfiks** | tom | Op til 8 ASCII-tegn, som sættes foran hvert signalnavn. |
| **Hastighedsgrænse (Hz pr. signal)** |  | Højeste antal prøver pr. sekund pr. signalnavn. |
| **Protokol** (UDP, Seriel) |  | **Key=Value (linjeopdelt)** eller **JSON** (`{name, value}`). |
| **Port** / **Bindeadresse** (UDP) |  | Vælg en ubrugt port, for eksempel 14600. `0.0.0.0` = alle grænseflader, `127.0.0.1` = kun lokalt. |
| **Enhedssti** / **Baudrate** (Seriel) |  | For eksempel `/dev/ttyUSB0`; baudraten skal matche afsenderen. |

## Jordstationer

Ét kort pr. destination.

| Indstilling | Standard på en ny destination | Værdier og noter |
| --- | --- | --- |
| **Navn** | tom | Op til 50 tegn. |
| **Destinations-IP eller vært** | tom | En IPv4-adresse. Skal være angivet, før video eller telemetri kan slås til. |
| **Telemetriport** | `14550` | 1–65535. |
| **Videoport** | `5600` | 1–65535. |
| **Videoport (kamera 2)** | tom (= Videoport + 1) | Vises kun, når **Dobbelt stream** er til. |
| **Aktivér endpoint** | Til | Fra stopper alt til denne destination: telemetri, video og lyd. |
| **Aktivér video** | **Fra** |  |
| **Aktivér telemetri** | **Fra** |  |
| **Kun visning** | Fra | Jordstationen modtager telemetri, men kan ikke ændre noget på køretøjet. Dette gælder fra UAVcast-Pro 6.5.3; i tidligere versioner blokerer Kun visning ikke skrivning af parametre. |

## Kamera → Kameraindstillinger

| Indstilling | Standard | Værdier og noter |
| --- | --- | --- |
| **Aktivér kamera?** | Ja |  |
| **Vælg kamera** | Raspberry Pi-kamera | Fundne CSI- og USB-kameraer. |
| **Opløsning** | 640×480 | Kun de størrelser, kameraet understøtter, tilbydes. |
| **Vælg FPS** | **Auto** | Kameraet forhandler. |
| **Bitrate:** | `0` (auto) | 0–10000 kbps. |
| **Stream-genopretningshastighed** | **Auto** | Nøglebilledeinterval. Auto = ét nøglebillede pr. sekund. Hurtigere niveauer genopretter hurtigere efter pakketab, men bruger mere båndbredde. |
| **Rotation:** / **Spejlindstillinger** | 0°, ingen spejling | **Vandret spejling**, **Lodret spejling**. |
| **Aktivér live-forhåndsvisning?** | Ja | Forhåndsvisning på denne side og i Flykortet. |
| **Brugerdefineret pipeline** | testpipeline | Overskriver destinationerne under Jordstationer. Udelad præfikset `gst-launch-1.0`. |
| **Aktivér kameraskift via RC-kanal** | Fra |  |
| **RC-kanal** | 7 | PWM < 1500 = kamera 1, PWM > 1500 = kamera 2. |
| **Match Kamera 1's opløsning** | Fra | Kamera 2 optager i kamera 1's opløsning. |
| **Dobbelt stream** | Fra | Streamer begge kameraer samtidig. |
| **Lyd** | Fra | Lyd fra en mikrofon i forhåndsvisningen. |
| **Lydenhed** | **Auto (kameramikrofon, hvis til stede)** | Eller en optagelsesenhed, eller **Testtone (ingen mikrofon nødvendig)**. |
| **Format** (lyd) | **Opus** | Eller [AAC](https://docs.uavmatrix.com/da/uavcast-pro/camera/audio/#aac), til streamingservere og afspillere uden Opus-understøttelse. Kræver v6.6.5 eller nyere. |
| **Bitrate** (lyd) | 64 kbps |  |
| **Send lyd til jordstationer** | Fra | RTP (Opus eller AAC) til hver videodestination på Videoport + 2. |

## Kamera → Optagelser → Indstillinger

| Indstilling | Standard | Værdier og noter |
| --- | --- | --- |
| **Lagerplacering** | **Intern lagring** | Et USB-drev eller en SSD, eller **Eller en anden mappe**. |
| **Hold ledigt** | 2 GB | 0,5–1000 GB. |
| **Slet ældste optagelser, når pladsen bliver lille** | Til | Fra = optagelsen stopper, når disken er fuld. |
| **Slet optagelser ældre end** | 0 dage | 0 beholder dem, indtil pladsen er nødvendig. |
| **Optag automatisk, når armeret** | Til |  |
| **Optag kamera 1** / **Optag kamera 2** | Til / Til | Kamera 2 kun med dobbelt stream. |
| **Fillængde** | 1 min | 1–30 minutter pr. fil. |
| **Optag telemetri** | **Mens armeret** | **Altid, mens der er forbindelse** eller **Fra**. |

## Modem

| Indstilling | Standard | Værdier og noter |
| --- | --- | --- |
| **Aktivér mobilmodem?** | Ja |  |
| **Modemtype** | **Traditionel (PPP)** | Eller **HiLink**. |
| **Access Point Name (valgfrit)** | tom (**Automatisk**) | Lad feltet stå tomt for at finde APN'en automatisk. |
| **Brugernavn (valgfrit)** / **Adgangskode (valgfrit)** | tom | De fleste teleselskaber kræver ingen af dem. |
| **PIN-kode (valgfrit)** | tom | SIM-PIN, medmindre PIN er slået fra. |

## Virtuelt privat netværk (VPN)

| Indstilling | Standard | Værdier og noter |
| --- | --- | --- |
| **Aktivér VPN** | Nej |  |
| **Tjenester** | **ZeroTier** | **ZeroTier** eller **Tailscale**. |
| **Netværks-ID** (ZeroTier) | tom | Fra din egen ZeroTier-controller. |
| **Auth-nøgle** / **Værtsnavn (valgfrit)** (Tailscale) | tom | Eller log ind med **Weblogin**, eller fanen **Fleet Manager** efter parring. |

## Dynamisk DNS

| Indstilling | Standard | Værdier og noter |
| --- | --- | --- |
| **Aktivér dynamisk DNS?** | Nej |  |
| **DNS-system** | `noip` | `generic` (med **DNS-URL**), `noip`, `dyndns`, `duck`. |
| Brugernavn, **Adgangskode**, **Alias** | tom | Fra din DNS-udbyder. |

## Netværk

| Indstilling | Standard | Værdier og noter |
| --- | --- | --- |
| **Netværksprioritet** | systemroutning | **WiFi-prioritet (indendørstilstand)**, **Modemprioritet (udendørstilstand)** eller **Auto (systemstandard)**. |

## Flådestyring

| Indstilling | Standard | Værdier og noter |
| --- | --- | --- |
| **Enhedsnavn** | tom | Vises i Fleet Manager. Uden det bruges værtsnavnet. |

## Brugere

| Indstilling | Værdier og noter |
| --- | --- |
| **Rolle** | **Administrator - Fuld adgang** eller **Kun visning - Kan kun se**. Den første bruger skal være administrator. |

## Applikation

| Indstilling | Standard | Værdier og noter |
| --- | --- | --- |
| **Serverport** | `80` | 80 eller højere. **Send og genstart serveren** anvender den; adressen bliver `http://<device>:<port>/`. |
| **Sprog** | Browserens sprog | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 |
| **Mørkt tema** |  |  |
| **Logning**: logliste / tidsinterval | **Alle logfiler** / **Seneste 2 timer** | Se [Indsaml logfiler](https://docs.uavmatrix.com/da/troubleshooting/collect-logs/). |

**Database** tilbyder **Sikkerhedskopiér database**, **Gendan database** (en `.db`-fil) og **Nulstil database**, som sletter alle indstillinger.

Source: https://docs.uavmatrix.com/da/reference/settings/
