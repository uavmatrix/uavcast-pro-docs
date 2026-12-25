# Podešavanja aplikacije, zapisi i rezervne kopije

> Promenite veb port i jezik programa UAVcast-Pro, preuzmite zapise za podršku uz režim za otklanjanje grešaka i napravite, vratite ili resetujte bazu podešavanja sa stranice Aplikacija.

Stranica **Aplikacija** sadrži sve o samom programu UAVcast-Pro: licencu, ažuriranja, podešavanja interfejsa, preuzimanje zapisa i bazu podešavanja. Stranicu vidi samo administrator, a to je jedina koja radi i pre nego što se uređaj licencira. Otvorite **Upravljanje → Aplikacija**.

![Stranica Aplikacija sa Upravljanjem licencama i Ažuriranjem aplikacije levo, i karticama Podešavanja, Beleženje i Baza podataka desno](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application.webp)

*Upravljanje → Aplikacija.*

| Kartica | Opisano u |
| --- | --- |
| **Upravljanje licencama** | [Licenciranje i aktivacija](https://docs.uavmatrix.com/sr/get-started/license-activation/) |
| **Ažuriraj aplikaciju** | [Ažuriranje programa UAVcast-Pro](https://docs.uavmatrix.com/sr/get-started/updating/) |
| **Podešavanja**, **Beleženje**, **Baza podataka** | Ova stranica |

## Podešavanja

| Podešavanje | Podrazumevano | Vrednosti | Napomene |
| --- | --- | --- | --- |
| **Pogledajte uputstvo** |  |  | Ponovo pokreće vođeni obilazak interfejsa. |
| **Tamna tema** | Uključeno | Uključeno, isključeno | Čuva se za svaki pregledač. Isto i u prekidaču teme u gornjoj traci. |
| **Port servera** | `80` | 1–65535 | Port veb-interfejsa. Pogledajte ispod. |
| **Jezik** | Jezik pregledača, inače engleski | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 | Isto i u korisničkom meniju pri dnu bočne trake. |

### Promena porta veb-interfejsa

1. Unesite novi port u **Port servera**.
2. Izaberite **Pošalji i ponovo pokreni server**. Pojaviće se dijalog sa **Novi URL**, na primer `http://192.168.1.50:8080`.
3. Sačekajte nekoliko sekundi i otvorite novi URL.

Sačuvane oznake i veze na staru adresu prestaju da rade. Promenjen port prikazuje upozorenje *The server port has been changed from the default port 80.* Od programa UAVcast-Pro 6.5.3 port se zadržava pri ažuriranju; ranije verzije su ga vraćale na 80.

## Beleženje

UAVcast-Pro beleži svaku uslugu posebno. Kad nešto krene naopako, preuzmite zapise i pošaljite ih podršci.

1. Uključite **Režim za otklanjanje grešaka** da dobijete više detalja. Ponovite problem.
2. U polju **Izaberite zapise za preuzimanje** ostavite **Svi zapisi** ili izaberite jednu uslugu.
3. U polju **Izaberite vremenski opseg** izaberite period koji obuhvata problem (od **Poslednjih 10 minuta** do **Sve vreme**).
4. Izaberite **Preuzmi**. Dobićete zip datoteku.
5. Pošaljite je e-poštom na [support@uavmatrix.com](mailto:support@uavmatrix.com) uz kratak opis šta se dogodilo. Zatim ponovo isključite **Režim za otklanjanje grešaka**.

Preuzimanje sadrži snimak `diagnostics.txt` (podešavanja, serijske portove, događaje napajanja i USB-a) koji ubrzava podršku.

| Zapis | Obuhvata |
| --- | --- |
| **Mavlink menadžer**, **Mavlink izdavač** | Veza sa kontrolerom leta, prosleđivanje ka zemaljskim stanicama |
| **Server kamere**, **Detektor kamere** | Video pipeline, otkrivanje kamere |
| **Menadžer modema**, **Detektor modema** | Veza modema, pokušaji APN-a |
| **VPN menadžer** | ZeroTier i Tailscale |
| **NTRIP klijent** | RTK korekcije |
| **DNS menadžer** | Ažuriranja dinamičkog DNS-a |
| **Upravljanje licencama** | Aktivacija i provera licence na svaka 4 sata |
| **Ažuriranje aplikacije**, **Instalacioni program aplikacija** | Ažuriranja i instalacije |
| **Backend API server** | Interni API |

**Očisti sve zapise** briše sve datoteke zapisa. Ne može se vratiti, pa to uradite pre nego što ponovite problem ako želite čist zapis. Na dronu se zapisi nalaze u `/opt/uavcast-pro/logs`.

Svaka stranica ima i konzolu **Zapisi akcija** koja prikazuje živi zapis usluge te stranice.

## Baza podataka

Sva podešavanja (zemaljske stanice, kontroler leta, kamera, modem, VPN, NTRIP, korisnici, kontrolne table, injektori, podaci o licenci) nalaze se u jednoj SQLite bazi, `/opt/uavcast-pro/uavcast.db`.

| Radnja | Šta radi |
| --- | --- |
| **Napravi rezervnu kopiju baze podataka** | Preuzima bazu kao `uavcast_backup.db`. |
| **Vrati bazu podataka** | Otprema `.db` rezervnu kopiju i zamenjuje trenutna podešavanja, uključujući i korisnike. |
| **Resetuj bazu podataka** | Vraća podešavanja zemaljskih stanica, kontrolera leta, kamere, VPN-a i dinamičkog DNS-a na podrazumevana. Korisnici, licenca, modem, NTRIP, podešavanja snimanja, kontrolne table, injektori i uparivanje sa Fleet Managerom ostaju. Ne može se poništiti. |

Koristite rezervne kopije da sačuvate proverenu konfiguraciju pre izmena ili da drugi dron podesite na isti način. Posle vraćanja izvršite ponovno pokretanje uređaja da bi se sve usluge pokrenule sa vraćenim podešavanjima.

> **Vraćanje na drugi hardver**
>
> Podaci o licenci u bazi vezani su za uređaj sa kog potiču. Posle vraćanja rezervne kopije na drugom Raspberry Pi-ju ili SD kartici aktivirajte licencu na novom uređaju. Vraćanje takođe prenosi korisnike i lozinke iz rezervne kopije.

Source: https://docs.uavmatrix.com/sr/uavcast-pro/application-settings/
