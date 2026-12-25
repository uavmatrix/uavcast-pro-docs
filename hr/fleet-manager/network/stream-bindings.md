# Dodjele streamova

> Usmjerite video i MAVLink s bilo kojeg drona na bilo koju zemaljsku stanicu preko VPN-a, saznajte kako Fleet Manager dodjeljuje UDP portove te kako postaviti QGC i Mission Planner.

Dodjela streama govori dronu da svoj video i telemetriju šalje jednoj zemaljskoj stanici preko VPN-a vaše organizacije. Jedan dron može slati stream na više zemaljskih stanica, a jedna zemaljska stanica može primati više dronova. Fleet Manager odabire portove tako da se streamovi nikad ne sudare.

## Prije početka

- [VPN uključen](https://docs.uavmatrix.com/hr/fleet-manager/network/#enable-vpn) i dron na VPN-u (vrsta **UAV** u tablici **Spojeni uređaji**).
- Zemaljska stanica je [spojena i postavljena kao **GCS**](https://docs.uavmatrix.com/hr/fleet-manager/connect-gcs/).
- Uloga **Vlasnik** ili **Administrator**.
- Dron je **na mreži**. Fleet Manager odmah šalje nova odredišta aplikaciji UAVcast-Pro i čeka da je ona potvrdi.

## Dodavanje dodjele

1. Idite na **Mreža → Dodjele streamova** i odaberite **Dodaj dodjelu**.
2. U dijalogu **Dodaj dodjelu streama** odaberite dron i zemaljsku stanicu u poljima **Dron** i **Zemaljska stanica**.
3. Odaberite **Stvori dodjelu**.

![Dijalog Dodaj dodjelu streama s odabirom drona i zemaljske stanice te napomenom o automatskim portovima](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--add-binding.webp)

*Dijalog Dodaj dodjelu streama s odabranim dronom i zemaljskom stanicom te napomenom da se portovi dodjeljuju automatski.*

Dodjela se pojavljuje u tablici s uključenim prekidačima **Video** i **Telemetrija** te svojim **Portovima** (video / telemetrija). UAVcast-Pro počinje slati unutar nekoliko sekundi.

Ako dron ne potvrdi unutar 15 sekundi, Fleet Manager otkazuje dodjelu uz poruku **Slanje konfiguracije dronu nije uspjelo - možda je izvan mreže**. Provjerite je li dron na mreži i pokušajte ponovno.

## Kako se dodjeljuju portovi

Portovi se broje **po zemaljskoj stanici**. Svaka dodjela dobiva vlastiti blok UDP portova na toj zemaljskoj stanici, pa se dronovi nikad ne preklapaju:

- **video** port za kameru 1, a za **kameru 2** (dvostruki stream) i **zvuk** slijede još portovi, koje aplikacija UAVcast-Pro šalje sljedećim portovima nakon video porta;
- port za **telemetriju** (MAVLink).

Prva dodjela na zemaljskoj stanici koristi zadane vrijednosti: video **5600** i telemetriju **14550**. Sljedeće dodjele dobivaju sljedeći slobodni blok.

Nekoliko posljedica vrijedi znati:

- **Svaka zemaljska stanica počinje sa zadanim vrijednostima.** Isti dron može imati različite portove na dva prijenosna računala, ovisno o tome što koje računalo još prima.
- **Oslobođeni portovi ponovno se koriste.** Uklanjanjem dodjele oslobađa se njezin blok za sljedeću novu dodjelu tom prijenosnom računalu.
- **Portovi ne prate dron.** Uklanjanje i ponovno dodavanje dodjele može donijeti druge portove. Uvijek pročitajte stupac **Portovi** prije postavljanja softvera zemaljske stanice.
- Portove dodjeljuje Fleet Manager i ne mogu se uređivati u aplikaciji.
- **Video port (kamera 2)** postavljen ručno na dronu zadržava se kad Fleet Manager ažurira odredišta samo iz aplikacije UAVcast-Pro 6.5.3. Na ranijim verzijama sljedeće ažuriranje ga briše.

## Postavljanje softvera zemaljske stanice

Upotrijebite portove iz stupca **Portovi** dodjele. Stream stiže s VPN adrese drona.

**QGroundControl**

- **Telemetrija:** QGroundControl podrazumijevano sluša UDP 14550, pa se prvi dron spaja sam. Za više dronova otvorite **Application Settings → Comm Links**, dodajte vezu vrste **UDP** s telemetrijskim portom dodjele i spojite je.
- **Video:** u **Application Settings → Video** (pod **General** u starijim verzijama) postavite **Source** na **UDP h.264 Video Stream**, a UDP port na video port dodjele (**UDP URL** `0.0.0.0:<port>` u novijim verzijama). QGroundControl prikazuje jedan video u isto vrijeme; za gledanje više dronova pokrenite drugu instancu ili za ostale upotrijebite video player.

**Mission Planner**

- **Telemetrija:** u padajućem izborniku za spajanje u gornjem desnom kutu odaberite **UDP**, odaberite **Connect** i unesite telemetrijski port dodjele. Za više dronova spojite se po jednom za svaki port; Mission Planner prikazuje svako vozilo prema ID-u sustava.
- **Video:** desnom tipkom kliknite HUD, odaberite **Video → Set GStreamer Source** i unesite cjevovod koji sluša video port dodjele. Točan cjevovod vidi u [Mission Planner](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/mission-planner/).

> **Svakom dronu dajte vlastiti MAVLink ID sustava**
>
> Kad jedna zemaljska stanica prima više dronova, svaki kontroler leta treba jedinstven `SYSID_THISMAV` (ArduPilot) ili `MAV_SYS_ID` (PX4). Inače zemaljska stanica ih miješa.

Više o radu s mnogo vozila s jedne stanice: [Stream na više zemaljskih stanica](https://docs.uavmatrix.com/hr/guides/multiple-ground-stations/).

## Pauziranje ili uklanjanje dodjele

- Isključite prekidač **Video** ili **Telemetrija** u tablici da zaustavite taj stream bez gubitka dodjele i njezinih portova. Učinite to dok je dron na mreži da primi promjenu.
- Odaberite ikonu koša da uklonite dodjelu. Portovi postaju slobodni za sljedeću dodjelu toj zemaljskoj stanici.

Za traženje dodjela u velikoj floti koristite okvir za pretraživanje i filtar **Status videa** (**Sav video**, **Video uključen**, **Video isključen**).

![Tablica Dodjele streamova s popisom dronova, zemaljskih stanica, prekidačima videa i telemetrije te portovima](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Kartica Dodjele streamova: svaka dodjela prikazuje dron, zemaljsku stanicu, prekidače Video i Telemetrija te portove.*

## Dodjele na stranici drona

Na [stranici drona](https://docs.uavmatrix.com/hr/fleet-manager/fleet/uav-details/#connected-ground-stations) svaki dron navodi svoje zemaljske stanice pod **Spojene zemaljske stanice**, s istim prekidačima i gumbima **Pauziraj** / **Nastavi**. **Dodaj GCS** ondje stvara dodjelu na isti način kao **Dodaj dodjelu** ovdje, s prvim slobodnim portovima na toj zemaljskoj stanici.

## Stream ne stiže?

Vidi [Nema telemetrije u zemaljskoj stanici](https://docs.uavmatrix.com/hr/troubleshooting/no-telemetry-in-gcs/) i [Nema videa u zemaljskoj stanici](https://docs.uavmatrix.com/hr/troubleshooting/no-video-in-gcs/). Uobičajeni uzroci jesu vatrozid na prijenosnom računalu koji blokira dolazni UDP, softver zemaljske stanice koji sluša krivi port ili stream isključen u dodjeli.

Source: https://docs.uavmatrix.com/hr/fleet-manager/network/stream-bindings/
