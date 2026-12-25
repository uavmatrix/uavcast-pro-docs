# Referenca postavki

> Svaka postavka UAVcast-Pro na jednoj stranici, s točnom oznakom, zadanom vrijednošću i rasponom: kontroler leta, NTRIP, zemaljske stanice, kamera, snimanje, modem, VPN.

Sve postavke u UAVcast-Pro web sučelju, grupirane po stranicama, s oznakom točno kako je prikazuje aplikacija i zadanom vrijednošću na novoj instalaciji. Stranice koje postavke mijenjaju uživo primjenjuju ih odmah, osim ako je drukčije navedeno. Stranice o značajkama detaljno objašnjavaju svako područje, a ova stranica služi za brzo pretraživanje.

## Kontroler leta → Veza

| Postavka | Zadano | Vrijednosti i napomene |
| --- | --- | --- |
| **Veza uključena** | Uključeno | Uključuje ili isključuje vezu s kontrolerom leta. |
| **Vrsta veze** | **USB** | **USB** (vlastiti USB port kontrolera leta) ili **UART / Serial** (TELEM port na GPIO pinovima ili USB-serijski kabel). |
| **Port** | **Automatski** | Automatski pronalazi kontroler leta i prati ga ako se broj uređaja promijeni. **Prilagođena putanja…** prihvaća uređaj, na primjer `/dev/ttyAMA0`. |
| **Brzina prijenosa** | **Automatski** | Mora odgovarati `SERIALx_BAUD` na kontroleru leta. Automatski isprobava 57600, 115200, 921600, 1500000, 460800, 230400 i 500000. Ne koristi se za USB. |

Gumbi: **Automatsko otkrivanje** (pretraži sve portove i brzine te spremi rezultat), **Spoji**, **Ponovno pokreni vezu**, **Zaustavi**. Promjene se primjenjuju odmah, bez ponovnog pokretanja.

## Kontroler leta → NTRIP / RTK

| Postavka | Zadano | Vrijednosti i napomene |
| --- | --- | --- |
| **Omogući NTRIP klijent** | Isključeno |  |
| **Adresa poslužitelja** | prazno | Naziv NTRIP poslužitelja (host). |
| **Port** | `2101` | Neki TLS poslužitelji koriste 2102 ili 443. |
| **Mountpoint** | prazno | Odaberite ga pomoću **Pregledaj mountpointe**. |
| **Koristi TLS (HTTPS)** | Isključeno | Za poslužitelje koji zahtijevaju TLS. |
| **Korisničko ime** / **Lozinka** | prazno | rtk2go.com: e-mail adresa kao korisničko ime, bez lozinke. |
| **Šalji GGA uzvodno** | Uključeno | Trebaju ga VRS i poslužitelji s najbližim mountpointom. |
| **Interval slanja (sekunde)** | `10` |  |
| **Izvor pozicije** | **Uživo pozicija s kontrolera leta** | Ili **Fiksna ručna pozicija** (**Širina**, **Dužina**, **Visina (m)**), koja služi i kao rezerva prije prvog GPS fiksa. |

## Kontroler leta → Injektori

| Postavka | Zadano | Vrijednosti i napomene |
| --- | --- | --- |
| **Vrsta ulaza** |  | **HTTP**, **UDP** ili **Serijski**. Ne može se promijeniti nakon stvaranja. |
| **MAVLink sysid** | `1` | Isti kao kod kontrolera leta. |
| **MAVLink compid** | `194` | Korisnički teret. |
| **Prefiks naziva** | prazno | Do 8 ASCII znakova, dodaje se ispred svakog naziva signala. |
| **Ograničenje brzine (Hz po signalu)** |  | Najveći broj uzoraka u sekundi po nazivu signala. |
| **Protokol** (UDP, Serijski) |  | **Key=Value (redak po redak)** ili **JSON** (`{name, value}`). |
| **Port** / **Adresa za vezanje** (UDP) |  | Odaberite slobodan port, na primjer 14600. `0.0.0.0` = sva mrežna sučelja, `127.0.0.1` = samo lokalno. |
| **Putanja uređaja** / **Brzina prijenosa** (Serijski) |  | Na primjer `/dev/ttyUSB0`; brzina prijenosa mora odgovarati pošiljatelju. |

