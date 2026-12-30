# Beállítások referenciája

> Minden UAVcast-Pro-beállítás egy oldalon, a pontos címkével, alapértékkel és tartománnyal: repülésvezérlő, NTRIP, földi állomások, kamera, felvétel, modem, VPN.

Az UAVcast-Pro webes felületének minden beállítása, oldalanként csoportosítva. A címke pontosan úgy szerepel, ahogy az alkalmazás mutatja, az alapérték pedig friss telepítés után érvényes. Azok az oldalak, amelyek élő beállításokat módosítanak, azonnal alkalmazzák őket, hacsak nincs másként jelezve. A funkcióoldalak mindegyik területet részletesen bemutatják; ez az oldal keresésre való.

## Repülésvezérlő → Kapcsolat

| Beállítás | Alapérték | Értékek és megjegyzések |
| --- | --- | --- |
| **Kapcsolat engedélyezve** | Be | Be- vagy kikapcsolja a repülésvezérlő kapcsolatát. |
| **Kapcsolat típusa** | **USB** | **USB** (a repülésvezérlő saját USB-portja) vagy **UART / Serial** (a GPIO-tűkön lévő TELEM-port vagy USB-soros kábel). |
| **Port** | **Automatikus** | Az automatikus mód megkeresi a repülésvezérlőt, és követi, ha az eszközszám megváltozik. Az **Egyéni útvonal…** egy eszközt vesz fel, például `/dev/ttyAMA0`. |
| **Baud-ráta** | **Automatikus** | Meg kell egyeznie a repülésvezérlő `SERIALx_BAUD` értékével. Az automatikus mód ezeket próbálja: 57600, 115200, 921600, 1500000, 460800, 230400 és 500000. USB-nél nem használt. |

Gombok: **Automatikus észlelés** (az összes port és sebesség átvizsgálása, az eredmény mentése), **Csatlakozás**, **Kapcsolat újraindítása**, **Leállítás**. A módosítások azonnal érvénybe lépnek, újraindítás nélkül.

## Repülésvezérlő → NTRIP / RTK

| Beállítás | Alapérték | Értékek és megjegyzések |
| --- | --- | --- |
| **NTRIP-kliens engedélyezése** | Ki |  |
| **Szerver gazdagépe** | üres | Az NTRIP-szerver gazdagépneve. |
| **Port** | `2101` | Egyes TLS-es szerverek a 2102-es vagy a 443-as portot használják. |
| **Csatlakozási pont** | üres | A **Csatlakozási pontok böngészése** gombbal választható ki. |
| **TLS használata (HTTPS)** | Ki | TLS-t megkövetelő szervereknél. |
| **Felhasználónév** / **Jelszó** | üres | rtk2go.com esetén: az e-mail-cím felhasználónévként, jelszó nélkül. |
| **GGA küldése felfelé** | Be | VRS-szervereknél és a legközelebbi csatlakozási pontot használó szervereknél szükséges. |
| **Küldési időköz (másodperc)** | `10` |  |
| **Pozíció forrása** | **Élő pozíció a repülésvezérlőtől** | Vagy a **Rögzített kézi pozíció** (**Szélesség**, **Hosszúság**, **Magasság (m)**), amely az első GPS-rögzítés előtt tartalékként is használatos. |

## Repülésvezérlő → Injektorok

| Beállítás | Alapérték | Értékek és megjegyzések |
| --- | --- | --- |
| **Bemeneti típus** |  | **HTTP**, **UDP** vagy **Soros**. Létrehozás után nem módosítható. |
| **MAVLink sysid** | `1` | Ugyanaz, mint a repülésvezérlőé. |
| **MAVLink compid** | `194` | Felhasználói adat. |
| **Névelőtag** | üres | Legfeljebb 8 ASCII-karakter, amely minden jelnév elé kerül. |
| **Sebességkorlát (Hz jelenként)** |  | Legnagyobb másodpercenkénti mintaszám jelnevenként. |
| **Protokoll** (UDP, Soros) |  | **Kulcs=Érték (soronként)** vagy **JSON** (`{name, value}`). |
| **Port** / **Kötési cím** (UDP) |  | Válasszon egy szabad portot, például a 14600-at. `0.0.0.0` = minden interfész, `127.0.0.1` = csak helyi. |
| **Eszközútvonal** / **Baud-ráta** (Soros) |  | Például `/dev/ttyUSB0`; a baud-rátának egyeznie kell az adóéval. |

