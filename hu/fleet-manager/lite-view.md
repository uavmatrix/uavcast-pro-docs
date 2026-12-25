# Egyszerű nézet

> Az Egyszerű nézet a Fleet Manager telefonra szabott vezérlőképernyője: flottalista, élő akkumulátor, GPS és magasság, repülési módok, valamint missziók indítása, szüneteltetése és RTL.

Az **Egyszerű vezérlés** a Fleet Manager telefonbarát változata terepi használatra: nagy gombok, csak a legfontosabb elemek, és élő frissítések a telefon mobiladatforgalmán keresztül.

## Az Egyszerű nézet megnyitása

A telefonján jelentkezzen be a Fleet Managerbe, nyissa meg a menüt, és válassza a **Flotta → Egyszerű nézet** lehetőséget. Közvetlenül is megnyithatja a `https://fleet-manager.uavmatrix.com/lite` címet. Egy koppintással elérhető lesz, ha hozzáadja a kezdőképernyőjéhez.

## Flottalista

A listában minden drón látszik az állapotával és az akkumulátorával (40 % alatt narancssárga, 20 % alatt piros), továbbá az **Élő frissítések aktívak** jelzés és az **n online / n összesen** szám. Koppintson egy drónra a vezérlőképernyő megnyitásához.

![Egyszerű nézet flottalistája telefonon, több drónnal, állapottal és akkumulátorral](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite.webp)

*Egyszerű nézet 390 × 844-es telefonon: a flottalista 33 online / 46 összesen számmal, drónonként a repülési móddal és az akkumulátorral.*

## Drón képernyő

- Sávok a következőkhöz: **A jármű élesítve van** és **Failsafe aktív**.
- Kártyák az **Akku**, **GPS**, **Magasság** és **Sebesség** adatokhoz.
- **Eszközazonosító**, **Szervezet**, **Pozíció** és **Összes részlet megtekintése** (megnyitja a teljes UAV-oldalt).

![Egyszerű nézet drónképernyője élesítési sávval, állapotkártyákkal és vezérlőgombokkal](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite--drone.webp)

*Egyszerű nézet egy élesített drónnál AUTO módban: A jármű élesítve van sáv, az Akku, GPS, Magasság és Sebesség kártyák, valamint a mód- és missziógombok.*

### Biztonsági állapot

Az Egyszerű nézet **ÉLESÍTVE** (*A motorok aktívak – legyen óvatos*) vagy **LEFEGYVEREZVE** (*Biztonságosan megközelíthető*) állapotot mutat, de nincs élesítő vagy lefegyverző gombja: **Biztonsági okokból az élesítést és lefegyverzést a földi irányítóállomásról (QGC, Mission Planner) végezze.**

### Repülési mód (Tulajdonos és Admin)

A **Gyors elérés** a jármű típusához leggyakrabban használt módokat mutatja, az **Minden mód** pedig a teljes listát. A biztonságos módok egyszerű megerősítés után váltanak. A navigációs és a veszélyes módokat erősebb ellenőrzéssel kérdezik meg: **Váltás erre: *MÓD*?**, ahogy a [vezérlőpanelen](https://docs.uavmatrix.com/hu/fleet-manager/fleet/remote-control/#flight-mode).

### Missziók vezérlése (Tulajdonos és Admin)

A drónon már lévő missziónál:

- **Indítás** / **Folytatás**, **Szünet**, **RTL** és **Leállítás**, mindegyik megerősítéssel. A roverek a LOITER helyett a HOLD módot használják szüneteltetéshez és leállításhoz.
- **Ugrás útpontra**: válassza ki a számot a − és a + gombokkal, majd az **Ugrás a WP n-re** gombot. A **Jelenleg a n. útponton** sor mutatja a haladást.
- A **Missziós adatok frissítése** újratölti a missziót a drónról.

Ha a drónon nincs misszió, a **Nincs betöltött misszió** üzenet látszik. Előbb egy számítógépen, a [Missziók](https://docs.uavmatrix.com/hu/fleet-manager/missions/) oldalon töltsön fel egyet.

Source: https://docs.uavmatrix.com/hu/fleet-manager/lite-view/
