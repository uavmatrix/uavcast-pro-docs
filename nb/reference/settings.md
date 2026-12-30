# Innstillingsreferanse

> Alle UAVcast-Pro-innstillinger på én side med eksakt etikett, standardverdi og område: flykontroller, NTRIP, bakkestasjoner, kamera, opptak, modem og VPN.

Alle innstillingene i UAVcast-Pro-nettgrensesnittet, gruppert etter side, med etiketten slik appen viser den, og standardverdien på en ny installasjon. Sider som endrer innstillinger, bruker dem med en gang, med mindre annet er nevnt. Funksjonssidene forklarer hvert område grundig. Denne siden er til oppslag.

## Flykontroller → Tilkobling

| Innstilling | Standard | Verdier og merknader |
| --- | --- | --- |
| **Forbindelse aktivert** | På | Slår flykontrollerforbindelsen av eller på. |
| **Forbindelsestype** | **USB** | **USB** (flykontrollerens egen USB-port) eller **UART / Seriell** (TELEM-port på GPIO-pinnene, eller en USB-seriell-kabel). |
| **Port** | **Automatisk** | Automatisk finner flykontrolleren og følger den hvis enhetsnummeret endres. **Egendefinert bane…** tar en enhet som `/dev/ttyAMA0`. |
| **Baud-hastighet** | **Automatisk** | Må samsvare med `SERIALx_BAUD` på flykontrolleren. Automatisk prøver 57600, 115200, 921600, 1500000, 460800, 230400 og 500000. Brukes ikke for USB. |

Knapper: **Finn automatisk** (skanner alle porter og hastigheter og lagrer resultatet), **Koble til**, **Start forbindelsen på nytt** og **Stopp**. Endringer trer i kraft med en gang, uten omstart.

## Flykontroller → NTRIP / RTK

| Innstilling | Standard | Verdier og merknader |
| --- | --- | --- |
| **Aktiver NTRIP-klient** | Av |  |
| **Caster-vert** | tom | Vertsnavnet til NTRIP-casteren. |
| **Port** | `2101` | Noen TLS-casters bruker 2102 eller 443. |
| **Mountpoint** | tom | Velg med **Bla gjennom mountpoints**. |
| **Bruk TLS (HTTPS)** | Av | For casters som krever TLS. |
| **Brukernavn** / **Passord** | tom | rtk2go.com: e-postadressen din som brukernavn, uten passord. |
| **Send GGA oppstrøms** | På | Trengs av VRS-casters og casters med nærmeste mountpoint. |
| **Sendeintervall (sekunder)** | `10` |  |
| **Posisjonskilde** | **Live posisjon fra flykontrolleren** | Eller **Fast manuell posisjon** (**Breddegrad**, **Lengdegrad**, **Høyde (m)**), som også brukes som reserve før første GPS-fiks. |

## Flykontroller → Injektorer

| Innstilling | Standard | Verdier og merknader |
| --- | --- | --- |
| **Inndatatype** |  | **HTTP**, **UDP** eller **Seriell**. Kan ikke endres etter opprettelse. |
| **MAVLink sysid** | `1` | Samme som flykontrolleren. |
| **MAVLink compid** | `194` | Brukernyttelast. |
| **Navneprefiks** | tom | Opptil 8 ASCII-tegn, satt foran hvert signalnavn. |
| **Hastighetsgrense (Hz per signal)** |  | Maks antall målinger per sekund per signalnavn. |
| **Protokoll** (UDP, Seriell) |  | **Key=Value (linjeavgrenset)** eller **JSON** (`{name, value}`). |
| **Port** / **Bindingsadresse** (UDP) |  | Velg en ledig port, for eksempel 14600. `0.0.0.0` = alle grensesnitt, `127.0.0.1` = bare lokalt. |
| **Enhetssti** / **Baud-hastighet** (Seriell) |  | For eksempel `/dev/ttyUSB0`. Baudraten må samsvare med avsenderen. |

## Bakkestasjoner

Ett kort per mål.

| Innstilling | Standard på et nytt mål | Verdier og merknader |
| --- | --- | --- |
| **Navn** | tom | Opptil 50 tegn. |
| **Mål-IP eller vert** | tom | En IPv4-adresse. Må være satt før video eller telemetri kan slås på. |
| **Telemetriport** | `14550` | 1–65535. |
| **Videoport** | `5600` | 1–65535. |
| **Videoport (Kamera 2)** | tom (= Videoport + 1) | Vises bare når **Dobbel strøm** er på. |
| **Aktiver endepunkt** | På | Av stopper alt til dette målet: telemetri, video og lyd. |
| **Aktiver video** | **Av** |  |
| **Aktiver telemetri** | **Av** |  |
| **Kun lesing** | Av | Bakkestasjonen får telemetri, men kan ikke endre noe på kjøretøyet. Dette gjelder fra UAVcast-Pro 6.5.3. I eldre versjoner blokkerer ikke Kun lesing skriving av parametere. |

## Kamera → Kamerainnstillinger

