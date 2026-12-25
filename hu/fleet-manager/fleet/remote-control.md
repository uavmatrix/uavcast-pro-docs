# Távoli vezérlés

> Repülési módok váltása, élesítés és lefegyverzés, missziók futtatása és repülés előtti kalibráció indítása a Fleet Manager UAV vezérlőpaneléről, biztonsági ellenőrzésekkel.

Az **UAV vezérlőpanel** parancsokat küld a repülésvezérlőnek az UAVcast-Pro szoftveren keresztül, a Fleet Manager titkosított kapcsolatán át. A drón bármely internetkapcsolatán működik, a 4G-t is beleértve, és nem igényel VPN-t.

Megnyitásához használja a **Műveletek** gombot a [Flotta](https://docs.uavmatrix.com/hu/fleet-manager/fleet/) kártyán, vagy a **Vezérlés** gombot a drón felugró ablakában a [Flottatérképen](https://docs.uavmatrix.com/hu/fleet-manager/map/). A térképen a panelen **Terminál** és **Naplók** fül is található.

![UAV vezérlőpanel Repülési mód, Misszió és Műveletek oszlopokkal egy élesített quadcopterhez](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel.webp)

*UAV vezérlőpanel egy élesített quadcopterhez LOITER módban: Repülési mód az RTL, Kör és Loiter gombokkal, Misszió egy kiválasztott, 18 útpontos felméréssel, és Műveletek az Élesítés és Lefegyverzés gombokkal.*

Csak **tulajdonosok** és **adminok** küldhetnek parancsokat. Lásd: [Szerepkörök és jogosultságok](https://docs.uavmatrix.com/hu/fleet-manager/team/roles-and-permissions/).

> **A távoli parancsok valódi légi járműveket mozgatnak**
>
> A Fleet Managerből érkező parancs úgy hat a légi járműre, mintha földi állomás küldte volna. Minden repülésnél egy pilóta tartsa kézben az irányítást földi állomással vagy távirányítóval, kövesse a helyi szabályokat a távoli és a BVLOS üzemeltetésre, és a Fleet Managert felügyeleti és feladatkiosztó eszközként kezelje, ne az egyetlen kapcsolatként.

## Fejléc

A fejlécben a drón állapota, az **ÉLESÍTVE** és **FAILSAFE** jelzések, a **GCS failsafe** jelvény, a térképszín-választó (**Térképszín módosítása**, **Visszaállítás automatikusra** gombbal) és a **Részletek** hivatkozás látható az [UAV oldalára](https://docs.uavmatrix.com/hu/fleet-manager/fleet/uav-details/).

Ha a repülésvezérlő GCS failsafe funkciója ki van kapcsolva, a panel figyelmeztet: **A GCS failsafe nincs engedélyezve. GCS failsafe nélkül a jármű nem tér vissza a felszállási pontra, ha megszakad a kapcsolata a földi állomással.** Állítsa be a failsafe-et a földi állomás szoftverében (ArduPilot-paraméter: `FS_GCS_ENABLE`), mielőtt a látótávolságon túl repül.

## Repülési mód

Válasszon módot a legördülő listából, vagy használja a gyorsgombokat: **RTL**, **Kör** és **Loiter** (roverek esetén **Tartás**). Minden módváltásnál megerősítést kér a rendszer, és minél veszélyesebb a mód, annál szigorúbb az ellenőrzés:

| Megerősítés | Módok |
| --- | --- |
| Egyszerű **Átváltás *MODE* módra?** | STABILIZE, ALT_HOLD, LOITER, POSHOLD, BRAKE, FLOWHOLD, HOLD, FBWA, FBWB, CRUISE, QHOVER, QLOITER, QSTABILIZE |
| Megerősítés a mód leírásával | AUTO, GUIDED, RTL, SMART_RTL, CIRCLE, FOLLOW, ZIGZAG, QRTL, TAKEOFF, AVOID_ADSB, ACRO, MANUAL |
| Írja be a mód nevét a megerősítéshez | LAND, SPORT, AUTOTUNE, FLIP, DRIFT, THROW, QLAND, QACRO, AUTOROTATE |

![Módváltás megerősítő párbeszédablak, amely a LAND beírását kéri a megerősítéshez](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--mode-confirm.webp)

*Megerősítés a LAND módhoz, amelyet be kell írni a megerősítéshez.*

A módlisták az ArduPilot módjait tartalmazzák (Copter, Plane, Rover és Sub). PX4 repülésvezérlő esetén a módokat a földi állomás szoftverével váltsa.

## Misszió

Futtatja a szervezetében mentett [missziókat](https://docs.uavmatrix.com/hu/fleet-manager/missions/):

- A **Misszió kiválasztása** gombbal mentett missziót választhat. A számláló mutatja az aktuális és az összes útpontot, például `3/18`, vagy a **Nincs** feliratot.
- Az **Indítás** gomb először beolvassa a drónon lévő missziót, és összehasonlítja a kiválasztottal. Ha eltérnek, a **A misszió nincs betöltve a drónra** üzenet mellett megjelenik a **Feltöltés és indítás** gomb.
- **Leállítás**, **Beolvasás** (a misszió lekérése a drónról) és **Törlés**.

Minden művelet előtt megerősítést kér a rendszer.

## Műveletek

- **Élesítés** és **Lefegyverzés**. Az élesítési párbeszédablak ezt írja: **Ez élesíti az UAV-t. Élesítés előtt győződjön meg róla, hogy mindenki távol van a légcsavaroktól.** A **Kényszerített élesítés (az élesítés előtti ellenőrzések kihagyása)** jelölőnégyzetet csak a műhelyben, a földön végzett teszteléskor jelölje be: ez kihagyja azokat az ellenőrzéseket, amelyek megakadályozzák a nem biztonságos felszállást.
- A **Művelet kiválasztása... → Repülés előtti kalibráció** kalibrálja a giroszkópot és szintezi a gyorsulásmérőt. Tartsa a járművet teljesen mozdulatlanul vízszintes felületen, majd válassza a **Kalibrálás indítása** gombot.

![Élesítési párbeszédablak a légcsavarokra figyelmeztetéssel és a Kényszerített élesítés jelölőnégyzettel](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--arm-confirm.webp)

*Élesítési párbeszédablak a légcsavar-figyelmeztetéssel, a Kényszerített élesítés (az élesítés előtti ellenőrzések kihagyása) jelölőnégyzet kijelölés nélkül.*

Az élesítéshez, a lefegyverzéshez és a repülés előtti kalibrációhoz a drónon UAVcast-Pro **6.3.0_rc13** vagy újabb verzió szükséges. Régebbi verziók esetén a panelen a **UAVcast-frissítés szükséges** üzenet jelenik meg. Lásd: [Frissítés](https://docs.uavmatrix.com/hu/get-started/updating/).

## Ha egy parancs nem fut le

- A drónnak online állapotban kell lennie. Az offline drónnak küldött parancsok meghiúsulnak.
- A Fleet Manager minden parancsra visszaigazolást vár a dróntól. Ha a repülésvezérlő visszautasítja a parancsot, például ha az élesítés előtti ellenőrzések nem sikerülnek, a hiba megjelenik a panelen és a drón állapotüzenetei között.
- A repülésvezérlő üzenetei (élesítés előtti hibák, módváltások) megjelennek a drón felugró ablakában a térképen, és a [Naplók](https://docs.uavmatrix.com/hu/fleet-manager/fleet/uav-details/#logs) fülön.

Telefon méretű kijelzőkhöz lásd: [Lite nézet](https://docs.uavmatrix.com/hu/fleet-manager/lite-view/).

Source: https://docs.uavmatrix.com/hu/fleet-manager/fleet/remote-control/
