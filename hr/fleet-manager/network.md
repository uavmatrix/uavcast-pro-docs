# Mreža i VPN

> Uključite privatni WireGuard VPN vaše organizacije u aplikaciji Fleet Manager, spojite dronove i prijenosna računala zemaljskih stanica te upravljajte tablicom uređaja.

Svaka organizacija može imati vlastiti privatni VPN: WireGuard mesh mrežu između vaših dronova i zemaljskih stanica, kojom upravlja Fleet Manager. Na njoj svaki uređaj dobiva fiksnu adresu `100.x.y.z` i može izravno doseći ostale, bilo da je na 4G, Wi-Fi ili satelitu, bez prosljeđivanja portova i javnih IP adresa.

Aplikacija Fleet Manager preko te mreže usmjerava [dodjele streamova](https://docs.uavmatrix.com/hr/fleet-manager/network/stream-bindings/): video i MAVLink s drona na prijenosna računala na kojima piloti pokreću QGroundControl ili Mission Planner.

Sve je to na stranici **Mreža** (bočna traka **Upravljanje flotom → Mreža**).

## Kada mi treba VPN?

VPN je **izborni**: Fleet Manager prikazuje, mapira i upravlja dronovima i bez njega, preko vlastite šifrirane veze drona. Uključite ga kad želite da streamovi stignu do zemaljskih stanica.

| Preporučen VPN | VPN nije potreban |
| --- | --- |
| Dron i zemaljska stanica na različitim mrežama (4G, udaljene lokacije) | Dron i zemaljska stanica na istom lokalnom Wi-Fi-ju |
| Želite izravan prijenos videa i telemetrije | Koristite izravnu USB ili serijsku telemetrijsku vezu |
| Trebate šifrirane veze između lokacija | Testirate u kontroliranom okruženju |
| Radite na više lokacija |  |

## Uključivanje VPN-a

Samo vlasnici i administratori.

1. Otvorite **Mreža**. Ako je VPN isključen, stranica prikazuje **Uključite VPN mrežu** s onim što vam daje: sigurne veze temeljene na WireGuardu, streaming videa i telemetrije s niskim kašnjenjem i rad na bilo kojoj mreži.
2. Odaberite gumb **Uključite VPN mrežu**.

![Stranica Mreža prije uključivanja VPN-a s karticom Uključite VPN mrežu za organizaciju bez VPN-a](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--enable.webp)

*Stranica Mreža prije uključivanja VPN-a, s tri prednosti i gumbom Uključite VPN mrežu.*

Kad je VPN uključen, stranica prikazuje četiri brojača (**Ukupno uređaja**, **Na mreži**, **Dronovi**, **Zemaljske stanice**) i tri kartice: **Uređaji**, **Dodjele streamova** i **Postavke**.

![Stranica Mreža, kartica Uređaji sa statusnim brojačima i tablicom spojenih uređaja](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network.webp)

*Mreža → Uređaji za veliki operater: Ukupno uređaja 51, Na mreži 39, Dronovi 44, Zemaljske stanice 7 i tablica Spojeni uređaji.*

## Dodavanje dronova na VPN

Dronovima nikad ne treba ručna naredba. Postoje dva načina:

- **Pri uparivanju.** Ako je VPN uključen prije uparivanja, korak **VPN veza** čarobnjaka spaja dron. Vidi [Dodavanje prvog drona](https://docs.uavmatrix.com/hr/fleet-manager/pair-uav/).
- **Pošalji na dron.** Za dronove uparene prije uključivanja VPN-a kartica **Pošalji na dron** na kartici **Uređaji** navodi svaki dron koji nije na vašoj mreži. Uz dron odaberite **Spoji** da mu pošaljete postavke VPN-a. Dron mora biti na mreži.

Ako je dron već na drugoj Tailscale mreži, ima oznaku **Postojeći VPN**. Tada **Spoji** traži potvrdu (**Otkrivena je postojeća VPN veza**), a **Zamijeni i spoji** prebacuje ga na mrežu vaše organizacije.

Dron se pojavljuje u tablici **Spojeni uređaji** s vrstom **UAV** i svojom VPN adresom, a na stranici drona pojavljuje se gumb **Otvori preko VPN-a**.

## Dodavanje zemaljskih stanica na VPN

Zemaljske stanice pridružuju se jednom naredbom za Tailscale iz **Spoji uređaj**. Slijedite [Spajanje zemaljske stanice](https://docs.uavmatrix.com/hr/fleet-manager/connect-gcs/).

## Spojeni uređaji

Tablica prikazuje svaki uređaj na mreži:

| Stupac | Prikazuje |
| --- | --- |
| **Status** | Na mreži ili izvan mreže na VPN-u |
| **Uređaj** | Naziv i naziv hosta |
| **Vrsta** | **UAV**, **GCS** ili **Nepoznato**. Nepoznati uređaji imaju gumb **Konfiguriraj**. |
| **IP adresa** | VPN adresa uređaja (`100.x.y.z`) |
| **Zadnja prijava** | Kad je uređaj zadnji put viđen na mreži |

Odaberite **Sinkroniziraj** za osvježavanje popisa s VPN poslužitelja. Izbornik radnji svakog retka ima:

- **Preimenuj**: čitljiv naziv, na primjer „Terensko prijenosno računalo – Tim Sjever”.
- **Promijeni vrstu**: prebacuje između **UAV**, **GCS** i **Nepoznato**. Za UAV odaberite koji je to upareni dron.
- **Ukloni uređaj**: uklanja uređaj s mreže. Za dron aplikacija Fleet Manager mu šalje naredbu da napusti VPN, a njegove dodjele streamova se uklanjaju.

### Konfiguriranje nepoznatog uređaja

Nove zemaljske stanice pojavljuju se kao **Nepoznato**, a traka broji uređaje koje treba konfigurirati. Odaberite **Konfiguriraj** i odgovorite na pitanje **Koja je ovo vrsta uređaja?**

- **Zemaljska kontrolna stanica (GCS):** računalo na kojem radi QGroundControl, Mission Planner ili slični softver. Ono će **primati** video i telemetriju i postaje dostupno za dodjele streamova.
- **Dron / UAV:** dron s aplikacijom UAVcast-Pro. Odaberite koji je to upareni dron, kako biste mogli upravljati njegovim streamingom.

Odaberite **Nastavi**, zatim **Dovrši postavljanje**.

## Kartica Postavke

**Opasna zona → Izbriši mrežu** trajno briše VPN mrežu, sve spojene uređaje, sve autentikacijske ključeve i sve dodjele streamova. Uređaji ispadaju s mreže, a svaku zemaljsku stanicu i svaki dron morali biste ponovno spojiti.

Brisanje mreže ujedno isključuje VPN za organizaciju, a dronovi na mreži dobivaju naredbu da napuste VPN. Stranica Mreža tada ponovno prikazuje **Uključite VPN mrežu**, što stvara novu, praznu mrežu. Ne postoji zaseban prekidač za isključivanje VPN-a: način za to je **Izbriši mrežu**.

## Zahtjevi za mrežu

| Uređaj | Treba odlaznu vezu |
| --- | --- |
| Dron (veza s aplikacijom Fleet Manager) | HTTPS (TCP 443) prema `fleet-manager.uavmatrix.com`, TCP 8883 za MQTT preko TLS-a |
| Dron i zemaljska stanica (VPN) | HTTPS (TCP 443) prema `vpn-connect.uavmatrix.com`, uz UDP za WireGuard. Tailscale podrazumijevano koristi UDP 41641. |

Većina mobilnih i uredskih mreža to dopušta. Ako se uređaji spoje na VPN, ali se ne mogu međusobno doseći, vidi [VPN spojen, ali dron nije dostupan](https://docs.uavmatrix.com/hr/troubleshooting/vpn-cant-reach-drone/).

Kad se dva uređaja ne mogu izravno doseći preko UDP-a, njihov promet preusmjerava se preko javnih DERP relejnih poslužitelja usluge Tailscale preko HTTPS-a (TCP 443). Ostaje šifriran od kraja do kraja, ali relej dodaje kašnjenje, pa gdje možete dopustite odlazni UDP.

Source: https://docs.uavmatrix.com/hr/fleet-manager/network/
