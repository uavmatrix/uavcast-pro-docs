# Élő térkép

> Kövesse a flotta összes drónját egy élő térképen: állapotgyűrűkkel, iránnyal, 5 perces nyomvonalakkal, követési móddal és OpenAIP légtérrétegekkel.

A **Flottatérkép** (oldalsáv: **Áttekintés → Flottatérkép**) a kiválasztott szervezet összes drónját egy térképen mutatja, a telemetria érkezésével együtt élőben frissülve. Irányítóközpontnak készült: ha nyitva hagyja, egy pillantással látja, melyik légi jármű van a levegőben, merre tart, és melyik igényel figyelmet.

![Flottatérkép sok színes drónjelölővel, iránnyal és repülési nyomvonalakkal egy régió felett](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map.webp)

*Flottatérkép a Sötét térképstílusban, a rotterdami kikötő felett: minden drón a saját színével, iránnyal és nyomvonallal, a szürke offline jelölők pedig azzal a címkével, amely megmutatja, mikor látták utoljára.*

## A jelölők olvasása

Minden drón a saját színében látszik, a jármű típusát jelző ikonnal: quadcopter, hexacopter, repülőgép, VTOL, rover, hajó vagy tengeralattjáró. A jelölő körüli gyűrűk és jelvények jelzik a problémákat:

| A jelölőn | Jelentése |
| --- | --- |
| A drón saját színe, gyűrű nélkül | Online és hibátlan. |
| Szürke jelölő, szürke szaggatott gyűrű és óra jelvény | **OFFLINE**: 20 másodperce nem érkezett adat. |
| Narancssárga gyűrű **!** jelvénnyel | **NINCS MAVLINK**: az UAVcast-Pro online, de 10 másodperce nem érkezett telemetria a repülésvezérlőtől. Ellenőrizze a repülésvezérlő kapcsolatát. |
| Piros szaggatott gyűrű | **GPS elveszett**: nincs műhold, vagy nincs rögzítés. |
| Sárga szaggatott gyűrű | **GYENGE GPS**: 6-nál kevesebb műhold, vagy csak 2D-s rögzítés. |
| **H** jelölő | A drón home pozíciója, amelyet élesítéskor állít be. Vigye rá az egeret, és meglátja a magasságát (AMSL). |

