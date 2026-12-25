# Missziótervezés fül

> Tervezzen útpontos missziót az UAVcast-Pro Missziótervezés fülén, állítsa be a magasságvonatkoztatást és a sugarat, mentse .waypoints-fájlként, és töltse fel az ArduPilot repülésvezérlőre.

A Missziótervezés fülön egyszerű útpontos missziót tervezhet a böngészőben, és az UAVcast-Pro szoftveren keresztül feltöltheti a repülésvezérlőre, bárhonnan, ahonnan a webes felület elérhető. A missziók a Mission Planner és a QGroundControl által is használt `.waypoints` formátumban (QGC WPL 110) mentődnek, így eszközök között átvihetők. Nyissa meg a **Repülési térkép → Missziótervezés** lapot.

![Missziótervezés fül műholdas térképpel, üres útponttáblázattal és a Mentés, Betöltés, Feltöltés, Beolvasás és Törlés gombokkal](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--mission-planner.webp)

*Repülési térkép → Missziótervezés, mielőtt útpontot adnánk hozzá. Kattintson a térképre egy útpont hozzáadásához.*

## Misszió tervezése

1. Kattintson a térképen arra a helyre, ahol az első útpontnak lennie kell. Az első alkalommal megjelenő **Alapértelmezett értékek beállítása** ablak az **Alapértelmezett magasság (méter)**, az **Útpont sugara (méter)** és a **Magasságvonatkoztatás** értékét kéri. Válassza a **Folytatás** gombot.
2. Továbbra is kattintva adjon hozzá útpontokat. Egy jelölőt húzva mozgathat.
3. Állítsa be az egyes útpontokat a táblázatban: a **Magasság (m)**, a **Keret** és a **Sugár (m)** mezőt. Az útpontot a **Művelet** oszlopban törölheti.
4. Ellenőrizze az **Útpontok** és a **Távolság** értékét az egész útvonalra.

| Alapérték | Érték | Lehetőségek |
| --- | --- | --- |
| **Alapértelmezett magasság (méter)** | `100` | bármi |
| **Útpont sugara (méter)** | `30` | bármi |
| **Magasságvonatkoztatás** | **Relatív** | **Relatív** (a home felett), **Abszolút** (a tengerszint felett), **Terep** (a talaj felett, a repülésvezérlőn terepadatok szükségesek) |

A táblázatban a keretek rövidítve jelennek meg: **Rel**, **Abs** és **Ter**. Az útpontok `MAV_CMD_NAV_WAYPOINT` parancsként mennek ki.

## Feltöltés a repülésvezérlőre

1. A **Repülésvezérlő** alatt válassza a **Feltöltés** gombot.
2. Erősítse meg a **Misszió feltöltése** műveletet. A párbeszédablak figyelmeztet, hogy felülírja a repülésvezérlőn lévő missziót.
3. Ezt látja: *A misszió feltöltve a repülésvezérlőre*.

- A **Beolvasás** letölti a repülésvezérlőn lévő missziót a tervezőbe.
- A **Törlés** eltávolítja az útpontokat a tervezőből.

A misszió repüléséhez használja a Repülési térkép **Műveletek** fülén lévő **Indítás** gombot, vagy váltson AUTO módra az adóról vagy a földi állomásról.

## Fájlok mentése és betöltése

A **Fájlok** részben:

- A **Mentés** letölti a missziót `mission.waypoints` néven.
- A **Betöltés** megnyit egy `.waypoints` vagy `.txt` fájlt QGC WPL formátumban, például a Mission Plannerben mentett fájlt.

## Korlátok

Ez a tervező csak egyszerű útpontokat kezel. A **Betöltés** minden sor pozícióját, magasságát, keretét és sugarát megtartja, de minden sort egyszerű útponttá alakít: a felszállás, a leszállás, a körözés és a DO-parancsok (kamera-kioldás, szervó) nem maradnak meg, a pozíció nélküli parancs pedig a 0, 0 koordinátájú útponttá válik. Felszállási és leszállási parancsokhoz, DO-parancsokhoz, felmérési rácsokhoz, geokerítésekhez és gyülekezőpontokhoz közvetlenül a Mission Plannerben vagy a QGroundControlban tervezzen és töltsön fel.

Source: https://docs.uavmatrix.com/hu/uavcast-pro/flight-map/mission-planner/
