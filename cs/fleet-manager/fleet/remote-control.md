# Vzdálené ovládání

> Měňte letové režimy, armujte a odarmujte, spouštějte mise a předletovou kalibraci z ovládacího panelu dronu ve Fleet Manageru, s bezpečnostními kontrolami.

**Ovládací panel dronu** posílá příkazy řídicí jednotce přes UAVcast-Pro a šifrované spojení Fleet Manageru. Funguje přes libovolné internetové spojení, které dron má, včetně 4G, a VPN nepotřebuje.

Otevřete ho tlačítkem **Provoz** na kartě [Flotila](https://docs.uavmatrix.com/cs/fleet-manager/fleet/), nebo tlačítkem **Ovládání** v bublině dronu na [mapě flotily](https://docs.uavmatrix.com/cs/fleet-manager/map/). Na mapě má panel navíc záložky **Terminál** a **Logy**.

![Ovládací panel dronu se sloupci Letový režim, Mise a Akce pro armovanou kvadrokoptéru](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel.webp)

*Ovládací panel dronu pro armovanou kvadrokoptéru v režimu LOITER: Letový režim s tlačítky RTL, Kružnice a Loiter, Mise s vybranou průzkumnou misí o 18 bodech a Akce s tlačítky Arm a Disarm.*

Příkazy mohou odesílat jen **vlastníci** a **správci**. Viz [Role a oprávnění](https://docs.uavmatrix.com/cs/fleet-manager/team/roles-and-permissions/).

> **Vzdálené příkazy ovládají skutečný dron**
>
> Příkaz z Fleet Manageru působí na dron stejně, jako by ho poslala pozemní stanice. U každého letu musí mít pilot s pozemní stanicí nebo RC vysílačkou let pod kontrolou. Dodržujte místní pravidla pro dálkové a BVLOS operace a Fleet Manager berte jako nástroj pro dohled a dispečink, ne jako své jediné spojení.

## Záhlaví

Záhlaví ukazuje stav dronu, příznaky **ARMOVÁNO** a **FAILSAFE**, odznak **GCS failsafe**, výběr barvy na mapě (**Změnit barvu na mapě**, s tlačítkem **Obnovit automatickou**) a odkaz **Podrobnosti** na [stránku dronu](https://docs.uavmatrix.com/cs/fleet-manager/fleet/uav-details/).

Pokud je GCS failsafe na řídicí jednotce vypnutý, panel varuje: **GCS failsafe není zapnutý. Bez GCS failsafe se vozidlo po ztrátě spojení s pozemní stanicí nevrátí na start.** Před letem mimo přímou viditelnost nastavte failsafe v softwaru pozemní stanice (parametr ArduPilotu `FS_GCS_ENABLE`).

## Letový režim

Vyberte režim z rozbalovací nabídky, nebo použijte rychlá tlačítka **RTL**, **Kružnice** a **Loiter** (u roverů **Hold**). Každá změna režimu vyžaduje potvrzení a čím nebezpečnější režim, tím přísnější kontrola:

| Potvrzení | Režimy |
| --- | --- |
| Jednoduché **Změnit na *MODE*?** | STABILIZE, ALT_HOLD, LOITER, POSHOLD, BRAKE, FLOWHOLD, HOLD, FBWA, FBWB, CRUISE, QHOVER, QLOITER, QSTABILIZE |
| Potvrzení s popisem, co režim dělá | AUTO, GUIDED, RTL, SMART_RTL, CIRCLE, FOLLOW, ZIGZAG, QRTL, TAKEOFF, AVOID_ADSB, ACRO, MANUAL |
| Potvrzení napsáním názvu režimu | LAND, SPORT, AUTOTUNE, FLIP, DRIFT, THROW, QLAND, QACRO, AUTOROTATE |

![Dialog pro změnu režimu, který žádá napsat LAND pro potvrzení](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--mode-confirm.webp)

*Potvrzení režimu LAND, který je nutné pro potvrzení napsat.*

Seznamy režimů jsou z ArduPilotu (Copter, Plane, Rover a Sub). U řídicí jednotky PX4 měňte režimy v pozemní stanici.

## Mise

Spouští [mise](https://docs.uavmatrix.com/cs/fleet-manager/missions/) uložené ve vaší organizaci:

- **Vyberte misi** vybere uloženou misi. Počítadlo ukazuje aktuální a celkový bod trasy, například `3/18`, nebo **Žádné**.
- **Spustit** nejprve načte misi z dronu a porovná ji s vybranou. Pokud se liší, **Mise není nahraná v dronu** nabídne **Nahrát a spustit**.
- **Zastavit**, **Načíst** (stáhne misi z dronu) a **Vymazat**.

Každá akce vyžaduje potvrzení.

## Akce

- **Arm** a **Disarm**. Dialog armování říká **Tímto zbrojíte dron. Před zbrojením se ujistěte, že jsou všichni mimo dosah vrtulí.** Zaškrtněte **Vynutit zbrojení (obejít předletové kontroly)** jen při zkouškách na dílně: přeskočí kontroly, které brání nebezpečnému vzletu.
- **Vyberte akci... → Předletová kalibrace** zkalibruje gyroskop a vyrovná akcelerometr. Dron nechte úplně v klidu na vodorovné ploše a poté vyberte **Spustit kalibraci**.

![Dialog armování s upozorněním na vrtule a nezaškrtnutým polem Vynutit zbrojení](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--arm-confirm.webp)

*Dialog armování s upozorněním na vrtule a nezaškrtnutým polem Vynutit zbrojení (obejít předletové kontroly).*

Armování, odarmování a předletová kalibrace vyžadují na dronu UAVcast-Pro **6.3.0_rc13** nebo novější. Na starších verzích panel zobrazí **Je nutná aktualizace UAVcast**. Viz [Aktualizace](https://docs.uavmatrix.com/cs/get-started/updating/).

## Když příkaz neprojde

- Dron musí být online. Příkazy pro dron, který je offline, selžou.
- Fleet Manager čeká, až dron potvrdí každý příkaz. Pokud řídicí jednotka příkaz odmítne, například armování se selhanými předletovými kontrolami, chyba se zobrazí v panelu a mezi stavovými zprávami dronu.
- Zprávy z řídicí jednotky (selhání předletových kontrol, změny režimů) se zobrazí v bublině dronu na mapě a na záložce [Logy](https://docs.uavmatrix.com/cs/fleet-manager/fleet/uav-details/#logs).

Pro displeje o velikosti telefonu viz [Lite zobrazení](https://docs.uavmatrix.com/cs/fleet-manager/lite-view/).

Source: https://docs.uavmatrix.com/cs/fleet-manager/fleet/remote-control/
