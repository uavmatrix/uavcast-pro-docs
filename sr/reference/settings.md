# Referenca podešavanja

> Sva podešavanja UAVcast-Pro na jednom mestu sa tačnom oznakom, podrazumevanom vrednošću i opsegom: kontroler leta, NTRIP, zemaljske stanice, kamera, snimanje, modem, VPN.

Svako podešavanje u veb-interfejsu UAVcast-Pro, grupisano po stranicama, sa oznakom kako je prikazuje program i podrazumevanom vrednošću na svežoj instalaciji. Stranice koje podešavanja menjaju uživo primenjuju ih odmah, osim ako nije drugačije navedeno. Stranice o funkcijama detaljno objašnjavaju svaku oblast; ova stranica je za brzo pronalaženje.

## Kontroler leta → Veza

| Podešavanje | Podrazumevano | Vrednosti i napomene |
| --- | --- | --- |
| **Veza uključena** | Uključeno | Uključuje ili isključuje vezu sa kontrolerom leta. |
| **Tip veze** | **USB** | **USB** (sam USB port kontrolera leta) ili **UART / serijski** (TELEM port na GPIO pinovima ili USB-serijski kabl). |
| **Port** | **Automatski** | Automatski pronalazi kontroler leta i prati ga ako se broj uređaja promeni. **Prilagođena putanja…** prima uređaj, na primer `/dev/ttyAMA0`. |
| **Brzina (baud)** | **Automatski** | Mora da se poklapa sa `SERIALx_BAUD` na kontroleru leta. Automatski proba 57600, 115200, 921600, 1500000, 460800, 230400 i 500000. Ne koristi se za USB. |

Dugmad: **Automatsko otkrivanje** (pregledaj sve portove i brzine i sačuvaj rezultat), **Poveži**, **Ponovo pokreni vezu**, **Zaustavi**. Izmene se primenjuju odmah, bez ponovnog pokretanja.

## Kontroler leta → NTRIP / RTK

| Podešavanje | Podrazumevano | Vrednosti i napomene |
| --- | --- | --- |
| **Uključi NTRIP klijent** | Isključeno |  |
| **Host servera** | prazno | Ime hosta NTRIP kastera. |
| **Port** | `2101` | Neki TLS kasteri koriste 2102 ili 443. |
| **Tačka montiranja** | prazno | Izaberite pomoću **Pregledaj tačke montiranja**. |
| **Koristi TLS (HTTPS)** | Isključeno | Za kastere koji zahtevaju TLS. |
| **Korisničko ime** / **Lozinka** | prazno | rtk2go.com: e-pošta kao korisničko ime, bez lozinke. |
| **Šalji GGA uzvodno** | Uključeno | Zahtevaju VRS i kasteri sa najbližom tačkom montiranja. |
| **Interval slanja (sekunde)** | `10` |  |
| **Izvor pozicije** | **Pozicija uživo sa kontrolera leta** | Ili **Fiksna ručno unesena pozicija** (**Geografska širina**, **Geografska dužina**, **Visina (m)**), koja se takođe koristi kao rezerva pre prve GPS fiksacije. |

## Kontroler leta → Injektori

| Podešavanje | Podrazumevano | Vrednosti i napomene |
| --- | --- | --- |
| **Vrsta ulaza** |  | **HTTP**, **UDP** ili **Serijski**. Ne može da se menja posle kreiranja. |
| **MAVLink sysid** | `1` | Isto kao kod kontrolera leta. |
| **MAVLink compid** | `194` | Korisnički sadržaj. |
| **Prefiks naziva** | prazno | Do 8 ASCII znakova, dodaje se ispred svakog naziva signala. |
| **Ograničenje brzine (Hz po signalu)** |  | Najveći broj uzoraka u sekundi po nazivu signala. |
| **Protokol** (UDP, serijski) |  | **Ključ=Vrednost (po redovima)** ili **JSON** (`{name, value}`). |
| **Port** / **Adresa za vezivanje** (UDP) |  | Izaberite slobodan port, na primer 14600. `0.0.0.0` = svi interfejsi, `127.0.0.1` = samo lokalno. |
| **Putanja uređaja** / **Brzina (baud)** (serijski) |  | Na primer `/dev/ttyUSB0`; brzina mora da se poklapa sa pošiljaocem. |

