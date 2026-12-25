# Üzenetek és riasztások

> Válassza ki, mely üzenetek ugranak fel a MavCraft GCS-ben, meddig maradnak, és mit olvas fel. Állítsa be az akkumulátor- és kapcsolatfigyelmeztetési szinteket, és készítsen saját figyelmeztetési szabályokat.

Az **Üzenetek és riasztások** fül a jobb szélen azt állítja be, hogyan értesül a problémákról. Ezek a beállítások erre a számítógépre vonatkoznak. Nem változtatják meg, mit csinál a jármű. Ehhez lásd: [Biztonság](https://docs.uavmatrix.com/hu/mavcraft/settings/safety/).

## Felugró üzenetek

![A Felugró üzenetek szakasz: egy pozícióválasztó, szövegméret, a legalacsonyabb szint, amely felugrik az alkalmazás üzeneteinél és az autopilóta szövegeinél, az egyes szintek megjelenési ideje, és egy Tesztüzenet megjelenítése gomb](https://docs.uavmatrix.com/hu/img/mavcraft/settings/alerts-popups.webp)

- **Pozíció** és **Szövegméret**: hol jelennek meg a felugró üzenetek, és milyen nagyok legyenek.
- **Az alkalmazás üzenetei innen ugranak fel**: a legalacsonyabb szint, amelytől a MavCraft saját üzenetei felugranak.
- **Az autopilóta szövegei innen ugranak fel**: ugyanez a jármű által küldött szövegekre.
- **Megjelenési idő**: szintenként meddig marad a képernyőn. A **Bezárásig** addig marad ott, amíg be nem zárja.
- A **Tesztüzenet megjelenítése** megmutatja az eredményt.

Minden mindig megjelenik az Üzenetek panelen, akkor is, ha nem ugrik fel. Az élesített járműtől érkező biztonsági riasztások mindig felugranak.

## Üzenetek panel

![Az Üzenetek panel szakasz: Ismétlések csoportosítása bekapcsolva, 2 percen belül érkező ismétlés csatlakoztatása, és „Most aktív” oszlop bekapcsolva](https://docs.uavmatrix.com/hu/img/mavcraft/settings/alerts-panel.webp)

- **Ismétlések csoportosítása**: ugyanaz a szöveg újra egy számlálót növel, nem pedig új sort ad.
- **Csatlakoztatás, ha az ismétlés ennyi időn belül érkezik**: meddig várjon, mielőtt egy ismétlés új sort kap.
- **„Most aktív” oszlop**: a még futó figyelmeztetéseket és hibákat mutatja.

## Ideiglenesen némítva

![Az Ideiglenesen némítva szakasz egy üzenettel, GPS 1: zavarás észlelve, 15 perc hátra, és egy Némítás feloldása gombbal](https://docs.uavmatrix.com/hu/img/mavcraft/settings/alerts-silenced.webp)

Kattintson a jobb gombbal egy felugró üzenetre vagy az Üzenetek egyik sorára, hogy 1 perctől 1 óráig vagy az **erre a repülésre** időtartamra némítsa. Az üzenet továbbra is szerepel az Üzenetekben, de nem ugrik fel, és nem szólal meg. A némított üzenetek itt vannak felsorolva, egy gombbal, amellyel visszahozhatja őket.

Amíg a jármű élesítve van, egy biztonsági riasztás legfeljebb 5 percre némítható.

## Némított szövegek

![A Némított szövegek szakasz egy szöveggel, EKF3 IMU0 is using GPS, egy Némítás feloldása gombbal és egy Üzenetbeállítások visszaállítása gombbal](https://docs.uavmatrix.com/hu/img/mavcraft/settings/alerts-muted.webp)

A némított szöveg addig marad csendes, amíg fel nem oldja a némítását. Egy szöveget az Üzenetek panelen annak sorából némíthat el. Az **Üzenetbeállítások visszaállítása** visszahozza az alapértelmezetteket.

## Hang

![A Hang szakasz: Riasztások felolvasása bekapcsolva, hang Ava angol, hangerő, beszédsebesség, figyelmeztető hangjelzések és egy Teszt gomb](https://docs.uavmatrix.com/hu/img/mavcraft/settings/alerts-voice.webp)

- **Riasztások felolvasása**: be- vagy kikapcsolja a hangot.
- **Hang**: az **Ava** egy rögzített angol hang. Ingyenes bővítményként érkezik. A **Rendszer alapértelmezett** a számítógépe hangját használja.
- **Új nevek és szövegek felvétele**: amikor az Ava először új nevet vagy szöveget igényel, ezeket a szavakat egyszer elküldi az UAVmatrixnak a felvételhez, a felvétel pedig ezen a számítógépen marad meg. A szöveg nem tárolódik. Kikapcsolva semmit nem küld.
- **Figyelmeztető hangjelzések**: egy hangjelzés figyelmeztetésnél, kettő kritikus esetben.
- A **Teszt** lejátszik egy példát.

## Bejelentés

![A Bejelentés szakasz: be- és kikapcsoló kapcsoló az üzemmódváltásokhoz, élesítéshez, útpontokhoz, akkumulátorhoz, kapcsolathoz, GPS-hez, autopilóta-üzenetekhez és forgalomhoz, valamint magassági bemondások](https://docs.uavmatrix.com/hu/img/mavcraft/settings/alerts-announce.webp)

Válassza ki, mit mondjon ki a rendszer.

- **Ezektől az üzenetektől felolvas**: milyen súlyosnak kell lennie egy autopilóta-üzenetnek ahhoz, hogy felolvassák.
- **Magassági bemondások**: ennyi méterenként mondja be a magasságot. A 0 kikapcsolja.
- **Állapotbemondás**: ennyi másodpercenként mondja be a magasságot, a sebességet és az akkumulátort. A 0 kikapcsolja.

A kritikus akkumulátorszintet mindig bemondja.

## Figyelmeztetési küszöbértékek

![A Figyelmeztetési küszöbértékek szakasz: akkumulátor alacsony 30 %, akkumulátor kritikus 15 %, feszültségek, cellakülönbség, rádiójel, csomagvesztés, magasság és távolság a home-tól](https://docs.uavmatrix.com/hu/img/mavcraft/settings/alerts-thresholds.webp)

Azok a szintek, amelyeknél a MavCraft a HUD-on, a felső sávban és hangosan figyelmeztet. A 0 kikapcsolja az ellenőrzést.

- A két **feszültség** szintet használja, ha az akkumulátor százalékos értéke nincs kalibrálva. Ezek a teljes akkumulátorcsomagra vonatkoznak.
- A **Cellakülönbség-figyelmeztetés** olyan akkumulátort igényel, amely minden cellát jelent.
- A **Magasság a home felett** és a **Távolság otthontól** csak figyelmeztet. Nem állítja meg a járművet. Ehhez használja a [geokerítést](https://docs.uavmatrix.com/hu/mavcraft/settings/safety/#geofence).

## Figyelmeztető szabályok

Készítsen saját figyelmeztetéseket a jármű által küldött bármely értékre.

![Egy nyitott figyelmeztető szabály: érték Áram, ha 45 A fölött, legalább 3 mp-ig, mondja: Magas áramerősség, súlyosság Figyelmeztetés, majd felolvas, hangjelzés és üzenet, az aktív járműhöz, 30 másodpercenként ismétel](https://docs.uavmatrix.com/hu/img/mavcraft/settings/alerts-rule-open.webp)

1. Kattintson a **Szabály hozzáadása** gombra.
2. Válassza ki az **Érték** beállítást, például **Áram**.
3. A **Ha** részben válassza a fölötte vagy alatta lehetőséget, és írja be a határértéket. A **Most** mutatja az értéket ebben a pillanatban.
4. A **Legalább ennyi ideig** azt mutatja, meddig kell fennállnia. Néhány másodperc megakadályozza a téves riasztásokat.
5. A **Mondja** mezőbe írja be, amit hallani és látni szeretne.
6. Válassza ki a **Súlyosság** szintjét és azt, mi történjen: **Hangos bejelentés**, **Hangjelzés** vagy **Üzenet**.
7. Kattintson a **Teszt** gombra, hogy kipróbálja.

Néhány hasznos szabály:

| Szabály | Érték | Ha | Legalább ennyi ideig |
| --- | --- | --- | --- |
| Magas áramerősség | Áram | 45 A fölött | 3 mp |
| Közel a magassági határhoz | Magasság | 110 m fölött | 1 mp |
| Kevés műhold | Műholdak | 8 alatt | 5 mp |

Source: https://docs.uavmatrix.com/hu/mavcraft/settings/messages-and-alerts/
