# Repülésvezérlés

> A MavCraft GCS Repülés nézetének repülésvezérlés gadgetjével szüneteltethet vagy folytathat egy járművet, módosíthatja a magasságát vagy sebességét, megszakíthatja a leszállást, és folytathat egy megállított missziót.

A MavCraft GCS alfa állapotban van. Hibákra számítson, és a repülés közbeni parancsokat alaposan tesztelje, mielőtt rájuk hagyatkozik.

A **Repülésvezérlés** gadget a Repülés nézeten lévő, repülés közbeni gombok kis sora. A [Flotta](https://docs.uavmatrix.com/hu/mavcraft/fleet/) panelen kiválasztott járműveken működik, vagy ha nincs kijelölés, az aktív járművön.

## A Repülésvezérlés gadget

![A Repülésvezérlés sor: narancssárga Szünet gomb, magassággomb 42 m-es kijelzéssel fel-le nyíllal, és sebességgomb 6,5 m/s-os kijelzéssel mérőórával. A sornak sötét, lekerekített háttere van](https://docs.uavmatrix.com/img/mavcraft/flight-controls-row.webp)

A sor a Repülés nézeten lévő gadget. A jobb felső sarokban van, közvetlenül a **+ Gadget** gomb bal oldalán, és a Repülés nézet induláskor egyszer ezt tartalmazza. A gombjai élő értékeket mutatnak: az irányított jármű magasságát és sebességét.

- Úgy távolítsa el, mint bármelyik gadgetet. Visszaállításhoz válassza a **Gadget**, majd a **Repülésvezérlés** lehetőséget. Repülés nézetenként egy sor van.
- Mozgassa, stílusozza vagy zárolja, mint a többi gadgetet. A sor szélességét a gombjai adják, és nem méretezhető át.
- Kattintson jobb gombbal a sorra, és válassza a **Repülésvezérlők szerkesztése** lehetőséget a gombok hozzáadásához, eltávolításához vagy húzásához. Saját műveletgombokat is hozzáadhat, amelyeket ugyanazzal a megerősítéssel lehet megnyomni, mint egy vezérlőpanelen.
- Minden járműtípusnak saját listája van: multikopterek, repülőgépek, VTOL-repülőgépek, rover és csónakok, tengeralattjárók és egyéb járművek. A **Visszaállítás ehhez: ...** egy listát állít vissza az alapértelmezettre.

A sor az alábbi beépített vezérlőket mutatja. Egy vezérlő csak akkor jelenik meg, ha a kijelölt járművek tudják használni.

| Vezérlő | Megjelenik, ha | Működik, ha |
| --- | --- | --- |
| Szünet, majd Folytatás | A járműnek van Tartás módja | Szünet: élesítve van és nincs szüneteltetve. Folytatás: szüneteltetve van |
| Magasság | A jármű tud magasságot változtatni | Élesítve van és repül |
| Sebesség | A jármű tud sebességet változtatni | Élesítve van |
| Sugár | A jármű repülőgép | Mindig |
| Leszállás megszakítása | Az aktív jármű egy misszió leszállását repüli | Mindig |

## Szünet és Folytatás

![A Repülésvezérlés sor szüneteltetett jármű esetén: a Szünet gomb narancssárga Folytatás gombbá változott lejátszó ikonnal, utána a 42 m-es magasággomb és a 6,5 m/s-os sebességgomb következik](https://docs.uavmatrix.com/img/mavcraft/flight-controls-paused.webp)

A **Szünet** a kijelölt járműveket ott állítja meg, ahol vannak. Misszió közben a **Folytatás** újra elindítja a missziót. Amíg egy jármű szüneteltetve van, a Szünet gombja **Folytatás** lesz, és a gomb kiemelve marad.

Ahol a jármű repülési módja meg tud állni egy helyben, a Szünet ebben a módban tartja. Más módokban a Szünet a járművet a Tartás módra kapcsolja. A Folytatás előnézetet és csúsztatást kér, mint a többi parancs, amely a járműnek küld.

A Szünet alapértelmezés szerint második kattintást kér. Ezt a **Repülésvezérlők szerkesztése** lehetőségnél módosíthatja.

## Magasság módosítása

![A Magasság módosítása panel: egy Most 42 m kijelzés, egy mínusz gomb, egy mező 42 értékkel és az m mértékegységgel, egy plusz gomb, a Home felett sor, és egy narancssárga gomb, amelyen Ugrás 42 m-re felirat áll](https://docs.uavmatrix.com/img/mavcraft/flight-controls-altitude.webp)

Kattintson a magassággombra a **Magasság módosítása** megnyitásához. A panel a jelenlegi magasságot **Most** címkével mutatja, és a célmagasságot a home felett, a használt mértékegységben. Állítsa be a **−** és a **+** gombokkal, vagy írja be, majd nyomja meg az **Ugrás** gombot az új magasságra. Ha a cél a jelenlegi magasság, a panel ezt jelzi, és a gomb inaktív.

Ha több jármű van kijelölve, a panel a legmagasabbtól indul. A parancs ugyanazt az előnézetet kapja, mint a többi flottaparancs, így minden járművet ellenőrizhet, mielőtt csúsztatva elküldi.

A magasság egy kattintásra fix lépésben is változhat, a panel megnyitása helyett. Ehhez válassza a **Lépések** lehetőséget a **Repülésvezérlők szerkesztése** alatt.

## Sebesség módosítása

![A Talajsebesség panel: egy Most 6,5 m/s kijelzés, egy mínusz gomb, egy mező 7 értékkel és az m/s mértékegységgel, egy plusz gomb, és egy narancssárga gomb, amelyen Beállítás: 7 m/s felirat áll](https://docs.uavmatrix.com/img/mavcraft/flight-controls-speed.webp)

Kattintson a sebességgombra a sebességpanel megnyitásához. Címe a legtöbb járműnél **Talajsebesség**, repülőgépeknél **Légsebesség**, és a jelenlegi értéket **Most** címkével mutatja. Állítsa be a célértéket a **−** és a **+** gombokkal, vagy írja be, majd nyomja meg az új sebességgel a **Beállítás** gombot.

A sebességváltás csak Auto vagy Guided módban érvényesül. Bármely más módban az előnézet figyelmeztet, hogy *Nincs érvényesítve ebben: ...*, ezért előbb váltson módot.

## Sugár (repülőgépek)

A **Sugár** gomb csak repülőgépeknél jelenik meg. Azt a körsugarat állítja be, amelyen a repülőgépek körözéskor repülnek: Körözés, Guided, Visszatérés és misszió körözések alatt. Felszállás előtt is állítsa be.

## Körözés itt

A **Körözés itt** nincs a sorban. Kattintson jobb gombbal a térkép egy pontjára, és válassza a **Körözés itt…** lehetőséget. Egy kártya a sugarat, az irányt, a sebességet és a magasságot kérdezi, a térképen pedig egy kör mutatja a pályát, amelyet húzással átméretezhet.

Csak olyan járművek kínálják, amelyek tudnak egy pont körül körözni. Multikopter esetén a gázkar kör módban is emelkedik és süllyed, ezért tartsa középen, amíg a jármű kering. Az előnézet jelzi, ha egy jármű előbb Guided módban a középpontba repül, és csak utána a körre.

## Leszállás megszakítása

A **Leszállás megszakítása** csak akkor jelenik meg, ha az aktív jármű a misszió leszállási szakaszát repüli. Ez egy megszakított megközelítés: a jármű a leszállás megszakítási magasságáig emelkedik, és újra megkísérli a leszállást. Alapértelmezés szerint második kattintást kér.

A gomb csak olyan járműveknél látszik, amelyek meg tudják szakítani a leszállást, például az ArduPlane és a QuadPlane esetén.

## Misszió folytatása

A **Misszió folytatása** kártya a Repülés nézeten jelenik meg. Akkor látszik, ha egy misszió megállt, például Visszatérés, Leszállás vagy lefegyverzés után, és követi, hol állt meg a jármű:

- Amíg a jármű még élesítve van, a kártya a **Misszió folytatása az útponttól** lehetőséget és egy útpontszámot kínál.
- Miután a jármű le lett fegyverezve, egy léptetővel kiválaszt egy útpontot a **Folytatás innen** mezőben. Ezután a kártya a **Misszió feltöltése az útponttól** gombot kínálhatja, és ezt írja: *Élesítse a járművet, majd indítsa el a missziót*.
- Ha a jármű az utolsó útpont után leszállt, a kártya ezt írja: *Az utolsó útpont után leszállt*, és megkérdezi, eltávolítsa-e a missziót a járműről. A **Megtart** meghagyja rajta.

A folytatás kihagyja a már repült útpontokat, és megtartja a terv felszállási, sebesség- és kamerabeállításait.

Source: https://docs.uavmatrix.com/hu/mavcraft/flight-controls/
