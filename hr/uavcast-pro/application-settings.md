# Postavke aplikacije, zapisi i sigurnosne kopije

> Promijenite web port i jezik UAVcast-Pro, preuzmite zapise za podršku uz način otklanjanja pogrešaka te sigurnosno kopirajte, vratite ili resetirajte bazu postavki na stranici Aplikacija.

Stranica **Aplikacija** sadrži sve o samom UAVcast-Pro: licencu, ažuriranja, postavke sučelja, preuzimanje zapisa i bazu postavki. Vidljiva je samo administratorima i jedina je stranica koja radi prije nego što je uređaj licenciran. Otvorite **Upravljanje → Aplikacija**.

![Stranica Aplikacija s Upravljanjem licencama i Ažuriraj aplikaciju lijevo te karticama Postavke, Zapisivanje i Baza podataka desno](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application.webp)

*Upravljanje → Aplikacija.*

| Kartica | Opisano u |
| --- | --- |
| **Upravljanje licencama** | [Licenca i aktivacija](https://docs.uavmatrix.com/hr/get-started/license-activation/) |
| **Ažuriraj aplikaciju** | [Ažuriranje UAVcast-Pro](https://docs.uavmatrix.com/hr/get-started/updating/) |
| **Postavke**, **Zapisivanje**, **Baza podataka** | Ova stranica |

## Postavke

| Postavka | Zadano | Vrijednosti | Napomene |
| --- | --- | --- | --- |
| **Krenite u obilazak** |  |  | Ponovno pokreće vođeni obilazak sučelja. |
| **Tamna tema** | Uključeno | Uključeno, isključeno | Sprema se za svaki preglednik. Također je u prekidaču teme na gornjoj traci. |
| **Port poslužitelja** | `80` | 1–65535 | Port web sučelja. Vidi dolje. |
| **Jezik** | Jezik preglednika, inače engleski | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 | Također je u korisničkom izborniku na dnu bočne trake. |

### Promjena porta web sučelja

1. Unesite novi port u polje **Port poslužitelja**.
2. Odaberite **Pošalji i ponovno pokreni poslužitelj**. Dijalog prikazuje **Novi URL**, na primjer `http://192.168.1.50:8080`.
3. Pričekajte nekoliko sekundi i otvorite novi URL.

Spremljene oznake i poveznice na staru adresu prestaju raditi. Promijenjeni port prikazuje upozorenje *Port poslužitelja promijenjen je sa zadanog porta 80.* Od verzije UAVcast-Pro 6.5.3 port se pri ažuriranju zadržava. Ranije verzije vraćale su ga na 80.

## Zapisivanje

UAVcast-Pro zapisuje svaki servis zasebno. Kad nešto ne radi, preuzmite zapise i pošaljite ih podršci.

1. Uključite **Način otklanjanja pogrešaka** za više detalja. Ponovite problem.
2. U polju **Odaberi zapise za preuzimanje** ostavite **Svi zapisi** ili odaberite jedan servis.
3. U polju **Odaberi vremenski raspon** odaberite razdoblje koje obuhvaća problem (od **Zadnjih 10 minuta** do **Sve vrijeme**).
4. Odaberite **Preuzmi**. Dobit ćete zip datoteku.
5. Pošaljite je e-poštom na [support@uavmatrix.com](mailto:support@uavmatrix.com) uz kratak opis što se dogodilo. Nakon toga isključite **Način otklanjanja pogrešaka**.

Preuzimanje sadrži snimku `diagnostics.txt` (postavke, serijske portove, događaje napajanja i USB-a) koja ubrzava podršku.

| Zapis | Obuhvaća |
| --- | --- |
| **Mavlink upravitelj**, **Mavlink izdavač** | Veza s kontrolerom leta, usmjeravanje prema zemaljskim stanicama |
| **Poslužitelj kamere**, **Detektor kamere** | Video cjevovod, otkrivanje kamere |
| **Upravitelj modema**, **Detektor modema** | Veza modema, pokušaji APN-a |
| **VPN upravitelj** | ZeroTier i Tailscale |
| **NTRIP klijent** | RTK korekcije |
| **DNS upravitelj** | Ažuriranja dinamičkog DNS-a |
| **Upravljanje licencama** | Aktivacija i provjera licence svaka 4 sata |
| **Program za ažuriranje aplikacije**, **Instalacijski program aplikacije** | Ažuriranja i instalacije |
| **Backend API poslužitelj** | Unutarnji API |

**Obriši sve zapise** briše sve datoteke zapisa. Ne može se poništiti; učinite to prije nego što ponovite problem ako želite čist zapis. Na dronu se zapisi nalaze u `/opt/uavcast-pro/logs`.

Svaka stranica ima i konzolu **Zapisi radnji** koja prikazuje uživo zapis servisa te stranice.

## Baza podataka

Sve postavke (zemaljske stanice, kontroler leta, kamera, modem, VPN, NTRIP, korisnici, nadzorne ploče, injektori i podaci o licenci) nalaze se u jednoj SQLite bazi podataka, `/opt/uavcast-pro/uavcast.db`.

| Radnja | Što radi |
| --- | --- |
| **Sigurnosno kopiraj bazu podataka** | Preuzima bazu podataka kao `uavcast_backup.db`. |
| **Vrati bazu podataka** | Učitava `.db` sigurnosnu kopiju i zamjenjuje trenutne postavke, uključujući korisnike. |
| **Resetiraj bazu podataka** | Vraća postavke zemaljskih stanica, kontrolera leta, kamere, VPN-a i dinamičkog DNS-a na zadane vrijednosti. Korisnici, licenca, modem, NTRIP, postavke snimanja, nadzorne ploče, injektori i uparivanje s Fleet Managerom ostaju netaknuti. Ne može se poništiti. |

Sigurnosne kopije koristite da prije promjena sačuvate provjerenu konfiguraciju ili da drugi dron postavite jednako. Nakon vraćanja ponovno pokrenite pomoćno računalo da bi se svi servisi pokrenuli s vraćenim postavkama.

> **Vraćanje na drugi hardver**
>
> Podaci o licenci u bazi vezani su uz uređaj s kojeg potječu. Nakon vraćanja sigurnosne kopije na drugi Raspberry Pi ili SD karticu aktivirajte licencu na novom uređaju. Vraćanje također prenosi korisnike i lozinke iz sigurnosne kopije.

Source: https://docs.uavmatrix.com/hr/uavcast-pro/application-settings/
