# Flotta

> A MavCraft GCS Repülés nézetének Flotta paneljével több drónt jelölhet ki, irányíthat és repülhet, kötelék élén haladhat, és egy tervet küldhet a flottának.

A MavCraft GCS alfa állapotban van. Hibákra számítson, és új munkafolyamatot alaposan teszteljen, mielőtt rájuk hagyatkozik.

A **Flotta** panel felsorolja az összes járművet, amelyet párosított a MavCraft GCS-sel. Válasszon ki benne egy vagy több járművet, majd küldjön nekik parancsokat, repülje őket kötelékben, vagy adja nekik ugyanazt a tervet.

## A Flotta panel

![A Flotta panel a Repülés nézetben négy járművel: a Copter 1 aktív és élesített, 42 m magasan, 76 százalékos akkumulátorral; a Copter 2 szintén élesített és kijelölt; a Copter 3 lefegyverezve van, Körözés módban, akkumulátor-figyelmeztetéssel; a Copter 4 élesített, elavult kapcsolattal. A parancssor a panel alján van](https://docs.uavmatrix.com/img/mavcraft/fleet-panel.webp)

Minden sor egy járművet mutat:

- A neve. Az aktív járművön a **AKTÍV** felirat és egy korona látszik.
- A repülési módja, a magassága a home felett és a home-tól mért távolsága, vagy figyelmeztetés, például *Akkumulátor 31%-on*.
- **ÉLESÍTVE** vagy **Lefegyverezve**, az akkumulátor töltöttsége, és egy pont a kapcsolathoz: zöld, ha az adat friss, sárga, ha elavult, piros, ha a kapcsolat megszakadt.

A panel fejlécében látszik, hány jármű van kijelölve az összesből.

## Jármű kijelölése és aktívvá tétele

- Kattintson egy sorra a jármű kijelöléséhez. Shift- vagy Ctrl-kattintással egy járművet hozzáadhat a kijelöléshez.
- Kattintson duplán egy sorra, vagy nyomja meg rajta az Enter billentyűt, hogy ez a jármű legyen **aktív**. A HUD, a Beállítás és a Paraméterek az aktív járművet követi, kivéve, ha a HUD-ot egy járműhöz rögzítette a **A HUD ehhez a járműhöz rögzítése** lehetőséggel.
- Az **Összes kijelölése** kijelöli az összes járművet. A **Törlés** kiüríti a kijelölést.
- Ha két vagy több jármű van kijelölve, a **Mentés csoportként** elnevezi a kijelölést. A mentett csoportok a sorok fölött címkeként jelennek meg: kattintson egy címkére a tagjainak kijelöléséhez, a törlés gombjával pedig eltávolíthatja a csoportot.
- Kattintson jobb gombbal egy sorra a menü megnyitásához.

![A Copter 2 jobb gombos menüje a Flotta panelen: Megjelenítés a térképen, Aktívvá tétel, A HUD ehhez a járműhöz rögzítése, Kövessen engem, Kötelék vezetése, Beállítás, Paraméterek, Videó, Név és szín, Járműikon, Jármű-címkék, Csoportok, Mód, Visszatérés a felszállási pontra, Leszállás, Megállás és tartás, Lecsatlakozás és Párosítás megszüntetése](https://docs.uavmatrix.com/img/mavcraft/fleet-menu.webp)

A menü ezeket a műveleteket tartalmazza egy járműhöz:

- A **Megjelenítés a térképen** a térképet rá központosítja, és követi.
- **Aktívvá tétel**, **A HUD ehhez a járműhöz rögzítése**, **Beállítás**, **Paraméterek** és **Videó**.
- A **Kövessen engem…** és a **Kötelék vezetése**.
- A **Név és szín**, a **Járműikon**, a **Jármű-címkék** és a **Csoportok**.
- A **Mód**, a **Visszatérés a felszállási pontra**, a **Leszállás** és a **Megállás és tartás**, amelyek csak erre a járműre hatnak.
- A **Lecsatlakozás** leállítja a jármű figyelését, de a párosítást megtartja. A **Párosítás megszüntetése** eltávolítja a flottából.

## A kijelölés parancsolása

A panel alján lévő parancssor a kijelölt járműveknek küld parancsokat. Ha nincs kijelölés, az egész flottának küld, és a címke ezt jelzi (*Parancs, mind a 4 jármű*).

![A Flotta parancssora két kijelölt járműhöz: Élesítés, Felszállás, Misszió, Mód, RTL, Leszállás és Lefegyverzés gombok egy sorban; alattuk egy Kötelék gomb és egy piros Tartsa a mindent leállításhoz sáv](https://docs.uavmatrix.com/img/mavcraft/fleet-command-bar.webp)

A gombok: **Élesítés**, **Felszállás**, **Misszió**, **Mód**, **RTL**, **Leszállás** és **Lefegyverzés**. A **Mód** előbb azokat a repülési módokat listázza, amelyeket mindegyik cél közösen használ, majd azokat, amelyek csak egyeseknél vannak meg.

Minden parancs előtt előnézet nyílik. Az előnézet megmutatja, mi történik az egyes járművekkel, például *Itt száll le 40 m-ről*, és felsorolja a kihagyott járműveket és az okát, például *Már lefegyverezve*. A magasságokat lépcsőzetesen is megadhatja, így minden jármű eggyel magasabbra emelkedik, mint az előző, és másodpercben megadhat egy indítási késleltetést, így a járművek egymás után indulnak. Csúsztassa az elküldéshez.

A **Tartsa a mindent leállításhoz** minden élesített járművet a helyén megállít. Nyomja le, és tartsa egy másodpercig.

## Kötelékrepülés

Egy kötelékben van egy vezető és szárnyasok. A vezető a szokásos módon repül, a szárnyasok pedig megtartják helyüket körülötte.

![A Kötelékben repülés párbeszédablak: a Copter 1 a vezető, a V alakzat van kiválasztva, 15 m-es távolság és 5 m-es magassági rétegek. A Copter 2 be van jelölve szárnyasként az 1. rétegben, 5 m-rel magasabban; a Copter 3 be van jelölve, de nem repül; a Copter 4 nincs bejelölve. Alul egy csúszka ezt írja: Csúsztassa az indításhoz 1 szárnyassal](https://docs.uavmatrix.com/img/mavcraft/fleet-formation.webp)

Kötelék indításához:

1. Jelöljön ki két vagy több járművet, és válassza a **Kötelék** lehetőséget a parancssorban. Vagy kattintson jobb gombbal egy járműre, és válassza a **Kötelék vezetése** lehetőséget.
2. Válassza ki a **Vezető** járművet. Az aktív jármű van előre kiválasztva.
3. Válasszon alakzatot: V, Egy sorban, Oszlop, Lépcső jobbra, Lépcső balra, Gyémánt, Doboz vagy Kör.
4. Állítsa be a **Távolság** értéket, 5 és 200 m között a szomszédos helyek között, és a **Magassági rétegek** értéket, 0 és 20 m között, hogy két szárnyas se repüljön ugyanabban a magasságban.
5. Jelölje be a szárnyasokat. Csatlakozáshoz a szárnyasnak élesítve kell lennie, repülnie kell, és pozícióval kell rendelkeznie. Ha egy jármű nincs készen, megmondja az okát, például *Nem repül*.
6. Csúsztassa az indításhoz.

Ezután a szárnyasok Guided módra váltanak, és követik a vezető pozícióját és irányát. A csoportnak küldött Repülés pontra, Misszió, Tartás, magasság és sebesség parancsok a vezetőhöz mennek, a szárnyasok pedig őt követik. A Visszatérés, a Leszállás és a módváltások minden járműhöz eljutnak. Egy szárnyas kilép a kötelékből, ha módot vált, vagy ha saját parancsot kap. A repülőgépek a helyük előtt lévő pontra repülnek, és gyorsulnak vagy lassulnak, hogy azt tartsák.

A **Leállítás** a kötelék sávjában, a Flotta panelen, véget vet a kötelléknek, és a szárnyasok addig tartják helyüket, amíg nem küld nekik parancsot. Ha a vezető elvész vagy lefegyverződik, minden szárnyas tartja a pozícióját.

## Egy terv küldése a flottának

A Tervezés nézet eszköztárában lévő **Flottának** gomb egy tervet küld több járműnek, mindegyik a saját útvonalán. Két vagy több jármű kell a flottában.

![A Tervezés nézet eszköztára a Misszió, Geokerítés és Gyülekező fülekkel, a Beolvasás és Írás gombokkal, a Flottának gombbal csoportikonnal, és egy részben látható Repülés gombbal](https://docs.uavmatrix.com/img/mavcraft/fleet-to-fleet.webp)

Minden jármű a terv saját példányát kapja. Ön dönti el, hogyan osztják szét az útvonalakat:

- Az **Egymás mellett** minden járműnek a teljes tervet adja, egymástól oldalra eltolva, az útvonalak között résszel.
- A **Megosztott sávok** szétosztja az útpontokat, így mindegyik jármű a saját felmérősáv-szakaszát repüli.

Beállíthatja a járművek közötti magasságlépést, az indítási késleltetést másodpercben, és azt a távolságot, amelyet az útvonalaknak legalább tartaniuk kell. Mielőtt bármit elküldene, a MavCraft az időbeli átfedéseket ellenőrzi az útvonalak között, és figyelmeztet, ha két jármű a megtartandó távolságnál közelebb kerülne egymáshoz.

## Drón hozzáadása

![A Flotta panel fejléce: a Flotta cím, 2 kijelölve a 4-ből, a Törlés és az Összes kijelölése hivatkozások, egy + Hozzáadás gomb, és az összecsukás és az ablakban megnyitás ikonok](https://docs.uavmatrix.com/img/mavcraft/fleet-add.webp)

Kattintson a Flotta panel fejlécében a **+ Hozzáadás** gombra, hogy a már csatlakoztatott mellé még egy járművet kapcsoljon. Adja meg a Connect ID-t, az UDP-portot, a TCP-címet vagy az USB-portot. Ugyanezt az űrlapot nyitja meg a **Jármű hozzáadása** a Kapcsolatok panelen.

A MavCraft által egy kapcsolaton hallott, de a flottában nem szereplő járművek az **Új jármű észlelve** alatt jelennek meg. Parancsot csak a hozzáadott járművek kapnak. Ha egy jármű rendszerazonosítója megegyezik egy másik járműével, a program új azonosítót kér tőle.

## Minimalizálás és kiemelés

A Flotta panel fejlécén két gomb is van:

- Az **Összecsukás** a flottát a navigációba helyezi.
- Az **A flotta megnyitása saját ablakban** gomb a panelt külön ablakban mutatja. A kijelölés és a követési beállítások a fő ablak és a Flotta ablak között szinkronban maradnak.

A kijelölt járműveken működő repülés közbeni vezérlőkről lásd: [Repülésvezérlés](https://docs.uavmatrix.com/hu/mavcraft/flight-controls/).

Source: https://docs.uavmatrix.com/hu/mavcraft/fleet/