Az élesített vagy lefegyverzett állapotot maga a jelölő nem mutatja. Nyissa meg a felugró ablakot, vagy használja a [vezérlőpanelt](https://docs.uavmatrix.com/hu/fleet-manager/fleet/remote-control/), hogy lássa az **Élesítve** állapotot.

A jelölő melletti címke: `Name • FLIGHTMODE`, és ha fennáll, hozzáadódik a **NINCS MAVLINK**, **NINCS GPS** vagy **GYENGE GPS** felirat. Offline drónnál a címke: `Name • OFFLINE • 5 mins ago`.

### Irányvonal és nyomvonal

- Az **irányvonal** a drón színével rajzolt szaggatott vonal, amely a drón orrának irányába mutat. Offline drón esetén rejtve van.
- A **repülési nyomvonal** az útvonal utolsó **5 percét** mutatja, szaggatott vonalként a drón színében (offline állapotban szürkén). Körülbelül 11 méterenként új pont kerül hozzá.

## Drón felugró ablaka

Válasszon ki egy jelölőt a felugró ablak megnyitásához: név, szervezet és állapot, majd az **Akku**, a **Magasság**, a **Mód**, az **Élesítve**, a **GPS** (műholdak és rögzítéstípus: No Fix, 2D, 3D, DGPS vagy RTK), a **Jel** és offline állapotban az **Utoljára látva** adatok. Megjelenik a repülésvezérlő legutóbbi állapotüzenete is, ami gyakran a leggyorsabb mód az élesítés előtti hiba megértésére.

A **Jel** a Fleet Manager és a drón közötti oda-vissza időt jelenti, 10 másodpercenként mérve: 100 ms alatt kiváló, 300 ms alatt jó, 600 ms alatt megfelelő, ennél nagyobb értéknél vagy három kihagyott ping után gyenge.

![Drón felugró ablaka a térképen, akkumulátor, magasság, mód, élesítve, GPS és jel sorokkal, valamint a Követés, Előzmények és Vezérlés gombokkal](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--popup.webp)

*Felugró ablak egy élesített felmérő drónról AUTO módban: Akku 71%, Magasság 85,5 m, GPS 20 műhold (3D), Jel 61 ms (Kiváló), a Követés, Előzmények és Vezérlés gombokkal.*

Három gomb van:

- A **Követés** gomb a drónt látómezőben tartja. Lásd alább.
- Az **Előzmények** gomb megnyitja a drón [repülési előzményeit](https://docs.uavmatrix.com/hu/fleet-manager/map/flight-history/).
- A **Vezérlés** gomb megnyitja az [UAV vezérlőpanelt](https://docs.uavmatrix.com/hu/fleet-manager/fleet/remote-control/).

## Drón követése

Válassza a **Követés** gombot a felugró ablakban. A térkép ráközelít (legalább 14-es nagyítási szintre), a drónra központosít, majd csak akkor mozgatja tovább, ha a drón a képernyő szélére ér, így a térkép nem remeg. Megjelenik a **Követés: *név*** szalag; a leállításhoz válassza az **X** gombot vagy a **Követés megszüntetése** gombot. Az **Előzmények** megnyitása szintén leállítja a követést.

![Térkép, amely egy drónt követ, a Követés szalaggal a tetején](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--follow.webp)

*Követési mód egy fix szárnyú drónon, amely egy folyosót térképez fel: a Követés szalag és mögötte a nyomvonal.*

## GPS nélküli drónok

Az online, de még pozíció nélküli drónok a térkép **GPS nélküli drónok** dobozában szerepelnek. Válasszon egyet a vezérlőpanel megnyitásához. A **n drón a térképen** számláló azt mutatja, hány drón van ábrázolva.

## Térképbeállítások

A jobb felső sarokban lévő fogaskerék gombbal nyissa meg a **Térképbeállítások** panelt. A beállításai ebben a böngészőben mentődnek.

| Szakasz | Lehetőség | Alapértelmezés |
| --- | --- | --- |
| **Rétegek** | **Légtérrétegek**: korlátozott légtér, repülőterek, heliportok | Ki |
| **Drónszűrő** | **Minden drón**, **Csak online** vagy **Csak offline** | Minden drón |
| **Jelölő beállításai** | **Irányvonal** | Be |
|  | **Jelölő címkéje**: név címke a jelölőkön | Be |
|  | **Mindig látható**: a címke állandóan látszik, nem csak egérrámutatásra | Be |
|  | **Repülési nyomvonal**: a legutóbbi repülési útvonal (az utolsó 5 perc) | Be |
| **Térképstílus** | **Műhold**, **Világos** vagy **Sötét** | Sötét |

![Térképbeállítások panel rétegekkel, drónszűrővel, jelölőbeállításokkal és térképstílussal](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--settings.webp)

*Térképbeállítások panel: Légtérrétegek bekapcsolva, Drónszűrő Csak online állásban, Térképstílus Műhold.*

> **Sűrű térképhez**
>
> Ha egy területen 20-nál több drón van, kapcsolja ki a **Mindig látható** opciót, hogy a címkék csak egérrámutatásra jelenjenek meg, és használja a **Csak online** szűrőt, hogy elrejtse a parkoló légi járműveket.

## Légtérrétegek

A **Légtérrétegek** az OpenAIP adatai alapján a térkép fölé rajzolja a korlátozott légteret, a repülőtereket és a heliportokat. A réteg a 7-es nagyítási szinttől jelenik meg. Ez egyetlen, összevont réteg; a kategóriákat nem kapcsolhatja külön.

> **Nem helyettesíti a hivatalos légtérellenőrzést**
>
> A légtérréteg a helyzetismeretet szolgálja. Minden repülés előtt ellenőrizze a NOTAM-okat és a nemzeti dróntérképet vagy UTM-szolgáltatást.

Source: https://docs.uavmatrix.com/hu/fleet-manager/map/
