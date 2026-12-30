# Missziók

> Rajzoljon útpont-missziókat a térképen, válasszon MAVLink-parancsokat és magasság-vonatkoztatásokat, mentse a missziókat a szervezetnek, és töltse fel bármely online drónra.

A **Missziók** (oldalsáv: **Flottakezelés → Missziók**) egy útpont-tervező a böngészőben. A missziók a szervezetnek mentődnek, így a csapat bármely tagja betöltheti őket, a tulajdonos vagy az admin pedig feltöltheti bármely online drónra.

![Misszió-tervező egy útpontos felmérési mintázattal műholdas térképen](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions.webp)

*Misszió-tervező műholdas stílusban, 18 útpontos felmérési ráccsal, Takeoff és Return to Launch parancsokkal, a fejlécben a 18 útpont és a teljes távolság.*

A megfigyelők megnyithatják és megnézhetik a mentett missziókat. A mentéshez, a feltöltéshez és a törléshez tulajdonos vagy admin jogosultság kell.

## Misszió tervezése

1. Válassza az **Új létrehozása** gombot (vagy a **Missziók → Új misszió** menüpontot).
2. Kattintson a térképre útpontok hozzáadásához. Egy útpont áthelyezéséhez húzza. Elhelyezés közben a **Köv. WP** mutatja a távolságot az előző útponttól (**Előző:**) és a home pozíciótól (**Home:**).
3. Nyissa meg az útpontpanelt (**n útpont**), és szerkessze az egyes sorokat: **Parancs**, **Param.**, **Mag.**, **Vonatkoztatás** és **Sugár**. A sorokat húzással rendezheti át. A **H** sor a home pont.
4. Állítsa be az **Alapértékek** részt a panel tetején az új útpontokhoz: **Mag.** (alapértelmezés 50 m) és **WP sugár** (alapértelmezés 30 m).

![Útpontpanel oszlopokkal: parancs, paraméterek, koordináták, magasság, vonatkoztatás, sugár és távolság](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--waypoint-drawer.webp)

*Útpontpanel egy Takeoff, több Waypoint sorral, egy Change Speed és egy Return to Launch paranccsal, a Vonatkoztatás értéke Relatív.*

### Magasság-vonatkoztatások

| Vonatkoztatás | A magasság innen számít |
| --- | --- |
| **Relatív** (alapértelmezett) | A home pozíciótól |
| **Abszolút** | Átlagos tengerszinttől |
| **Terep** | Az útpont alatti talajtól (a repülésvezérlőn terepadat szükséges) |

### Parancsok

A **Parancs** választó kereshető, és az ArduPilot által értett MAVLink-misszióparancsokat listázza, csoportosítva:

- **Navigáció:** Waypoint, Takeoff, Land, Return to Launch, Loiter Unlim, Loiter Turns, Loiter Time, Loiter to Alt, Spline Waypoint, Vtol Takeoff, Vtol Land, Payload Place, Delay és további parancsok.
- **Feltételek:** Delay, Change Alt, Distance, Yaw.
- **Do parancsok:** Change Speed, Set ROI Location, Set Servo, Set Relay, Jump, Digicam Control, Set Cam Trigg Dist, Mount Control, Gripper, Parachute, VTOL Transition és mások.

A paramétereket igénylő parancsok (például késleltetési idő, keringési körök, sebesség vagy szervo PWM) szerkeszthető mezőt kapnak a **Param.** oszlopban.

Korlátok: magasság 0 és 10 000 m között, sugár 1 és 1000 m között, legalább egy útpont szükséges.

## Mentés

Válassza a **Mentés** gombot, adjon meg egy **Név**-t (legfeljebb 100 karakter) és egy opcionális **Leírás**-t, majd erősítse meg a **Misszió mentése** gombbal. A fejlécben **Nincs mentve** látszik, amíg vannak módosítások. A **Misszió frissítése** menti őket. A mentett missziókat a **Missziók → Mentett missziók** menüpontból nyithatja meg.

## Feltöltés drónra

1. Mentse a missziót. A nem mentett misszió nem tölthető fel (**A misszió nincs mentve**).
2. Válassza a **Feltöltés a drónra** gombot, a **UAV kiválasztása** alatt válassza ki az UAV-t, majd erősítse meg.
3. Várja meg a visszaigazolást. Ha a drón nem válaszol, a feltöltés 30 másodperc után időtúllépéssel megszakad.

![Misszió feltöltése a drónra párbeszédpanel az online UAV-k listájával](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--upload.webp)

*Misszió feltöltése a drónra párbeszédpanel a választható online UAV-kkal.*

A repüléshez válassza ki a missziót a drón [vezérlőpaneljén](https://docs.uavmatrix.com/hu/fleet-manager/fleet/remote-control/#mission), majd válassza az **Indítás** gombot. Ha a drónon lévő misszió eltér a kiválasztottól, a panel a **Feltöltés és indítás** lehetőséget kínálja.

## Misszió beolvasása a drónról

A **Missziók → Beolvasás a drónról** menüpontban válasszon egy online drónt. Az aktuális missziója betöltődik a tervezőbe **Misszió innen: *név*** néven. Mentse el, ha meg szeretne őrizni egy példányt, például mielőtt felülírná.

> **Ellenőrizze a missziót a földi állomáson repülés előtt**
>
> A Fleet Manager pontosan azt tölti fel, amit megtervezett. Automatikus repülés előtt ellenőrizze a missziót és a jármű failsafe-beállításait a QGroundControlban vagy a Mission Plannerben, ahogyan bármely más tervezőeszköz esetén is tenné.

Source: https://docs.uavmatrix.com/hu/fleet-manager/missions/
