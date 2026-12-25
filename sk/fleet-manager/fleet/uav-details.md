# Podrobnosti o UAV

> Stránka dronu vo Fleet Manager ukazuje telemetriu naživo a stav palubného počítača, terminál SSH a záznam MAVLink a umožňuje reštart alebo odstránenie.

Každý dron má vlastnú stránku. Otvorte ju tlačidlom **Podrobnosti** na karte [Flotila](https://docs.uavmatrix.com/sk/fleet-manager/fleet/), z nástenky alebo tlačidlom **Zobraziť UAV** na konci párovania.

Hlavička zobrazuje názov, stavový odznak naživo, **Treba znova spárovať**, ak je to potrebné, organizáciu, **ID** zariadenia a **Naposledy videný**. Vlastníci a správcovia navyše dostanú tlačidlá **Premenovať** a **Odstrániť**.

Stránka má štyri karty: **Prehľad**, **Terminál**, **Záznamy** a **Akcie**.

## Prehľad

Údaje naživo, ktoré sa prehliadaču posielajú hneď, ako prídu.

![Karta Prehľad podrobností o UAV s kartou Aplikácia UAVcast a kartou MAVLink / riadiaca jednotka letu](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail.webp)

*Karta Prehľad armovaného VTOL v režime AUTO: karta Aplikácia UAVcast s Teplota CPU, CPU, Pamäť a Disk a karta MAVLink / riadiaca jednotka letu s batériou, GPS, výškou a kurzom.*

Karta **Aplikácia UAVcast** popisuje palubný počítač: stav pripojenia (**Pripojené**, **Čaká sa na údaje...** alebo **Pripája sa...**), **Názov hostiteľa**, **Doba behu**, **Teplota CPU**, **CPU**, a využitie **Pamäť** a **Disk**, služby UAVcast-Pro a ich stav a sieťové adresy dronu (LAN a VPN). Obsahuje aj tlačidlá na [vzdialené otvorenie UAVcast-Pro](https://docs.uavmatrix.com/sk/fleet-manager/fleet/remote-uavcast/): **Otvoriť cez proxy** a, keď je dron vo VPN, **Otvoriť cez VPN**.

Karta **MAVLink / riadiaca jednotka letu** ukazuje, čo hlási riadiaca jednotka letu: **ARMOVANÉ** alebo **DISARMOVANÉ**, príznaky **FAILSAFE** a **Failsafe GCS**, **Batéria**, **GPS** (satelity a fix), **Výška** a **Kurz**.

> **Pri horúcich dňoch sledujte Teplotu CPU**
>
> Raspberry Pi, ktorý sa prehrieva, spomalí a video trpí ako prvé. Ak **Teplota CPU** počas letu stúpa, pozrite si [Podpätie a škrtenie výkonu](https://docs.uavmatrix.com/sk/troubleshooting/undervoltage-and-throttling/).

### Pripojené pozemné stanice

Pod kartami **Pripojené pozemné stanice** vypisuje pozemné stanice, ktoré prijímajú streamy tohto dronu, s prepínačmi **Video** a **Telemetria** a tlačidlami **Pozastaviť** a **Pokračovať**. **Pridať GCS** (vlastníci a správcovia) priradí tomuto dronu ďalšiu pozemnú stanicu. Vytvorí rovnaké priradenie streamu ako **Sieť → Priradenia streamov**, s najbližšími voľnými portmi na tej pozemnej stanici, a novú cieľovú adresu odošle dronu. Pozrite si [Priradenia streamov](https://docs.uavmatrix.com/sk/fleet-manager/network/stream-bindings/).

## Terminál

Relácia SSH v prehliadači na palubný počítač cez šifrované spojenie služby Fleet Manager. Presmerovanie portov ani VPN nie sú potrebné. Len vlastníci a správcovia. Dron musí byť online.

Vyberte **Pripojiť** a otvorte shell. Tlačidlá rýchlych príkazov spustia za vás bežné kontroly: `df -h`, `free -h`, `top -bn1`, `ip a`, `ip r`, `uptime`, `dmesg` a `ps aux`. **Odpojiť** ukončí reláciu.

![Karta Terminál s reláciou SSH zobrazujúcou výstup df -h a tlačidlami rýchlych príkazov](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--terminal.webp)

*Karta Terminál pripojená k dronu v teréne po spustení rýchleho príkazu df -h.*

> **Toto je živý shell na drone**
>
> Terminál je skutočný shell na palubnom počítači. Reštartovanie služieb alebo siete, keď je dron vo vzduchu, môže prerušiť telemetriu a video. Používajte ho na zemi, pokiaľ presne neviete, čo príkaz robí.

## Záznamy

Živý pohľad na správy telemetrie a heartbeat, ktoré dron posiela službe Fleet Manager, s filtrami **Telemetria** a **Heartbeat**, **Automatický posun**, **Pozastaviť** a vymazanie. **Stiahnuť záznamy** uloží, čo je na obrazovke, do textového súboru (`mavlink-log-<id>-<time>.txt`). Je to užitočné, keď pošlete súbor e-mailom podpore spolu s číslom tiketu (tikety prijímajú len obrázky).

Ide o živý záznam, nie o archív letových záznamov. Služba Fleet Manager ukladá telemetriu pre [históriu letov](https://docs.uavmatrix.com/sk/fleet-manager/map/flight-history/), ale súbory DataFlash ani `.tlog` neukladá ani neexportuje. Tie zostávajú v riadiacej jednotke letu a v softvéri pozemnej stanice.

![Karta Záznamy s rolovacím zoznamom správ telemetrie a heartbeat a prepínačmi Telemetria, Heartbeat a Automatický posun](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--logs.webp)

*Karta Záznamy so streamovanými položkami TELEMETRY a HEARTBEAT, s prepínačmi Telemetria, Heartbeat a Automatický posun zapnutými.*

## Akcie

**Systémové akcie** obsahujú **Reštartovať** (reštartuje palubný počítač) a **Vypnúť** (vypne palubný počítač). Obe vyžadujú, aby bol dron online. Na potvrdenie napíšete názov akcie.

Tieto akcie pôsobia len na palubný počítač, nie na riadiacu jednotku letu. Vypnutie sa na diaľku nedá vrátiť späť: niekto musí dron vypnúť a znova zapnúť.

![Karta Akcie s kartou Systémové akcie a tlačidlami Reštartovať a Vypnúť](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--actions.webp)

*Karta Akcie s otvoreným dialógom Potvrdiť reštart, ktorý žiada napísať „reboot“ na potvrdenie.*

## Premenovanie

Vyberte **Premenovať**, zadajte nový názov v **Upraviť UAV** a uložte. Názov sa synchronizuje s UAVcast-Pro, keď je dron online.

## Odstránenie

**Odstrániť** odstráni dron z organizácie a zruší jeho párovanie. Pozrite si [Odstrániť alebo preniesť dron](https://docs.uavmatrix.com/sk/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/sk/fleet-manager/fleet/uav-details/
