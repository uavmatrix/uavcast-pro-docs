# Uvođenje flote dronova u aplikaciju Fleet Manager

> Isplanirajte licence, zatim imenujte, uparite i spojite 20 i više UAVcast-Pro dronova s UAVmatrix Fleet Managerom, uz timske uloge, VPN organizacije i dodjele streamova.

Ovaj vodič prolazi kroz to da se flota, recimo od 20 dronova, uvede u [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/hr/fleet-manager/) u jednom potezu: licence, imenovanje, uparivanje, VPN organizacije i povezivanje zemaljskih stanica s dronovima. Pretpostavlja se da svaki dron već radi s UAVcast-Pro, kontrolerom leta koji je spojen i pristupom internetu.

## Planiranje licenci

Dva pravila određuju može li se dron upariti:

- **Svaki dron treba aktivnu UAVcast-Pro licencu** na uređaju. Jedna licenca može pokriti više dronova: broj **Dopušteni uređaji** jest broj mjesta. Za 20 dronova trebate ukupno 20 mjesta, u jednoj ili više licenci.
- **Licencu mora posjedovati član organizacije** u koju uparujete. Fleet Manager uspoređuje e-mail adresu korisničkog računa u trgovini s kojim je licenca kupljena i e-mail adrese članova. Ako su licence kupljene na drugom računu, pozovite taj račun u organizaciju ili zamolite podršku da doda e-mail kupnje vašem korisniku.

Provjerite to prije dana uparivanja: dron čija licenca pripada nekom izvan organizacije bit će odbijen s porukom **Licencu ne posjeduje nijedan član ove organizacije**.

## Postavljanje organizacije i tima

