# Fleet Manager

> UAVmatrix Fleet Manager sleduje každý dron s UAVcast-Pro na jednej živej mape, s ovládaním na diaľku, misiami, pripojeniami pozemných staníc a rolami tímu.

UAVmatrix Fleet Manager je webová aplikácia na [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) na správu veľkého počtu dronov z jedného miesta. Každý dron s UAVcast-Pro sa dá spárovať s vašou organizáciou. Potom ho uvidíte na živej mape, otvoríte jeho terminál, posielate mu príkazy, nahrávate misie a smerujete jeho video a telemetriu do pozemných staníc, ktoré vaši piloti používajú.

![Nástenka Fleet Manager so štatistickými kartami, zoznamom Stav UAV a nedávnou aktivitou](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard.webp)

*Nástenka: štatistické karty, zoznam Stav UAV a Nedávna aktivita od viacerých členov tímu.*

## Čo s ním môžete robiť

[Pridajte prvý dronSpárujte dron s UAVcast-Pro pomocou 8-miestneho kódu asi za dve minúty.](https://docs.uavmatrix.com/sk/fleet-manager/pair-uav/)[Sledujte flotilu naživoKaždý dron na jednej mape so stavovými krúžkami, 5-minútovou stopou a režimom sledovania.](https://docs.uavmatrix.com/sk/fleet-manager/map/)[Ovládajte drony na diaľkuLetové režimy, armovanie a disarmovanie, misie a predletová kalibrácia z prehliadača.](https://docs.uavmatrix.com/sk/fleet-manager/fleet/remote-control/)[Pripojte pozemnú stanicuLietajte z MavCraft cez direct link dronu, alebo z QGroundControl či Mission Planner cez vlastnú VPN.](https://docs.uavmatrix.com/sk/fleet-manager/connect-gcs/)[Pozvite tímRoly Vlastník, Správca a Pozorovateľ pre každú organizáciu.](https://docs.uavmatrix.com/sk/fleet-manager/team/)[Plánujte misieKreslite body trasy, ukladajte misie pre organizáciu a nahrajte ich do ľubovoľného dronu.](https://docs.uavmatrix.com/sk/fleet-manager/missions/)

## Ako to do seba zapadá

Fleet Manager nikdy nekomunikuje s riadiacou jednotkou letu priamo. Robí to UAVcast-Pro na palubnom počítači dronu, ktorý udržiava jedno šifrované spojenie s Fleet Managerom:

1. **Párovanie.** UAVcast-Pro si od Fleet Manageru vyžiada párovací kód. Vy ten kód zadáte do Fleet Manageru. Fleet Manager potom dronu pridelí jeho vlastný klientsky certifikát.
2. **Riadiaci kanál.** Dron sa pripája k sprostredkovateľovi MQTT služby Fleet Manager cez TLS na porte **8883** s týmto certifikátom. Telemetria, heartbeaty, príkazy, relácie terminálu aj vzdialený prístup k webovému rozhraniu UAVcast-Pro idú cez toto spojenie. Funguje cez NAT aj mobilné siete, pretože dron sa vždy pripája smerom von.
3. **Softvér pozemnej stanice (voliteľný).** Ak chcete dron lietať aj zo softvéru na vlastnom počítači, MavCraft sa pripojí cez direct link dronu a QGroundControl alebo Mission Planner cez vlastnú VPN dronu. Fleet Manager na zobrazenie a ovládanie dronu nič z toho nepotrebuje. Pozri [Pripojenie pozemnej stanice](https://docs.uavmatrix.com/sk/fleet-manager/connect-gcs/).

## Pojmy

| Pojem | Čo znamená vo Fleet Manager |
| --- | --- |
| **Organization** | Vaša firma alebo tím. Drony, misie a členovia patria jednej organizácii. Každý používateľ môže vlastniť jednu organizáciu a byť členom ľubovoľného počtu ďalších. |
| **UAV** | Dron (alebo rover, loď či iné vozidlo) s UAVcast-Pro, spárovaný naraz s jednou organizáciou. Fleet Manager ho identifikuje podľa ID zariadenia, ktoré UAVcast-Pro odvodí zo sériového čísla procesora palubného počítača a zo zavádzacieho disku. Vďaka tomu si zachová identitu aj po reštarte a zmene siete. |
| **Pairing** | Prepojenie UAV s organizáciou pomocou 8-miestneho kódu, ktorý zobrazí UAVcast-Pro. Kód platí 5 minút. |
| **Ground station (GCS)** | Notebook alebo počítač s MavCraft, QGroundControl, Mission Planner alebo podobným programom, ktorý prijíma video a telemetriu dronu. Pozri [Pripojenie pozemnej stanice](https://docs.uavmatrix.com/sk/fleet-manager/connect-gcs/). |
| **Connect ID** | Kód, ktorý identifikuje direct link dronu. Vložte ho do MavCraft a lietajte s dronom bez VPN. |
| **Roles** | **Vlastník**, **Správca** alebo **Pozorovateľ**, nastavené pre každú organizáciu. Pozorovatelia môžu sledovať; správcovia a vlastník môžu párovať, ovládať a nastavovať. Pozri [Roly a oprávnenia](https://docs.uavmatrix.com/sk/fleet-manager/team/roles-and-permissions/). |
| **Licenses and seats** | Každý spárovaný UAV potrebuje aktívnu licenciu UAVcast-Pro, ktorú vlastní člen organizácie. Členovia tímu nevyužívajú miesta. Pozri [Licencie](https://docs.uavmatrix.com/sk/fleet-manager/licenses/). |
| **Status and alerts** | Stavy online, offline, bez MAVLink a GPS na mape a v zozname flotily, plus systémové oznamy. Pozri [Indikátory stavu a upozornenia](https://docs.uavmatrix.com/sk/fleet-manager/alerts-and-status/). |

## Čo potrebujete

Fleet Manager je súčasťou vašej licencie UAVcast-Pro: žiadne samostatné predplatné, žiadne ďalšie miesta.

> Fleet Manager je súčasťou licencie UAVcast-Pro. Každý spárovaný dron potrebuje jednu.
>
> [Kúpiť UAVcast-Pro](https://uavmatrix.com/sk/checkout) · [Pozrieť balíky a ceny](https://uavmatrix.com/sk/products)

- Účet UAVmatrix (ten istý, ktorý používate na [uavmatrix.com](https://uavmatrix.com/) na nákup licencií).
- Aspoň jeden palubný počítač s nainštalovaným UAVcast-Pro a aktivovanou licenciou. Pozri [Inštalácia](https://docs.uavmatrix.com/sk/get-started/installation/) a [Aktivácia licencie](https://docs.uavmatrix.com/sk/get-started/license-activation/).
- Internet na drone s odchádzajúcim HTTPS (443) a otvoreným TCP **8883**.

## Začnite tu

1. [Nastavte organizáciu](https://docs.uavmatrix.com/sk/fleet-manager/set-up-organization/)
2. [Pridajte prvý dron](https://docs.uavmatrix.com/sk/fleet-manager/pair-uav/)
3. [Pripojte pozemnú stanicu](https://docs.uavmatrix.com/sk/fleet-manager/connect-gcs/)
4. [Pozvite tím](https://docs.uavmatrix.com/sk/fleet-manager/team/)

Source: https://docs.uavmatrix.com/sk/fleet-manager/
