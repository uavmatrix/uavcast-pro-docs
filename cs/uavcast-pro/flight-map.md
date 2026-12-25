# Letová mapa

> Sledujte dron živě na letové mapě UAVcast-Pro s kokpitovým HUD, okny videa, armováním a odarmováním, letovými režimy, RTL, kroužením, failsafe GCS a zprávami řídicí jednotky.

Letová mapa je pozemní stanice v prohlížeči zabudovaná do UAVcast-Pro. Zobrazuje dron na mapě se stopou, aktivní misí a domovskou pozicí, dále kokpitové HUD, živé video a zprávy řídicí jednotky. Můžete armovat a odarmovat, měnit letový režim, spustit misi nebo vyvolat RTL či kroužení, a to vše přes potvrzovací dialogy. Otevřete **Letová mapa → Zobrazení mapy**.

Je určená ke sledování a jednoduchým příkazům z libovolného telefonu, tabletu nebo notebooku. Pro plné plánování misí a práci s parametry dál používejte vedle ní Mission Planner nebo QGroundControl.

![Letová mapa s mapou, kokpitovým HUD vpravo a kartou Stav s kartami spojení, baterie, řídicí jednotky, telemetrie, GPS a polohy](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map.webp)

*Letová mapa → Zobrazení mapy na zkušební jednotce bez GPS fixu, takže mapa nezobrazuje polohu dronu.*

## Rozložení

- **Mapa** (vlevo): dron se směrem, stopou, značkou domova a misí. **Družice** ukazuje počet satelitů. **Automatické posouvání** drží dron uprostřed. Vrstvy přepínáte tlačítkem vrstev (**Silniční mapa**, **Satelit** a další). Pokud dron nemá fix, uvidíte **Bez GPS fixu**: *Vyžadují se alespoň 4 satelity*.
- **Horní lišta**: tlačítka **Nahrávání** (**Telemetrie**, **KAM 1**, **KAM 2**), volné místo pro nahrávky, frekvence aktualizace telemetrie (**1 Hz** až **10 Hz**), aktuální datový tok a tlačítko, které otevře mapu v samostatném okně.
- **Kokpit** (vpravo): HUD postoje s páskami rychlosti a výšky, aktuální letový režim, stav armování, napětí baterie a poslední zprávu před armováním.
- **Boční záložky**: **Stav**, **Ukazatele**, **Akce**, **Zprávy** a **Nahrávky**. Taháním za okraj panelu změníte jeho velikost; dvojklikem na úchyt ho obnovíte.
- **Okna videa**: jedno pro každý aktivní videostream z kamery. Přetahujte je, maximalizujte, minimalizujte nebo skrývejte. Skryté okno se ukotví jako záložka ve spodní části mapy.

Horní lišta na každé stránce také ukazuje **FC připojen**, **Armováno** / **Odzbrojeno**, typ vozidla, letový režim a **Failsafe GCS zapnut**, nebo **Failsafe GCS vypnut**.

## Armování a odarmování

1. Otevřete záložku **Akce**, nebo použijte ovládání armování pod kokpitem.
2. Zvolte **Arm**. Dialog varuje: *Vrtule se mohou roztočit. Zkontrolujte, že se u dronu nikdo nenachází a okolí je volné.*
3. Potvrďte tlačítkem **Arm**.

Rozhodující jsou stále předletové kontroly řídicí jednotky. Pokud dron armování odmítne, uvidíte *Dron odmítl zbrojení. Zkontrolujte zprávu PreArm na obrazovce.* Důvod se zobrazí pod kokpitem a v záložce **Zprávy**.

Tlačítko **Disarm** zastaví motory okamžitě. Řídicí jednotka ho odmítne, dokud dron letí.

## Změna letového režimu

Režim vyberte v ovládání letového režimu. Seznam odpovídá typu vozidla (Copter, Plane, Rover, Sub) a je rozdělen do skupin **Bezpečné režimy** (držení polohy a stabilizace), **Navigace** (autonomní režimy) a **Pokročilé** (ruční a nouzové režimy). Režimy s vyšším rizikem jsou označené výstražnou ikonou a před odesláním příkazu vyžadují potvrzení.

## Záložka Akce

