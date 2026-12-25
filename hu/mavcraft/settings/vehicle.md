# Jármű, kimenetek és repülés előtti ellenőrzés

> Élesítés, felszállás, repülési mód váltása és a jármű állapotának ellenőrzése a MavCraft GCS-ben. Szervók és relék mozgatása, RC aux funkciók futtatása, és a repülés előtti ellenőrzőlista beállítása.

Ez a három fül a jobb szélen az Ön előtt lévő járműről szól.

## Műveletek

![A Műveletek szakasz a Jármű panelen: Csúsztassa az élesítéshez, Élesítés és felszállás 10 m, Élesítés és misszió indítása, RTL, Leszállás, Felszállási magasság 10 m, és Talajsebesség a Beállítás gombbal](https://docs.uavmatrix.com/hu/img/mavcraft/settings/vehicle-actions.webp)

- **Csúsztassa az élesítéshez**: húzza a fogantyút egészen át. Lefegyverzéshez csúsztassa újra.
- **Élesítés és felszállás**: élesíti a járművet, és felemelkedik a **Felszállási magasság** értékére, amelyet a gombok alatt állított be.
- **Élesítés és misszió indítása**: repüli a járművön lévő missziót.
- Az **RTL** visszatér a home pozícióra. A **Leszállás** ott száll le, ahol a jármű van.
- **Talajsebesség**: repülés közben módosítja a sebességet.

> **veszély**
>
> A motorok azonnal indulhatnak, amint a jármű élesítve van. Tartsa távol az embereket a légcsavaroktól, és padon végzett teszteléskor szerelje le a légcsavarokat.

## Repülési módok

![A Repülési módok szakasz, mindegyik módhoz egy gombbal, például Stabilize, Guided, Loiter és RTL](https://docs.uavmatrix.com/hu/img/mavcraft/settings/vehicle-modes.webp)

Kattintson egy módra a váltáshoz. A lista azokat a módokat mutatja, amelyek ezen a járművön vannak. Amíg a jármű élesítve van, a MavCraft megkérdezi, mielőtt olyan módra váltana, amely a pilóta botjait igényli.

## Állapot

![Az Állapot szakasz: RC OK, EKF szórás 0.10, rezgés, CPU terhelés és kapcsolatminőség, a jó értékek zölddel](https://docs.uavmatrix.com/hu/img/mavcraft/settings/vehicle-health.webp)

- **EKF szórás**: mennyire biztos az autopilóta a helyzetében. A zöld jó. Az ArduPilot 0.8-nál figyelmeztet.
- **Rezgés**: a három tengelyen, m/s²-ben. Maradjon 30 alatt.
- **CPU terhelés**: a repülésvezérlőé.
- **Kapcsolat**: másodpercenként küldött üzenetek, és hány veszett el.

## Beállítás és kalibrálás

![A Beállítás és kalibrálás szakasz gombokkal minden beállítási oldalhoz, és Jármű újraindítása gombbal](https://docs.uavmatrix.com/hu/img/mavcraft/settings/vehicle-setup.webp)

Minden gomb megnyit egy oldalt a **Beállítás** alatt, például a váz, az iránytű, a rádió és a motorteszt beállítását. A **Jármű újraindítása** újraindítja a repülésvezérlőt. Csak akkor működik, ha a jármű le van fegyverezve.

## Kimenetek

A **Kimenetek** fül kézzel mozgatja a szervókat és kapcsolja a reléket, például egy markolóhoz, egy lámpához vagy egy kameraindítóhoz.

> **vigyázat**
>
> Azok a kimenetek, amelyek motorokat vagy kormányfelületeket hajtanak, mozgathatják a járművet. A MavCraft elrejti őket, amíg nem kattint a **+4 motorkimenet** gombra, és kérdez, mielőtt bármit küldene nekik, illetve amíg a jármű élesítve van. Teszt előtt szerelje le a légcsavarokat.

### Szervókimenetek

![A Szervókimenetek szakasz: egy sor minden kimenethez Alacsony, Közép, Magas és Váltás gombokkal. A 9. kimenet neve Markoló, a 10. Világítás](https://docs.uavmatrix.com/hu/img/mavcraft/settings/outputs-servos.webp)

- Az **Alacsony**, a **Közép** és a **Magas** elküldi az adott PWM-értéket. A **Váltás** az Alacsony vagy a Magas állapotba megy, attól függően, melyik van távolabb.
- A ceruza ikonra kattintva **nevezze el a kimenetet**, és állítsa be az Alacsony és a Magas értékeit. Ezek 1100 és 1900 µs értékről indulnak, és ehhez a járműhöz mentődnek.
- Az ArduPilot csak a hozzárendeletlen, az RC-átengedő, a markoló vagy a permetező kimenetek mozgatását engedi. A többit **használatban** jelöli.

### Relék

![A Relék szakasz egy reléval, Reflektor néven, és a gombokkal: Ki, Be és Váltás](https://docs.uavmatrix.com/hu/img/mavcraft/settings/outputs-relays.webp)

Minden járművön beállított relé egy sort kap. A ceruzára kattintva nevezze el őket.

Nincs relé a listában? Állítsa be a relé funkcióját és lábát a Paraméterekben, például:

```text
RELAY1_FUNCTION  1
RELAY1_PIN       54
```

### Aux funkciók

![Az Aux funkciók szakasz sorokkal: Kamera kioldás, Markoló, Geokerítés engedélyezése és Relé2 Be/Ki, mindegyik Alacsony, Közép és Magas értékkel](https://docs.uavmatrix.com/hu/img/mavcraft/settings/outputs-aux.webp)

Az ArduPilot egyik RC aux funkcióját futtatja az adón lévő kapcsoló nélkül. Válasszon egy funkciót a listából, majd kattintson az **Alacsony**, a **Közép** vagy a **Magas** gombra, mintha átkapcsolta volna a kapcsolót. A **+** gombra kattintva új sort adhat hozzá. A sorok ehhez a járműhöz mentődnek.

### PX4-kimenetek

![Az Offboard akcionátorok szakasz egy PX4-járművön: 1. akcionátor a MAIN 5-ön, 2. akcionátor a MAIN 6-on, Alacsony, Közép és Magas gombokkal](https://docs.uavmatrix.com/hu/img/mavcraft/settings/px4-actuators.webp)

PX4-nél mozgathatja azokat a kimeneteket, amelyeket az **Offboard Actuator Set 1**-től **6**-ig állított. Előbb ezt a funkciót állítsa be a **Beállítás › Akcionátorok** alatt. Az **Élő kimenetek** megmutatja minden kimenet jelenlegi értékét.

## Repülés előtti ellenőrzés

A **Repülés előtti ellenőrzés** fül megmutatja az ellenőrzőlistáját, külön listával kopterekhez, repülőgépekhez, VTOL-okhoz és roverekhez. A MavCraft a csatlakoztatott járműhöz illő listát választja ki. A felső számláló mutatja, hány elem teljesült.

### Autopilóta-ellenőrzések

![Az Autopilóta-ellenőrzések szakasz: Nem élesíthető, a Compass not calibrated felirat pirossal és egy Javítás hivatkozással](https://docs.uavmatrix.com/hu/img/mavcraft/settings/preflight-autopilot.webp)

Az autopilóta saját közlése az élesítésről. Ha nem tud élesíteni, minden okot itt sorol fel, a **Javítás** pedig megnyitja azt az oldalt, ahol megoldhatja.

### Automatikus ellenőrzések

![Az Automatikus szakasz: GPS-jel, műholdak, akkumulátor, EKF és más ellenőrzések zöld, sárga vagy piros ponttal, az aktuális érték és a határ](https://docs.uavmatrix.com/hu/img/mavcraft/settings/preflight-automatic.webp)

A MavCraft ezeket a járműtől olvassa. A zöld azt jelenti, hogy teljesült, a piros, hogy nem, a sárga pedig azt, hogy még nincs információ. A jobb oldali szürke szám a határ. A panel tetején lévő ceruzára kattintva módosíthatja a határokat, vagy ellenőrzéseket adhat hozzá és távolíthat el.

### Kézi ellenőrzések

![A Kézi szakasz: jelölőnégyzetek listája, például Légcsavarok rögzítve és sértetlenek, és Akkumulátor rögzítve](https://docs.uavmatrix.com/hu/img/mavcraft/settings/preflight-manual.webp)

Olyan dolgok, amelyeket csak Ön láthat. Pipálja ki őket, miközben a jármű körül jár. A pipák minden repülés után törlődnek. A ceruzával írhatja be a saját elemeit.

### Beállítások

![A Beállítások szakasz, a Figyelmeztetés élesítéskor bekapcsolva](https://docs.uavmatrix.com/hu/img/mavcraft/settings/preflight-options.webp)

A **Figyelmeztetés élesítéskor** először rákérdez, ha nyitott elemekkel csúsztatja az élesítéshez. Soha nem akadályozza az élesítést.

Source: https://docs.uavmatrix.com/hu/mavcraft/settings/vehicle/
