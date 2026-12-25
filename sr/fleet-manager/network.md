# Mreža i VPN

> Uključite privatnu WireGuard VPN mrežu organizacije u aplikaciji Fleet Manager, povežite dronove i laptopove zemaljskih stanica i upravljajte tabelom uređaja.

Svaka organizacija može imati sopstveni privatni VPN: WireGuard mesh mrežu koja povezuje vaše dronove i zemaljske stanice, a kojom upravlja Fleet Manager. Na njoj svaki uređaj dobija stalnu adresu `100.x.y.z` i može direktno da dosegne ostale, bilo da je na 4G, Wi-Fi ili satelitu, bez prosleđivanja portova i javnih IP adresa.

Fleet Manager koristi ovu mrežu za usmeravanje [dodela strimova](https://docs.uavmatrix.com/sr/fleet-manager/network/stream-bindings/): videa i MAVLink-a sa drona do laptopova na kojima piloti pokreću QGroundControl ili Mission Planner.

Sve ovo je na stranici **Mreža** (u bočnoj traci **Upravljanje flotom → Mreža**).

## Kada mi treba VPN?

VPN je **opcion**: Fleet Manager prikazuje, mapira i kontroliše dronove i bez njega, preko sopstvene šifrovane veze drona. Uključite ga kada želite da strimovi stižu do zemaljskih stanica.

| Preporučen VPN | VPN nije potreban |
| --- | --- |
| Dron i zemaljska stanica su na različitim mrežama (4G, udaljene lokacije) | Dron i zemaljska stanica su na istom lokalnom Wi-Fi-ju |
| Želite direktan strim videa i telemetrije | Koristite direktnu USB ili serijsku telemetrijsku vezu |
| Treba vam šifrovana veza između lokacija | Testirate u kontrolisanom okruženju |
| Radite na više lokacija |  |

## Uključivanje VPN-a

Samo vlasnici i administratori.

1. Otvorite **Mreža**. Ako je VPN isključen, stranica prikazuje **Uključi VPN mrežu** sa onim što dobijate: bezbedne veze zasnovane na WireGuard-u, strimovanje videa i telemetrije sa malim kašnjenjem i rad na bilo kojoj mreži.
2. Izaberite **Uključi VPN mrežu**.

![Stranica Mreža sa karticom Uključi VPN mrežu za organizaciju bez VPN-a](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--enable.webp)

*Stranica Mreža pre uključivanja VPN-a, sa tri prednosti i dugmetom Uključi VPN mrežu.*

Kada je VPN uključen, stranica prikazuje četiri brojača (**Ukupno uređaja**, **Na mreži**, **Dronovi**, **Zemaljske stanice**) i tri jezička: **Uređaji**, **Dodele strimova** i **Podešavanja**.

![Stranica Mreža, jezičak Uređaji sa brojačima statusa i tabelom povezanih uređaja](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network.webp)

*Mreža → Uređaji za veliki operater: Ukupno uređaja 51, Na mreži 39, Dronovi 44, Zemaljske stanice 7, i tabela Povezani uređaji.*

## Dodavanje dronova na VPN

Dronovima nikada ne treba ručna komanda. Postoje dva načina:

- **Pri uparivanju.** Ako je VPN uključen pre uparivanja, korak **VPN veza** čarobnjaka dodaje dron na mrežu. Pogledajte [Dodavanje prvog drona](https://docs.uavmatrix.com/sr/fleet-manager/pair-uav/).
- **Pošalji na dron.** Za dronove uparene pre nego što je VPN uključen, kartica **Pošalji na dron** na jezičku **Uređaji** navodi svaki dron koji nije na vašoj mreži. Izaberite **Poveži** pored drona da mu pošaljete VPN podešavanja. Dron mora biti na mreži.

Ako je dron već na drugoj Tailscale mreži, ima oznaku **Postojeći VPN**. **Poveži** zatim traži potvrdu (**Otkrivena je postojeća VPN veza**), a **Zameni i poveži** premešta ga na mrežu vaše organizacije.

Dron se pojavljuje u **Povezani uređaji** sa tipom **UAV** i svojom VPN adresom, a stranica drona dobija dugme **Otvori preko VPN-a**.

## Dodavanje zemaljskih stanica na VPN

Zemaljske stanice se priključuju jednom Tailscale komandom iz **Poveži uređaj**. Pratite [Povezivanje zemaljske stanice](https://docs.uavmatrix.com/sr/fleet-manager/connect-gcs/).

## Povezani uređaji

Tabela prikazuje svaki uređaj na mreži:

| Kolona | Prikazuje |
| --- | --- |
| **Status** | Na mreži ili van mreže na VPN-u |
| **Uređaj** | Ime i ime hosta |
| **Tip** | **UAV**, **GCS** ili **Nepoznato**. Nepoznati uređaji imaju dugme **Konfiguriši**. |
| **IP adresa** | VPN adresa uređaja (`100.x.y.z`) |
| **Poslednje javljanje** | Kada je uređaj poslednji put viđen na mreži |

Izaberite **Sinhronizuj** da osvežite spisak sa VPN servera. Meni radnji u svakom redu ima:

- **Preimenuj**: čitljivo ime, na primer „Terenski laptop – Tim Sever“.
- **Promeni tip**: prebacujete se između **UAV**, **GCS** i **Nepoznato**. Za UAV izaberite koji je uparen dron.
- **Ukloni uređaj**: uklanja uređaj sa mreže. Za dron, Fleet Manager mu javlja da napusti VPN, a njegove dodele strimova se uklanjaju.

### Konfigurisanje nepoznatog uređaja

Nove zemaljske stanice se pojavljuju kao **Nepoznato**, a baner broji uređaje koje treba konfigurisati. Izaberite **Konfiguriši** i odgovorite na pitanje **Koji je ovo tip uređaja?**

- **Zemaljska kontrolna stanica (GCS):** računar na kome radi QGroundControl, Mission Planner ili sličan softver. Služi za **prijem** videa i telemetrije i postaje dostupan za dodele strimova.
- **Dron / UAV:** dron sa UAVcast-Pro. Izaberite koji je uparen dron, da biste mogli da upravljate njegovim strimovanjem.

Izaberite **Nastavi**, pa **Završi podešavanje**.

## Jezičak Podešavanja

**Opasna zona → Izbriši mrežu** trajno briše VPN mrežu, sve povezane uređaje, sve ključeve za autentifikaciju i sve dodele strimova. Uređaji ispadaju sa mreže, pa biste morali ponovo da povežete svaku zemaljsku stanicu i svaki dron.

Brisanje mreže takođe isključuje VPN za organizaciju, a dronovi na mreži dobijaju poruku da napuste VPN. Stranica Mreža zatim ponovo prikazuje **Uključi VPN mrežu**, što pravi novu, praznu mrežu. Ne postoji poseban prekidač za isključivanje VPN-a: za to služi **Izbriši mrežu**.

## Zahtevi za mrežu

| Uređaj | Treba mu izlazni saobraćaj |
| --- | --- |
| Dron (veza sa aplikacijom Fleet Manager) | HTTPS (TCP 443) ka `fleet-manager.uavmatrix.com`, TCP 8883 za MQTT preko TLS-a |
| Dron i zemaljska stanica (VPN) | HTTPS (TCP 443) ka `vpn-connect.uavmatrix.com`, i UDP za WireGuard. Tailscale podrazumevano koristi UDP 41641. |

Većina mobilnih i kancelarijskih mreža to dozvoljava. Ako se uređaji priključe na VPN, ali ne mogu da se dosegnu, pogledajte [VPN je povezan, ali dron nije dostupan](https://docs.uavmatrix.com/sr/troubleshooting/vpn-cant-reach-drone/).

Kada dva uređaja ne mogu direktno da se dosegnu preko UDP-a, njihov saobraćaj ide preko javnih DERP relej servera Tailscale-a preko HTTPS-a (TCP 443). Ostaje šifrovan od kraja do kraja, ali relej dodaje kašnjenje, pa gde možete dozvolite izlazni UDP saobraćaj.

Source: https://docs.uavmatrix.com/sr/fleet-manager/network/