## Földi állomások

Minden célállomáshoz egy kártya tartozik.

| Beállítás | Alapérték új célállomáson | Értékek és megjegyzések |
| --- | --- | --- |
| **Név** | üres | Legfeljebb 50 karakter. |
| **Cél IP-címe vagy gépneve** | üres | IPv4-cím. Videó vagy telemetria bekapcsolása előtt kötelező. |
| **Telemetriaport** | `14550` | 1–65535. |
| **Videóport** | `5600` | 1–65535. |
| **Videóport (2. kamera)** | üres (= Videóport + 1) | Csak akkor látható, ha a **Kettős adatfolyam** be van kapcsolva. |
| **Végpont engedélyezése** | Be | Kikapcsolva minden forgalmat leállít ehhez a célállomáshoz: telemetria, videó és hang. |
| **Videó engedélyezése** | **Ki** |  |
| **Telemetria engedélyezése** | **Ki** |  |
| **Csak olvasható** | Ki | A földi állomás telemetriát kap, de nem módosíthat semmit a járművön. Ez az UAVcast-Pro 6.5.3-tól érvényes; a korábbi verziókban a Csak olvasható nem blokkolja a paraméterírást. |

## Kamera → Kamerabeállítások

| Beállítás | Alapérték | Értékek és megjegyzések |
| --- | --- | --- |
| **Engedélyezi a kamerát?** | Igen |  |
| **Kamera kiválasztása** | Raspberry Pi kamera | Felismert CSI- és USB-kamerák. |
| **Felbontás** | 640×480 | Csak a kamera által támogatott méretek közül választhat. |
| **Válasszon FPS-t** | **Auto** | A kamera egyezteti az értéket. |
| **Bitráta:** | `0` (auto) | 0–10000 kbps. |
| **Adatfolyam-helyreállítási sebesség** | **Auto** | Kulcskockaköz. Auto = másodpercenként egy kulcskocka. A gyorsabb szintek csomagvesztés után hamarabb állnak helyre, de több sávszélességet használnak. |
| **Forgatás:** / **Tükrözés beállításai** | 0°, nincs tükrözés | **Vízszintes tükrözés**, **Függőleges tükrözés**. |
| **Engedélyezi az élő előnézetet?** | Igen | Az előnézet ezen az oldalon és a Repülési térképen érhető el. |
| **Egyéni pipeline** | tesztpipeline | Felülírja a földi állomások célállomásait. Ne írja ki a `gst-launch-1.0` előtagot. |
| **RC-csatornás kameraváltás engedélyezése** | Ki |  |
| **RC-csatorna** | 7 | PWM < 1500 = 1. kamera, PWM > 1500 = 2. kamera. |
| **Igazítás az 1. kamera felbontásához** | Ki | A 2. kamera az 1. kamera felbontásán rögzít. |
| **Kettős adatfolyam** | Ki | Mindkét kamerát egyszerre streameli. |
| **Hang** | Ki | Hang a mikrofonról az előnézetben. |
| **Hangeszköz** | **Automatikus (ha van, a kamera mikrofonja)** | Vagy egy rögzítőeszköz, vagy a **Teszthang (mikrofon nélkül)**. |
| **Formátum** (hang) | **Opus** | Vagy az [AAC](https://docs.uavmatrix.com/hu/uavcast-pro/camera/audio/#aac), amelyet az Opust nem támogató streamelő szerverek és lejátszók igényelnek. A 6.6.5-s vagy újabb verzió szükséges. |
| **Bitráta** (hang) | 64 kbps |  |
| **Hang küldése a földi állomásoknak** | Ki | RTP (Opus vagy AAC) minden videócélállomásnak a Videóport + 2-n. |

## Kamera → Felvételek → Beállítások

| Beállítás | Alapérték | Értékek és megjegyzések |
| --- | --- | --- |
| **Tárolási hely** | **Belső tárhely** | Egy USB-meghajtó vagy SSD, vagy a **Vagy másik mappa**. |
| **Szabadon hagyandó** | 2 GB | 0,5–1000 GB. |
| **Legrégebbi felvételek törlése, ha kevés a hely** | Be | Ki = a felvétel leáll, amikor megtelik a lemez. |
| **Törlés, ha régebbi, mint** | 0 nap | A 0 megtartja a felvételeket, amíg szükség nincs a helyre. |
| **Automatikus felvétel élesítéskor** | Be |  |
| **1. kamera felvétele** / **2. kamera felvétele** | Be / Be | A 2. kamera csak kettős adatfolyam mellett. |
| **Fájlhossz** | 1 perc | 1–30 perc fájlonként. |
| **Telemetria rögzítése** | **Élesítve** | **Mindig, amíg csatlakoztatva van** vagy **Ki**. |

## Modem

| Beállítás | Alapérték | Értékek és megjegyzések |
| --- | --- | --- |
| **Engedélyezi a mobil modemet?** | Igen |  |
| **Modem típusa** | **Hagyományos (PPP)** | Vagy **HiLink**. |
| **Hozzáférési pontnév (opcionális)** | üres (**Automatikus**) | Hagyja üresen az automatikus felismeréshez. |
| **Felhasználónév (opcionális)** / **Jelszó (opcionális)** | üres | A legtöbb szolgáltatónál egyik sem szükséges. |
| **PIN-kód (opcionális)** | üres | SIM-PIN, hacsak nincs a PIN letiltva. |

## Virtuális magánhálózat (VPN)

| Beállítás | Alapérték | Értékek és megjegyzések |
| --- | --- | --- |
| **VPN engedélyezése** | Nem |  |
| **Szolgáltatások** | **ZeroTier** | **ZeroTier** vagy **Tailscale**. |
| **Hálózatazonosító** (ZeroTier) | üres | A saját ZeroTier-vezérlőjéből. |
| **Hitelesítési kulcs** / **Gépnév (opcionális)** (Tailscale) | üres | Vagy jelentkezzen be a **Webes bejelentkezés** lehetőséggel, vagy párosítás után a **Fleet Manager** fülön. |

## Dinamikus DNS

| Beállítás | Alapérték | Értékek és megjegyzések |
| --- | --- | --- |
| **Dinamikus DNS engedélyezése?** | Nem |  |
| **DNS-rendszer** | `noip` | `generic` (a **DNS URL-je** mezővel), `noip`, `dyndns`, `duck`. |
| Felhasználónév, **Jelszó**, **Alias** | üres | A DNS-szolgáltatótól. |

## Hálózatok

| Beállítás | Alapérték | Értékek és megjegyzések |
| --- | --- | --- |
| **Hálózati prioritás** | rendszer szerinti útválasztás | **WiFi elsőbbsége (beltéri mód)**, **Modem elsőbbsége (kültéri mód)** vagy **Automatikus (rendszer alapértelmezése)**. |

## Flottakezelés

| Beállítás | Alapérték | Értékek és megjegyzések |
| --- | --- | --- |
| **Eszköz neve** | üres | A Fleet Managerben jelenik meg. Ennek hiányában a gépnév használatos. |

## Felhasználók

| Beállítás | Értékek és megjegyzések |
| --- | --- |
| **Szerep** | **Rendszergazda – teljes hozzáférés** vagy **Csak olvasható – csak megtekintés**. Az első felhasználónak rendszergazdának kell lennie. |

## Alkalmazás

| Beállítás | Alapérték | Értékek és megjegyzések |
| --- | --- | --- |
| **Szerver port** | `80` | 80 vagy annál nagyobb. A **Küldés és a szerver újraindítása** gomb alkalmazza; ekkor a cím `http://<device>:<port>/` lesz. |
| **Nyelv** | Böngésző nyelve | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 |
| **Sötét téma** |  |  |
| **Naplózás**: naplólista / időtartam | **Összes napló** / **Utolsó 2 óra** | Lásd: [Naplók gyűjtése](https://docs.uavmatrix.com/hu/troubleshooting/collect-logs/). |

Az **Adatbázis** menüpont az **Adatbázis biztonsági mentése**, az **Adatbázis visszaállítása** (egy `.db` fájl) és az **Adatbázis alaphelyzetbe állítása** lehetőségeit kínálja; az utóbbi minden beállítást töröl.

Source: https://docs.uavmatrix.com/hu/reference/settings/
