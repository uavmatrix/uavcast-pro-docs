# Adatfolyamok

> UAVcast-Pro Adatfolyamok műszerfalak készítése diagramokkal, mérőműszerekkel és csempékkel bármely MAVLink-mezőhöz vagy NAMED_VALUE_FLOAT szenzorértékhez, küszöbökkel, előzménnyel, valamint JSON-importtal és -exporttal.

Az Adatfolyamokkal saját élő telemetriai műszerfalakat építhet. Adjon hozzá számcsempéket, vonaldiagramokat, mérőműszereket, oszlopokat és állapotjelzőket, és mindegyiket kösse hozzá bármely MAVLink-értékhez, amelyet a repülésvezérlő küld, vagy bármely `NAMED_VALUE_FLOAT` jelhez egy szenzorról vagy [injektorról](https://docs.uavmatrix.com/hu/uavcast-pro/flight-controller/injectors/). A műszerfalak a drónon tárolódnak, ezért a webfelületet megnyitó mindenki ugyanazokat a táblákat látja. Nyissa meg az **Adatfolyamok** menüpontot az oldalsávban.

Jellemző felhasználás: egy hasznos teher kezelőjének képernyője szenzoradatokkal, egy LTE-kapcsolati panel RSRP és SINR értékekkel, vagy egy akkumulátor- és tápellátási tábla hosszú repülésekhez.

![Adatfolyamok oldal: még nincs műszerfal, és a Műszerfal létrehozása gomb](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/mission-data.webp)

*Adatfolyamok az első műszerfal előtt: a Műszerfal létrehozása indít egyet.*

## Műszerfal létrehozása

1. Kattintson a **Műszerfal létrehozása** gombra (vagy ha már van, az **Új műszerfal** gombra), adjon meg egy **Nevet**, majd kattintson a **Létrehozás** gombra.
2. Kattintson a **Szerkesztés** gombra a szerkesztő módba lépéshez, majd az **Elem hozzáadása** gombra, és válasszon típust.
3. A **Forrás** fülön keressen rá egy jelre, és válassza ki. A zöld pont azt jelzi, hogy érkeznek a minták.
4. A címet, a mértékegységeket és a tizedesjegyeket a **Megjelenítés** fülön állítsa be, a határértékeket és a színes küszöböket a **Tartomány** fülön, a diagram beállításait a **Diagram** fülön. Kattintson a **Mentés** gombra.
5. Húzza és méretezze át az elemeket, majd kattintson a **Kész** gombra.

Műszerfalat csak rendszergazdák hozhatnak létre és szerkeszthetnek. A csak olvasható felhasználók megtekinthetik őket.

## Elemtípusok

| Típus | Mutatja |
| --- | --- |
| **Számcsempe** | Az aktuális érték nagyban, opcionális előtaggal és utótaggal. |
| **Sparkline** | Egy kis trendvonal az érték alatt. |
| **Vonaldiagram** | Egy vagy több jel egy időablakon át. |
| **Mérőműszer** | Az érték egy körskálán, színes küszöbökkel. |
| **Oszlopjelző** | Az érték oszlopként a minimum és a maximum között. |
| **Állapot** | Színes állapot a küszöbökből, például OK / figyelmeztetés / riasztás. |
| **Névvel ellátott értéktábla** | Minden `NAMED_VALUE_FLOAT` jel, az **Érték**, a **Kor** és a **Forr.** oszloppal. A **Szűrő** mező részszót vagy `*.glob` mintát fogad el. |

Egy elem **Elavult** jelzést mutat, ha 5 másodpercig nem érkezett minta, és *Még nincs minta* feliratot, ha a jelet még sosem látták.

## Jelek

- **MAVLink-mezők**: minden numerikus mező, amelyet a repülésvezérlő küld (állásszög, VFR HUD, akkumulátor, GPS, home, RTK, failsafe, heartbeat és állapotértékek), automatikusan megjelenik, ismert helyen barátságos nevekkel és mértékegységekkel.
- **Névvel ellátott értékek**: `NAMED_VALUE_FLOAT` jelek, a `NAME@sysid:compid` alakban, például `LTE_RSRP@1:194`.

Olyan jelet is beírhat, amely még nem küld adatot, és az Enter gombbal hozzáadhatja. Így a táblát a szenzor bekötése előtt is megépítheti. A kiválasztott forrás ceruza ikonjával megadhat neki megjelenítési nevet.

## Diagram beállítások

| Beállítás | Értékek |
| --- | --- |
| **Időablak** | **1 perc**, **5 perc**, **15 perc**, **1 óra** vagy **Egyéni (másodperc)** |
| **Görbe** | **Lineáris**, **Sima (monoton)**, **Lépcsős**, **Lépcső az érték előtt**, **Lépcső az érték után**, **Bázisspline** |
| Egyéb | **Jelmagyarázat megjelenítése**, **Rács megjelenítése**, **Vonalvastagság**, **Terület kitöltése**, **Adatpontok megjelenítése**, **Küszöb-referenciavonalak**, **Y-tengely felirata** |

## Előzmények

Az UAVcast-Pro minden jelről rövid előzményt tart a drónon (jelenként legfeljebb 3600 minta, 1 Hz mellett nagyjából egy óra), így a diagramok azonnal feltöltődnek, amint megnyit egy műszerfalat, akár oldalfrissítés után is.

## Műszerfalak megosztása

- A **JSON exportálása** gomb a műszerfalat a vágólapra másolja.
- A **JSON importálása** gomb beillesztett JSON-ből hoz létre műszerfalat. Ezzel másolhat táblát egy másik drónra.
- A **Duplikálás** és az **Átnevezés** az eszköztáron található; a **Törlés** törli a műszerfalat és az elemeit.
- A **Teljes képernyő** elrejti a felület többi részét, dedikált monitorhoz.

Source: https://docs.uavmatrix.com/hu/uavcast-pro/data-streams/