1. Prijavite se na [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) svojim računom na uavmatrix.com i stvorite organizaciju. Pogledajte [Postavljanje organizacije](https://docs.uavmatrix.com/hr/fleet-manager/set-up-organization/).
2. Pod **Tim** pozovite svoje ljude. Vlasnici i administratori mogu uparivati, upravljati i uklanjati drone; preglednici mogu samo gledati. Pogledajte [Uloge i dopuštenja](https://docs.uavmatrix.com/hr/fleet-manager/team/roles-and-permissions/).
3. Ako imate mnogo dronova, podijelite posao uparivanja na dva ili tri administratora. Svaki korisnik može napraviti 5 uparivanja u minuti; to ograničenje sprječava pogađanje lozinke i usporava jednu osobu koja upari 20 dronova zaredom.

## Imenovanje svakog drona prije uparivanja

Ime koje dron ima u UAVcast-Pro postaje njegovo ime u Fleet Manageru. Dogovorite obrazac, na primjer `SURVEY-01` … `SURVEY-20`, i označite letjelice u skladu s tim.

Na svakom dronu otvorite UAVcast-Pro → **Upravljanje flotom** i upišite **Naziv uređaja**. Bez imena dron se pojavljuje pod imenom računala. Ime kasnije možete promijeniti u Fleet Managera.

## Uparivanje svakog drona

Ponovite za svaki dron. Uz dva prozora preglednika jedan pored drugog (UAVcast-Pro na dronu i Fleet Manager), svako uparivanje traje oko minute.

1. U UAVcast-Pro otvorite **Upravljanje flotom** i pritisnite **Povežite se s Fleet Managerom**. Pojavit će se 8-znamenkasti **Kod za uparivanje**. Vrijedi 5 minuta.
2. U Fleet Manageru idite na **Flota → Upari uređaj**.
3. **Odaberite organizaciju**, zatim **Unesite kod za uparivanje**.
4. **Potvrdite uređaj**: provjerite ime, naziv računala, arhitekturu i verziju UAVcasta, kako biste uparili upravo onaj dron koji mislite.
5. **VPN veza**: označite **Uključi VPN za ovaj dron** ako zemaljske stanice trebaju doseći dron preko VPN-a organizacije. Ako dron već koristi Tailscale, **Zamijeni postojeći VPN mrežom Fleet Managera** ga premješta na mrežu organizacije.
6. **Dovrši uparivanje**. U UAVcast-Pro **Veza s flotom** prelazi u **Povezano**.

![Čarobnjak za uparivanje u Fleet Manageru na koraku Potvrdite uređaj, s imenom drona, nazivom računala, arhitekturom i verzijom UAVcasta](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

*Flota → Upari uređaj, korak Potvrdite uređaj.*

Greške i njihovo značenje: [Kod za uparivanje nije valjan ili je istekao](https://docs.uavmatrix.com/hr/troubleshooting/pairing-code-invalid/). Cijeli čarobnjak opisan je u [Uparivanje prvog UAV-a](https://docs.uavmatrix.com/hr/fleet-manager/pair-uav/).

## Provjera flote

Otvorite **Flota**. Svaki dron treba biti na popisu kao na mreži. Na **Karta flote** svaki se dron pojavljuje na svom GPS položaju kad kontroler leta ima fiks. Dron koji pokazuje **Izvan mreže** nije javio ništa 20 sekundi: pogledajte [Dron je izvan mreže u Fleet Manageru](https://docs.uavmatrix.com/hr/troubleshooting/drone-offline-fleet-manager/).

## Povezivanje zemaljskih stanica

1. Idite na **Mreža** i pritisnite **Uključite VPN mrežu** ako VPN organizacije još nije uključen.
2. Pritisnite **Spoji uređaj**, odaberite **Zemaljska kontrolna stanica (GCS)** i kopirajte **Naredba za spajanje GCS-a**. Pokrenite je u terminalu **na prijenosniku zemaljske stanice**, s instaliranim Tailscaleom. Nemojte je lijepiti u UAVcast-Pro.
3. Prijenosnik se pojavljuje pod **Zemaljske stanice** kad se spoji.
4. Pod **Dodjele streamova** pritisnite **Dodaj dodjelu streama** i povežite svaki dron sa zemaljskom stanicom koja ga treba primati. Dron mora biti na mreži, jer Fleet Manager mu šalje odredište.
5. Svaka dodjela dobiva vlastiti blok portova na toj zemaljskoj stanici: prvi dron koristi zadane portove, 5600 (video) i 14550 (telemetrija), a svaki sljedeći dobiva sljedeći slobodni blok. Postavite softver zemaljske stanice s portovima prikazanim na svakoj dodjeli.

![Stranica Mreža u Fleet Manageru s dodjelama streamova koje povezuju više dronova s jednom zemaljskom stanicom, s automatski dodijeljenim portovima](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Mreža → Dodjele streamova: svaka dodjela prikazuje svoju zemaljsku stanicu te video i telemetrijske portove.*

Detalji: [Spajanje zemaljske stanice](https://docs.uavmatrix.com/hr/fleet-manager/connect-gcs/) i [Dodjele streamova](https://docs.uavmatrix.com/hr/fleet-manager/network/stream-bindings/).

> **Dvostruki tok i zvuk**
>
> Svaka dodjela dobiva vlastiti blok portova na zemaljskoj stanici, s prostorom za drugu kameru drona i zvuk iza njegovog video porta, pa više dronova može dijeliti jednu zemaljsku stanicu.

## Svakodnevni rad

- **Potrebno ponovno uparivanje**: kad Fleet Manager prikaže ovu oznaku, jednom ponovno upari dron iz UAVcast-Pro. Zadržava ime i povijest. Pogledajte [Uklanjanje ili prijenos UAV-a](https://docs.uavmatrix.com/hr/fleet-manager/fleet/remove-or-transfer/).
- **Zamjena SD kartice ili ploče drona sama po sebi ne oslobađa mjesto**: na bilo kojem dronu koji koristi istu licencu odjavite stari uređaj pod **Aplikacija → Upravljanje licencama → Aktivirani uređaji**, pa upari novi.
- **Rad na dronu na daljinu**: stranica s detaljima UAV-a u Fleet Manageru ima terminal, zapise i radnje poput ponovnog pokretanja. Pogledajte [Detalji UAV-a](https://docs.uavmatrix.com/hr/fleet-manager/fleet/uav-details/).

Source: https://docs.uavmatrix.com/hr/guides/fleet-onboarding/
