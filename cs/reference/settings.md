# Reference nastavení

> Všechna nastavení UAVcast-Pro na jedné stránce s přesným názvem, výchozí hodnotou a rozsahem: řídicí jednotka, NTRIP, pozemní stanice, kamera, nahrávání, modem, VPN.

Každé nastavení webového rozhraní UAVcast-Pro, seskupené podle stránek, s názvem přesně tak, jak ho aplikace zobrazuje, a výchozí hodnotou čerstvé instalace. Stránky, které nastavení mění živě, je použijí hned, pokud není uvedeno jinak. Stránky funkcí popisují každou oblast podrobně. Tato stránka slouží k vyhledávání.

## Řídicí jednotka → Připojení

| Nastavení | Výchozí | Hodnoty a poznámky |
| --- | --- | --- |
| **Spojení zapnuto** | Zapnuto | Zapíná nebo vypíná spojení s řídicí jednotkou. |
| **Typ spojení** | **USB** | **USB** (vlastní USB port řídicí jednotky) nebo **UART / Serial** (port TELEM na pinech GPIO nebo USB-sériový kabel). |
| **Port** | **Automaticky** | Automaticky najde řídicí jednotku a sleduje ji, když se změní číslo zařízení. **Vlastní cesta…** přijme zařízení, například `/dev/ttyAMA0`. |
| **Přenosová rychlost** | **Automaticky** | Musí odpovídat `SERIALx_BAUD` na řídicí jednotce. Automaticky zkouší 57600, 115200, 921600, 1500000, 460800, 230400 a 500000. U USB se nepoužívá. |

Tlačítka: **Automaticky zjistit** (prohledá všechny porty a rychlosti a výsledek uloží), **Připojit**, **Restartovat spojení**, **Zastavit**. Změny se projeví okamžitě, bez restartu.

## Řídicí jednotka → NTRIP / RTK

| Nastavení | Výchozí | Hodnoty a poznámky |
| --- | --- | --- |
| **Zapnout klienta NTRIP** | Vypnuto |  |
| **Adresa casteru** | prázdné | Název hostitele NTRIP casteru. |
| **Port** | `2101` | Některé castery s TLS používají 2102 nebo 443. |
| **Mountpoint** | prázdné | Vyberte pomocí **Procházet mountpointy**. |
| **Použít TLS (HTTPS)** | Vypnuto | Pro castery, které vyžadují TLS. |
| **Uživatelské jméno** / **Heslo** | prázdné | rtk2go.com: jako uživatelské jméno e-mailová adresa, bez hesla. |
| **Odesílat GGA upstream** | Zapnuto | Potřebují ho castery VRS a castery s nejbližším mountpointem. |
| **Interval odesílání (sekundy)** | `10` |  |
| **Zdroj polohy** | **Živá poloha z letového regulátoru** | Nebo **Pevná ruční poloha** (**Zeměpisná šířka**, **Zeměpisná délka**, **Výška (m)**), která se používá také jako záloha před prvním určením polohy z GPS. |

## Řídicí jednotka → Injektory

| Nastavení | Výchozí | Hodnoty a poznámky |
| --- | --- | --- |
| **Typ vstupu** |  | **HTTP**, **UDP** nebo **Sériová**. Po vytvoření už nejde změnit. |
| **MAVLink sysid** | `1` | Stejné jako u řídicí jednotky. |
| **MAVLink compid** | `194` | Uživatelská data. |
| **Předpona názvu** | prázdné | Až 8 znaků ASCII, přidá se před název každého signálu. |
| **Limit četnosti (Hz na signál)** |  | Maximální počet vzorků za sekundu pro název každého signálu. |
| **Protokol** (UDP, Sériová) |  | **Key=Value (po řádcích)** nebo **JSON** (`{name, value}`). |
| **Port** / **Vázací adresa** (UDP) |  | Vyberte nepoužitý port, například 14600. `0.0.0.0` = všechna rozhraní, `127.0.0.1` = jen místně. |
| **Cesta k zařízení** / **Přenosová rychlost** (Sériová) |  | Například `/dev/ttyUSB0`. Přenosová rychlost musí odpovídat odesílateli. |

