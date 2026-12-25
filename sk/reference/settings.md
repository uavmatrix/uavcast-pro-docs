# Referencia nastavení

> Každé nastavenie UAVcast-Pro na jednej stránke s presným názvom, predvolenou hodnotou a rozsahom: riadiaca jednotka letu, NTRIP, pozemné stanice, kamera, nahrávanie, modem, VPN.

Každé nastavenie vo webovom rozhraní UAVcast-Pro, zoskupené podľa stránok, s názvom presne tak, ako ho aplikácia zobrazuje, a s predvolenou hodnotou pri čistej inštalácii. Zmeny na stránkach, ktoré nastavenia uplatňujú priamo, sa prejavia hneď, pokiaľ nie je uvedené inak. Stránky s popisom funkcií vysvetľujú každú oblasť do hĺbky; táto stránka slúži na vyhľadávanie.

## Riadiaca jednotka letu → Pripojenie

| Nastavenie | Predvolená hodnota | Hodnoty a poznámky |
| --- | --- | --- |
| **Spojenie zapnuté** | Zapnuté | Zapína alebo vypína spojenie s riadiacou jednotkou letu. |
| **Typ spojenia** | **USB** | **USB** (vlastný USB port riadiacej jednotky letu) alebo **UART / Serial** (port TELEM na pinoch GPIO alebo USB-sériový kábel). |
| **Port** | **Automaticky** | Automaticky nájde riadiacu jednotku letu a sleduje ju, ak sa zmení číslo zariadenia. **Vlastná cesta…** prijme zariadenie, napríklad `/dev/ttyAMA0`. |
| **Prenosová rýchlosť** | **Automaticky** | Musí zodpovedať `SERIALx_BAUD` na riadiacej jednotke letu. Automaticky skúša 57600, 115200, 921600, 1500000, 460800, 230400 a 500000. Pri USB sa nepoužíva. |

Tlačidlá: **Automatické zistenie** (prehľadá všetky porty a rýchlosti a výsledok uloží), **Pripojiť**, **Reštartovať spojenie**, **Zastaviť**. Zmeny sa uplatnia okamžite, bez reštartu.

## Riadiaca jednotka letu → NTRIP / RTK

| Nastavenie | Predvolená hodnota | Hodnoty a poznámky |
| --- | --- | --- |
| **Zapnúť klienta NTRIP** | Vypnuté |  |
| **Hostiteľ casteru** | prázdne | Názov hostiteľa NTRIP casteru. |
| **Port** | `2101` | Niektoré casteri s TLS používajú 2102 alebo 443. |
| **Mountpoint** | prázdne | Vyberte cez **Prehliadať mountpointy**. |
| **Použiť TLS (HTTPS)** | Vypnuté | Pre casteri, ktoré vyžadujú TLS. |
| **Používateľské meno** / **Heslo** | prázdne | rtk2go.com: ako používateľské meno zadajte e-mailovú adresu, heslo nie je potrebné. |
| **Odosielať GGA smerom nahor** | Zapnuté | Potrebujú ho VRS a casteri s najbližším mountpointom. |
| **Interval odosielania (sekundy)** | `10` |  |
| **Zdroj polohy** | **Živá poloha z riadiacej jednotky letu** | Alebo **Pevná ručne zadaná poloha** (**Zemepisná šírka**, **Zemepisná dĺžka**, **Výška (m)**), používa sa aj ako záložná pred prvým GPS fixom. |

## Riadiaca jednotka letu → Injektory

| Nastavenie | Predvolená hodnota | Hodnoty a poznámky |
| --- | --- | --- |
| **Typ vstupu** |  | **HTTP**, **UDP** alebo **Sériový**. Po vytvorení sa nedá zmeniť. |
| **MAVLink sysid** | `1` | Rovnaké ako na riadiacej jednotke letu. |
| **MAVLink compid** | `194` | Užitočné dáta používateľa. |
| **Predpona názvu** | prázdne | Až 8 znakov ASCII, pridá sa pred každý názov signálu. |
| **Limit frekvencie (Hz na signál)** |  | Najvyšší počet vzoriek za sekundu pre každý názov signálu. |
| **Protokol** (UDP, sériový) |  | **Key=Value (po riadkoch)** alebo **JSON** (`{name, value}`). |
| **Port** / **Viazacia adresa** (UDP) |  | Vyberte nepoužitý port, napríklad 14600. `0.0.0.0` = všetky rozhrania, `127.0.0.1` = iba lokálne. |
| **Cesta zariadenia** / **Prenosová rýchlosť** (sériový) |  | Napríklad `/dev/ttyUSB0`; prenosová rýchlosť musí zodpovedať odosielaciemu zariadeniu. |

