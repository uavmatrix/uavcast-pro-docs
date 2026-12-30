# Daljinska kontrola

> Mijenjajte načine leta, armirajte ili disarmirajte, pokrenite misije i započnite kalibraciju prije leta s upravljačke ploče drona u aplikaciji Fleet Manager, uz sigurnosne provjere.

**Upravljačka ploča drona** šalje naredbe kontroleru leta kroz aplikaciju UAVcast-Pro, preko šifrirane veze aplikacije Fleet Manager. Radi preko bilo koje internetske veze koju dron ima, uključujući 4G, i ne treba mu VPN.

Otvorite je gumbom **Operacije** na kartici drona na [stranici Flota](https://docs.uavmatrix.com/hr/fleet-manager/fleet/) ili gumbom **Kontrole** u skočnom prozoru drona na [karti flote](https://docs.uavmatrix.com/hr/fleet-manager/map/). Na karti panel ima i kartice **Terminal** i **Zapisi**.

![Upravljačka ploča drona sa stupcima Način leta, Misija i Radnje za armirani quadcopter](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel.webp)

*Upravljačka ploča drona za armirani quadcopter u načinu LOITER: Način leta s gumbima RTL, Krug i Loiter, Misija s odabranom misijom mapiranja od 18 putnih točaka te Radnje s gumbima Armiraj i Disarmiraj.*

Naredbe mogu slati samo **vlasnici** i **administratori**. Vidi [Uloge i dopuštenja](https://docs.uavmatrix.com/hr/fleet-manager/team/roles-and-permissions/).

> **Daljinske naredbe pokreću stvarne letjelice**
>
> Naredba iz aplikacije Fleet Manager djeluje na letjelicu kao da ju je poslala zemaljska stanica. Pri svakom letu pilot sa zemaljskom stanicom ili RC predajnikom mora ostati u kontroli. Poštujte lokalna pravila za daljinske operacije i BVLOS operacije, a Fleet Manager koristite za nadzor i slanje naredbi, ne kao jedinu vezu s dronom.

## Zaglavlje

Zaglavlje prikazuje status drona, oznake **ARMIRANO** i **FAILSAFE**, oznaku **GCS failsafe**, birač boje na karti (**Promijeni boju na karti**, s **Vrati na automatsku**) i poveznicu **Pojedinosti** na [stranicu drona](https://docs.uavmatrix.com/hr/fleet-manager/fleet/uav-details/).

Ako je GCS failsafe na kontroleru leta isključen, panel upozorava: **GCS failsafe nije uključen. Bez GCS failsafea vozilo se neće vratiti na polazište ako izgubi vezu sa zemaljskom stanicom.** Postavite failsafe u softveru zemaljske stanice (ArduPilot parametar `FS_GCS_ENABLE`) prije leta izvan vidnog dosega.

## Način leta

Odaberite način s padajućeg izbornika ili upotrijebite brze gumbe **RTL**, **Krug** i **Loiter** (**Hold** na roverima). Svaka promjena načina traži potvrdu, a što je način opasniji, provjera je stroža:

| Potvrda | Načini |
| --- | --- |
| Jednostavna **Promijeniti u *NAČIN*?** | STABILIZE, ALT_HOLD, LOITER, POSHOLD, BRAKE, FLOWHOLD, HOLD, FBWA, FBWB, CRUISE, QHOVER, QLOITER, QSTABILIZE |
| Potvrda s opisom što način radi | AUTO, GUIDED, RTL, SMART_RTL, CIRCLE, FOLLOW, ZIGZAG, QRTL, TAKEOFF, AVOID_ADSB, ACRO, MANUAL |
| Upišite naziv načina za potvrdu | LAND, SPORT, AUTOTUNE, FLIP, DRIFT, THROW, QLAND, QACRO, AUTOROTATE |

![Dijalog za potvrdu promjene načina koji traži upisivanje LAND za potvrdu](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--mode-confirm.webp)

*Potvrda za LAND, način koji se mora upisati za potvrdu.*

Popisi načina su ArduPilotovi (Copter, Plane, Rover i Sub). Na kontroleru leta PX4 načine mijenjajte preko zemaljske stanice.

## Misija

Pokreće [misije](https://docs.uavmatrix.com/hr/fleet-manager/missions/) spremljene u vašoj organizaciji:

- **Odaberite misiju** bira spremljenu misiju. Brojač prikazuje trenutnu putnu točku i ukupan broj, na primjer `3/18`, ili **Ništa**.
- **Pokreni** prvo čita misiju na dronu i uspoređuje je s odabranom. Ako se razlikuju, **Misija nije učitana na dronu** nudi **Pošalji i pokreni**.
- **Zaustavi**, **Pročitaj** (preuzima misiju s drona) i **Očisti**.

Svaka radnja traži potvrdu.

## Radnje

- **Armiraj** i **Disarmiraj**. Dijalog za armiranje kaže **Ovo će armirati dron. Prije armiranja provjerite jesu li svi podalje od propelera.** Označite **Prisilno armiraj (zaobiđi provjere prije armiranja)** samo na radnom stolu: tada se preskaču provjere koje sprječavaju nesigurno polijetanje.
- **Odaberite radnju... → Kalibracija prije leta** kalibrira žiroskop i izravnava akcelerometar. Držite vozilo potpuno mirno na ravnoj podlozi, zatim odaberite **Pokreni kalibraciju**.

![Dijalog za armiranje s upozorenjem o propelerima i oznakom Prisilno armiraj](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--arm-confirm.webp)

*Dijalog za armiranje s upozorenjem o propelerima i neoznačenim okvirom za Prisilno armiraj (zaobiđi provjere prije armiranja).*

Armiranje, disarmiranje i kalibracija prije leta traže aplikaciju UAVcast-Pro **6.3.0_rc13** ili noviju na dronu. Na starijim verzijama panel prikazuje **Potrebna je nadogradnja UAVcasta**. Vidi [Ažuriranje](https://docs.uavmatrix.com/hr/get-started/updating/).

## Kada naredba ne prođe

- Dron mora biti na mreži. Naredbe za dron izvan mreže ne uspijevaju.
- Fleet Manager čeka da dron potvrdi svaku naredbu. Ako kontroler leta odbije naredbu, na primjer armiranje uz neuspjele provjere prije armiranja, pogreška se pojavi na panelu i u statusnim porukama drona.
- Poruke kontrolera leta (neuspjele provjere prije armiranja, promjene načina) prikazuju se u skočnom prozoru drona na karti i na kartici [Zapisi](https://docs.uavmatrix.com/hr/fleet-manager/fleet/uav-details/#logs).

Za manje zaslone vidi [Lite prikaz](https://docs.uavmatrix.com/hr/fleet-manager/lite-view/).

Source: https://docs.uavmatrix.com/hr/fleet-manager/fleet/remote-control/
