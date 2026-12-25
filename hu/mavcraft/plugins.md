# Bővítmények

> Mi a MavCraft GCS bővítmény, és hogyan használjuk: telepítés a regiszterből, a Hivatalos, Közösség, Átnézett és Nem ellenőrzött címkék, mit ad hozzá (témák, HUD-elrendezések, térképrétegek, ellenőrzőlisták, Lua-szkriptek, parancsok, lecserélt nézetek, eszközillesztők), paraméter- és missziójavaslatok, a Repüli a drónt jelvény és a Repülési hozzáférés, a teljes hozzáférésű bővítmények, a biztonsági sáv, az aláírás és a biztonságos indítás.

A bővítmények gadgeteket, témákat, térképadatokat, parancsokat, eszközillesztőket és más funkciókat adnak a MavCraft GCS-hez anélkül, hogy az alkalmazás megváltozna. A **Bővítmények** oldalról telepítheti őket. A UAVmatrix saját bővítményei, például az **Agent MCP** (lásd: [Ügynökvezérlés (MCP)](https://docs.uavmatrix.com/hu/mavcraft/plugins/agent-control/)), az **UAVmatrix által** szakaszban találhatók.

## A bővítmények típusai

A bővítmény oldala megmondja, melyik típusba tartozik.

| Típus | Mi ez | Mi fut |
| --- | --- | --- |
| **Csak adat** (csomag) | Színtémák, HUD-elrendezések, térképrétegek, repülés előtti ellenőrzőlisták és Lua-szkriptek a drónhoz. | Semmi. A MavCraft maga használja az adatokat. |
| **Gadgetek és oldalak** (felhasználói felület bővítmény) | Egy kis weboldal: gadgetek, parancsok, háttérben futó oldal, vagy olyan oldal, amely egy beépített nézet helyét veszi át. | A kódja homokozóban fut. Csak az SDK-n keresztül éri el a MavCraftot. Lásd: [A homokozó](https://docs.uavmatrix.com/hu/mavcraft/plugins/#the-sandbox). |
| **Eszközillesztő** | Egy eszközt olvas, például szonárt vagy gázérzékelőt, az Ön által választott porton, és megjeleníti az értékeit. | A MavCraftban, homokozóban fut, korlátozott processzor- és memóriahasználattal. Csak azt a portot kapja meg. Csak asztali gépen. |
| **Teljes hozzáférésű program** | Saját program a számítógépén olyan dolgokhoz, amelyeket a homokozó nem tud, például egy gyártó kamera- vagy rádióvezérlő szoftveréhez. | Külön program, a felhasználói fiókja teljes jogaival. Lásd: [Teljes hozzáférés ehhez a számítógéphez](https://docs.uavmatrix.com/hu/mavcraft/plugins/#full-access-to-this-computer). Csak asztali gépen. |

## Bővítmény telepítése

1. Nyissa meg a **Bővítmények** oldalt a bal sávból. A szűrőgombokkal csak a **Csomagok**, az **Átnézett** bővítmények, a **Frissítések**, vagy a **Működik ezzel a drónnal** bővítmények jelenjenek meg.

2. Válasszon egy bővítményt. A panel felsorolja, mit tehet, a legkockázatosabbal kezdve.

3. Kattintson a **Telepítés** gombra. A párbeszédablak kéri, hogy fogadja el a bővítmény összes felsorolt jogosultságát.

   - A közösségi bővítményeknél be kell jelölnie egy kockázati négyzetet.
   - A drónt repülni képes bővítmény külön jelölést kér. Lásd: [Repüli a drónt](https://docs.uavmatrix.com/hu/mavcraft/plugins/#flies-the-drone).
   - A teljes hozzáférésű bővítmény minden telepítésnél és minden frissítésnél azt kéri, hogy jelölje be: **Értem, hogy ez a program bármit megtehet, amit a felhasználói fiókom.**

4. Használja, amit hozzáad, a bővítmény oldaláról. Lásd: [Mit ad hozzá](https://docs.uavmatrix.com/hu/mavcraft/plugins/#what-it-adds).

A telepített bővítményeket az **Alkalmazás › Bővítmények** alatt kezelheti. Itt be- vagy kikapcsolhat egy bővítményt, visszaállíthat egy frissítést, eltávolíthat egy bővítményt, vagy egyszerre kapcsolhatja ki az összes bővítményt a **Minden bővítmény kikapcsolva** beállítással.

Semmi nem települ vagy frissül magától. A jogosultságot bővítő frissítés újra kéri az engedélyt. A frissítések addig várnak, amíg minden drón le nem van fegyverezve.

## Mit ad hozzá

A bővítmény oldalán van egy **Mit ad hozzá** nevű lista. Minden elemnek van egy gombja, amellyel használható, így nem kell keresgélnie az alkalmazásban. A gombok akkor működnek, ha a bővítmény be van kapcsolva.

| Elem | Gomb | Mi történik |
| --- | --- | --- |
| Gadget | **Hozzáadás a Repülésbe** vagy **Megjelenítés** | Hozzáadja a gadgetet a Repülés nézethez, vagy megjeleníti a már ott lévőt. |
| Színtéma | **Használat** | Átváltja az alkalmazást a témára. A témát az **Alkalmazás › Megjelenés › Bővítménytéma** alatt is kiválaszthatja. |
| HUD-elrendezés | **Használat a HUD-on** | Lecseréli a HUD-elrendezését ahhoz a járműtípushoz. A HUD-elrendezés szerkesztőjében a **Visszaállítás** visszahozza az alapértelmezettet. |
| Térképréteg | **Megjelenítés** vagy **Elrejtés** | Megjeleníti a réteget minden térképen. A bővítményrétegeket a **Térkép › Bővítményrétegek** alatt is megtalálja. |
| Repülés előtti ellenőrzőlista | **Hozzáadás a repülés előtti ellenőrzéshez** | Hozzáadja az elemeket a repülés előtti ellenőrzőlistájához. Ezek az Öné lesznek, ezért megmaradnak akkor is, ha eltávolítja a bővítményt. |
| Lua-szkript | **Telepítés a drónra** | Átmásolja a szkriptet a repülésvezérlőre (csak ArduPilot). Csak akkor, ha minden drón le van fegyverezve, megerősítés után. |
| Parancs | **Futtatás** | Lefuttat egy Ctrl+K parancsot. Lásd: [Parancsok](https://docs.uavmatrix.com/hu/mavcraft/plugins/#commands). |
| Nézetet cserél le | **Használat a Repülés helyett** (vagy egy másik nézet) | Lásd: [A bővítmény által megjelenített nézetek](https://docs.uavmatrix.com/hu/mavcraft/plugins/#views-shown-by-a-plugin). |
| Érték | (nincs) | Egy eszközillesztő értéke. Lásd: [Eszközillesztők](https://docs.uavmatrix.com/hu/mavcraft/plugins/#device-drivers). |

### Témák

A bővítménytéma a színeket változtatja meg, de a betűtípusokat, a méreteket és a formákat is az egész alkalmazásban. Csak addig érvényes, amíg a bővítménye be van kapcsolva. Biztonságos indításkor, ha a bővítmény ki van kapcsolva, és a **Minden bővítmény kikapcsolva** után az alkalmazás visszatér az egyszerű megjelenéséhez.

Ha a bővítménytéma be van kapcsolva, az ablak alján megjelenik a [biztonsági sáv](https://docs.uavmatrix.com/hu/mavcraft/plugins/#the-safety-strip).

### Parancsok

A bővítmények három helyre adhatnak parancsokat:

- **Ctrl+K**, a parancspaletta;
- minden térkép **jobb gombos menüje**, a kattintott helyre vonatkozóan;
- egy **jármű menüje**, az adott járműre vonatkozóan.

Minden parancs a bővítmény nevével jelenik meg. Egy parancs nem tud olyat tenni, amit a bővítmény amúgy sem tehetne: minden hívását ellenőrzi a jogosultságai alapján. Ha egy parancshoz a bővítmény gadgetjére van szükség, és nincs megjelenítve egy sem, a MavCraft megkéri, hogy előbb jelenítse meg a gadgetet.

Néhány bővítmény bekapcsolt állapotban ablak nélküli oldalt futtat, így a parancsai gadget nélkül is működnek. Ezt a **Futás a háttérben** jogosultság adja.

### Javaslatok

A bővítmény javasolhat paraméter-módosításokat vagy egy missziót. Ezeket soha nem írja meg. Kap egy kártyát, amely megmondja, mit javasol a bővítmény:

1. Nyomja meg az **Áttekintés** gombot. A módosítások a **Paraméterek** közé kerülnek, a misszió pedig a **Tervezés** közé, mentetlen szerkesztésként, a bővítmény nevével megjelölve.
2. Nézze át őket. Módosítsa vagy vesse el őket, ahogy szeretné.
3. Csak az **Írás** gomb küld bármit a drónnak.

A javaslat elvetéséhez nyomja meg az **Elvetés** gombot.

### A bővítmény által megjelenített nézetek

A **Beépített nézetek cseréje** jogosultsággal rendelkező bővítmény a saját oldalát megjelenítheti a Repülés, a Tervezés, a Beállítás, a Paraméterek vagy az Eszközök helyett. Addig nem változik semmi, amíg a bővítmény oldalán meg nem nyomja a **Használat a Repülés helyett** gombot (vagy azt a nézetet, amelyet a gomb megnevez).

A nézet ekkor felül egy sávot jelenít meg: **Megjelenítő**: a bővítmény, és **Beépített nézet használata**. Egy kattintással visszaléphet, a MavCraft pedig megjegyzi a választását az adott nézetre. A [biztonsági sáv](https://docs.uavmatrix.com/hu/mavcraft/plugins/#the-safety-strip) alul marad. Biztonságos indításkor vagy a bővítmény kikapcsolt állapotában semmi sem cserélődik le.

### Eszközillesztők

Az eszközillesztő egy eszközt olvas ezen a számítógépen lévő soros porton, UDP-socketen vagy TCP-kapcsolaton keresztül. A bővítmény oldalán az **Eszközport** alatt:

1. Válassza ki a portot (soros portnál a sebességet is), vagy írja be az eszköz címét.
2. Nyomja meg az **Indítás** gombot.

Az oldal megmutatja, fut-e, másodpercenként hány értéket olvas, az értékeit és az utolsó hibáját. A számértékek megjelennek még az **Állapot** alatt, a **Bővítményértékek** részben, a gadgetek értékválasztójában (Gyors értékek, mutatók, sávok) és a figyelmeztetési szabályokban is, az ilyen nevekkel: „Távolság (Vonalszenzor)”.

Az eszközillesztő nem foglalhat el olyan soros portot, amelyet drónkapcsolat használ. Ha meghibásodik, háromszor újrapróbálkozik, majd leáll, amíg meg nem nyomja az **Indítás** gombot. Az eszközillesztők csak asztali számítógépen futnak.

## Címkék

Minden bővítményen van egy ilyen címke.

| Címke | Jelentése |
| --- | --- |
| **Hivatalos** | A UAVmatrix készítette. |
| **Közösség** | Más készítette, és pull requesttel került a regiszterbe. A UAVmatrix nem tesztelte teljesen. A telepítője kockázati négyzet bejelölését kéri. Először a szimulátorban tesztelje. |
| **Átnézett** | Közösségi bővítmény, amelynek aktuális verzióját egy karbantartó átolvasta. Nem ígéret arra, hogy biztonságos vele repülni. |
| **Nem ellenőrzött** | Egy mappából töltődött be a számítógépén, nem a regiszterből. Lásd: [Nem ellenőrzött bővítmények](https://docs.uavmatrix.com/hu/mavcraft/plugins/#unverified-plugins). |

Két piros címke figyelmeztet arra, mit tehet a bővítmény:

- **Repüli a drónt**: repülési parancsokat küldhet. Lásd: [Repüli a drónt](https://docs.uavmatrix.com/hu/mavcraft/plugins/#flies-the-drone).
- **Teljes hozzáférés ehhez a számítógéphez**: saját programot futtat. Lásd: [Teljes hozzáférés](https://docs.uavmatrix.com/hu/mavcraft/plugins/#full-access-to-this-computer).

## Jogosultságok

A telepítési párbeszédablak az egyetértés előtt felsorolja az összes jogosultságot. A jogosultságot bővítő frissítés újra kérdez.

| Jogosultság | A párbeszédablakban | Mit tehet a bővítmény | Kockázat |
| --- | --- | --- | --- |
| `telemetry.read` | Telemetria olvasása | A drónjai helyzetét, magasságát, sebességét, akkumulátorát és repülési módját, valamint a futó eszközillesztők értékeit olvashatja. | Alacsony |
| `gadget` | Gadgetek hozzáadása | Gadgeteket adhat a Repülés nézethez, és a beállításaikat az elrendezésével együtt megőrzi. | Alacsony |
| `notify` | Üzenetek megjelenítése | Rövid felugró üzeneteket jelenít meg a nevével, percenként legfeljebb 6-ot. | Alacsony |
| `storage` | Saját beállítások megőrzése | Kis tárolót tart fenn ezen a számítógépen, legfeljebb 256 KB-ot. | Alacsony |
| `net` | Hozzáférés az internethez | https-címeket tölt le, csak a felsorolt kiszolgálókról. Egy csomag ezzel tölti le a térképcsempéket. | Közepes |
| `service` | Futás a háttérben | Ablak nélküli oldalt futtat, amíg a bővítmény be van kapcsolva. | Közepes |
| `params.propose` | Paraméter-módosítások javaslása | Olvassa a drón paramétereit, és új értékeket javasol. Semmi nem íródik, amíg meg nem nyomja az Írás gombot. | Közepes |
| `mission.propose` | Missziók javaslása | Olvassa a tervet, és missziót javasol. Semmi nem küldődik el, amíg meg nem nyomja az Írás gombot. | Közepes |
| `ui.replace` | Beépített nézetek cseréje | Saját oldalt jelenít meg a beépített nézet helyett, csak miután ezt bekapcsolta. | Közepes |
| `local.server` | Figyelés ezen a számítógépen | A 127.0.0.1 címen figyel, csak az ezen a számítógépen lévő programok számára. Az Agent MCP ezt használja. | Közepes |
| `device.port` | Eszközport használata | Olvassa és írja az egy portot, amelyet az oldalán választ ki. Nincs drón, fájl vagy internet. Csak eszközillesztők. | Magas |
| `vehicle.scripts` | Lua-szkriptek feltöltése a drónra | Lua-szkripteket kínál, amelyeket telepíthet a repülésvezérlőre, csak akkor, ha a Telepítés gombot nyomja meg, miközben minden drón le van fegyverezve. | Magas |
| `flight.command` | Repüli a drónt | Repülési parancsokat küld a parancskapun át, csak az Ön által engedélyezett drónoknak. A piros **Repüli a drónt** jelvénnyel jelenik meg. | Magas |
| `system.full` | Teljes hozzáférés ehhez a számítógéphez | Saját programot futtat a felhasználói fiókja jogaival. A MavCraft nem korlátozhatja, mit csinál. | Teljes (a magas fölött) |

Nincs jogosultság nyers MAVLink-üzenetekhez, a parancskapun kívüli élesítéshez, az Ön tudta nélküli paraméterírásra, kapcsolatokhoz vagy fájlokhoz. Az eszközillesztő portját Ön választja ki, soha nem drónkapcsolatot.

## Repüli a drónt

A `flight.command` jogosultsággal rendelkező bővítmény piros **Repüli a drónt** jelvényt visel a listájában, a telepítési párbeszédablakában és a bővítmények listájában. A telepítési párbeszédablak egy extra jelölést kér.

- **Csak a parancskapun át.** A bővítmény típusos kéréseket küld, például felszállást, mozgást egy pontra, körözést, visszatérést vagy leszállást. A MavCraft mindegyiket összeveti a drón típusával, az állapotával és az Ön korlátaival, a felügyeleti rendszere pedig figyeli a feladatot. A bővítmény soha nem küld parancsot közvetlenül a drónnak.
- **Addig nem repül semmi, amíg Ön nem engedélyezi.** A telepítés nem ad semmilyen jogosultságot. A bővítmény oldalán a **Repülési hozzáférés** alatt drónonként válassza ki: **Nem (csak megtekintés)**, **Minden feladatnál kérdez** (minden feladat addig vár, amíg a felső sávban jóvá nem hagyja) vagy **Kérdezés nélkül**. Az időtartam **Ez a munkamenet** vagy **Mindig** lehet.
- **Bármikor leállíthatja.** A **Visszavonás** (drónonként, vagy az **Összes visszavonása**) azonnal leállítja a bővítmény feladatait; a drónok tartják a helyzetüket. A **Leállítás** a felső sávban vagy a biztonsági sávban ugyanezt teszi. A bővítmény kikapcsolása, eltávolítása, frissítése és a **Minden bővítmény kikapcsolva** szintén leállítja a feladatait.
- **Mindig Ön veszi át az irányítást.** Ha megváltoztatja az üzemmódot, megmozdítja a botokat vagy megnyomja az Enter billentyűt, a feladat azonnal elengedi azt a drónt.
- **Csak szimulátorok.** Ebben a verzióban minden valódi drónt elutasít a rendszer, bármit engedélyezett is. Egy nem ellenőrzött bővítmény soha nem repülhet mással, csak szimulátorokkal.

A korlátok, amelyeket a bővítménynek be kell tartania, például a legnagyobb magasság és a legnagyobb távolság, az **Alkalmazás › Bővítmények › Korlátok a repülő bővítményekhez** alatt találhatók. Minden repülő bővítményre vonatkoznak, az Agent MCP-t is beleértve. Minden kérés, elutasítás és parancs a `plugin-flight-audit.jsonl` fájlba íródik a naplómappában.

Az Agent MCP-ről lásd: [Ügynökvezérlés (MCP)](https://docs.uavmatrix.com/hu/mavcraft/plugins/agent-control/).

## Teljes hozzáférés ehhez a számítógéphez

A teljes hozzáférésű bővítmény saját programot futtat a számítógépén, a felhasználói fiókja jogaival. Olvashatja, módosíthatja és küldheti a fájljait, használhatja a hálózatot és az eszközöket, és mindent megtehet, amit Ön. A MavCraft nem tudja homokozóba zárni. Ezért:

- a legnagyobb piros címkét viseli, a **Teljes hozzáférés ehhez a számítógéphez** feliratot, a kártyáján, az oldalán és az **Alkalmazás › Bővítmények** alatt;
- a telepítési párbeszédablak minden telepítésnél és minden frissítésnél kéri, hogy jelölje be: **Értem, hogy ez a program bármit megtehet, amit a felhasználói fiókom.**
- a regiszterben **nyílt forrásúnak** kell lennie, a programját a regiszter **forrásból építi**, és **minden verziót átnéz** egy karbantartó. A MavCraft nem telepít olyat, amely nincs átnézve;
- a MavCraft minden indítás előtt ellenőrzi, hogy a program az, amelyet a regiszter aláírt. Ha módosították, nem indul el.

Repülési parancsai továbbra is csak a parancskapun át mennek, az Ön által engedélyezett drónokhoz.

A bővítmény oldalán a **Program** alatt látja, fut-e, hányszor indult újra összeomlás után, és a naplóját. A **Leállítás** addig tartja leállítva, amíg meg nem nyomja az **Indítás** gombot. Ha háromszor egymás után összeomlik, addig áll le, amíg meg nem nyomja az **Indítás** gombot.

Biztonságos indításkor soha nem fut. A **Minden bővítmény kikapcsolva**, a kikapcsolás, az eltávolítás, a frissítés vagy a visszaállítás, a regiszter általi letiltás és a MavCraft bezárása leállítja, és mindent, amit elindított. A teljes hozzáférésű bővítmények csak asztali számítógépen futnak.

Csak akkor telepítsen ilyet, ha megbízik a szerzőjében, és szüksége van arra, amit tesz.

## A biztonsági sáv

Amíg bővítménytéma be van kapcsolva, egy nézetet bővítmény jelenít meg, vagy egy bővítmény repül, a MavCraft vékony sávot tart meg az ablak alján. Egyetlen bővítmény sem takarhatja le vagy alakíthatja át. Ezt mutatja:

- hány drón van élesítve;
- a legújabb kritikus riasztás vagy failsafe;
- melyik bővítmény repül, a **Leállítás** gombbal;
- a **Beépített nézet használata** gomb, ha bővítmény jelenít meg nézetet;
- a **Minden bővítmény kikapcsolva** gomb, amely magában a sávban kéri a megerősítést.

## Aláírás és ellenőrzések

A regiszterből származó bővítményeket telepítés előtt ellenőrzik.

- **Aláírt lista.** A regiszter közzéteszi a bővítmények listáját (`index.json`) Ed25519-aláírással. A MavCraft a regiszter nyilvános kulcsait tartalmazza. Az a lista, amelyet egyik kulcs sem ellenőriz, elutasításra kerül, a gyorsítótárazott példány is.
- **Csomagellenőrzés.** A letöltött csomagnak meg kell egyeznie az aláírt listában megnevezett mérettel és SHA-256 hash-sel. Ha nem egyezik, a MavCraft nem csomagolja ki.
- **Fájlellenőrzés.** Az aláírt lista a csomag minden fájljának SHA-256 értékét is tartalmazza. Kicsomagolás után semmi sem hiányozhat, nem változhat meg, és nem lehet extra. Teljes hozzáférésű bővítmény ez a lista nélkül nem telepíthető.
- **Manifestellenőrzés.** A csomag `plugin.toml` fájljának pontosan meg kell egyeznie az aláírt bejegyzéssel, beleértve a jogosultságait, az elérhető kiszolgálóit és a gadgetjeit.
- **Biztonságos kicsomagolás.** A fájlok új mappába kerülnek. Az ezen mappán kívülre mutató útvonalakat és a linkeket elutasítja.
- **Tiltólista.** A regiszter letilthat egy bővítményt. Ekkor a MavCraft kikapcsolja: a repülni tudó bővítményt azonnal leállítja, a többit a következő lefegyverzéskor. A letiltott bővítményt nem lehet újra bekapcsolni.

A mappából betöltött bővítményeket a regiszter nem írja alá, ezért mindig **Nem ellenőrzött** besorolásúak.

## Nem ellenőrzött bővítmények

A számítógépén egy mappából betöltött bővítmény csak szimulátorral, a demóval vagy naplólejátszással fut. Hogy valódi drónokkal is futhasson, kapcsolja be a **Nem ellenőrzött bővítmények valódi drónokon** lehetőséget az **Alkalmazás › Bővítmények** alatt. Ha már nincs rá szüksége, kapcsolja ki újra.

Ezzel a kapcsolóval két dolog soha nem változik meg:

- Egy nem ellenőrzött bővítmény soha nem repülhet mással, csak szimulátorokkal.
- Egy nem ellenőrzött teljes hozzáférésű bővítmény programja csak akkor indul el, ha bekapcsolja a **Nem ellenőrzött teljes hozzáférésű bővítmények futtatása** lehetőséget az **Alkalmazás › Bővítmények** alatt, és soha nem indul el, ha valódi drón csatlakozik. Ez a kapcsoló a bővítményfejlesztőknek szól.

## A homokozó

A bővítmények kódja nem a MavCraft fő ablakában fut.

- Egy felhasználói felület bővítmény oldala homokozott keretben jelenik meg. Nincsenek sütijei, nincs helyi tárolója, nem fér hozzá az alkalmazás belső részeihez és a MavCraft ablakához.
- Csak a saját fájljait töltheti be. Maga nem nyithat hálózati kapcsolatot vagy kereteket.
- A MavCraft felé irányuló minden hívás közvetítőn megy át, amely az Ön által elfogadott jogosultságokhoz képest ellenőrzi. A kikapcsolt bővítmény semmit nem kap.
- A hálózati hozzáférés csak a MavCraft-on keresztül, csak a bővítmény által felsorolt kiszolgálókhoz, https-en át történik.
- Az eszközillesztő a MavCraftban futó értelmezőben fut, processzor- és memóriakorlátokkal. Csak a saját portját kapja meg.

## Biztonságos indítás

Ha a MavCraftot minden bővítmény kikapcsolt állapotában szeretné futtatni, indítsa el a `--no-plugins` kapcsolóval. A MavCraft futása közben megnyomhatja az **Alkalmazás › Bővítmények › Minden bővítmény kikapcsolva** gombot is. Semmi nem fut, amíg újra be nem kapcsolja a bővítményeket: nincsenek gadgetek, témák, lecserélt nézetek, eszközillesztők, programok vagy repülési feladatok. A Bővítmények oldal értesítést mutat, ha a MavCraft biztonságos módban indult.

## Jó szokások

- Csak azt telepítse, amire szüksége van, és a jóváhagyás előtt olvassa el a jogosultságokat.
- Ha van választása, csomagot vagy átnézett bővítményt részesítsen előnyben.
- Közösségi vagy nem ellenőrzött bővítményt előbb a szimulátorban vagy a demóban teszteljen.
- Tartsa kikapcsolva a **Nem ellenőrzött bővítmények valódi drónokon** és a **Nem ellenőrzött teljes hozzáférésű bővítmények futtatása** lehetőséget, hacsak nincs oka bekapcsolni őket.
- Káros bővítményt jelentsen a [bővítményregiszternek](https://github.com/uavmatrix/mavcraft-plugins/issues/new?template=report_plugin.yml).

## Példabővítmények

A [bővítményregiszterben](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples) minden típusból van példa. Egyet a **Bővítmények › Betöltés mappából…** menüponttal töltsön be, és nézze meg, mit csinál.

| Példa | Bemutatja |
| --- | --- |
| Esőfigyelő | Gadget esőelőrejelzéssel és figyelmeztetéssel. Lásd: [Esőfigyelő](https://docs.uavmatrix.com/hu/mavcraft/plugins/rain-watch/). |
| Terepcsomag | Egy téma, egy HUD-elrendezés, térképrétegek, egy ellenőrzőlista és egy Lua-szkript. |
| Gyorsparancsok | Parancsok a Ctrl+K-ban, a térkép- és a járműmenükben, paraméter- és missziójavaslatokkal. |
| Egyszerű kokpit | Nagy számokkal dolgozó kokpit, amelyet a Repülés nézet helyett használhat. |
| Körözés itt | Repülő bővítmény: a szimulátort ott körözteti, ahol éppen van. |
| Vonalszenzor | Eszközillesztő egy soros távolságérzékelőhöz. |
| Helló (teljes hozzáférés) | Teljes hozzáférésű program, amely felugró üzenetet jelenít meg, ha egy drón 10 m fölé emelkedik. |

## Ebben a szakaszban

- [Ügynökvezérlés (MCP)](https://docs.uavmatrix.com/hu/mavcraft/plugins/agent-control/): az Agent MCP bővítmény, amely lehetővé teszi, hogy az AI-ügynökök szimulátorokat repüljenek.
- [Esőfigyelő](https://docs.uavmatrix.com/hu/mavcraft/plugins/rain-watch/): a hivatalos példabővítmény.
- [Bővítmény készítése](https://docs.uavmatrix.com/hu/mavcraft/plugins/developers/): hogyan írhat bővítményt minden típusból, hogyan tesztelje, és hogyan vegye fel a regiszterbe.

Source: https://docs.uavmatrix.com/hu/mavcraft/plugins/
