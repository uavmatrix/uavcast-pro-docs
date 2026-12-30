# Odlehčené zobrazení

> Odlehčené zobrazení je ovládací obrazovka aplikace Fleet Manager pro telefon: seznam flotily, živá data o baterii, GPS a výšce, letové režimy a spuštění, pozastavení nebo RTL mise.

**Odlehčené ovládání** je verze aplikace Fleet Manager vhodná pro telefon do terénu: velká tlačítka, jen to nejdůležitější a živé aktualizace přes mobilní data telefonu.

## Otevření odlehčeného zobrazení

V telefonu se přihlaste do aplikace Fleet Manager, otevřete nabídku a vyberte **Flotila → Odlehčené zobrazení**. Můžete také přejít přímo na `https://fleet-manager.uavmatrix.com/lite`. Pro rychlý přístup jedním klepnutím ji přidejte na plochu.

## Seznam flotily

Seznam zobrazuje každý dron se stavem a baterií (oranžově pod 40 %, červeně pod 20 %), indikátor **Živé aktualizace aktivní** a počet **n online / n celkem**. Klepnutím na dron otevřete jeho ovládací obrazovku.

![Seznam flotily v odlehčeném zobrazení na telefonu s několika drony, stavem a baterií](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite.webp)

*Odlehčené zobrazení na telefonu 390 × 844: seznam flotily s 33 online z 46 celkem, letovým režimem a baterií u každého dronu.*

## Obrazovka dronu

- Hlášení **Vozidlo je zbrojené** a **Failsafe aktivní**.
- Karty **Baterie**, **GPS**, **Výška** a **Rychlost**.
- **ID zařízení**, **Organizace**, **Pozice** a **Zobrazit všechny podrobnosti** (otevře celou stránku dronu).

![Obrazovka dronu v odlehčeném zobrazení s hlášením o armování, kartami stavu a ovládacími tlačítky](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite--drone.webp)

*Odlehčené zobrazení armovaného dronu v režimu AUTO: hlášení Vozidlo je zbrojené, karty Baterie, GPS, Výška a Rychlost a ovládání režimu a mise.*

### Stav bezpečnosti

Odlehčené zobrazení ukazuje **ARMOVÁNO** (*Motory aktivní – buďte opatrní*) nebo **ODZBROJENO** (*Lze se bezpečně přiblížit*), ale tlačítko pro armování ani odarmování nemá: **Z bezpečnostních důvodů zbrojte a odzbrojujte přes pozemní stanici (QGC, Mission Planner).**

### Letový režim (vlastník a správce)

**Rychlý přístup** zobrazuje režimy, které nejčastěji používáte pro daný typ vozidla, **Všechny režimy** úplný seznam. Bezpečné režimy se přepnou po jednoduchém potvrzení. Navigační a nebezpečné režimy se zeptají **Změnit na *REŽIM*?** a vyžadují silnější kontrolu, stejně jako na [ovládacím panelu](https://docs.uavmatrix.com/cs/fleet-manager/fleet/remote-control/#flight-mode).

### Řízení mise (vlastník a správce)

Pro misi, která už je v dronu:

- **Spustit** / **Pokračovat**, **Pozastavit**, **RTL** a **Zastavit**, každé s potvrzením. Rovery místo LOITER k pozastavení a zastavení používají HOLD.
- **Skok na bod trasy**: číslo vyberte pomocí − a +, potom zvolte **Skočit na WP n**. **Aktuálně u bodu trasy n** ukazuje průběh.
- **Obnovit data mise** znovu načte misi z dronu.

Pokud dron nemá misi, zobrazí se **Není nahraná žádná mise**. Nejdřív nahrajte misi z [Mise](https://docs.uavmatrix.com/cs/fleet-manager/missions/) na počítači.

Source: https://docs.uavmatrix.com/cs/fleet-manager/lite-view/
