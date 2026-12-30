# Tervezés nézet

> Építsen missziót a MavCraft GCS Tervezés nézetében, írja fel a járműre, indítsa vagy folytassa, nézze meg a statisztikáit, adjon hozzá felmérési mintákat és kerítéseket, és gyorsítótárazza a térképét offline repüléshez.

A Tervezés nézetben építheti meg a missziót: az útpontokat, a felszállást, a leszállást és a visszatérési elemeket, amelyeket a jármű repül. Megnyitásához használja a bal sávban lévő **Tervezés** gombot.

> **Alfa szoftver**
>
> A MavCraft GCS alfa állapotban van. Írás előtt ellenőrizzen minden missziót a térképen és a listában, és először teszteljen egyet a szimulátorban.

## Áttekintés

![A Tervezés nézet: fent a térkép egy hatpontos misszióval, amely Mestia (Grúzia) műholdképén látszik, alatta a misszió listája egy panelben, az eszköztárban az Írás gombbal és a Misszió, Geokerítés és Gyülekező fülekkel](https://docs.uavmatrix.com/img/mavcraft/plan-overview.webp)

A térkép kitölti a képernyő felső részét. A **misszió listája** alul fut végig: soronként egy elem, a parancsával, a paramétereivel, a pozíciójával, a magasságával és magasságvonatkoztatásával, valamint az előző elemtől mért távolsággal, emelkedési szöggel, iránnyal és becsült idővel. Az első sor, a **Home**, mindig ott van.

Jármű nélkül is tervezhet. Útpontokat adhat hozzá, mozgathat és menthet, miközben semmi nincs csatlakoztatva. A **Beolvasás** és az **Írás** olyan járművet igényel, amelyet a MavCraft lát, ezért szürkék maradnak, amíg nincs csatlakoztatva egy. A megváltoztatott terven a **Nincs mentve** jelölő látszik.

## Misszió létrehozása

- **Útpont hozzáadása:** kattintson a térképre. Az útpont a misszió végére kerül, az eszköztárban beállított alapértelmezett magassággal és vonatkoztatással.
- **Más elem hozzáadása:** használja az eszköztár **+Felszállás**, **+Útpont**, **+Leszállás** vagy **+RTL** gombjait, vagy egy sor **+** gombjával adjon hozzá utána egy elemet.
- **Sor szerkesztése:** változtassa meg a parancsát a listából, vagy írja be az értékeit a sorba.
- **Sorrend módosítása:** húzza a sort a fogójánál fogva a lista új helyére. Kijelölhet egy sort is, és használhatja a **Felfelé** és a **Lefelé** nyilakat.
- **Törlés:** jelöljön ki egy sort, és nyomja meg a **Delete** billentyűt, vagy használja a sor törlés gombját.

A home mindig az első marad. A 0° 0°-os útpontnak nincs pozíciója: a MavCraft ezt jelöli, mert az ArduPilot úgy repülné, mint „ahol a jármű most van”. Kattintson a sor jelölőjére, majd húzza a kívánt helyre.

## Misszió írása a járműre

![A misszió listasorainak közelképe: az Írva a járműre jelvény, fölötte a Beolvasás és Írás gombok, és a Parancs, P1-től P4-ig, Lat, Lon és Alt oszlopok](https://docs.uavmatrix.com/img/mavcraft/plan-mission-list.webp)

Az eszköztárban nyomja meg az **Írás** gombot, hogy elküldje a missziót a csatlakoztatott járműnek. A **Beolvasás** ennek az ellenkezőjét teszi: betölti a jármű missziót a térképre.

![A Tervezés eszköztára a Misszió, Geokerítés és Gyülekező fülekkel, egy zöld jelvény, amelyen ez áll: Írva a járműre, 6 elem, 19:16, és a Beolvasás és Írás gombok](https://docs.uavmatrix.com/img/mavcraft/plan-write-chip.webp)

A gombok melletti jelvény megmutatja, mi van a járművön:

- **Írás a járműre, folyamatjelzővel:** az elemek átmennek. A jelvény számolja őket, ahogy küldik.
- **Írva a járműre, az elemszámmal és az idővel:** a járművön ez a terv van.
- **Még nincs a járművön:** a képernyőn lévő terv a beolvasás vagy írás óta megváltozott. Nyomja meg az **Írás** gombot a küldéshez.
- **Másik terv van rajta:** a jármű tervét egy másik földi állomás vagy szkript felülírta. Olvassa be, vagy írja fel ezt.
- **Nem írva, indokkal:** a jármű elutasított egy elemet. Az indok megnevezi a hibát, például „invalid item” vagy „its altitude frame is not supported”. Kattintson az üzenetre, hogy kijelölje a hozzá tartozó elemet, módosítsa, majd írja újra.

## Misszió indítása

Az írt missziót a Repülés nézet **Jármű** panelének **Műveletek** szakaszából indítsa. A Misszió indítása megerősítést kér a futtatás előtt. Az **Élesítés és misszió indítása** előbb élesíti a járművet, ha nincs élesítve.

- **Misszió folytatása:** ha a jármű félúton megállt, például RTL vagy leszállás után, a Repülés nézet **Misszió folytatása** kártyája felajánlja, hogy egy általa kiválasztott útponttól folytassa. A nyilakkal léptesse az útpontot, majd folytassa. Ha még nem érte el egyetlen útpontot sem, a kártya jelzi, hogy a misszió elejétől indul.
- **Leszállás megszakítása:** ha a jármű élesítve van, AUTO módban, és egy leszállási elemet repül, megjelenik a **Leszállás megszakítása**. Ekkor a jármű a leszállás megszakítási magasságáig emelkedik, és újra elrepüli a leszállást. Csak ArduPlane és QuadPlane esetén van.
- **Sebesség módosítása:** a Repülés nézetben repülés közben módosítható az utazósebesség. Az ArduPlane AUTO, GUIDED vagy AVOID_ADSB módban fogadja el. A Copter AUTO, GUIDED, RTL, FOLLOW vagy AVOID_ADSB módban. Ha 5 m/s vagy nagyobb felfelé irányuló ugrást kér, megerősítést kér.
- **Körözés itt:** kattintson jobb gombbal a térkép egy pontjára, és válassza a **Körözés itt…** lehetőséget a sugár, az irány, a sebesség és a magasság beállításához. Repülő, körözésre képes járművet igényel.

## Misszió statisztika

Az eszköztár végén lévő elemszám megnyitja a misszióstatisztika panelt (súgószövege: „Misszióstatisztika megjelenítése”). Kiszámolja, mennyit vesz igénybe a misszió, mielőtt repül vele.

![A misszióstatisztika panel Repülési idő csoportja: összesen 12:23, utazás 11:18, emelkedés 0:12, süllyedés 0:53, tartások és késleltetések 0:00 és visszatérés a home-ra 0:00](https://docs.uavmatrix.com/img/mavcraft/plan-stats-flight-time.webp)

- **Repülési idő:** az összesen, és ebből mennyi az utazás, az emelkedés, a süllyedés, a tartások és késleltetések, valamint a visszatérés a home-ra.
- **Útvonal:** a távolság, ebből mennyi a home felé repült szakasz, a home-tól legtávolabbi pont, és a magasság a home felett és a talaj felett.
- **Akkumulátor:** a felhasznált töltés és a leszálláskor megmaradó mennyiség. Ehhez be kell állítani az akkumulátor kapacitását a **Beállítás › Akkumulátor** alatt. Az átlagos áramerősséget a jármű legalább egy percnyi repüléseiből számolja, de saját értéket is megadhat.
- **Egyéb:** a fotóelemek száma, a misszió befejezésének módja, valamint az emelkedési és süllyedési sebesség.

A talaj feletti magasságokhoz terepmagasság kell, amelyet a **Térképbeállítások** alatt adhat meg. Ennek hiányában a MavCraft a terep magasságait a home feletti magasságnak számítja.

## Felmérés, geokerítés és gyülekező

- **+Felmérés:** felmérési mintát ad hozzá. A **Rács** sávokat repül oda-vissza egy területen. A **Folyosó** sávokat repül egy út, folyó vagy vezeték mentén. Az **Építmény** gyűrűket repül egy épület vagy torony körül, rétegenként. Ha egy járműtípus nem tud felmérési missziót repülni, ezek a lehetőségek nem elérhetőként látszanak.
- **Geokerítés:** a **Geokerítés** fül bent tartó és kizáró területeket és köröket rajzol. A bent tartó területen belül kell maradnia a járműnek. A kizáró területre nem mehet. A geokerítésnél a jármű viselkedését a **Biztonság** panelen állítsa be. Lásd: [Beállítási panelek](https://docs.uavmatrix.com/hu/mavcraft/settings/).
- **Gyülekező:** a **Gyülekező** fül gyülekezőpontokat ad hozzá. Kattintson a térképre mindegyik elhelyezéséhez.

![A Geokerítés fül az eszköztárban, a Beolvasás és Írás gombokkal, a négy gombbal: Bent tartó terület, Bent tartó kör, Kizáró terület és Kizáró kör, és az üzenet, hogy még nincs zóna beállítva](https://docs.uavmatrix.com/img/mavcraft/plan-fence-tab.webp)

A Geokerítés és a Gyülekező fülnek saját **Beolvasás**, **Írás**, **Betöltés** és **Mentés** gombjai vannak.

## Misszió gyorsítótárazása offline használatra

A **Misszió gyorsítótárazása** (a felhő ikon az eszköztárban) letölti a misszió körüli térképcsempéket és a terepet, így internet nélkül is repülhet vele. A gomb pontja mutatja, hogy a terület gyorsítótárazott (zöld) vagy részben gyorsítótárazott (borostyánsárga). Az offline ellenőrzési elem a **Tervezés › Misszió gyorsítótárazása** alatt felsorolja, mi hiányzik.

Source: https://docs.uavmatrix.com/hu/mavcraft/plan/