| Skupina | Tlačítka | Co se stane |
| --- | --- | --- |
| **Mise** | **Načíst**, **Skrýt**, **Start**, **Vymazat** | **Načíst** nahraje misi z řídicí jednotky na mapu. **Start** ji spustí (s potvrzením). **Vymazat** smaže misi z řídicí jednotky a počká na potvrzení od ní. |
| **Režimy** | **Kroužení neomezené**, **RTL** | Rychlé změny režimu. |
| **Před letem** | **Kalibrace před letem**, **Načíst misi**, **Vymazat misi** | Kalibrace spustí pozemní kalibraci řídicí jednotky (gyroskop, barometr). Jen na zemi. |
| **Nouzové příkazy** | **Návrat na start**, **Kroužení bez omezení** | Po potvrzení. RTL vrátí dron a podle nastavení řídicí jednotky přistane, nebo začne kroužit. Kroužení bez omezení krouží na aktuální pozici. |
| **Failsafe** | přepínač **Failsafe GCS** | Zapisuje `FS_GCS_ENABLE` (Copter) a `FS_GCS_ENABL` (Plane) do řídicí jednotky. |

> **Pro lety přes mobilní síť zapněte failsafe GCS**
>
> Failsafe GCS se aktivuje, když řídicí jednotka přestane přijímat heartbeat MAVLink od pozemní stanice. Přes 4G/LTE se spojení může kdykoli přerušit. Nastavte v pozemní stanici, co failsafe dělá (akce `FS_GCS_ENABLE`, `FS_GCS_TIMEOUT`), dřív než se na něj spolehnete.

Uživatelé s právem jen pro čtení vidí záložku Akce, ale nemohou ji používat (*Uživatelé s právem jen pro čtení nemohou dron ovládat*).

## Zprávy

**Zprávy** vypisují každou textovou zprávu z řídicí jednotky. **Aktivní upozornění** ukazují aktuální problémy (například chyby PreArm) odděleně od **Logu zpráv**. Zapněte **Jen problémy**, aby se skryly běžné zprávy, a **Vymazat log**, když chcete začít znovu. Záložka ukazuje odznak s počtem aktivních upozornění.

## Stav a Ukazatele

- **Stav**: karty pro **SPOJENÍ** (ztráta paketů, připojeno), **ŘÍDICÍ JEDNOTKA** (armováno, režim, vozidlo), datový tok telemetrie, poloha, **GPS** (fix, satelity, **VÝŠKA (AGL)**, **VÝŠKA (AMSL)**) a **BATERIE**.
- **Ukazatele**: kulaté přístroje se stejnými údaji.

AGL je výška nad místem vzletu; AMSL je výška nad střední hladinou moře.

## Nastavení mapy

| Nastavení | Co dělá |
| --- | --- |
| **Automatické posouvání** | Drží dron uprostřed mapy. |
| **Zobrazit směr letadla** | Nakreslí čáru směru od dronu. |
| **Délka stopy** | Počet bodů uchovaných v trase letu. |
| **Barva stopy** | Barva stopy. **Vymazat stopu** ji odstraní. |
| **Zobrazit vzdálenost od domova** | Ukáže vzdálenost ke značce domova. |
| **Obnovit výchozí** | Obnoví všechna nastavení mapy. |

## Okna mimo stránku

- **Okno letové mapy**: tlačítko vpravo v horní liště otevře samotnou mapu v novém okně (`/flightmapwindow`), velikostí pro druhý monitor.
- **Okno HUD**: z kokpitu otevřete HUD v samostatném okně (`/hud`).

![Kokpitové HUD s indikátorem postoje, páskami rychlosti a výšky, směrem a letovým režimem](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/hud.webp)

*Kokpitové HUD na adrese /hud. Horizont je tu vzhůru nohama, protože řídicí jednotka na této zkušební jednotce je namontovaná obráceně.*

## Frekvence aktualizace telemetrie

Volba frekvence v horní liště (**1 Hz**, **2 Hz**, **5 Hz**, **10 Hz**) nastavuje, jak často UAVcast-Pro posílá telemetrii do prohlížeče. Neovlivní to, co dostávají vaše pozemní stanice. Při pomalém připojení k webovému rozhraní použijte nižší hodnotu.

## Související

- [Záložka Plánování mise](https://docs.uavmatrix.com/cs/uavcast-pro/flight-map/mission-planner/)
- [Rádio (kanály RC)](https://docs.uavmatrix.com/cs/uavcast-pro/flight-map/radio/)
- [MAVLink Inspector](https://docs.uavmatrix.com/cs/uavcast-pro/flight-map/inspector/)
- [Analýza letu](https://docs.uavmatrix.com/cs/uavcast-pro/flight-map/flight-analytics/)
- [Nahrávky a vyhodnocení letu](https://docs.uavmatrix.com/cs/uavcast-pro/camera/recordings/)

Source: https://docs.uavmatrix.com/cs/uavcast-pro/flight-map/
