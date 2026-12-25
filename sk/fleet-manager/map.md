# Živá mapa

> Sledujte každý dron vo flotile na jednej živej mape so stavovými kruhmi, čiarami kurzu, 5-minútovými stopami, režimom sledovania a vrstvami vzdušného priestoru OpenAIP.

**Mapa flotily** (v bočnom paneli **Prehľad → Mapa flotily**) zobrazuje všetky drony vo vybranej organizácii na jednej mape, ktorá sa aktualizuje naživo, keď prichádza telemetria. Je určená pre riadiace stredisko: nechajte ju otvorenú a na prvý pohľad uvidíte, ktoré lietadlá sú vo vzduchu, kam smerujú a ktoré potrebujú pozornosť.

![Mapa flotily s mnohými farebnými značkami dronov, čiarami kurzu a stopami letu nad oblasťou](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map.webp)

*Mapa flotily so štýlom Tmavý nad prístavom Rotterdam: každý dron má vlastnú farbu, čiaru kurzu a stopu, sivé značky offline s popiskom, ako dávno boli naposledy videné.*

## Čítanie značky

Každý dron je nakreslený vo vlastnej farbe s ikonou typu vozidla: štvorvrtuľník, šesťvrtuľník, lietadlo, VTOL, rover, loď alebo ponorka. Kruhy a odznaky okolo značky upozorňujú na problémy:

| Na značke | Význam |
| --- | --- |
| Farba dronu, bez kruhu | Online a bez problémov. |
| Sivá značka, sivý prerušovaný kruh a odznak hodín | **Offline**: 20 sekúnd nebola prijatá žiadna správa. |
| Oranžový kruh s odznakom **!** | **ŽIADNY MAVLINK**: UAVcast-Pro je online, ale 10 sekúnd nemá telemetriu z riadiacej jednotky letu. Skontrolujte spojenie s riadiacou jednotkou letu. |
| Červený prerušovaný kruh | **Strata GPS**: žiadne satelity alebo žiadny fix. |
| Žltý prerušovaný kruh | **Slabé GPS**: menej ako 6 satelitov alebo len 2D fix. |
| Značka **D** | Domovská poloha dronu, nastavená pri armovaní. Ukážte kurzorom, ak chcete vidieť jej výšku (AMSL). |

