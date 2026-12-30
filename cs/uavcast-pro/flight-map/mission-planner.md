# Záložka Plánování mise

> Naplánujte misi s body trasy na záložce Plánování mise v UAVcast-Pro, nastavte rámec výšky a poloměr, uložte ji jako soubor .waypoints a nahrajte do řídicí jednotky ArduPilot.

Záložka Plánování mise umožňuje naplánovat jednoduchou misi s body trasy v prohlížeči a nahrát ji přes UAVcast-Pro do řídicí jednotky, odkudkoli je webové rozhraní dostupné. Mise se ukládají ve stejném formátu `.waypoints` (QGC WPL 110), jaký používají Mission Planner a QGroundControl, takže je můžete přenášet mezi nástroji. Otevřete **Letová mapa → Plánování mise**.

![Záložka Plánování mise se satelitní mapou, prázdnou tabulkou bodů trasy a tlačítky Uložit, Načíst ze souboru, Nahrát, Načíst a Vymazat](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--mission-planner.webp)

*Letová mapa → Plánování mise před přidáním bodu trasy. Klikněte na mapu a přidejte ho.*

## Naplánování mise

1. Klikněte na mapu tam, kde má být první bod trasy. Poprvé se zobrazí **Nastavit výchozí hodnoty**, kde zadáte **Výchozí výška (metry)**, **Poloměr bodu trasy (metry)** a **Rámec výšky**. Zvolte **Pokračovat**.
2. Dále klikejte a přidávejte body trasy. Značku přesunete tažením.
3. Upravte každý bod v tabulce: **Výška (m)**, **Rámec** a **Poloměr (m)**. Bod odeberete ve sloupci **Akce**.
4. Zkontrolujte **Body trasy** a **Vzdálenost** pro celkovou trasu.

| Výchozí | Hodnota | Volby |
| --- | --- | --- |
| **Výchozí výška (metry)** | `100` | libovolná |
| **Poloměr bodu trasy (metry)** | `30` | libovolná |
| **Rámec výšky** | **Relativní** | **Relativní** (nad domovem), **Absolutní** (nad střední hladinou moře), **Terén** (nad zemí, vyžaduje data o terénu v řídicí jednotce) |

V tabulce jsou rámce zkrácené na **Rel**, **Abs** a **Ter**. Body trasy se posílají jako `MAV_CMD_NAV_WAYPOINT`.

## Nahrání do řídicí jednotky

1. Pod **Řídicí jednotka** zvolte **Nahrát**.
2. Potvrďte **Nahrát misi**. Dialog upozorňuje, že nahrání nahradí misi v řídicí jednotce.
3. Uvidíte hlášení *Mise nahrána do řídicí jednotky*.

- **Načíst** stáhne misi, která je v řídicí jednotce, do plánovače.
- **Vymazat** odstraní body trasy z plánovače.

Misi spustíte tlačítkem **Start** na záložce **Akce** v letové mapě, nebo přepnete do režimu AUTO z vysílače nebo pozemní stanice.

## Ukládání a načítání souborů

Pod **Soubory**:

- **Uložit** stáhne misi jako `mission.waypoints`.
- **Načíst ze souboru** otevře soubor `.waypoints` nebo `.txt` ve formátu QGC WPL, například uložený v Mission Planner.

## Omezení

Tento plánovač zvládá jen obyčejné body trasy. **Načíst ze souboru** zachová u každého řádku polohu, výšku, rámec a poloměr, ale z každého řádku udělá obyčejný bod trasy. Příkazy vzletu, přistání, kroužení a DO (spouštěč kamery, servo) se neuchovají a příkaz bez polohy se změní na bod trasy na souřadnicích 0, 0. Pro příkazy vzletu a přistání, příkazy DO, mapovací mřížky, geofence a body shromáždění plánujte a nahrávejte přímo v Mission Planner nebo QGroundControl.

Source: https://docs.uavmatrix.com/cs/uavcast-pro/flight-map/mission-planner/
