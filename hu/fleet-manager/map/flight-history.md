# Repülési előzmények

> Drón rögzített repülésének visszajátszása a Fleet Manager térképén, az időtartam, a maximális magasság és sebesség megtekintése, elnevezett repülések mentése és a telemetria megőrzési idejének beállítása.

A Fleet Manager csatlakozott állapotban másodpercenként rögzíti minden drón telemetriáját: pozíció, magasság, sebesség, irány, akkumulátor, repülési mód, élesítési állapot és GPS. A **Repülési előzmények** lejátssza ezt a felvételt a térképen.

## Egy drón előzményeinek megnyitása

A **Flottatérkép** oldalon válassza ki a drón jelölőjét, majd a felugró ablakban az **Előzmények** gombot. A térkép alján megnyílik a ***név* - Repülési előzmények** panel.

![Repülési előzmények panel a térkép alatt, munkamenet-választóval, visszajátszó vezérlőkkel, statisztikákkal és a visszajátszott repülési útvonallal](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--history.webp)

*Repülési előzmények egy ellenőrző drónhoz: a mentett Turbine blade inspection repülés kijelölve, a visszajátszás 4x sebességgel, valamint Időtartam, Max. mag., Max. seb. és Átl. akku.*

## Munkamenet kiválasztása

A **Válasszon repülési munkamenetet** lista a következőket tartalmazza:

1. Először a **mentett repülések** (könyvjelző ikonnal), amelyeket csapata elnevezett.
2. Utána minden **naphoz** egy bejegyzés tartozik, amelyhez rögzített telemetria van, az elmúlt 30 napból.

Egy nap összegzi az adott dátumon rögzített összes telemetriát, így egy napon belül több repülés is egy munkamenetként látszik. A fontos szakaszt mentse el elnevezett repülésként, hogy később gyorsan megtalálja.

## Visszajátszás

- Lejátszás és szüneteltetés, visszalépés vagy előrelépés a munkamenet 5 %-ával, illetve ugrás az elejére vagy a végére. Az idővonal húzásával tekerhet.
- Sebességek: **0,5x**, **1x** (valós idejű), **2x**, **4x**, **8x**, **10x** és **20x**.
- Billentyűzet: **Szóköz** lejátszás és szünet, **←** / **→** léptetés, **Esc** bezárás.

A térképen egy zöld **Indítás** és egy piros **Vége** jelölő keretezi a repülést. A már lejátszott rész cián színnel, a többi szürke szaggatott vonallal látszik, és a magassággal címkézett drónikon mozog az útvonalon.

A statisztikai panelen az **Időtartam**, a **Max. mag.**, a **Max. seb.** és az **Átl. akku** látható, a **Jelenlegi pozíció** pedig a visszajátszási pontban a **Mag.**, a **Sebesség**, az **Irány** és a **Mód** értékeit mutatja.

## Repülések mentése, átnevezése és törlése

A tulajdonosok és adminok menthetik, átnevezhetik és törölhetik az elnevezett repüléseket. A megfigyelők visszajátszhatják azokat.

- A **Repülés mentése és elnevezése** az aktuális időtartományt elmenti egy névvel (legfeljebb 100 karakter), például „Felmérés az A területen”. Két mentett repülés nem eshet át egymásba: **Erre az időtartományra már létezik mentett munkamenet**.
- A **Repülés átnevezése** módosítja a nevet.
- A **Mentett repülés törlése** csak a nevet távolítja el. A **Törli a mentett repülést?** párbeszédablak elmagyarázza, hogy maga a telemetria nem törlődik.

## Meddig őrződnek meg az előzmények

A tulajdonosok és adminok szervezetenként állítják be a megőrzési időt a **Beállítások → Előzmények** menüpontban (**Telemetria-előzmények**):

- **Megőrzés:** 7, 14, 30, 60 vagy 90 nap, **6 hónap** vagy **1 év**. Az alapértelmezett és a legnagyobb érték 1 év.
- A **Törlés most** gomb azonnal törli a 7, 14, 30, 60 vagy 90 napnál régebbi adatokat (alapértelmezés: 30), a **Régi előzmények törlése** megerősítése után.
- A **Drón előzményeinek törlése** (drononként a kuka ikon), vagy az **Összes kijelölése** → **Kijelöltek törlése (n)** törli a kiválasztott drónok előzményeit.
- A kártyákon a **Felhasznált tárhely**, az **Összes rekord** és a **Megőrzés** látható.

A Fleet Manager naponta egyszer törli a megőrzési időn túli adatokat, a 7 napnál régebbi adatokat pedig tömöríti, így egy nagy flotta egy évnyi előzménye is kezelhető marad.

![Beállítások Előzmények fül megőrzési választóval, törlési lehetőségekkel és drónonkénti előzménylistával](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--history.webp)

*Beállítások → Előzmények egy 46 drónos szervezethez: Felhasznált tárhely, Összes rekord, Megőrzés 90 nap, és a drónonkénti lista Törlés gombokkal.*

> **Nincs naplóexport**
>
> A Fleet Manager a repülési előzményeket nem exportálja fájlba, és nem tárolja a videót vagy a repülésvezérlő naplóit (`.tlog`, DataFlash). Ezeket a földi állomás szoftverében vagy a repülésvezérlő SD-kártyáján tartsa meg. A drónon rögzített videókhoz lásd: [Felvételek és repüléselemzés](https://docs.uavmatrix.com/hu/guides/recording-flight-review/).

A drón eltávolítása törli az egész előzményét, a mentett repüléseket is beleértve. Lásd: [Drón újrapárosítása, eltávolítása vagy áthelyezése](https://docs.uavmatrix.com/hu/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/hu/fleet-manager/map/flight-history/
