# Műszerfal

> Az UAVcast-Pro szoftver műszerfalán ellenőrizheti a repülésvezérlőt, a GPS-t, az akkumulátort, a földi állomás kapcsolatát, a mobilhálózatot, a VPN-t, az RTK-t, a videót és a Raspberry Pi tápellátását, hőmérsékletét és teljesítménykorlátozását.

A műszerfal a fedélzeti számítógép repülés előtti ellenőrző listája. Egy állapotkártya mutatja, hogy a repülésvezérlő, a GPS, az akkumulátor, a földi állomás kapcsolata, a modem, a VPN, az RTK, a videó és a tápellátás rendben van-e. Összegzés például: *Minden rendszer rendben* vagy *2 probléma*. Alatta a rendszerinformációk, a hálózati forgalom, a memória és a tárhely található. Nyissa meg a **Műszerfal** menüpontot az oldalsávban.

![Műszerfal az UAVcast-Pro szoftverben: az állapotkártya 2 problémát mutat, a rendszerinformációk hőmérséklettel, és a hálózati forgalom diagramja](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Műszerfal próbapadi egységen: két probléma (nincs GPS-jel, a VPN nincs csatlakoztatva), rendszerinformációk és hálózati forgalom.*

## Állapotkártya

A kártya három csoportból áll. Minden sorban színes pont látszik: a zöld rendben van, a sárga figyelmeztetés, a piros probléma.

| Sor | Példa értékek | Teendő, ha nem zöld |
| --- | --- | --- |
| **Repülésvezérlő** | *Élesítve*, *Lefegyverezve*, *A kapcsolat leállt*, *Csatlakozás…* | Lásd: [Repülésvezérlő](https://docs.uavmatrix.com/hu/uavcast-pro/flight-controller/). |
| **GPS** | *3D-s jel · 14 műhold*, *RTK rögzített*, *Nincs fix*, *Nincs GPS* | Szabadban várjon a jelre, vagy ellenőrizze a GPS bekötését. |
| **Akkumulátor** | feszültség és százalék | Töltse fel, vagy ellenőrizze a repülésvezérlő akkumulátor-figyelőjének beállítását. |
| **Földi állomás** | *Küldés 2 célnak · 16 csomag/s*, *Nincs küldés*, *1 beállítva · várakozás a repülésvezérlőre*, *Nincs beállítva* | Lásd: [Földi állomások](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/). |
| **Mobilhálózat** | szolgáltató és jel, *Nem található modem* | Lásd: [Mobilmodem](https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/cellular-modem/). |
| **VPN** | *Csatlakozva*, *Nincs kapcsolat*, *Kikapcsolva* | Lásd: [VPN](https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/vpn/). |
| **RTK-korrekciók** | *Csatlakozás…*, *Hiba – ellenőrizze a beállításokat*, *Kikapcsolva* | Lásd: [NTRIP / RTK](https://docs.uavmatrix.com/hu/uavcast-pro/flight-controller/ntrip-rtk/). |
| **Videó** | *Fut*, *Leállítva*, *Kikapcsolva* | Lásd: [Kamera](https://docs.uavmatrix.com/hu/uavcast-pro/camera/). |
| **Dinamikus DNS** | *Fut*, *Kikapcsolva* | Lásd: [Dinamikus DNS](https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/dynamic-dns/). |
| **Tápellátás** | *Stabil*, *A feszültség túl alacsony – használjon erősebb tápegységet*, *Lassítva (hő vagy tápellátás miatt)*, *A feszültség az indítás óta csökkent* | Lásd: [Tápellátás és hőmérséklet](https://docs.uavmatrix.com/hu/uavcast-pro/dashboard/#power-and-temperature). |

Ha bármely sornál a *A szolgáltatás hibázott – újraindítás* felirat jelenik meg, a szolgáltatás összeomlott, és automatikusan újraindul. Ha továbbra is látszik, töltse le a naplókat az **Alkalmazás → Naplózás** részből.

## Tápellátás és hőmérséklet

Raspberry Pi-n a **Rendszerinformáció** mutatja a **Tápellátást**, a **CPU-fojtást** és a **Hőmérsékletet**:

- **A feszültség túl alacsony – használjon erősebb tápegységet**: a Pi most alulfeszültséges. Ez USB-visszaállításokat okoz, így a modem vagy a repülésvezérlő kieshet. A tápellátást repülés előtt javítsa ki.
- **A feszültség az indítás óta csökkent**: ez a rendszerindítás óta valamikor előfordult. Gyakran a modem adási csúcsai okozzák.
- **Lassítva (hő vagy tápellátás miatt)**: a processzor fojtott állapotban van. A videókódolás szenved meg először. Adjon hozzá hűtőbordát vagy légáramlást, vagy javítsa a tápellátást.

A hőmérsékleti sáv pirosra vált, ahogy a Pi közelít a fojtási ponthoz.

## Egyéb kártyák

| Kártya | Mutatja |
| --- | --- |
| **Rendszerinformáció** | **Operációs rendszer**, **Hardveres** (CPU és magok), **Üzemidő**, tápellátás és **Hőmérséklet**. |
| **Hálózati forgalom** | A fogadott és továbbított összesen, valamint a felületenkénti sebességek. Az **Utolsó 50** és **Utolsó 1000** közötti mintaszámot választhatja. Hasznos annak ellenőrzésére, mennyi videót használ a modem. |
| **Memóriahasználat** | **Összesen**, **Felhasznált** és **Szabad**. Az adatokat 10 másodpercenként gyűjti. |
| **Tárhely** | **Összesen**, **Felhasznált** és **Szabad** partíciónként. |

A diagramoknak a rendszerindítás után néhány perc adatra van szükségük, mielőtt bármit mutatnának.

## Vezetett körbevezetés

Az első alkalommal, amikor megnyitja a webfelületet, egy körbevezetés felajánlja, hogy végigvezeti a fő oldalakon. Választhatja a **Körbevezetés kihagyása** gombot, vagy a **Soha ne jelenjen meg újra** lehetőséget. Az újraindításhoz nyissa meg az **Alkalmazás → Beállítások → Körbevezetés** menüpontot.

A tápellátási problémák részletesen: [Alulfeszültség és teljesítménykorlátozás](https://docs.uavmatrix.com/hu/troubleshooting/undervoltage-and-throttling/).

Source: https://docs.uavmatrix.com/hu/uavcast-pro/dashboard/