| Innstilling | Standard | Verdier og merknader |
| --- | --- | --- |
| **Aktiver kamera?** | Ja |  |
| **Velg kamera** | Raspberry Pi-kamera | Oppdagede CSI- og USB-kameraer. |
| **Oppløsning** | 640×480 | Bare størrelser kameraet støtter, tilbys. |
| **Velg FPS** | **Auto** | Kameraet forhandler fram verdien. |
| **Bitrate:** | `0` (auto) | 0–10000 kbps. |
| **Gjenopprettingshastighet for strømmen** | **Auto** | Intervall mellom nøkkelbilder. Auto = ett nøkkelbilde per sekund. Raskere nivåer gjenoppretter raskere etter pakketap, men bruker mer båndbredde. |
| **Rotasjon:** / **Speilinnstillinger** | 0°, ingen speiling | **Horisontal speiling**, **Vertikal speiling**. |
| **Aktiver direkte forhåndsvisning?** | Ja | Forhåndsvisning på denne siden og i Flykart. |
| **Egendefinert pipeline** | testpipeline | Overstyrer bakkestasjonsmålene. Utelat prefikset `gst-launch-1.0`. |
| **Aktiver kamerabytte med RC-kanal** | Av |  |
| **RC-kanal** | 7 | PWM < 1500 = Kamera 1, PWM > 1500 = Kamera 2. |
| **Samsvar med Kamera 1-oppløsning** | Av | Kamera 2 fanger med samme oppløsning som kamera 1. |
| **Dobbel strøm** | Av | Strømmer begge kameraene samtidig. |
| **Lyd** | Av | Lyd fra en mikrofon i forhåndsvisningen. |
| **Lydenhet** | **Auto (kameraets mikrofon hvis den finnes)** | Eller en opptaksenhet, eller **Testtone (ingen mikrofon nødvendig)**. |
| **Format** (lyd) | **Opus** | Eller [AAC](https://docs.uavmatrix.com/nb/uavcast-pro/camera/audio/#aac), for strømmeservere og avspillere som ikke støtter Opus. Krever v6.6.5 eller nyere. |
| **Bitrate** (lyd) | 64 kbps |  |
| **Send lyd til bakkestasjoner** | Av | RTP (Opus eller AAC) til hvert videomål på Videoport + 2. |

## Kamera → Opptak → Innstillinger

| Innstilling | Standard | Verdier og merknader |
| --- | --- | --- |
| **Lagringssted** | **Intern lagring** | En USB-disk eller SSD, eller **Eller en annen mappe**. |
| **Hold ledig** | 2 GB | 0,5–1000 GB. |
| **Slett eldste opptak når plassen er lav** | På | Av = opptaket stopper når disken er full. |
| **Slett opptak eldre enn** | 0 dager | 0 beholder dem til plassen trengs. |
| **Ta opp automatisk når armert** | På |  |
| **Ta opp kamera 1** / **Ta opp kamera 2** | På / På | Kamera 2 bare med dobbel strøm. |
| **Fillengde** | 1 min | 1–30 minutter per fil. |
| **Ta opp telemetri** | **Når armert** | **Alltid når tilkoblet** eller **Av**. |

## Modem

| Innstilling | Standard | Verdier og merknader |
| --- | --- | --- |
| **Aktiver mobilmodem?** | Ja |  |
| **Modemtype** | **Tradisjonell (PPP)** | Eller **HiLink**. |
| **Access Point Name (valgfritt)** | tom (**Automatisk**) | La stå tomt for å finne den automatisk. |
| **Brukernavn (valgfritt)** / **Passord (valgfritt)** | tom | De fleste operatører krever ingen av dem. |
| **PIN-kode (valgfritt)** | tom | SIM-PIN, med mindre PIN er deaktivert. |

## Virtuelt privat nettverk

| Innstilling | Standard | Verdier og merknader |
| --- | --- | --- |
| **Aktiver VPN** | Nei |  |
| **Tjenester** | **ZeroTier** | **ZeroTier** eller **Tailscale**. |
| **Nettverks-ID** (ZeroTier) | tom | Fra din egen ZeroTier-kontroller. |
| **Autentiseringsnøkkel** / **Vertsnavn (valgfritt)** (Tailscale) | tom | Eller logg inn med **Web-innlogging**, eller bruk fanen **Fleet Manager** etter paring. |

## Dynamisk DNS

| Innstilling | Standard | Verdier og merknader |
| --- | --- | --- |
| **Aktiver dynamisk DNS?** | Nei |  |
| **DNS-system** | `noip` | `generic` (med **DNS-URL**), `noip`, `dyndns`, `duck`. |
| Brukernavn, **Passord**, **Alias** | tom | Fra DNS-leverandøren din. |

## Nettverk

| Innstilling | Standard | Verdier og merknader |
| --- | --- | --- |
| **Nettverksprioritet** | systemruting | **WiFi-prioritet (innendørsmodus)**, **Modemprioritet (utendørsmodus)** eller **Auto (systemstandard)**. |

## Flåtestyring

| Innstilling | Standard | Verdier og merknader |
| --- | --- | --- |
| **Enhetsnavn** | tom | Vises i Fleet Manager. Uten det brukes vertsnavnet. |

## Brukere

| Innstilling | Verdier og merknader |
| --- | --- |
| **Rolle** | **Administrator – full tilgang** eller **Kun lesing – bare visning**. Den første brukeren må være administrator. |

## Applikasjon

| Innstilling | Standard | Verdier og merknader |
| --- | --- | --- |
| **Serverport** | `80` | 80 eller høyere. **Send og start serveren på nytt** bruker den, og adressen blir `http://<device>:<port>/`. |
| **Språk** | Nettleserens språk | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 |
| **Mørkt tema** |  |  |
| **Logging**: loggliste / tidsrom | **Alle logger** / **Siste 2 timer** | Se [Samle inn logger](https://docs.uavmatrix.com/nb/troubleshooting/collect-logs/). |

**Database** har **Sikkerhetskopier database**, **Gjenopprett database** (en `.db`-fil) og **Tilbakestill database**, som sletter alle innstillinger.

Source: https://docs.uavmatrix.com/nb/reference/settings/
