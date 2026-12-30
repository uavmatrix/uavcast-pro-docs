# Karta Plánovanie misie

> Naplánujte misiu s bodmi trasy na karte Plánovanie misie v UAVcast-Pro, nastavte rámec výšky a polomer, uložte ju ako súbor .waypoints a nahrajte do riadiacej jednotky letu ArduPilot.

Karta Plánovanie misie vám umožňuje naplánovať jednoduchú misiu s bodmi trasy v prehliadači a nahrať ju do riadiacej jednotky letu cez UAVcast-Pro, odkiaľkoľvek je webové rozhranie dostupné. Misie sa ukladajú v rovnakom formáte `.waypoints` (QGC WPL 110), aký používajú Mission Planner a QGroundControl, takže ich môžete presúvať medzi nástrojmi. Otvorte **Letová mapa → Plánovanie misie**.

![Karta Plánovanie misie so satelitnou mapou, prázdnou tabuľkou bodov trasy a tlačidlami Uložiť, Načítať, Nahrať, Načítať a Vymazať](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--mission-planner.webp)

*Letová mapa → Plánovanie misie pred pridaním bodu trasy. Kliknutím na mapu pridajte bod.*

## Naplánovanie misie

1. Kliknite na mapu tam, kde má byť prvý bod trasy. Prvýkrát sa otvorí dialóg **Nastaviť predvolené hodnoty** a pýta **Predvolená výška (metre)**, **Polomer bodu trasy (metre)** a **Rámec výšky**. Vyberte **Pokračovať**.
2. Ďalšími kliknutiami pridávajte body trasy. Značku presuniete potiahnutím.
3. Upravte každý bod v tabuľke: **Výš. (m)**, **Sústava** a **Polomer (m)**. Bod odstránite v stĺpci **Akcia**.
4. Celkovú trasu skontrolujte v **Body trasy** a **Vzdialenosť**.

| Predvolené | Hodnota | Možnosti |
| --- | --- | --- |
| **Predvolená výška (metre)** | `100` | ľubovoľná |
| **Polomer bodu trasy (metre)** | `30` | ľubovoľná |
| **Rámec výšky** | **Relatívna** | **Relatívna** (nad domovom), **Absolútna** (nad hladinou mora), **Terén** (nad zemou, potrebuje údaje o teréne v riadiacej jednotke letu) |

V tabuľke sú rámce skrátené na **Rel**, **Abs** a **Ter**. Body sa odosielajú ako `MAV_CMD_NAV_WAYPOINT`.

## Nahratie do riadiacej jednotky letu

1. V časti **Riadiaca jednotka letu** vyberte **Nahrať**.
2. Potvrďte **Nahrať misiu**. Dialóg upozorňuje, že nahradí misiu v riadiacej jednotke letu.
3. Uvidíte hlásenie *Misia bola nahraná do riadiacej jednotky letu*.

- **Načítať** stiahne misiu, ktorá je v riadiacej jednotke letu, do plánovača.
- **Vymazať** odstráni body trasy z plánovača.

Ak chcete misiu letieť, použite **Spustiť** na karte **Akcie** v Letovej mape, alebo prepnite do režimu AUTO z vysielačky či pozemnej stanice.

## Ukladanie a načítanie súborov

V časti **Súbory**:

- **Uložiť** stiahne misiu ako `mission.waypoints`.
- **Načítať** otvorí súbor `.waypoints` alebo `.txt` vo formáte QGC WPL, napríklad taký, ktorý ste uložili z Mission Planner.

## Obmedzenia

Tento plánovač zvláda iba obyčajné body trasy. **Načítať** zachová pozíciu, výšku, rámec a polomer každého riadku, ale každý riadok prevedie na obyčajný bod trasy. Príkazy vzletu, pristátia, krúženia a DO (spúšť kamery, servo) sa nezachovajú a príkaz bez pozície sa stane bodom trasy na súradniciach 0, 0. Pre príkazy vzletu a pristátia, príkazy DO, prieskumné mriežky, geofency a body rally plánujte a nahrajte priamo v Mission Planner alebo QGroundControl.

Source: https://docs.uavmatrix.com/sk/uavcast-pro/flight-map/mission-planner/
