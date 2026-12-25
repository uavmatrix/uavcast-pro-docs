# Repülés nézet

> A MavCraft GCS Repülés nézetének használata: a HUD és beállításai, a HUD-elrendezés szerkesztője, a térkép jobb gombos menüi, a HUD és a járművek, valamint a térkép irányvonalai, címkéi és légtere.

A Repülés nézetben figyelheti és irányíthatja a járművet. A térkép kitölti a képernyőt. A HUD a bal felső sarokban lévő panelben van, az üzenetsáv pedig alul fut végig. A felső sáv mutatja a jármű nevét, firmware-ét, élesítési állapotát, repülési módját, GPS-jelét, akkumulátorát és a kapcsolatot.

![A Repülés nézet csatlakoztatott multikopterrel: HUD a bal felső sarokban, térkép, telemetriasáv a bal alsó sarokban, és a panelfülek jobbra](https://docs.uavmatrix.com/img/mavcraft/fly-main.webp)

- **Bal sáv:** váltás a Repülés, Tervezés, Beállítás, Param. és Eszközök között. A Naplók, az Alkalmazás és a Súgó alul van.
- **Jobb sáv:** a jármű beállítási paneljeit nyitja meg. Lásd: [Beállítási panelek](https://docs.uavmatrix.com/hu/mavcraft/settings/).
- **Telemetriasáv:** magasság, talajsebesség, emelkedés, irány, távolság a home-tól, útpont, gáz és áramerősség. Ha tisztább térképet szeretne, kapcsolja ki a **Térkép › Telemetriasáv** alatt.
- A **Repülésvezérlés** és a **Gadget** (jobb felül) saját műszereket ad hozzá. Lásd: [Gadgetek](https://docs.uavmatrix.com/hu/mavcraft/gadgets/).
- **Térkép vagy videó a fő nézetben:** kattintson duplán a HUD-ra vagy a videópanelre, hogy felcserélje a fő nézettel.

## HUD

A HUD a kokpitkijelző: mesterséges horizont, pitch-létra, irányszalag, sebesség- és magasságszalagok, valamint az állapotelemek. Húzással mozgatható, a sarkánál húzva átméretezhető. Jobb gombbal kattintva megnyílik a menüje.

A HUD-ot egy járműhöz rögzítheti a **A HUD ehhez a járműhöz rögzítése** lehetőséggel (a jármű jobb gombos menüjében), így egy másik jármű kiválasztása nem mozdítja el.

### HUD beállításai

Kattintson jobb gombbal a HUD-ra (vagy a videóra), és nyissa meg a menüt:

| Lehetőség | Mit csinál |
| --- | --- |
| **HUD-réteg: Teljes, Minimális, Ki** | Mennyi HUD jelenik meg a videó fölött. |
| **Fő nézet: Térkép vagy Videó** | Melyik nézet tölti ki a képernyőt. |
| **HUD-elrendezés szerkesztése…** | Minden elemet áthelyezhet, átméretezhet, elrejthet vagy újra stílusozhet. Lásd lent. |
| **Felhasználói elemek** | Extra telemetriaértékeket adhat a HUD-hoz. |
| **Ég és föld színe** | A horizont két színét változtathatja meg, vagy visszaállíthatja őket. |
| **Akkumulátor cellafeszültség** | Cellánkénti feszültség megjelenítése: ki, automatikus a feszültségből, vagy beállított cellaszám szerint. |
| **Szintetikus látás** | A HUD mögötti terepet mutatja, rátéve a térképet. |
| **Ikonok megjelenítése** | A kapcsolatsávok, valamint a home- és útpontjelölők megjelenítése vagy elrejtése. |
| **Sebesség- és magassági szalagok** | A sebesség talajsebességből vagy légsebességből, a magasság a home felett vagy a tengerszint felett. |
| **HUD elemek** | Minden elem megjelenítése vagy elrejtése: irány, sebesség, magasság, kapcsolat, keresztirányú hiba, roll és pitch, GPS, akkumulátor, 2. akkumulátor, EKF, rezgés, élesítés előtti állapot, támadási szög, szél, óra és autopilóta-üzenetek. |
| **Térkép és videó cseréje** | A nézetek felcserélése (nyomja meg a **V** billentyűt). |
| **Teljes képernyő** | A HUD vagy a videó kitöltse az ablakot. |

A HUD menüjében van még a **Videó** (adatfolyam kiválasztása, felvétele vagy megnyitása saját ablakban), az **Adatfolyam statisztika** és a **Koppintás a gimbal célzásához**. Ezeket a [Beállítási panelek](https://docs.uavmatrix.com/hu/mavcraft/settings/#video) Videó fülén találja.

### HUD-elrendezés szerkesztője

A HUD módosításához válassza a **HUD-elrendezés szerkesztése…** lehetőséget. Minden járműtípusnak saját elrendezése van: multikopter, helikopter, repülőgép, VTOL-repülőgép, rover, csónak, tengeralattjáró és egyéb. Az első módosítása ennek a típusnak saját elrendezést ad. Jármű csatlakoztatása nélkül a szerkesztő mintaértékeket mutat.

- **Mozgatás:** húzással mozgathat egy elemet. **Átméretezés:** a sarkánál húzva. Az **Alt** nyomva tartásával a rácshoz igazítás nélkül helyezheti el.
- **Elrejtés:** egy elemet a **Del** billentyűvel vagy az **Elemek** listában lévő szem ikonnal rejthet el.
- **Visszavonás** és **újra** a **Ctrl+Z** és a **Ctrl+Shift+Z** billentyűkkel.
- Minden elemnek beállíthatja a színét, az átlátszatlanságát, a hátterét, a méretét, a vonalvastagságát, a körvonalát, a szöveg méretét és vastagságát. A pitch-létrának van távolság-, tartomány-, roll-ív- és osztásbeállítása.
- A **Másolás ide…** más járműtípusoknak is ezt az elrendezést adja. Az **Exportálás** az elrendezést fájlba menti, az **Importálás** pedig betölt egyet.
- A **Visszaállítás alapértelmezettre** az adott járműtípus minden elemét visszaállítja.
- Az **Érték hozzáadása** bármilyen telemetriaértéket a HUD-ra tesz.

A kilépéshez nyomja meg a **Kész** gombot.

![A HUD-elrendezés szerkesztője multikopterhez, jobb oldalon az Elemek listával](https://docs.uavmatrix.com/hu/assets/images/hud-editor-59a3ebfb04838abf185f135ee482b21d.webp)

![A HUD jobb gombos menüje](https://docs.uavmatrix.com/hu/assets/images/hud-menu-3b5f5cbbaaa982d950c8984bd23869b6.webp)

## Jobb gombos kattintás a térképen

Kattintson jobb gombbal a térkép bármely pontjára. A menü tetején a koordináták, valamint a jármű magassága és a járműtől mért iránya látszik. A repülő járművet igénylő tételek szürkén jelennek meg, amíg nincs csatlakoztatott jármű.

| Lehetőség | Mit csinál |
| --- | --- |
| **Repüljön ide** | A járművet erre a pontra küldi, megtartva a magasságát. Előbb előnézet jelenik meg. |
| **Repülés ide, adott magasságban…** | Ugyanaz, megadott magasságon. |
| **Repülés koordinátákra…** | Írjon be egy pozíciót, ahová repülni szeretne. |
| **Körözés itt…** | Körözés ezen a ponton: sugár, irány, sebesség és magasság. A sugár módosításához húzza a fogantyút a térképen. |
| **Felszállás…** | Felszállás, a magasság megválasztásával. Előbb előnézet jelenik meg. |
| **Kamera ide irányítása** | A járművet és a gimbalt erre a pontra irányítja. A **Kamera irányítása koordinátákra…** ugyanezt teszi egy beírt pozícióra. |
| **Kép készítése most** és **Gimbal** | A kamera indítása, vagy a gimbal egyenesen lefelé vagy előre néz. A **Célzás leállítása** törli a célpontot. |
| **Kamera lenyomata** | Megrajzolja, mit lát a kamera, és képenként egy lenyomatot az átfedés ellenőrzéséhez. |
| **Home beállítása** | Itt állítja be a home pontot, vagy GPS nélküli repüléshez az EKF-origót. |
| **Ugrás missziópontra** | A misszió folytatása az egyik pontjától. |
| **Érdekes pontok** | Pont hozzáadása itt, pontok törlése, vagy mentés és betöltés fájlként. |
| **Távolság mérése innen** | Kattintással állítsa be a végpontot. Újabb kattintással vagy az **Esc** billentyű megnyomásával törölje. |
| **Koordináták másolása** | A pozíció másolása tizedes fokban vagy fokban, percben és másodpercben. |
| **Határoló távolság** | Gyűrűt rajzol a geokerítés sugarának megfelelően a home körül. |
| **Szimulálás itt** | ArduPilot-szimulátort indít, a home ezen a helyen lesz. |

![A térkép jobb gombos menüje jármű csatlakoztatása nélkül](https://docs.uavmatrix.com/hu/assets/images/map-menu-46186684e4bb565df32594d26fe7e636.webp)

## Jobb gombos kattintás egy járművön

Kattintson jobb gombbal egy járműre a flottalistában a menü megnyitásához. Elemei között van a **Megjelenítés a térképen**, az **Aktívvá tétel**, a **HUD rögzítése**, a **Beállítás**, a **Paraméterek**, a **Videó**, a **Név és szín**, az ikon stílusa és mérete, a **Jármű-címkék** és a csoportosítás.

## Térképrétegek

A jobb szélen lévő **Térkép** fül szabályozza, mi jelenik meg a térképen. A teljes listát lásd: [Beállítási panelek › Térkép](https://docs.uavmatrix.com/hu/mavcraft/settings/#map). A leggyakrabban használt rétegek:

- **Irányvonalak:** minden vonalnak saját színe van, és csak akkor látszik, ha hasznos.

  - **Irány** (piros): az orr iránya.
  - **Navigáció** (zöld, élesítve): az autopilóta által kívánt irány.
  - **Útpont** (narancssárga, élesítve): az aktuális útpont irányszöge.
  - **Pálya** (fekete, 1 m/s felett): az irány, amerre a jármű valóban halad.
  - **Fordulás** (ciánkék): az az ív, amelyen a jármű az aktuális sebességével és dőlésével repül.

- **Jelmagyarázat:** kis kulcs, amely megnevezi a vonalak színeit. A vonalak elrejtése nélkül is elrejthető.

- **Szélnyíl:** a szél iránya és sebessége a jármű mellett, a saját szélbecslése alapján.

- **Más járművek:** vonalakat rajzol más flottajárműveken is: ki, kijelölt vagy mind.

- **Jármű-címkék:** minden jármű fölött címke jelenik meg a nevével, módjával, magasságával, sebességével, akkumulátorával vagy kapcsolatával. Válasszon: **Ki**, **Flotta** vagy **Mindig**.

- **Légtér és repülőterek:** repülőterek és azok körei megjelenítése, és misszió ellenőrzése velük szemben. A légtéri adatokhoz openAIP-kulcs kell, a repülőtérlista pedig első használatkor töltődik le.

- **Alaptérkép:** válassza ki a szolgáltatót, az utcatérkép vagy műholdas típust, és a sötét stílust, ha a szolgáltatónál van.

> **Térkép-csempék**
>
> Az alaptérkép a kiválasztott szolgáltatótól tölti be a csempéket. Ha nincs internetkapcsolat, töltsön le egy offline területet a **Térkép › Offline térképek** alatt, mielőtt kimegy, vagy használjon saját csempeszervert.

Source: https://docs.uavmatrix.com/hu/mavcraft/fly/
