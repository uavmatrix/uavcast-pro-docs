# Repülésanalitika

> Élő MAVLink-telemetria vagy egy rögzített .tlog-fájl ábrázolása az UAVcast-Pro Repülésanalitikájában. Válasszon ki legfeljebb 10 paramétert, hasonlítsa össze őket időben, és elemezzen egy repülést a drónon.

A Repülésanalitika időben ábrázolja a MAVLink-értékeket, akár élőben a repülésvezérlőtől, akár egy rögzített `.tlog`-fájlból. Használja a rezgés, az akkumulátor-feszültségesés, a magasságtartás vagy a jelértékek ellenőrzésére anélkül, hogy naplókat kellene átmásolnia egy PC-re. Nyissa meg a **Repülési térkép → Repülésanalitika** menüpontot.

![Repülésanalitika fül a Nincs betöltött naplófájl üzenettel, a Naplófájl megnyitása gombbal, az Élő kapcsolóval és a Paraméterek panellel](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--flight-analytics.webp)

*Repülésanalitika naplófájl betöltése előtt. A Naplófájl megnyitása gombbal egy .tlog-fájl tölthető be.*

## Élő telemetria ábrázolása

1. Válassza az **Élő** lehetőséget. A paraméterlista megtelik, amint az üzenetek érkeznek. Ha továbbra is a *MAVLink-adatokra várakozás* üzenet látszik, előbb csatlakoztassa a repülésvezérlőt.
2. Keressen a **Paraméterek** között, és jelölje be az ábrázolni kívánt értékeket. Egyszerre legfeljebb **10** értéket jeleníthet meg.
3. Kapcsolja be az **Adatok gyűjtése** opciót, hogy minden pont megmaradjon (*Minden adatpont tárolása*). Kikapcsolva a diagram egy csúszó ablakot tart meg (*Utolsó … pont*).

## Rögzített napló elemzése

1. Válassza a **Naplófájl megnyitása** lehetőséget.
2. A **Naplófájl kiválasztása** ablakban válasszon ki egy rögzített `.tlog`-fájlt. A telemetriai naplók a [Felvételek](https://docs.uavmatrix.com/hu/uavcast-pro/camera/recordings/) oldalról érkeznek (alapértelmezés szerint egy minden élesített repüléshez).
3. Jelölje be az ábrázolandó paramétereket. Az **Időtartam** és a fájlban lévő **Paraméterek** száma a lap tetején látszik.

Az **Összes törlése** gomb eltávolít minden ábrázolt paramétert.

## Honnan származnak a naplók

A telemetriát a drónon a **Telemetria rögzítése** beállítás szerint naplózza a **Kamera → Felvételek → Beállítások** menü: **Élesítve** (alapértelmezett), **Mindig, amíg csatlakoztatva van** vagy **Ki**. Ugyanezek a `.tlog`-fájlok megnyithatók a Mission Plannerben, a MAVExploreren és az UAV Log Vieweren.

A Repülési térkép **Felvételek** oldalsávi fülén ugyanezeket a telemetriai naplókat listázza az **Üzenetek**, a **Max. magasság** és a **Távolság** adatokkal, és egy naplót letölthet (**Letöltés .tlog**), törölhet (**Törlés**) vagy lejátszhat (**Lejátszás**). A lejátszás a rögzített telemetriát úgy küldi a térképre, mintha a drón repülne.

Source: https://docs.uavmatrix.com/hu/uavcast-pro/flight-map/flight-analytics/