## Pozemné stanice

Jedna karta na každý cieľ.

| Nastavenie | Predvolená hodnota pri novom cieli | Hodnoty a poznámky |
| --- | --- | --- |
| **Názov** | prázdne | Až 50 znakov. |
| **Cieľová IP adresa alebo hostiteľ** | prázdne | IPv4 adresa. Musí byť zadaná skôr, ako zapnete video alebo telemetriu. |
| **Port telemetrie** | `14550` | 1–65535. |
| **Port videa** | `5600` | 1–65535. |
| **Port videa (kamera 2)** | prázdne (= Port videa + 1) | Zobrazí sa, iba keď je zapnutý **Dvojitý stream**. |
| **Zapnúť koncový bod** | Zapnuté | Vypnutie zastaví všetko pre tento cieľ: telemetriu, video aj zvuk. |
| **Zapnúť video** | **Vypnuté** |  |
| **Zapnúť telemetriu** | **Vypnuté** |  |
| **Iba na čítanie** | Vypnuté | Pozemná stanica prijíma telemetriu, ale nemôže nič meniť na vozidle. Platí od UAVcast-Pro 6.5.3; v starších verziách Iba na čítanie neblokuje zápisy parametrov. |

## Kamera → Nastavenia kamery

| Nastavenie | Predvolená hodnota | Hodnoty a poznámky |
| --- | --- | --- |
| **Zapnúť kameru?** | Áno |  |
| **Vybrať kameru** | Kamera Raspberry Pi | Zistené kamery CSI a USB. |
| **Rozlíšenie** | 640×480 | Ponúkajú sa iba veľkosti, ktoré kamera podporuje. |
| **Vyberte FPS** | **Auto** | Kamera si hodnotu dohodne sama. |
| **Bitová rýchlosť:** | `0` (auto) | 0–10000 kbps. |
| **Rýchlosť obnovy streamu** | **Auto** | Interval kľúčových snímkov. Auto = jeden kľúčový snímok za sekundu. Rýchlejšie úrovne sa skôr zotavia zo straty paketov, ale využijú viac šírky pásma. |
| **Otočenie:** / **Nastavenia prevrátenia** | 0°, bez prevrátenia | **Horizontálne prevrátenie**, **Vertikálne prevrátenie**. |
| **Zapnúť živý náhľad?** | Áno | Náhľad na tejto stránke aj na Letovej mape. |
| **Vlastný pipeline** | testovací pipeline | Prepíše ciele pozemných staníc. Predponu `gst-launch-1.0` vynechajte. |
| **Zapnúť prepínanie kamier cez kanál RC** | Vypnuté |  |
| **Kanál RC** | 7 | PWM < 1500 = kamera 1, PWM > 1500 = kamera 2. |
| **Zhodné rozlíšenie s kamerou 1** | Vypnuté | Kamera 2 snímá v rozlíšení kamery 1. |
| **Dvojitý stream** | Vypnuté | Streamuje obe kamery naraz. |
| **Zvuk** | Vypnuté | Zvuk z mikrofónu v náhľade. |
| **Zvukové zariadenie** | **Auto (mikrofón kamery, ak je k dispozícii)** | Alebo záznamové zariadenie, alebo **Testovací tón (mikrofón nie je potrebný)**. |
| **Formát** (zvuk) | **Opus** | Alebo [AAC](https://docs.uavmatrix.com/sk/uavcast-pro/camera/audio/#aac), pre streamovacie servery a prehrávače bez podpory Opus. Vyžaduje verziu v6.6.5 alebo novšiu. |
| **Bitová rýchlosť** (zvuk) | 64 kbps |  |
| **Posielať zvuk pozemným staniciam** | Vypnuté | RTP (Opus alebo AAC) na každý video cieľ na Porte videa + 2. |

## Kamera → Nahrávky → Nastavenia

| Nastavenie | Predvolená hodnota | Hodnoty a poznámky |
| --- | --- | --- |
| **Úložisko** | **Interné úložisko** | USB disk alebo SSD, alebo **Alebo iný priečinok**. |
| **Ponechať voľné** | 2 GB | 0,5–1000 GB. |
| **Pri nedostatku miesta odstrániť najstaršie nahrávky** | Zapnuté | Vypnuté = nahrávanie sa zastaví, keď je disk plný. |
| **Odstrániť nahrávky staršie ako** | 0 dní | 0 ich ponechá, kým nebude treba miesto. |
| **Nahrávať automaticky pri armovaní** | Zapnuté |  |
| **Nahrávať kameru 1** / **Nahrávať kameru 2** | Zapnuté / Zapnuté | Kamera 2 iba pri dvojitom streame. |
| **Dĺžka súboru** | 1 min | 1–30 minút na súbor. |
| **Nahrávať telemetriu** | **Pri armovaní** | **Vždy, keď je pripojené**, alebo **Vypnuté**. |

## Modem

| Nastavenie | Predvolená hodnota | Hodnoty a poznámky |
| --- | --- | --- |
| **Zapnúť mobilný modem?** | Áno |  |
| **Typ modemu** | **Tradičný (PPP)** | Alebo **HiLink**. |
| **Názov prístupového bodu (APN, voliteľné)** | prázdne (**Automaticky**) | Nechajte prázdne, aby sa zistil automaticky. |
| **Používateľské meno (voliteľné)** / **Heslo (voliteľné)** | prázdne | Väčšina operátorov nepotrebuje ani jedno. |
| **PIN kód (voliteľné)** | prázdne | PIN SIM karty, pokiaľ nie je PIN vypnutý. |

## Virtuálna súkromná sieť (VPN)

| Nastavenie | Predvolená hodnota | Hodnoty a poznámky |
| --- | --- | --- |
| **Zapnúť VPN** | Nie |  |
| **Služby** | **ZeroTier** | **ZeroTier** alebo **Tailscale**. |
| **ID siete** (ZeroTier) | prázdne | Z vášho vlastného radiča ZeroTier. |
| **Autentifikačný kľúč** / **Názov hostiteľa (voliteľné)** (Tailscale) | prázdne | Alebo sa prihláste cez **Webové prihlásenie**, alebo cez kartu **Fleet Manager** po spárovaní. |

## Dynamický DNS

| Nastavenie | Predvolená hodnota | Hodnoty a poznámky |
| --- | --- | --- |
| **Zapnúť dynamický DNS?** | Nie |  |
| **Systém DNS** | `noip` | `generic` (s **URL DNS**), `noip`, `dyndns`, `duck`. |
| Používateľské meno, **Heslo**, **Alias** | prázdne | Od vášho poskytovateľa DNS. |

## Siete

| Nastavenie | Predvolená hodnota | Hodnoty a poznámky |
| --- | --- | --- |
| **Priorita siete** | smerovanie systémom | **Priorita WiFi (vnútorný režim)**, **Priorita modemu (vonkajší režim)** alebo **Auto (predvolené systémom)**. |

## Správa flotily

| Nastavenie | Predvolená hodnota | Hodnoty a poznámky |
| --- | --- | --- |
| **Názov zariadenia** | prázdne | Zobrazí sa vo Fleet Manager. Bez neho sa použije názov hostiteľa. |

## Používatelia

| Nastavenie | Hodnoty a poznámky |
| --- | --- |
| **Úloha** | **Správca – plný prístup** alebo **Iba na čítanie – iba zobrazenie**. Prvý používateľ musí byť správca. |

## Aplikácia

| Nastavenie | Predvolená hodnota | Hodnoty a poznámky |
| --- | --- | --- |
| **Port servera** | `80` | 80 alebo vyšší. **Odoslať a reštartovať server** ho uplatní; adresa bude `http://<device>:<port>/`. |
| **Jazyk** | Jazyk prehliadača | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 |
| **Tmavý motív** |  |  |
| **Záznam**: zoznam záznamov / časový rozsah | **Všetky záznamy** / **Posledné 2 hodiny** | Pozrite [Zbieranie záznamov](https://docs.uavmatrix.com/sk/troubleshooting/collect-logs/). |

**Databáza** ponúka **Zálohovať databázu**, **Obnoviť databázu** (súbor `.db`) a **Resetovať databázu**, ktorá zmaže všetky nastavenia.

Source: https://docs.uavmatrix.com/sk/reference/settings/
