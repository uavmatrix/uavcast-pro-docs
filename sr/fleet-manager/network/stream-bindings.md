# Dodele strimova

> Usmerite video i MAVLink sa bilo kog drona na bilo koju zemaljsku stanicu preko VPN-a, pogledajte kako Fleet Manager dodeljuje UDP portove i podesite QGC i Mission Planner.

Dodela strima govori dronu da pošalje video i telemetriju jednoj zemaljskoj stanici preko VPN-a vaše organizacije. Jedan dron može da strimuje na više zemaljskih stanica, a jedna zemaljska stanica može da prima od više dronova. Fleet Manager bira portove tako da se strimovi nikada ne sudaraju.

## Pre nego što počnete

- [Uključen VPN](https://docs.uavmatrix.com/sr/fleet-manager/network/#enable-vpn) i dron na VPN-u (tip **UAV** u **Povezani uređaji**).
- Zemaljska stanica je [povezana i podešena kao **GCS**](https://docs.uavmatrix.com/sr/fleet-manager/connect-gcs/).
- Uloga **Vlasnik ili Admin**.
- Dron je **na mreži**. Fleet Manager odmah šalje nova odredišta UAVcast-Pro i čeka potvrdu.

## Dodavanje dodele

1. Idite na **Mreža → Dodele strimova** i izaberite **Dodaj dodelu**.
2. U **Dodaj dodelu strima** izaberite **Dron** i **Zemaljska stanica**.
3. Izaberite **Napravi dodelu**.

![Dijalog Dodaj dodelu strima sa izborom drona i zemaljske stanice i napomenom o automatskim portovima](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--add-binding.webp)

*Dijalog Dodaj dodelu strima sa izabranim dronom i zemaljskom stanicom i napomenom da se portovi dodeljuju automatski.*

Dodela se pojavljuje u tabeli sa uključenim prekidačima **Video** i **Telemetrija** i svojim **Portovima** (video / telemetrija). UAVcast-Pro počinje da šalje za nekoliko sekundi.

Ako dron ne potvrdi u roku od 15 sekundi, Fleet Manager poništava dodelu porukom **Slanje konfiguracije dronu nije uspelo – možda je van mreže**. Proverite da je dron na mreži i pokušajte ponovo.

## Kako se dodeljuju portovi

Portovi se broje **po zemaljskoj stanici**. Svaka dodela dobija svoj blok UDP portova na toj zemaljskoj stanici, pa se dronovi nikada ne preklapaju:

- port za **video** kamere 1, zatim prostor za **kameru 2** (dvostruki strim) i **zvuk**, koje UAVcast-Pro šalje na sledeće portove iza video porta;
- port za **telemetriju** za MAVLink.

Prva dodela na zemaljskoj stanici koristi podrazumevane vrednosti, video **5600** i telemetriju **14550**. Kasnije dodele dobijaju sledeći slobodni blok.

Evo nekoliko posledica koje treba znati:

- **Svaka zemaljska stanica počinje od podrazumevanih vrednosti.** Isti dron može imati različite portove na dva laptopa, u zavisnosti od toga šta svaki laptop još prima.
- **Oslobođeni portovi se ponovo koriste.** Uklanjanje dodele oslobađa njen blok za sledeću novu dodelu tom laptopu.
- **Portovi ne prate dron.** Uklanjanje i ponovno dodavanje dodele može joj dati drugačije portove. Uvek pročitajte kolonu **Portovi** pre podešavanja softvera zemaljske stanice.
- Portove dodeljuje Fleet Manager i ne mogu se menjati u aplikaciji.
- **Video port (kamera 2)** koji se ručno postavi na dronu ostaje sačuvan kada Fleet Manager ažurira odredišta, ali samo na UAVcast-Pro 6.5.3. Na starijim verzijama ga sledeće ažuriranje briše.

## Podešavanje softvera zemaljske stanice

Koristite portove iz kolone **Portovi** za dodelu. Strim stiže sa VPN adrese drona.

**QGroundControl**

- **Telemetrija:** QGroundControl podrazumevano sluša UDP 14550, pa se prvi dron povezuje sam. Za još dronova otvorite **Application Settings → Comm Links**, dodajte vezu tipa **UDP** sa telemetrijskim portom dodele i povežite je.
- **Video:** u **Application Settings → Video** (u starijim verzijama pod **General**) podesite **Source** na **UDP h.264 Video Stream**, a UDP port na video port dodele (**UDP URL** `0.0.0.0:<port>` u novijim verzijama). QGroundControl prikazuje jedan video u isto vreme. Za gledanje više dronova pokrenite drugu instancu ili koristite video plejer za ostale.

**Mission Planner**

- **Telemetrija:** u padajućoj listi za povezivanje u gornjem desnom uglu izaberite **UDP**, izaberite **Connect** i unesite telemetrijski port dodele. Za više dronova povežite se jednom po portu; Mission Planner navodi svako vozilo prema ID-ju sistema.
- **Video:** desnim klikom na HUD izaberite **Video → Set GStreamer Source** i unesite pipeline koji sluša na video portu dodele. Tačan pipeline pogledajte u [Mission Planner](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/mission-planner/).

> **Dajte svakom dronu sopstveni MAVLink ID sistema**
>
> Kada jedna zemaljska stanica prima više dronova, svaki kontroler leta treba da ima jedinstven `SYSID_THISMAV` (ArduPilot) ili `MAV_SYS_ID` (PX4). Inače zemaljska stanica ih meša.

Više o vođenju više vozila sa jedne stanice: [Strimovanje na više zemaljskih stanica](https://docs.uavmatrix.com/sr/guides/multiple-ground-stations/).

## Pauziranje ili uklanjanje dodele

- Isključite prekidač **Video** ili **Telemetrija** u tabeli da zaustavite taj strim bez gubljenja dodele ili njenih portova. Uradite to dok je dron na mreži, da bi primio promenu.
- Izaberite ikonu kante za smeće da uklonite dodelu. Portovi postaju slobodni za sledeću dodelu toj zemaljskoj stanici.

Koristite polje za pretragu i filter **Status videa** (**Sav video**, **Video uključen**, **Video isključen**) da nađete dodele u velikoj floti.

![Tabela Dodele strimova sa dronovima, zemaljskim stanicama, prekidačima za video i telemetriju i portovima](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Jezičak Dodele strimova: svaka dodela navodi dron, zemaljsku stanicu, prekidače Video i Telemetrija i svoje portove.*

## Dodele na stranici drona

Na [stranici svakog drona](https://docs.uavmatrix.com/sr/fleet-manager/fleet/uav-details/#connected-ground-stations) zemaljske stanice su pod **Povezane zemaljske stanice**, sa istim prekidačima i **Pauziraj** / **Nastavi**. **Dodaj GCS** tamo pravi dodelu isto kao **Dodaj dodelu** ovde, sa sledećim slobodnim portovima na toj zemaljskoj stanici.

## Strim ne stiže?

Pogledajte [Nema telemetrije u zemaljskoj stanici](https://docs.uavmatrix.com/sr/troubleshooting/no-telemetry-in-gcs/) i [Nema videa u zemaljskoj stanici](https://docs.uavmatrix.com/sr/troubleshooting/no-video-in-gcs/). Uobičajeni uzroci su zaštitni zid na laptopu koji blokira dolazni UDP, softver zemaljske stanice koji sluša pogrešan port ili strim isključen u dodeli.

Source: https://docs.uavmatrix.com/sr/fleet-manager/network/stream-bindings/
