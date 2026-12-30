# Alkalmazás, naplók és súgó

> A MavCraft GCS témájának, nyelvének és mértékegységeinek módosítása, a bővítmények és a frissítések kezelése, a repülési naplók megkeresése és visszajátszása, valamint diagnosztika küldése a támogatásnak.

Ezek a panelek a **bal sávban** vannak. Az egész MavCraftról szólnak, nem egyetlen járműről.

## Megjelenés

![A Megjelenés szakasz: téma sötét vagy világos, felület mérete 80-tól 150-ig, nyelv, és a Kezdőképernyő bekapcsolva](https://docs.uavmatrix.com/hu/img/mavcraft/settings/app-appearance.webp)

- **Téma:** sötét, vagy világos erős napfényben.
- **Felület mérete:** mindent nagyobbá vagy kisebbé tesz. A **Ctrl +**, a **Ctrl −** és a **Ctrl 0** ugyanezt teszi.
- **Nyelv:** a MavCraft 36 nyelvet támogat. A változtatás azonnal érvényes.
- **Kezdőképernyő:** a Repülés nézeten jelenik meg, amíg nincs drón csatlakoztatva, és megmutatja a drónjait, valamint azt, min dolgozott utoljára.

## Mértékegységek

![A Mértékegységek szakasz: a rendszerek Metrikus, Angolszász és Repülési, valamint választás a távolsághoz, a magassághoz, a sebességhez, az emelkedési sebességhez és a hőmérséklethez](https://docs.uavmatrix.com/hu/img/mavcraft/settings/app-units.webp)

Válasszon egy **Rendszert**, vagy állítsa be minden mértékegységet külön. A **Repülési** rendszer a magasságnál lábat, a sebességnél csomót és láb/percet használ, a távolságnál pedig métert.

A mértékegységek csak azt változtatják meg, amit lát. A jármű paraméterei megtartják saját mértékegységeiket.

## Bővítmények

![A Bővítmények szakasz: a Minden bővítmény kikapcsolva Ki állapotban, és egy Bővítmények megnyitása gomb](https://docs.uavmatrix.com/hu/img/mavcraft/settings/app-plugins.webp)

A **Minden bővítmény kikapcsolva** egyszerre leállít minden bővítményt. Akkor használja, ha ki akarja deríteni, hogy egy bővítmény okoz-e gondot. A **Bővítmények megnyitása** megmutatja a telepíthető bővítmények listáját. Lásd: [Bővítmények](https://docs.uavmatrix.com/hu/mavcraft/plugins/).

### Korlátok a repülő bővítményekhez

![A Korlátok a repülő bővítményekhez szakasz: legnagyobb magasság a home felett 120 m, legnagyobb távolság a home-tól 500 m, legnagyobb sebesség 15 m/s, legalacsonyabb akkumulátor 25 %, legnagyobb dőlés 60° és leghosszabb feladat 30 perc](https://docs.uavmatrix.com/hu/img/mavcraft/settings/app-limits.webp)

Egyetlen drónt repülő bővítmény sem léphet ki ezekből a korlátokból, az AI-ügynökök sem. Drónonként és bővítményenként Ön dönti el azt is, hogy repülhet-e egyáltalán. Lásd: [Ügynökvezérlés (MCP)](https://docs.uavmatrix.com/hu/mavcraft/plugins/agent-control/).

## Frissítések

- A **Frissítések keresése** új verziót keres, amikor az alkalmazás elindul, és néhány óránként. Semmit nem tölt le vagy telepít, amíg Ön nem dönt így.
- **Csatorna:** a **Stabil** mindenkinek szól. A **Béta** korábban kapja meg az új funkciókat.
- A **Keresés most** azonnal keres.

Frissítés soha nem települ, amíg egy jármű élesítve van.

## Fájlok megnyitása

A MavCraft kettős kattintásra megnyitja a telemetriai naplókat (`.tlog`), a repülési naplókat (`.bin`, `.ulg`) és a missziókat (`.plan`, `.waypoints`). Ha alapértelmezett alkalmazássá szeretné tenni:

**Windows**

Kattintson a jobb gombbal a naplón, és válassza a **Open with › Choose another app** lehetőséget. Válassza ki a MavCraft GCS-t, és jelölje be a **Always** négyzetet.

**macOS**

Jelöljön ki egy naplót a Finderben, és nyomja meg a **⌘I** billentyűkombinációt. Az **Open with** alatt válassza a MavCraft GCS-t, majd kattintson a **Change All** gombra.

**Linux**

Kattintson a jobb gombbal a naplón, és válassza az **Open With** lehetőséget. Válassza ki a MavCraft GCS-t, és állítsa be alapértelmezettként. Ehhez a `.deb` vagy az `.rpm` csomag kell.

## Naplók

A **Naplók** panel minden repülést rögzít, és vissza tudja játszani.

### Rögzítés

![A Rögzítés szakasz: telemetriai napló Mindig, a mappa, napló mentése minden repülés után bekapcsolva, régi naplók törlése Soha, és CSV-napló mentése kikapcsolva](https://docs.uavmatrix.com/hu/img/mavcraft/settings/logs-recording.webp)

- **Telemetriai napló:** a **Mindig** mindent rögzít attól a pillanattól kezdve, hogy csatlakozik. A **Csak élesítve** csak azokat a munkameneteket tartja meg, amelyekben a jármű élesítve volt.
- **Mappa:** ahol a naplók mentődnek. A mappa ikon megnyitja.
- **Napló mentése minden repülés után:** repülésenként egy fájlt készít.
- **Régi naplók törlése:** törli az ennél régebbi telemetriai naplókat. A jármű fedélzetéről letöltött naplók megmaradnak.
- **CSV-napló mentése:** egy táblázatkezelőben megnyitható fájlt is ír.
- **Könyvjelző hozzáadása:** megjelöli ezt a pillanatot a naplóban. Repülés közben nyomja meg a **B** billentyűt.

### Üzemeltetői napló

![Az Üzemeltetői napló szakasz, még üresen: itt jelennek meg a parancsok, az üzemmódváltások, a paraméterírások és a könyvjelzők](https://docs.uavmatrix.com/hu/img/mavcraft/settings/logs-operator.webp)

Lista arról, amit tett: parancsok, üzemmódváltások, módosított paraméterek és könyvjelzők, az időponttal és a jármű válaszával.

### Naplófájlok

![A Naplók szakasz a Naplófájl megnyitása gombbal, visszajátszáshoz](https://docs.uavmatrix.com/hu/img/mavcraft/settings/logs-files.webp)

Az Ön naplói, a legújabbal kezdve. A **Visszajátszás** újra lejátssza a repülést a térképen és a HUD-on. Az **Exportálás** CSV, Google Earth-höz való KML vagy GPX formátumban menti.

## Súgó

A **Súgó** panelen a verziószám, a hivatkozások és a billentyűparancsok találhatók, és segít, ha valami nem működik.

### Diagnosztika

![A Diagnosztika szakasz: Diagnosztika letöltése, Diagnosztika másolása, Hibajegyek oldalának megnyitása, részletes naplózás kikapcsolva, és az alkalmazásnapló Megjelenítés gombbal](https://docs.uavmatrix.com/hu/img/mavcraft/settings/help-diagnostics.webp)

Ha valami nem működik:

1. Kapcsolja be a **Részletes naplózás** lehetőséget.
2. Idézze elő újra a problémát.
3. Kattintson a **Diagnosztika letöltése** gombra, és küldje el a fájlt a támogatásnak, vagy csatolja a GitHubon egy hibajegyhez.

A kulcsok, tokenek és jelszavak eltávolításra kerülnek a fájlból. Semmi nem küldődik el magától. A **Legújabb repülési napló mellékelése** négyzetet csak akkor jelölje be, ha meg szeretné osztani, hol repült.

Source: https://docs.uavmatrix.com/hu/mavcraft/settings/app/
