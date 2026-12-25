# Detail dronu

> Stránka dronu ve Fleet Manageru ukazuje živou telemetrii a stav palubního počítače, terminál SSH a záznam MAVLink a nabízí restart nebo odebrání.

Každý dron má vlastní stránku. Otevřete ji tlačítkem **Podrobnosti** na kartě [Flotila](https://docs.uavmatrix.com/cs/fleet-manager/fleet/), z přehledu, nebo tlačítkem **Zobrazit dron** na konci párování.

V záhlaví je název, živý stavový štítek, **Nutné nové párování** v případě potřeby, organizace, **ID** zařízení a **Naposledy viděn**. Vlastníci a správci mají navíc tlačítka **Přejmenovat** a **Odebrat**.

Stránka má čtyři záložky: **Přehled**, **Terminál**, **Logy** a **Akce**.

## Přehled

Živá data, posílaná do prohlížeče, jakmile přijdou.

![Záložka Přehled na detailu dronu s kartou Aplikace UAVcast a kartou MAVLink / řídicí jednotka](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail.webp)

*Záložka Přehled armovaného VTOL letadla v režimu AUTO: karta Aplikace UAVcast s teplotou CPU, CPU, pamětí a diskem a karta MAVLink / řídicí jednotka s baterií, GPS, výškou a kurzem.*

**Aplikace UAVcast** popisuje palubní počítač: stav spojení (**Připojeno**, **Čekání na data...** nebo **Připojování...**), **Název hostitele**, **Doba běhu**, **Teplota CPU**, **CPU**, využití **Paměti** a **Disku**, služby UAVcast-Pro a jejich stav a síťové adresy dronu (LAN a VPN). Obsahuje také tlačítka pro [otevření UAVcast-Pro na dálku](https://docs.uavmatrix.com/cs/fleet-manager/fleet/remote-uavcast/): **Otevřít přes proxy** a, pokud je dron ve VPN, **Otevřít přes VPN**.

**MAVLink / řídicí jednotka** ukazuje, co hlásí řídicí jednotka: **ARMOVÁNO** nebo **ODZBROJENO**, příznaky **FAILSAFE** a **GCS failsafe**, **Baterii**, **GPS** (družice a fix), **Výšku** a **Kurs**.

> **Na horké dny sledujte teplotu CPU**
>
> Raspberry Pi, které se přehřívá, zpomaluje a jako první trpí video. Pokud se během letu **Teplota CPU** zvyšuje, podívejte se na [Podpětí a omezení výkonu](https://docs.uavmatrix.com/cs/troubleshooting/undervoltage-and-throttling/).

### Připojené pozemní stanice

Pod kartami vypisuje **Připojené pozemní stanice**, které přijímají streamy tohoto dronu, s přepínači **Video** a **Telemetrie** a tlačítky **Pozastavit** / **Pokračovat**. Tlačítko **Přidat GCS** (pro vlastníky a správce) připojí k tomuto dronu další pozemní stanici. Vytvoří stejné přiřazení streamu jako **Síť → Přiřazení streamů**, s dalšími volnými porty na dané pozemní stanici, a novou adresu pošle dronu. Viz [Přiřazení streamů](https://docs.uavmatrix.com/cs/fleet-manager/network/stream-bindings/).

## Terminál

Relace SSH v prohlížeči k palubnímu počítači, přes šifrované spojení Fleet Manageru. Není potřeba přesměrování portů ani VPN. Pouze vlastníci a správci. Dron musí být online.

Vyberte **Připojit** a otevřete shell. Tlačítka rychlých příkazů spustí za vás běžné kontroly: `df -h`, `free -h`, `top -bn1`, `ip a`, `ip r`, `uptime`, `dmesg` a `ps aux`. Tlačítko **Odpojit** relaci zavře.

![Záložka Terminál s relací SSH, výstupem df -h a tlačítky rychlých příkazů](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--terminal.webp)

*Záložka Terminál připojená k dronu v terénu po spuštění rychlého příkazu df -h.*

> **Toto je živý shell na dronu**
>
> Terminál je skutečný shell na palubním počítači. Restart služeb nebo sítě, když je dron ve vzduchu, může přerušit telemetrii i video. Používejte ho na zemi, pokud nevíte, co příkaz dělá.

## Logy

Živý přehled telemetrie a zpráv heartbeat, které dron posílá Fleet Manageru, s filtry **Telemetrie** a **Heartbeat**, přepínačem **Automatické posouvání**, tlačítkem **Pozastavit** a tlačítkem pro vymazání. Tlačítko **Stáhnout logy** uloží to, co je na obrazovce, do textového souboru (`mavlink-log-<id>-<time>.txt`). To se hodí, když ho pošlete e-mailem podpoře s číslem požadavku (požadavky přijímají jen obrázky).

Toto je živý log, ne archiv letových logů. Fleet Manager ukládá telemetrii pro [historii letů](https://docs.uavmatrix.com/cs/fleet-manager/map/flight-history/), ale soubory DataFlash ani `.tlog` neukládá ani neexportuje. Ty zůstávají v řídicí jednotce a v softwaru pozemní stanice.

![Záložka Logy s posouvajícím se seznamem zpráv TELEMETRY a HEARTBEAT a přepínači Telemetrie, Heartbeat a Automatické posouvání](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--logs.webp)

*Záložka Logy streamuje zprávy TELEMETRY a HEARTBEAT, s přepínači Telemetrie, Heartbeat a Automatické posouvání zapnutými.*

## Akce

**Systémové akce** obsahují **Restartovat** (restartuje palubní počítač) a **Vypnout** (vypne palubní počítač). Obojí vyžaduje, aby byl dron online. Pro potvrzení napíšete název akce.

Tyto akce působí jen na palubní počítač, ne na řídicí jednotku. Vypnutí nelze vzdáleně vrátit zpět: dron musí někdo vypnout a znovu zapnout napájení.

![Záložka Akce s kartou Systémové akce a tlačítky Restartovat a Vypnout](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--actions.webp)

*Záložka Akce s otevřeným dialogem Potvrdit restart, který žádá napsat restart pro potvrzení.*

## Přejmenování

Vyberte **Přejmenovat**, zadejte nové jméno v dialogu **Upravit dron** a uložte. Jméno se synchronizuje s UAVcast-Pro, jakmile je dron online.

## Odebrání

**Odebrat** smaže dron z organizace a zruší jeho párování. Viz [Opětovné spárování, odebrání nebo převod dronu](https://docs.uavmatrix.com/cs/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/cs/fleet-manager/fleet/uav-details/
