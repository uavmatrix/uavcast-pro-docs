# Térképrétegek

> Légtér, repülőterek, esőradar, szél és légiforgalom megjelenítése a MavCraft GCS térképén, ingyenes openAIP-kulcs beszerzése, valamint címkék, irányvonalak és tervezési alapértékek beállítása.

A **Térkép** fül ezen szakaszai azt választják ki, mi rajzolódjon a térkép fölé. Maga a térkép beállításaihoz lásd: [Térkép](https://docs.uavmatrix.com/hu/mavcraft/settings/map/).

## Légtér és repülőterek

![A Légtér és repülőterek szakasz: a Légtér bekapcsolva, a típusok: Tiltott, Korlátozott, Veszély, Ellenőrzött és Egyéb, Elrejtés 1500 m felett, kitöltés, misszióellenőrzés, és egy mező az openAIP-kulcsnak](https://docs.uavmatrix.com/hu/img/mavcraft/settings/map-airspace.webp)

A légtérhez ingyenes kulcs kell az openAIP-től:

1. Hozzon létre fiókot az [openaip.net](https://www.openaip.net/) oldalon, és jelentkezzen be.
2. Nyissa meg a profilját, és lépjen az **API clients** menüpontra.
3. Hozzon létre klienst, és másolja ki az **API key** értékét.
4. Illessze be az **openAIP-kulcs** mezőbe, és kattintson a **Mentés** gombra.

Ezután válassza ki, mely típusokat jelenítse meg, és rejtse el azt a légteret, amely messze Ön fölött kezdődik, az **Elrejtés e fölött** beállítással. A **Misszióellenőrzés** a Tervezésben figyelmeztet, ha az útvonal légteret keresztez, vagy repülőtér közelébe visz.

- A **Letöltés a térkép mozgatásakor** a látható országok légterét tölti le, és offline repüléshez megtartja.
- Az **OpenAir-fájlok** a hatóságától vagy klubjától kapott fájlt importálja. Nincs szükség kulcsra.
- A **Repülőterek**, a **Helikopter-leszállóhelyek** és a **Gyűrű a repülőterek körül** beállításokhoz nem kell kulcs. Egyszer kattintson a **Frissítés** gombra a repülőtéri lista letöltéséhez.

> **vigyázat**
>
> Ez csak tervezésre szolgál. Repülés előtt mindig ellenőrizze a hivatalos térképeket és a NOTAM-okat.

## Időjárás

![Az Időjárás szakasz első része: esőradar forrással, fedettséggel és animációval, valamint szél magassággal, stílussal, sűrűséggel, időjárási sávval és előrejelzéssel](https://docs.uavmatrix.com/hu/img/mavcraft/settings/map-weather-radar.webp)

- **Eső-radar megjelenítése:** az elmúlt két óra esője, mozgásban. A **Radar forrása** lehet az USA-beli NEXRAD is, vagy a saját címe.
- **Szél megjelenítése:** a szél mozgó vonalként vagy nyílként. A **Magasság: Automatikus** követi a járművét.
- **Időjárási sáv a térképen:** csúszkák az időhöz és a magassághoz, közvetlenül a térképen.
- **Előrejelzés:** szél legfeljebb 12 órával előre.

![Az Időjárás szakasz második része: a repülés előtti tájékoztató helye az indulóhelyhez, Tájékoztató megnyitása gomb, Időjárás-gadget hozzáadása, és Saját határértékek szélre, széllökésre, esőre, zivatarra, hőmérsékletre és Kp-indexre](https://docs.uavmatrix.com/hu/img/mavcraft/settings/map-weather-limits.webp)

A **Tájékoztató megnyitása** óránként mutatja az időjárást az indulóhelyén, és a **Saját határértékek** alapján **Mehet**, **Óvatosság** vagy **Nem mehet** üzenetet ad. A határértékeket a drón kézikönyvéből állítsa be.

A széltérképek nem kereskedelmi célú használatra ingyenesek. A kereskedelmi felhasználók a szakasz alján adják meg saját [Open-Meteo](https://open-meteo.com/en/pricing) kulcsukat.

## Bővítményrétegek

A bővítmények saját térképrétegeket adhatnak hozzá, például NOTAM-okat vagy hajóforgalmat. Telepítés után itt, rétegenként egy kapcsolóval jelennek meg. Lásd: [Bővítmények](https://docs.uavmatrix.com/hu/mavcraft/plugins/).

## Telemetriasáv

![A Telemetriasáv szakasz: Megjelenítés a Repülés nézeten bekapcsolva, szövegméret Normál, és egy jelölőnégyzet minden értékhez](https://docs.uavmatrix.com/hu/img/mavcraft/settings/map-tele-strip.webp)

Egy kis kártya a Repülés nézeten a legfontosabb számokkal. Válassza ki a szövegméretet, és jelölje be a kívánt értékeket.

## Irányvonalak

![Az Irányvonalak szakasz: kapcsolók a fejirány, a navigáció, az útpont, a pálya és a fordulás vonalaihoz, a színükkel, a vonalhosszal, a szélnyíllal, a jármű fölé vitt egérrel látható részletekkel, a jármű ikonjával és az ikon méretével](https://docs.uavmatrix.com/hu/img/mavcraft/settings/map-lines.webp)

A színes vonalak azt mutatják, merre néz a jármű, és merre tart. A **Jelmagyarázat megjelenítése** a vonalak nevét a térképre teszi.

Ez a szakasz tartalmazza a **Szélnyíl** beállítást, a **Közelségérzékelő** által érzékelt akadályokat, a jármű fölé vitt egérrel látható részleteket, valamint a jármű ikonjának méretét és megjelenését.

| Vonal | Szín | Mit mutat |
| --- | --- | --- |
| Fejirány | Piros | Merre mutat az orr |
| Navigáció | Zöld | Az irány, amelyet az autopilóta szeretne |
| Útpont | Narancssárga | Az irány az aktuális útpont felé |
| Pálya | Fekete | Merre mozog valójában a jármű |
| Fordulás | Ciánkék | Az a kanyar, amelyen éppen repül |

## Jármű-címkék

![A Jármű-címkék szakasz: a Megjelenítés értéke Flotta, a Név, Mód, Magasság és Akkumulátor % be van jelölve](https://docs.uavmatrix.com/hu/img/mavcraft/settings/map-vehicle-label.webp)

Minden jármű fölött egy címke látszik. A **Flotta** címkéket csak akkor mutat, ha egynél több jármű van. Kattintson a címkében azokra az értékekre, amelyeket szeretne. A saját Lua-szkriptjeinek értékei is itt jelennek meg:

```lua
gcs:send_named_float("TANK", 7.5)
```

## ADS-B-forgalom

![Az ADS-B-forgalom szakasz: Forgalom megjelenítése bekapcsolva, Bemutató forgalom megjelenítése, hívójel és magasság, és Forgalom forrása: Csak a jármű](https://docs.uavmatrix.com/hu/img/mavcraft/settings/map-adsb.webp)

Megmutatja a közelében lévő, pilótával repülő légi járműveket. A **Forgalom forrása** megadja, honnan származnak:

- **Csak a jármű**: egy ADS-B-vevő a drónon.
- **Helyi vevő (SBS)**: dump1090, readsb vagy PiAware a hálózatán. Írja be a címét és portját, általában `30003`.
- **Internet**: ingyenes, de néhány másodperces késéssel és hiányosan. Ütközés elkerülésére soha ne használja.

A **Bemutató forgalom megjelenítése** kitalált légi járműveket mutat, hogy lássa, hogyan néz ki.

### Vitorlázórepülők és közelségi figyelmeztetések

![Vitorlázórepülők (OGN), a Vitorlázórepülők és sárkányrepülők megjelenítése kikapcsolva, és a közelségi figyelmeztetés távolságai: figyelmeztetés 1000 m-en belül és 150 m függőleges távolságon belül, tájékoztatás 3000 m-en belül és 300 m függőleges távolságon belül](https://docs.uavmatrix.com/hu/img/mavcraft/settings/map-ogn.webp)

- **Vitorlázórepülők és sárkányrepülők megjelenítése**: hozzáadja az Open Glider Network FLARM-, FANET- és OGN-követőit, az interneten át.
- **Figyelmeztetés ezen belül** és **Tájékoztatás ezen belül**: mennyire kell közel lennie egy légi járműnek, oldalirányban és magasságban, mielőtt figyelmeztetést kap. Figyelmeztetést kap akkor is, ha a pályája 30 másodpercen belül ilyen közelségbe viszi.

## Tervezés

![A Tervezés szakasz: alapértelmezett magasság 30 m, felszállási magasság 10 m, magasságvonatkoztatás Relatív, a magasság ellenőrzése kikapcsolva, útpont típusa Egyenes, tartás, elfogadási sugár és utazósebesség](https://docs.uavmatrix.com/hu/img/mavcraft/settings/map-planning.webp)

A kezdőértékek az új útpontokhoz a [Tervezés](https://docs.uavmatrix.com/hu/mavcraft/plan/) fülön. A már meglévő útpontok nem változnak.

- **Magasságvonatkoztatás**: mihez képest mérjük a magasságot: a home-hoz, a tengerszinthez vagy az alatta lévő talajhoz.
- **Magasság ellenőrzése**: az új útpontokat ugyanabban a talaj feletti magasságban tartja, dombvidéken is.
- **Útpont típusa**: az **Egyenes** pontról pontra halad. A **Spline** sima ívet repül (ArduCopter és Rover).
- **Elfogadási sugár**: a 0 a jármű saját beállítását használja.
- **Utazósebesség (időkhöz)**: csak a repülési idő kiszámításához használja.

## Kurzorinformáció

![A Kurzorinformáció szakasz: a Kurzor-információs doboz bekapcsolva, pozíció Kurzor, és koordináták Tizedes](https://docs.uavmatrix.com/hu/img/mavcraft/settings/map-cursor-info.webp)

Egy kis doboz a Tervezés térképén, amely megmutatja az egér alatti pozíciót és talajmagasságot, valamint a távolságot az utolsó útponttól és a home-tól. Követheti az egeret, vagy egy sarokban maradhat. A **Koordináták** lehetnek tizedes fokok, fok-perc-másodperc vagy MGRS formátumban.

Source: https://docs.uavmatrix.com/hu/mavcraft/settings/map-overlays/
