# Zjednodušené zobrazenie

> Zjednodušené zobrazenie je ovládacia obrazovka Fleet Manager pre telefón: zoznam flotily, živá batéria, GPS a výška, letové režimy a spustenie, pozastavenie a RTL misie.

**Zjednodušené ovládanie** je verzia Fleet Manager vhodná pre telefón na použitie v teréne: veľké tlačidlá, iba to najdôležitejšie a živé aktualizácie cez mobilné dáta vášho telefónu.

## Otvorenie zjednodušeného zobrazenia

V telefóne sa prihláste do Fleet Manager, otvorte ponuku a vyberte **Flotila → Zjednodušené zobrazenie**. Môžete ísť aj priamo na `https://fleet-manager.uavmatrix.com/lite`. Pridajte si ju na plochu telefónu, aby ste sa k nej dostali jedným klepnutím.

## Zoznam flotily

Zoznam ukazuje každý dron so stavom a batériou (oranžová pod 40 %, červená pod 20 %), indikátor **Živé aktualizácie zapnuté** a počet **n online / n spolu**. Klepnutím na dron otvoríte jeho ovládaciu obrazovku.

![Zoznam flotily v zjednodušenom zobrazení na telefóne s viacerými drony, stavom a batériou](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite.webp)

*Zjednodušené zobrazenie na telefóne s rozlíšením 390 × 844: zoznam flotily s 33 online / 46 spolu, režim letu a batéria pre každý dron.*

## Obrazovka dronu

- Bannery pre **Vozidlo je armované** a **Failsafe aktívny**.
- Karty pre **Batéria**, **GPS**, **Výška** a **Rýchlosť**.
- **ID zariadenia**, **Organizácia**, **Poloha** a **Zobraziť všetky podrobnosti** (otvorí úplnú stránku UAV).

![Obrazovka dronu v zjednodušenom zobrazení s bannerom armovania, kartami stavu a ovládacími tlačidlami](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite--drone.webp)

*Zjednodušené zobrazenie armovaného dronu v režime AUTO: banner Vozidlo je armované, karty Batéria, GPS, Výška a Rýchlosť a ovládanie režimu a misie.*

### Stav bezpečnosti

Zjednodušené zobrazenie ukazuje **ARMOVANÉ** (*Motory sú aktívne – buďte opatrní*) alebo **DISARMOVANÉ** (*Môžete sa bezpečne priblížiť*), ale nemá tlačidlo na armovanie ani disarmovanie. **Z bezpečnostných dôvodov armujte a disarmujte cez riadiacu pozemnú stanicu (QGC, Mission Planner).**

### Letový režim (Vlastník a Správca)

**Rýchly prístup** zobrazuje režimy, ktoré najčastejšie používate pre daný typ vozidla, a **Všetky režimy** úplný zoznam. Bezpečné režimy sa prepnú po jednoduchom potvrdení. Navigačné a nebezpečné režimy zobrazia **Zmeniť na *REŽIM*?** s prísnejším overením, ako v [ovládacom paneli](https://docs.uavmatrix.com/sk/fleet-manager/fleet/remote-control/#flight-mode).

### Riadenie misie (Vlastník a Správca)

Pre misiu, ktorá je už na drone:

- **Spustiť** / **Pokračovať**, **Pozastaviť**, **RTL** a **Zastaviť**, každé s potvrdením. Rovery na pozastavenie a zastavenie používajú HOLD namiesto LOITER.
- **Skok na bod trasy**: vyberte číslo pomocou − a +, potom **Skočiť na WP n**. **Aktuálne pri bode trasy n** zobrazuje priebeh.
- **Obnoviť údaje misie** znovu načíta misiu z dronu.

Ak dron nemá misiu, uvidíte **Nie je načítaná žiadna misia**. Najprv nahrajte misiu na počítači v sekcii [Misie](https://docs.uavmatrix.com/sk/fleet-manager/missions/).

Source: https://docs.uavmatrix.com/sk/fleet-manager/lite-view/