## Zemaljske stanice

Jedna kartica za svako odredište.

| Podešavanje | Podrazumevano za novo odredište | Vrednosti i napomene |
| --- | --- | --- |
| **Naziv** | prazno | Do 50 znakova. |
| **Odredišna IP adresa ili host** | prazno | IPv4 adresa. Potrebna je pre nego što se video ili telemetrija mogu uključiti. |
| **Port telemetrije** | `14550` | 1–65535. |
| **Video port** | `5600` | 1–65535. |
| **Video port (kamera 2)** | prazno (= Video port + 1) | Prikazuje se samo kada je **Dvostruki prenos** uključen. |
| **Uključi krajnju tačku** | Uključeno | Isključeno zaustavlja sve prema ovom odredištu: telemetriju, video i zvuk. |
| **Uključi video** | **Isključeno** |  |
| **Uključi telemetriju** | **Isključeno** |  |
| **Samo čitanje** | Isključeno | Zemaljska stanica prima telemetriju, ali ne može ništa da promeni na letelici. Ovo važi od UAVcast-Pro 6.5.3; u ranijim verzijama Samo čitanje ne blokira upis parametara. |

## Kamera → Podešavanja kamere

| Podešavanje | Podrazumevano | Vrednosti i napomene |
| --- | --- | --- |
| **Uključiti kameru?** | Da |  |
| **Izaberi kameru** | Raspberry Pi kamera | Otkrivene CSI i USB kamere. |
| **Rezolucija** | 640×480 | Nude se samo veličine koje kamera podržava. |
| **Izaberite FPS** | **Auto** | Kamera sama bira. |
| **Protok:** | `0` (auto) | 0–10000 kbps. |
| **Brzina oporavka prenosa** | **Auto** | Interval ključnih kadrova. Auto = jedan ključni kadar u sekundi. Brži nivoi se brže oporavljaju od gubitka paketa, ali troše više propusnog opsega. |
| **Rotacija:** / **Podešavanja preslikavanja** | 0°, bez preslikavanja | **Horizontalno preslikavanje**, **Vertikalno preslikavanje**. |
| **Uključiti pregled uživo?** | Da | Pregled na ovoj stranici i na mapi leta. |
| **Prilagođeni pipeline** | probni pipeline | Zamenjuje odredišta zemaljskih stanica. Izostavite prefiks `gst-launch-1.0`. |
| **Omogući prebacivanje kamere preko RC kanala** | Isključeno |  |
| **RC kanal** | 7 | PWM < 1500 = Kamera 1, PWM > 1500 = Kamera 2. |
| **Usaglasi sa rezolucijom kamere 1** | Isključeno | Kamera 2 snima u rezoluciji kamere 1. |
| **Dvostruki prenos** | Isključeno | Šalje oba strima istovremeno. |
| **Zvuk** | Isključeno | Zvuk sa mikrofona u pregledu. |
| **Audio uređaj** | **Automatski (mikrofon kamere ako postoji)** | Ili uređaj za snimanje, ili **Test ton (mikrofon nije potreban)**. |
| **Format** (zvuk) | **Opus** | Ili [AAC](https://docs.uavmatrix.com/sr/uavcast-pro/camera/audio/#aac), za servere za strimovanje i plejere bez podrške za Opus. Zahteva v6.6.5 ili noviji. |
| **Protok** (zvuk) | 64 kbps |  |
| **Pošalji zvuk zemaljskim stanicama** | Isključeno | RTP (Opus ili AAC) ka svakom video odredištu na Video port + 2. |

## Kamera → Snimci → Podešavanja

| Podešavanje | Podrazumevano | Vrednosti i napomene |
| --- | --- | --- |
| **Lokacija skladišta** | **Interno skladište** | USB disk ili SSD, ili **Ili druga fascikla**. |
| **Ostavi slobodno** | 2 GB | 0,5–1000 GB. |
| **Briši najstarije snimke kad ponestane prostora** | Uključeno | Isključeno = snimanje staje kad je disk pun. |
| **Briši snimke starije od** | 0 dana | 0 zadržava snimke dok ne zatreba prostor. |
| **Snimaj automatski kad je armovano** | Uključeno |  |
| **Snimaj kameru 1** / **Snimaj kameru 2** | Uključeno / Uključeno | Kamera 2 samo uz dvostruki prenos. |
| **Dužina fajla** | 1 min | 1–30 minuta po fajlu. |
| **Snimaj telemetriju** | **Dok je armovano** | **Uvek dok je povezano** ili **Isključeno**. |

## Modem

| Podešavanje | Podrazumevano | Vrednosti i napomene |
| --- | --- | --- |
| **Uključiti mobilni modem?** | Da |  |
| **Vrsta modema** | **Tradicionalni (PPP)** | Ili **HiLink**. |
| **Naziv pristupne tačke (APN, neobavezno)** | prazno (**Automatski**) | Ostavite prazno da se automatski otkrije. |
| **Korisničko ime (neobavezno)** / **Lozinka (neobavezno)** | prazno | Većina operatera ne traži nijedno. |
| **PIN kod (neobavezno)** | prazno | PIN za SIM, osim ako je PIN isključen. |

## Virtuelna privatna mreža

| Podešavanje | Podrazumevano | Vrednosti i napomene |
| --- | --- | --- |
| **Uključi VPN** | Ne |  |
| **Servisi** | **ZeroTier** | **ZeroTier** ili **Tailscale**. |
| **ID mreže** (ZeroTier) | prazno | Iz vašeg ZeroTier kontrolera. |
| **Auth ključ** / **Ime hosta (neobavezno)** (Tailscale) | prazno | Ili se prijavite preko **Prijava preko veba**, ili preko kartice **Fleet Manager** posle uparivanja. |

## Dinamički DNS

| Podešavanje | Podrazumevano | Vrednosti i napomene |
| --- | --- | --- |
| **Omogućiti dinamički DNS?** | Ne |  |
| **DNS sistem** | `noip` | `generic` (sa **DNS URL**), `noip`, `dyndns`, `duck`. |
| Korisničko ime, **Lozinka**, **Alias** | prazno | Od vašeg DNS provajdera. |

## Mreže

| Podešavanje | Podrazumevano | Vrednosti i napomene |
| --- | --- | --- |
| **Prioritet mreže** | sistemsko rutiranje | **Prioritet WiFi mreže (režim u zatvorenom)**, **Prioritet modema (režim na otvorenom)** ili **Automatski (podrazumevano sistemsko)**. |

## Upravljanje flotom

| Podešavanje | Podrazumevano | Vrednosti i napomene |
| --- | --- | --- |
| **Naziv uređaja** | prazno | Prikazuje se u aplikaciji Fleet Manager. Bez njega se koristi ime hosta. |

## Korisnici

| Podešavanje | Vrednosti i napomene |
| --- | --- |
| **Uloga** | **Administrator – pun pristup** ili **Samo čitanje – samo pregled**. Prvi korisnik mora da bude administrator. |

## Aplikacija

| Podešavanje | Podrazumevano | Vrednosti i napomene |
| --- | --- | --- |
| **Port servera** | `80` | 80 ili više. **Pošalji i ponovo pokreni server** ga primenjuje; adresa postaje `http://<device>:<port>/`. |
| **Jezik** | Jezik pregledača | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 |
| **Tamna tema** |  |  |
| **Beleženje**: lista zapisa / vremenski opseg | **Svi zapisi** / **Poslednja 2 sata** | Pogledajte [Prikupljanje zapisa](https://docs.uavmatrix.com/sr/troubleshooting/collect-logs/). |

**Baza podataka** nudi **Napravi rezervnu kopiju baze podataka**, **Vrati bazu podataka** (`.db` fajl) i **Resetuj bazu podataka**, koja briše sva podešavanja.

Source: https://docs.uavmatrix.com/sr/reference/settings/