## Pozemní stanice

Jedna karta na každý cíl.

| Nastavení | Výchozí u nového cíle | Hodnoty a poznámky |
| --- | --- | --- |
| **Název** | prázdné | Až 50 znaků. |
| **Cílová IP adresa nebo hostitel** | prázdné | IPv4 adresa. Je nutná dřív, než půjde zapnout video nebo telemetrie. |
| **Port telemetrie** | `14550` | 1 až 65535. |
| **Port videa** | `5600` | 1 až 65535. |
| **Port videa (kamera 2)** | prázdné (= Port videa + 1) | Zobrazí se jen tehdy, když je zapnutý **Dvojitý stream**. |
| **Zapnout koncový bod** | Zapnuto | Vypnutí zastaví vše pro tento cíl: telemetrii, video a zvuk. |
| **Zapnout video** | **Vypnuto** |  |
| **Zapnout telemetrii** | **Vypnuto** |  |
| **Jen ke čtení** | Vypnuto | Pozemní stanice přijímá telemetrii, ale nemůže na vozidle nic změnit. Platí od UAVcast-Pro 6.5.3. U starších verzí Jen ke čtení neblokuje zápisy parametrů. |

## Kamera → Nastavení kamery

| Nastavení | Výchozí | Hodnoty a poznámky |
| --- | --- | --- |
| **Zapnout kameru?** | Ano |  |
| **Vyberte kameru** | Kamera Raspberry Pi | Zjištěné kamery CSI a USB. |
| **Rozlišení** | 640×480 | Nabízejí se jen velikosti, které kamera podporuje. |
| **Vyberte FPS** | **Auto** | Kamera si hodnotu dojedná sama. |
| **Datový tok:** | `0` (auto) | 0 až 10000 kbps. |
| **Rychlost obnovy streamu** | **Auto** | Interval klíčových snímků. Auto = jeden klíčový snímek za sekundu. Rychlejší úrovně se po ztrátě paketů obnoví dříve, ale využívají více přenosové kapacity. |
| **Otočení:** / **Nastavení převrácení** | 0°, bez převrácení | **Vodorovné převrácení**, **Svislé převrácení**. |
| **Zapnout živý náhled?** | Ano | Náhled na této stránce a na letové mapě. |
| **Vlastní pipeline** | testovací pipeline | Nahrazuje cíle pozemních stanic. Předponu `gst-launch-1.0` vynechte. |
| **Povolit přepínání kamer kanálem RC** | Vypnuto |  |
| **Kanál RC** | 7 | PWM < 1500 = Kamera 1, PWM > 1500 = Kamera 2. |
| **Použít rozlišení kamery 1** | Vypnuto | Kamera 2 zachytává v rozlišení kamery 1. |
| **Dvojitý stream** | Vypnuto | Streamuje obě kamery současně. |
| **Zvuk** | Vypnuto | Zvuk z mikrofonu v náhledu. |
| **Zvukové zařízení** | **Auto (mikrofon kamery, pokud je)** | Nebo záchytné zařízení, nebo **Zkušební tón (mikrofon není potřeba)**. |
| **Formát** (zvuk) | **Opus** | Nebo [AAC](https://docs.uavmatrix.com/cs/uavcast-pro/camera/audio/#aac), pro streamovací servery a přehrávače bez podpory Opus. Vyžaduje verzi 6.6.5 nebo novější. |
| **Datový tok** (zvuk) | 64 kbps |  |
| **Posílat zvuk pozemním stanicím** | Vypnuto | RTP (Opus nebo AAC) na každý cíl videa, na Port videa + 2. |

## Kamera → Nahrávky → Nastavení

| Nastavení | Výchozí | Hodnoty a poznámky |
| --- | --- | --- |
| **Umístění úložiště** | **Interní úložiště** | USB disk nebo SSD, případně **Nebo jiná složka**. |
| **Ponechat volné** | 2 GB | 0,5 až 1000 GB. |
| **Při nedostatku místa mazat nejstarší nahrávky** | Zapnuto | Vypnuto = nahrávání se zastaví, když je disk plný. |
| **Mazat nahrávky starší než** | 0 dní | 0 je ponechá, dokud nebude potřeba místo. |
| **Nahrávat automaticky po zbrojení** | Zapnuto |  |
| **Nahrávat kameru 1** / **Nahrávat kameru 2** | Zapnuto / Zapnuto | Kamera 2 jen s dvojitým streamem. |
| **Délka souboru** | 1 min | 1 až 30 minut na soubor. |
| **Nahrávat telemetrii** | **Při zbrojení** | **Vždy, když je připojeno** nebo **Vypnuto**. |

## Modem

| Nastavení | Výchozí | Hodnoty a poznámky |
| --- | --- | --- |
| **Zapnout mobilní modem?** | Ano |  |
| **Typ modemu** | **Klasický (PPP)** | Nebo **HiLink**. |
| **Přístupový bod (APN, nepovinné)** | prázdné (**Automaticky**) | Nechte prázdné, APN se zjistí automaticky. |
| **Uživatelské jméno (nepovinné)** / **Heslo (nepovinné)** | prázdné | Většina operátorů nic z toho nevyžaduje. |
| **PIN kód (nepovinné)** | prázdné | PIN karty SIM, pokud není PIN vypnutý. |

## Virtuální privátní síť

| Nastavení | Výchozí | Hodnoty a poznámky |
| --- | --- | --- |
| **Zapnout VPN** | Ne |  |
| **Služby** | **ZeroTier** | **ZeroTier** nebo **Tailscale**. |
| **ID sítě** (ZeroTier) | prázdné | Z vašeho vlastního řadiče ZeroTier. |
| **Autorizační klíč** / **Název hostitele (nepovinné)** (Tailscale) | prázdné | Nebo se přihlaste přes **Přihlášení přes web**, nebo na kartě **Fleet Manager** po spárování. |

## Dynamické DNS

| Nastavení | Výchozí | Hodnoty a poznámky |
| --- | --- | --- |
| **Zapnout dynamické DNS?** | Ne |  |
| **Systém DNS** | `noip` | `generic` (s **URL DNS**), `noip`, `dyndns`, `duck`. |
| Uživatelské jméno, **Heslo**, **Alias** | prázdné | Od vašeho poskytovatele DNS. |

## Sítě

| Nastavení | Výchozí | Hodnoty a poznámky |
| --- | --- | --- |
| **Priorita sítí** | směrování systému | **Priorita WiFi (vnitřní režim)**, **Priorita modemu (venkovní režim)** nebo **Auto (výchozí nastavení systému)**. |

## Správa flotily

| Nastavení | Výchozí | Hodnoty a poznámky |
| --- | --- | --- |
| **Název zařízení** | prázdné | Zobrazí se ve Fleet Manager. Bez něj se použije název hostitele. |

## Uživatelé

| Nastavení | Hodnoty a poznámky |
| --- | --- |
| **Role** | **Správce – plný přístup** nebo **Jen ke čtení – pouze prohlížení**. První uživatel musí být správce. |

## Aplikace

| Nastavení | Výchozí | Hodnoty a poznámky |
| --- | --- | --- |
| **Port serveru** | `80` | 80 nebo vyšší. Použije se tlačítkem **Odeslat a restartovat server**. Adresa bude `http://<device>:<port>/`. |
| **Jazyk** | Jazyk prohlížeče | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 |
| **Tmavý motiv** |  |  |
| **Logování**: seznam logů / časové rozmezí | **Všechny logy** / **Poslední 2 hodiny** | Viz [Sběr logů](https://docs.uavmatrix.com/cs/troubleshooting/collect-logs/). |

**Databáze** nabízí **Zálohovat databázi**, **Obnovit databázi** (soubor `.db`) a **Resetovat databázi**, které smaže všechna nastavení.

Source: https://docs.uavmatrix.com/cs/reference/settings/
