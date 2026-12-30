# Sigurnost i privatnost

> Kako aplikacija Fleet Manager štiti dronove certifikatima po dronu, provodi uloge po organizaciji i čuva podatke.

Ova stranica je za ljude koji moraju odobriti aplikaciju Fleet Manager: sigurnosne službenike, IT i voditelje operacija.

## Veza s dronom

- **Certifikati klijenta po dronu.** Pri uparivanju Fleet Manager svakom dronu izdaje vlastiti TLS klijentski certifikat. Dron ga koristi za spajanje na MQTT posrednika na portu **8883**, jedinom javnom ulazu posrednika. Nema zajedničke lozinke.
- **Svaki dron smije koristiti samo svoje teme.** Identitet certifikata je ID uređaja drona, a posrednik dopušta dronu da objavljuje i pretplaćuje se samo na vlastite teme. Jedan kompromitirani dron ne može čitati niti upravljati drugim.
- **Samo odlazna veza.** Dronovi se spajaju prema aplikaciji Fleet Manager. Ne otvarate dolazne portove na dronu ni na njegovoj mreži.
- **Kratak prozor za uparivanje.** Kodovi za uparivanje su 8 nasumičnih znamenki, vrijede 5 minuta i mogu se iskoristiti jednom. Provjere koda su ograničene (10 provjera i 5 pokušaja uparivanja po korisniku u minuti). Certifikat drona izdaje se samo dok se dron prvi put ne spoji, a nikad kasnije od 15 minuta nakon isteka koda.
- **Nadogradnje certifikata.** Kad Fleet Manager pooštri shemu certifikata, stariji dronovi se označavaju **Potrebno ponovno uparivanje** umjesto da se bez provjere prihvaćaju.

## Pristup dronovima sa zemaljske stanice

- Fleet Manager više ne vodi vlastiti VPN. Zemaljska stanica dolazi do drona preko izravne veze drona ili vlastitog VPN-a drona. Pogledajte [Spajanje zemaljske stanice](https://docs.uavmatrix.com/hr/fleet-manager/connect-gcs/).
- Izravna veza odobrava se po dronu, na samom dronu u UAVcast-Pro, pa zemaljska stanica jedne organizacije nikad ne dolazi do drona druge organizacije.

## Kontrola pristupa

- Prijava ide preko vašeg UAVmatrix računa. Fleet Manager ne sprema lozinke.
- Tri uloge po organizaciji (Vlasnik, Administrator, Promatrač), provode se na poslužitelju za svaku radnju. Pogledajte [Uloge i dopuštenja](https://docs.uavmatrix.com/hr/fleet-manager/team/roles-and-permissions/).
- SSH terminal i udaljeni pristup UAVcast-Pro ograničeni su na vlasnike i administratore.
- Pozivnice su šifrirane, mogu se iskoristiti jednom i istječu nakon 7 dana.
- UAVmatrix može suspendirati račune ili organizacije koje krše uvjete. Suspendirani korisnici vide **Račun je suspendiran** ili **Organizacija je suspendirana**, s razlogom i kontaktom podrške.

## Podaci koje Fleet Manager sprema

| Podaci | Čuvanje |
| --- | --- |
| Telemetrija (pozicija, visina, brzina, smjer, baterija, način, stanje armiranja, GPS, stanje servisa), jednom u sekundi | Prema postavci čuvanja organizacije: od 7 dana do godine dana (zadano godina dana). Nakon 7 dana sažima se. Briše se kad se dron ukloni. |
| Spremljeni nazivi letova i vremenski rasponi | Dok se ne obrišu ili dok se dron ne ukloni |
| Naredbe poslane dronovima, s tim tko ih je poslao | Dok se dron ne ukloni |
| Zapis aktivnosti (tko je uparivao, uklanjao, pozivao i mijenjao uloge) | Čuva se kad se dronovi ili članovi uklone |
| Misije | Dok se ne obrišu ili dok se organizacija ne obriše |
| Zahtjevi za podršku i njihove snimke zaslona | Čuvaju se za podršku |

Fleet Manager ne sprema video. Video i MAVLink prema zemaljskim stanicama putuju izravno između vaših uređaja, preko izravne veze drona ili vlastitog VPN-a, a Fleet Manager ih ne snima.

Terminal i udaljeni UAVcast-Pro proxy prolaze kroz šifriranu vezu aplikacije Fleet Manager prema dronu. Njihov sadržaj se ne sprema.

## Treće strane

- **Karte:** pločice karte dolaze od tvrtke Esri. Sloj zračnog prostora dolazi od tvrtke OpenAIP preko aplikacije Fleet Manager.
- **FleetBot:** poruke u chatu šalju se tvrtki Anthropic da bi se generirali odgovori. Ništa drugo iz vaše organizacije se ne šalje. Pogledajte [Podrška i FleetBot](https://docs.uavmatrix.com/hr/fleet-manager/support/#ask-fleetbot).
- **Analitika proizvoda i izvješća o greškama:** aplikacija Fleet Manager koristi PostHog za analitiku korištenja, na primjer koje se stranice otvaraju i koji se gumbi koriste, te za prijavljivanje grešaka u aplikaciji.

Source: https://docs.uavmatrix.com/hr/fleet-manager/security/
