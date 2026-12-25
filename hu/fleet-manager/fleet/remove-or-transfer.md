# Drón újrapárosítása, eltávolítása vagy áthelyezése

> Drón újrapárosítása, ha a Fleet Manager kéri, eltávolítása a szervezetből, áthelyezése másik szervezetbe vagy a társszámítógép cseréje.

Egy drón egyszerre csak egy szervezethez tartozhat. Ez az oldal azt a három műveletet tárgyalja, amelyet a meglévő drónokkal végezhet: újra párosítani, eltávolítani és másik szervezetbe áthelyezni.

## Drón újrapárosítása

Az újrapárosítás megújítja a drón kapcsolati tanúsítványát. A drón a Fleet Managerben megtartja a bejegyzését: a neve, a telemetriai előzményei, a mentett repülései és az adatfolyam-hozzárendelései változatlanok maradnak.

Akkor van rá szükség, ha:

- a Fleet Manager az **Újrapárosítás szükséges** jelzést mutatja a drónnál, vagy az oldalán a(z) **Ezt az UAV-t újra kell párosítani** sávot. A Fleet Manager áttért egy újabb, szigorúbb tanúsítványra, a drónon pedig még a régi van.
- valaki a **Lecsatlakozás a Fleetről** lehetőséget választotta az UAVcast-Pro szoftverben.

![UAV oldal az „Ezt az UAV-t újra kell párosítani” sávval](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--repair-required.webp)

*UAV oldal az „Ezt az UAV-t újra kell párosítani” sávval, amely elmagyarázza a Lecsatlakozás és a Csatlakozás a Fleet Managerhez lépéseket.*

1. A drón UAVcast-Pro felületén nyissa meg a **Flottakezelés** részt, és válassza a **Lecsatlakozás a Fleetről** lehetőséget. Erősítse meg a **Lecsatlakozik a Fleetről?** kérdést. Ha az oldalon már a **Csatlakozás a Fleet Managerhez** látszik, hagyja ki ezt a lépést.
2. Válassza a **Csatlakozás a Fleet Managerhez** gombot, hogy új, 8 számjegyű kódot kapjon.
3. A Fleet Managerben lépjen a **Flotta → Eszköz párosítása** menüpontra, válassza ki **ugyanazt a szervezetet**, és adja meg a kódot. Kövesse a varázslót, ahogy az [Első drón hozzáadása](https://docs.uavmatrix.com/hu/fleet-manager/pair-uav/) leírja.

Ne távolítsa el előbb a drónt a Fleet Managerből. Az eltávolítás törli az előzményeit, az újrapárosítás viszont megtartja azokat.

## Drón eltávolítása

Akkor használja, ha egy drónt kivonnak a használatból, eladnak, vagy másik szervezetbe kerül. Csak tulajdonosok és adminok.

1. Nyissa meg a drón [UAV oldalát](https://docs.uavmatrix.com/hu/fleet-manager/fleet/uav-details/), és válassza az **Eltávolítás** gombot.
2. Erősítse meg az **UAV törlése** műveletet.

Ha a drón online, a Fleet Manager először arra utasítja az UAVcast-Pro szoftvert, hogy szüntesse meg a párosítást, és legfeljebb 5 másodpercet vár a válaszra. Ezután az UAVcast-Pro ismét a **Csatlakozás a Fleet Managerhez** gombot mutatja, és kilép a szervezet VPN-jéből.

Ha a drón offline, vagy nem válaszol, a(z) **A UAVcast nem válaszol** párbeszédablak megkérdezi, folytatja-e. A **Törlés mégis** csak a Fleet Managerből távolítja el a drónt. Ezután, amikor legközelebb elérheti a drónt, Ön maga válassza a **Lecsatlakozás a Fleetről** lehetőséget az UAVcast-Pro szoftverben. Addig a drón még azt hiszi, hogy párosítva van.

![UAV törlése megerősítő párbeszédablak, amely figyelmeztet, hogy a telemetriai adatok és a parancselőzmények törlődnek](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--delete.webp)

*UAV törlése párbeszédablak egy kivont drónnál: a telemetriai adatok és a parancselőzmények véglegesen törlődnek.*

### Mi törlődik eltávolításkor

| Törlődik | Megmarad |
| --- | --- |
| A drón bejegyzése és a neve | A(z) **Legutóbbi tevékenységek** bejegyzései |
| A tárolt telemetria és a repülési előzmények, a mentett repülésekkel együtt | Mentett missziók (ezek a szervezethez tartoznak) |
| A parancselőzmények és az adatfolyam-hozzárendelések | Az UAVcast-Pro licenc, amely aktiválva marad a drónon |
| A drón VPN-eszköze |  |

> **Ezt nem lehet visszavonni**
>
> Eltávolítás előtt a repülési előzményeket nem lehet exportálni. Ha szüksége van az adatokra, előbb a [Repülési előzmények](https://docs.uavmatrix.com/hu/fleet-manager/map/flight-history/) részből játssza le, vagy rögzítse, amire szüksége van.

## Drón áthelyezése másik szervezetbe

A Fleet Managerben nincs „áthelyezés” gomb egyetlen drónhoz, mert az előzmények ahhoz a szervezethez tartoznak, amely rögzítette őket. Drón áthelyezéséhez:

1. A jelenlegi szervezetben [távolítsa el a drónt](https://docs.uavmatrix.com/hu/fleet-manager/fleet/remove-or-transfer/#remove-a-drone). Az ottani előzményei törlődnek.
2. Ellenőrizze, hogy a drón UAVcast-Pro licencének tulajdonosa az új szervezet tagja. Lásd: [Licencek](https://docs.uavmatrix.com/hu/fleet-manager/licenses/).
3. Az új szervezetben [párosítsa a drónt](https://docs.uavmatrix.com/hu/fleet-manager/pair-uav/).

Ha olyan drónt próbál párosítani, amely még másik szervezethez tartozik, a Fleet Manager megáll, és ezt írja: **Ez az UAV már párosítva van egy szervezettel**. Csak az adott szervezet tulajdonosa vagy adminja szabadíthatja fel.

Ha a **teljes flottát** az előzményeivel együtt szeretné átadni (például cég eladásakor), inkább tartsa meg a szervezetet, és [adja át a tulajdonjogot](https://docs.uavmatrix.com/hu/fleet-manager/team/#transfer-ownership) az új tulajdonosnak.

## A társszámítógép cseréje

A Fleet Manager a drónt egy eszközazonosító alapján ismeri fel, amelyet az UAVcast-Pro a társszámítógép processzorának sorozatszámából és az indítólemezéből (SD-kártya vagy SSD) számol. Új társszámítógép, vagy ugyanabban lévő új SD-kártya vagy SSD **új** drónként jelenik meg. Ha az UAVcast-Pro-t ugyanazon a lapon és lemezen telepíti újra, az eszközazonosító megmarad.

1. Távolítsa el a régi drónt a Fleet Managerben (vagy tartsa meg, amíg szüksége van az előzményeire).
2. Telepítse az UAVcast-Pro-t az új számítógépre, és aktiválja a licencet. Lásd: [Licenc aktiválása](https://docs.uavmatrix.com/hu/get-started/license-activation/).
3. Párosítsa új drónként, és hozza létre újra az adatfolyam-hozzárendeléseit.

Source: https://docs.uavmatrix.com/hu/fleet-manager/fleet/remove-or-transfer/