## Zemaljske stanice

Jedna kartica po odredištu.

| Postavka | Zadano za novo odredište | Vrijednosti i napomene |
| --- | --- | --- |
| **Naziv** | prazno | Do 50 znakova. |
| **Odredišni IP ili host** | prazno | IPv4 adresa. Potrebna je prije nego što se mogu uključiti video ili telemetrija. |
| **Port za telemetriju** | `14550` | 1–65535. |
| **Video port** | `5600` | 1–65535. |
| **Video port (kamera 2)** | prazno (= Video port + 1) | Prikazuje se samo kad je uključen **Dvostruki tok**. |
| **Omogući krajnju točku** | Uključeno | Isključeno zaustavlja sve za ovo odredište: telemetriju, video i zvuk. |
| **Omogući video** | **Isključeno** |  |
| **Omogući telemetriju** | **Isključeno** |  |
| **Samo čitanje** | Isključeno | Zemaljska stanica prima telemetriju, ali ne može ništa mijenjati na vozilu. Ovo vrijedi od UAVcast-Pro 6.5.3; u ranijim verzijama Samo čitanje ne blokira pisanje parametara. |

## Kamera → Postavke kamere

| Postavka | Zadano | Vrijednosti i napomene |
| --- | --- | --- |
| **Omogućiti kameru?** | Da |  |
| **Odaberi kameru** | Raspberry Pi kamera | Prepoznate CSI i USB kamere. |
| **Razlučivost** | 640×480 | Nude se samo veličine koje kamera podržava. |
| **Odaberite FPS** | **Auto** | Kamera sama dogovara vrijednost. |
| **Bitrate:** | `0` (automatski) | 0–10000 kbps. |
| **Brzina oporavka toka** | **Auto** | Razmak između ključnih kadrova. Auto = jedan ključni kadar u sekundi. Brže razine brže se oporavljaju od gubitka paketa, ali troše više propusnog pojasa. |
| **Okretanje:** / **Postavke zrcaljenja** | 0°, bez zrcaljenja | **Vodoravno zrcaljenje**, **Okomito zrcaljenje**. |
| **Omogućiti pregled uživo?** | Da | Pregled na ovoj stranici i na karti leta. |
| **Prilagođeni cjevovod** | testni cjevovod | Nadjačava odredišta zemaljskih stanica. Izostavite prefiks `gst-launch-1.0`. |
| **Omogući prebacivanje kamera RC kanalom** | Isključeno |  |
| **RC kanal** | 7 | PWM < 1500 = Kamera 1, PWM > 1500 = Kamera 2. |
| **Prilagodi razlučivosti kamere 1** | Isključeno | Kamera 2 snima u razlučivosti kamere 1. |
| **Dvostruki tok** | Isključeno | Šalje oba toka kamere istovremeno. |
| **Zvuk** | Isključeno | Zvuk s mikrofona u pregledu. |
| **Zvučni uređaj** | **Automatski (mikrofon kamere ako postoji)** | Ili uređaj za snimanje, ili **Testni ton (mikrofon nije potreban)**. |
| **Format** (zvuk) | **Opus** | Ili [AAC](https://docs.uavmatrix.com/hr/uavcast-pro/camera/audio/#aac), za streaming poslužitelje i medijske reproduktore bez podrške za Opus. Treba verzija 6.6.5 ili novija. |
| **Bitrate** (zvuk) | 64 kbps |  |
| **Šalji zvuk zemaljskim stanicama** | Isključeno | RTP (Opus ili AAC) na svako video odredište na Video port + 2. |

## Kamera → Snimke → Postavke

| Postavka | Zadano | Vrijednosti i napomene |
| --- | --- | --- |
| **Mjesto pohrane** | **Unutarnja pohrana** | USB pogon ili SSD, ili **Ili druga mapa**. |
| **Zadrži slobodno** | 2 GB | 0,5–1000 GB. |
| **Briši najstarije snimke kad ponestane prostora** | Uključeno | Isključeno: snimanje staje kad se disk napuni. |
| **Briši snimke starije od** | 0 dana | 0 ih čuva dok ne zatreba prostor. |
| **Automatski snimaj kad je armirano** | Uključeno |  |
| **Snimaj kameru 1** / **Snimaj kameru 2** | Uključeno / Uključeno | Kamera 2 samo uz dvostruki tok. |
| **Duljina datoteke** | 1 min | 1–30 minuta po datoteci. |
| **Snimaj telemetriju** | **Dok je armirano** | **Uvijek dok je spojeno** ili **Isključeno**. |

## Modem

| Postavka | Zadano | Vrijednosti i napomene |
| --- | --- | --- |
| **Omogućiti mobilni modem?** | Da |  |
| **Vrsta modema** | **Tradicionalni (PPP)** | Ili **HiLink**. |
| **Naziv pristupne točke (neobavezno)** | prazno (**Automatski**) | Ostavite prazno za automatsko otkrivanje. |
| **Korisničko ime (neobavezno)** / **Lozinka (neobavezno)** | prazno | Većina mobilnih operatera ne traži ni jedno ni drugo. |
| **PIN (neobavezno)** | prazno | PIN SIM kartice, osim ako je PIN isključen. |

## Virtualna privatna mreža (VPN)

| Postavka | Zadano | Vrijednosti i napomene |
| --- | --- | --- |
| **Omogući VPN** | Ne |  |
| **Usluge** | **ZeroTier** | **ZeroTier** ili **Tailscale**. |
| **ID mreže** (ZeroTier) | prazno | Iz vašeg vlastitog ZeroTier kontrolera. |
| **Auth ključ** / **Naziv računala (neobavezno)** (Tailscale) | prazno | Ili se prijavite gumbom **Prijava putem weba**, ili na kartici **Fleet Manager** nakon uparivanja. |

## Dinamički DNS

| Postavka | Zadano | Vrijednosti i napomene |
| --- | --- | --- |
| **Omogućiti dinamički DNS?** | Ne |  |
| **DNS sustav** | `noip` | `generic` (s **DNS URL**), `noip`, `dyndns`, `duck`. |
| Korisničko ime, **Lozinka**, **Alias** | prazno | Od vašeg DNS pružatelja. |

## Mreže

| Postavka | Zadano | Vrijednosti i napomene |
| --- | --- | --- |
| **Prioritet mreže** | usmjeravanje sustava | **Prioritet WiFi-ja (unutarnji način)**, **Prioritet modema (vanjski način)** ili **Automatski (zadano sustava)**. |

## Upravljanje flotom

| Postavka | Zadano | Vrijednosti i napomene |
| --- | --- | --- |
| **Naziv uređaja** | prazno | Prikazuje se u Fleet Manageru. Bez njega se koristi naziv računala. |

## Korisnici

| Postavka | Vrijednosti i napomene |
| --- | --- |
| **Uloga** | **Administrator - puni pristup** ili **Samo čitanje - samo pregled**. Prvi korisnik mora biti administrator. |

## Aplikacija

| Postavka | Zadano | Vrijednosti i napomene |
| --- | --- | --- |
| **Port poslužitelja** | `80` | 80 ili više. **Pošalji i ponovno pokreni poslužitelj** primjenjuje ga; adresa postaje `http://<device>:<port>/`. |
| **Jezik** | Jezik preglednika | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 |
| **Tamna tema** |  |  |
| **Zapisivanje**: popis zapisa / vremenski raspon | **Svi zapisi** / **Zadnja 2 sata** | Vidi [Prikupljanje zapisa](https://docs.uavmatrix.com/hr/troubleshooting/collect-logs/). |

**Baza podataka** nudi **Sigurnosno kopiraj bazu podataka**, **Vrati bazu podataka** (datoteku `.db`) i **Resetiraj bazu podataka**, koji briše sve postavke.

Source: https://docs.uavmatrix.com/hr/reference/settings/
