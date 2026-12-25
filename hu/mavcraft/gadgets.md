# Gadgetek

> Gadgetek hozzáadása a MavCraft GCS Repülés nézetéhez, gyors értékek használata, a gadget megjelenésének módosítása, és vezérlőpanel készítése saját műveletgombokkal.

A gadgetek műszerek, amelyeket a Repülés nézetre helyezhet: tárcsa, szám, sáv, grafikon, gyors értékek, vagy saját gombokkal ellátott vezérlőpanel. Bármelyik gadgetet mozgathatja, átméretezheti, zárolhatja és kiemelheti.

## Gadget hozzáadása

![A Gadget menü: kész panelek, például a Vezérlőpanel és az Akkumulátor, a Mentett panelek és a Kokpitek, a Javasolt értékek listája a típusukkal, és az Egyéni űrlap a Tárcsa, Szám, Sáv és Grafikon típusokkal](https://docs.uavmatrix.com/img/mavcraft/gadget-add.webp)

1. Kattintson a **Gadget** gombra a Repülés nézet jobb felső részén.

2. Válasszon a menüből:

   - A **Vezérlőpanel**, a **Repülésvezérlés**, a **Hasznos teher vezérlése**, a **Közelségérzékelő** és az **Akkumulátor** kész panelek.
   - A **Mentett panelek** és a **Kokpitek** a korábban mentett paneleket és kijelzőket tartalmazzák.
   - A **Javasolt** lista gyakori értékeket tartalmaz, például Légsebesség, Talajsebesség, Magasság, Emelkedési sebesség és Akkumulátorfeszültség. Válasszon egyet a hozzáadáshoz.
   - Az **Egyéni** bármilyen értéket hozzáad. Keressen rá, például `servo3` vagy `ekf vel` kifejezésre, majd válassza ki a típust: **Tárcsa**, **Szám**, **Sáv** vagy **Grafikon**, és válassza a **Gadget hozzáadása** lehetőséget.

Kattintson jobb gombbal a gadgetre a menü megnyitásához:

- A **Szerkesztés…** a megjelenített értéket, a tartományt és a figyelmeztetési szinteket módosítja.
- A **Stílus** és a **Megjelenés…** a kinézetét módosítja (lásd lent).
- **Duplikálás**, **Pozíció zárolása**, **Megnyitás saját ablakban** és **Eltávolítás**.

Húzza a gadgetet a mozgatáshoz. A zárolt gadget nem mozgatható, amíg fel nem oldja a zárolást.

## Gyors értékek

A **Gyors értékek** egy kisebb lista, soronként egy értékkel, amelyet kiválaszt. Használja arra, hogy figyelje a legfontosabb néhány számot.

- Értéket az **Érték hozzáadása…** gombbal adhat hozzá, vagy csillagozhat egyet az **Állapot** panelen. Ha az Állapotban csillagoz meg egy értéket, itt is megjelenik.
- Értéket az **Érték eltávolítása** gombbal távolíthat el, az egész gadgetet pedig a **Gadget eltávolítása** gombbal.
- Az üres gadget ezt írja: *Adjon hozzá értéket, vagy csillagozzon egyet az Állapot panelen*.

## Megjelenés

Kattintson jobb gombbal a gadgetre, és válassza a **Megjelenés…** lehetőséget a kinézet módosításához. A panelen ezek a beállítások érhetők el:

![A Megjelenés panel egy tárcsa gadgethez, a Háttér, Szöveg, Szín és Skála beállításokkal, alul a Visszaállítás és az Alkalmazás minden modulra gombokkal](https://docs.uavmatrix.com/img/mavcraft/gadget-appearance.webp)

- **Háttér:** átlátszatlanság, elmosás, keret és árnyék.
- **Szöveg:** a név megjelenítése, szövegkörvonal, a név fényereje, az érték fényereje és az érték mérete.
- **Szín:** a kiemelőszín a panelen lévő tíz szín közül (a narancssárga a témaszín).
- **Skála:** a skálaszámok, a tengelyszöveg fényereje és mérete, valamint a sáv.

A **Visszaállítás** gombbal visszatérhet az alapértelmezett kinézethez. Az **Alkalmazás minden modulra** gombbal minden gadget, és az újonnan létrehozottak is ezt a kinézetet kapják.

## Vezérlőpanel

![A vezérlőpanel gadget az alapértelmezett gombjaival: Visszatérés, Leszállás, Tartás, Misszió indítása, Élesítés és Lefegyverzés](https://docs.uavmatrix.com/img/mavcraft/gadget-control-panel.webp)

A vezérlőpanel olyan gombcsoport, amely parancsokat küld a járműnek. Használja azokhoz a műveletekhez, amelyeket ismételten végez: visszatérés, leszállás, tartás, misszió indítása, élesítés, módváltás vagy kimenet beállítása.

### Gombok hozzáadása és szerkesztése

Kattintson jobb gombbal a panelre, és válassza a **Gomb hozzáadása** lehetőséget. A gombra jobb gombbal kattintva szerkesztheti, duplikálhatja, mozgathatja vagy eltávolíthatja. Minden gombnak van:

- **Művelet:** visszatérés, leszállás, tartás, misszió indítása, felszállás, élesítés, lefegyverzés, repülési mód, szervó beállítása, relé, kiegészítő funkció, fotó készítése vagy sebesség módosítása.
- **Címke, ikon és szín**, valamint a panel címe.
- **Megerősítés:** hogyan kérdez rá a gomb küldés előtt. Választhat **Azonnali**, **2 kattintás** (kattintás, majd újabb kattintás 3 másodpercen belül), **Nyomva tartás** (nyomja le és tartsa, amíg a gomb ki nem töltődik) vagy **Csúsztatás** (csúsztassa át a küldéshez).

Egyes műveletekhez mindig kell megerősítés. Amíg a jármű élesítve van, a gomb ennél többet is kérhet.

Minden gomb megmutatja, miért inaktív, ha nem használható, például *Nincs csatlakoztatott jármű*, *A jármű nincs élesítve* vagy *Ennek a járműnek nincs ilyen parancsa*.

### Gombok és a jármű változása

A gomb a járműhöz van beállítva, amelyhez készült. Ha másik járműtípust választ, a gomb a **Beállítva ... járműhöz, nem ehhez: ...** üzenetet mutatja, és vár. Kattintson rá az újra-hozzárendeléshez, ellenőrizze a beállításokat, majd nyomja meg a **Kész** gombot, hogy ezen a járművön használhassa.

A készített paneleket a **Mentett panelek** alatt tárolja a program, így bezárás után is újra hozzáadhatja őket.

## Repülésvezérlés

A **Repülésvezérlés** egy kész panel a szokásos repülési gombokkal: Szünet, Magasság, Sebesség, és saját gombjaival. Jó kiindulópont, mielőtt saját vezérlőpanelt készítene.

Source: https://docs.uavmatrix.com/hu/mavcraft/gadgets/
