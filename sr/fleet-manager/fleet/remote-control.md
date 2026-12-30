# Daljinsko upravljanje

> Menjajte režime leta, armujte i disarmujte dron, pokrenite misije i kalibraciju pre leta iz kontrolnog panela u aplikaciji Fleet Manager, uz bezbednosne provere.

**Kontrolni panel drona** šalje komande kontroleru leta preko UAVcast-Pro, kroz šifrovanu vezu aplikacije Fleet Manager. Radi preko bilo koje internet veze koju dron ima, uključujući 4G, i ne treba mu VPN.

Otvorite ga dugmetom **Operacije** na kartici u [Flota](https://docs.uavmatrix.com/sr/fleet-manager/fleet/) ili dugmetom **Komande** u iskačućem prozoru drona na [mapi flote](https://docs.uavmatrix.com/sr/fleet-manager/map/). Na mapi panel ima i jezičke **Terminal** i **Zapisi**.

![Kontrolni panel drona sa kolonama Režim leta, Misija i Radnje za armovan kvadrokopter](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel.webp)

*Kontrolni panel drona za armovan kvadrokopter u režimu LOITER: Režim leta sa dugmadima RTL, Krug i Loiter, Misija sa izabranom misijom snimanja sa 18 putnih tačaka i Radnje sa Armuj i Disarmuj.*

Komande mogu da šalju samo **vlasnici** i **administratori**. Pogledajte [Uloge i dozvole](https://docs.uavmatrix.com/sr/fleet-manager/team/roles-and-permissions/).

> **Daljinske komande utiču na prave letelice**
>
> Komanda iz aplikacije Fleet Manager deluje na letelicu kao da ju je poslala zemaljska stanica. Pilot sa zemaljskom stanicom ili RC predajnikom mora da kontroliše svaki let. Poštujte lokalna pravila za daljinske operacije i operacije van vidne linije (BVLOS). Fleet Manager koristite kao alat za nadzor i raspoređivanje, a ne kao jedinu vezu sa dronom.

## Zaglavlje

Zaglavlje prikazuje status drona, oznake **ARMOVANO** i **FAILSAFE**, oznaku **GCS failsafe**, birač boje na mapi (**Promeni boju na mapi**, sa **Vrati na automatsku**) i vezu **Detalji** ka [stranici drona](https://docs.uavmatrix.com/sr/fleet-manager/fleet/uav-details/).

Ako je GCS failsafe na kontroleru leta isključen, panel upozorava: **GCS failsafe nije uključen. Bez GCS failsafe-a letelica se neće vratiti na polazište ako izgubi vezu sa zemaljskom stanicom.** Podesite failsafe u svom softveru za zemaljsku stanicu (ArduPilot parametar `FS_GCS_ENABLE`) pre letenja van vidne linije (BVLOS).

## Režim leta

Izaberite režim sa padajuće liste ili koristite brza dugmad **RTL**, **Krug** i **Loiter** (na roverima **Hold**). Svaka promena režima traži potvrdu, a što je režim opasniji, to je provera stroža:

| Potvrda | Režimi |
| --- | --- |
| Jednostavna **Promeniti na *MODE*?** | STABILIZE, ALT_HOLD, LOITER, POSHOLD, BRAKE, FLOWHOLD, HOLD, FBWA, FBWB, CRUISE, QHOVER, QLOITER, QSTABILIZE |
| Potvrda sa opisom šta režim radi | AUTO, GUIDED, RTL, SMART_RTL, CIRCLE, FOLLOW, ZIGZAG, QRTL, TAKEOFF, AVOID_ADSB, ACRO, MANUAL |
| Unesite naziv režima za potvrdu | LAND, SPORT, AUTOTUNE, FLIP, DRIFT, THROW, QLAND, QACRO, AUTOROTATE |

![Dijalog za potvrdu promene režima koji traži da se ukuca LAND za potvrdu](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--mode-confirm.webp)

*Potvrda za LAND, režim koji se potvrđuje tako što se ukuca njegov naziv.*

Liste režima su ArduPilot-ove (Copter, Plane, Rover i Sub). Na kontroleru leta PX4 režime menjate preko zemaljske stanice.

## Misija

Pokreće [misije](https://docs.uavmatrix.com/sr/fleet-manager/missions/) sačuvane u vašoj organizaciji:

- **Izaberite misiju** bira sačuvanu misiju. Brojač prikazuje trenutnu i ukupnu putnu tačku, na primer `3/18`, ili **Nema**.
- **Pokreni** prvo čita misiju na dronu i upoređuje je sa izabranom. Ako se razlikuju, **Misija nije učitana na dron** nudi **Otpremi i pokreni**.
- **Prekini**, **Pročitaj** (preuzima misiju sa drona) i **Očisti**.

Svaka radnja traži potvrdu.

## Radnje

- **Armuj** i **Disarmuj**. Dijalog za armovanje kaže **Ovim se armuje dron. Pre armovanja proverite da su svi udaljeni od propelera.** Štiklirajte **Prisilno armovanje (zaobiđi provere pre armovanja)** samo u radionici: tada se preskaču provere koje sprečavaju nebezbedno poletanje.
- **Izaberite radnju... → Kalibracija pre leta** kalibriše žiroskop i poravnava akcelerometar. Držite vozilo potpuno nepomično na ravnoj površini, a zatim izaberite **Pokreni kalibraciju**.

![Dijalog za armovanje sa upozorenjem o propelerima i poljem Prisilno armovanje](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--arm-confirm.webp)

*Dijalog za armovanje sa upozorenjem o propelerima, a polje Prisilno armovanje (zaobiđi provere pre armovanja) nije štiklirano.*

Armovanje, disarmovanje i kalibracija pre leta traže UAVcast-Pro **6.3.0_rc13** ili noviju verziju na dronu. Na starijim verzijama panel prikazuje **Potrebna je nadogradnja UAVcast-a**. Pogledajte [Ažuriranje](https://docs.uavmatrix.com/sr/get-started/updating/).

## Kada komanda ne prođe

- Dron mora biti na mreži. Komande za dron van mreže ne uspevaju.
- Fleet Manager čeka da dron potvrdi svaku komandu. Ako kontroler leta odbije komandu, na primer armovanje kada provere pre armovanja nisu prošle, greška se pojavljuje na panelu i u statusnim porukama drona.
- Poruke sa kontrolera leta (neuspele provere pre armovanja, promene režima) prikazuju se u iskačućem prozoru drona na mapi i na jezičku [Zapisi](https://docs.uavmatrix.com/sr/fleet-manager/fleet/uav-details/#logs).

Za ekrane telefona pogledajte [Lite prikaz](https://docs.uavmatrix.com/sr/fleet-manager/lite-view/).

Source: https://docs.uavmatrix.com/sr/fleet-manager/fleet/remote-control/