Značka sama nezobrazuje, či je dron armovaný alebo disarmovaný. Otvorte bublinku alebo použite [ovládací panel](https://docs.uavmatrix.com/sk/fleet-manager/fleet/remote-control/) a uvidíte **Armované**.

Popisok vedľa značky má tvar `Name • FLIGHTMODE`, pričom sa pridajú **ŽIADNY MAVLINK**, **ŽIADNE GPS** alebo **SLABÉ GPS**, ak sú splnené, alebo `Name • OFFLINE • 5 mins ago` pre offline dron.

### Čiara kurzu a stopa

- **Čiara kurzu** je prerušovaná čiara vo farbe dronu, ktorá ukazuje, kam smeruje nos. Keď je dron offline, skryje sa.
- **Stopa letu** ukazuje posledných **5 minút** trasy ako prerušovanú čiaru vo farbe dronu (pri offline sivú). Nový bod sa pridá približne každých 11 m pohybu.

## Bublinka dronu

Vyberte značku a otvorí sa jej bublinka: názov, organizácia a stav, potom **Batéria**, **Výška**, **Režim**, **Armované**, **GPS** (satelity a typ fixu: No Fix, 2D, 3D, DGPS alebo RTK), **Signál** a pri offline aj **Naposledy videný**. Zobrazuje sa aj posledná stavová správa z riadiacej jednotky letu, ktorá býva najrýchlejším spôsobom, ako prečítať zlyhanie kontroly pred armovaním.

**Signál** je čas tam a späť medzi službou Fleet Manager a dronom, meraný každých 10 sekúnd: výborný pod 100 ms, dobrý pod 300 ms, prijateľný pod 600 ms, slabý nad tým alebo po troch vynechaných pingoch.

![Bublinka dronu na mape s riadkami batérie, výšky, režimu, armovania, GPS a signálu a tlačidlami Sledovať, História a Ovládanie](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--popup.webp)

*Bublinka armovaného prieskumného dronu v režime AUTO: Batéria 71 %, Výška 85,5 m, GPS 20 satelitov (3D), Signál 61 ms (výborný), s tlačidlami Sledovať, História a Ovládanie.*

Tri tlačidlá:

- **Sledovať** drží dron v zornom poli. Pozrite nižšie.
- **História** otvorí [históriu letov](https://docs.uavmatrix.com/sk/fleet-manager/map/flight-history/) pre tento dron.
- **Ovládanie** otvorí [ovládací panel UAV](https://docs.uavmatrix.com/sk/fleet-manager/fleet/remote-control/).

## Sledovanie dronu

V bublinke vyberte **Sledovať**. Mapa sa priblíži (aspoň na úroveň priblíženia 14) a vycentruje sa na dron. Potom sa posúva len vtedy, keď sa dron priblíži k okraju obrazovky, aby mapa necukala. Zobrazí sa banner **Sledovanie *názov***; zastavíte ho výberom jeho **X** alebo **Zrušiť sledovanie**. Otvorenie **História** sledovanie tiež zastaví.

![Mapa sledujúca jeden dron s banerom Sledovanie na hornej strane](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--follow.webp)

*Režim sledovania lietadla s pevnými krídlami, ktoré mapuje koridor, s banerom Sledovanie a stopou za ním.*

## Drony bez GPS

Drony, ktoré sú online, ale ešte nemajú polohu, sú uvedené v okne **drony bez GPS** na mape. Vyberte jeden, aby sa otvoril jeho ovládací panel. Počítadlo **n dronov na mape** ukazuje, koľko ich je zobrazených.

## Nastavenia mapy

Tlačidlom s ozubeným kolieskom vpravo hore otvorte **Nastavenia mapy**. Vaše voľby sa uložia v tomto prehliadači.

| Sekcia | Možnosť | Predvolené |
| --- | --- | --- |
| **Vrstvy** | **Vrstvy vzdušného priestoru**: obmedzený vzdušný priestor, letiská, heliporty | Vypnuté |
| **Filter dronov** | **Všetky drony**, **Iba online** alebo **Iba offline** | Všetky drony |
| **Možnosti značiek** | **Čiara kurzu** | Zapnuté |
|  | **Popisok značky**: popisok názvu na značkách | Zapnuté |
|  | **Vždy viditeľný**: zobrazí popisok natrvalo namiesto zobrazenia pri prejdení kurzorom | Zapnuté |
|  | **Stopa letu**: nedávna trasa letu (posledných 5 min) | Zapnuté |
| **Štýl mapy** | **Satelit**, **Svetlý** alebo **Tmavý** | Tmavý |

![Panel Nastavenia mapy s vrstvami, filtrom dronov, možnosťami značiek a štýlom mapy](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--settings.webp)

*Panel Nastavenia mapy so zapnutou vrstvou Vrstvy vzdušného priestoru, filtrom Iba online a štýlom mapy Satelit.*

> **Pre rušnú mapu**
>
> Ak je na jednom mieste 20 a viac dronov, vypnite **Vždy viditeľný**, aby sa popisky zobrazovali len pri prejdení kurzorom, a použite **Iba online**, aby ste skryli zaparkované lietadlá.

## Vrstvy vzdušného priestoru

**Vrstvy vzdušného priestoru** kreslia nad mapu obmedzený vzdušný priestor, letiská a heliporty z OpenAIP. Vrstva sa zobrazí od úrovne priblíženia 7 a bližšie. Je to jedna spoločná vrstva; kategórie nemožno prepínať oddelene.

> **Nie je náhradou za oficiálne kontroly vzdušného priestoru**
>
> Vrstva vzdušného priestoru slúži na prehľad situácie. Pred každým letom skontrolujte NOTAM a vašu národnú mapu dronov alebo službu UTM.

Source: https://docs.uavmatrix.com/sk/fleet-manager/map/
