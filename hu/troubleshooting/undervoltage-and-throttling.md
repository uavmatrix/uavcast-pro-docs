# Raspberry Pi alulfeszültség és CPU-lassítás

> Az UAVcast-Pro figyelmeztet, hogy A feszültség túl alacsony vagy Lassítva? Méretezze a tápellátást a Pi-hez, a modemhez és a kamerához, javítsa a vékony kábeleket és a hűtést, és szüntesse meg az újraindulásokat.

A műszerfal **Tápellátás** sora figyelmeztetést mutat, a modem leesik, a repülésvezérlő-kapcsolat újraindul, vagy a Pi repülés közben újraindul. Drónon a túl kicsi tápegység több furcsa hibát okoz, mint bármilyen szoftverbeállítás.

![Műszerfal állapotkártya a Tápellátás sorral a Rendszer alatt, az értéke Stabil](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard--status-card.webp)

*Műszerfal → állapotkártya. A Tápellátás sor a Rendszer alatt található; itt Stabil. A figyelmeztetések az alábbiak szerint váltják fel ezt a szöveget.*

| Tápellátás sor | Jelentés |
| --- | --- |
| **Stabil** | Az indítás óta nincs alulfeszültség vagy lassítás |
| **A feszültség túl alacsony – használjon erősebb tápegységet** | A tápfeszültség most alacsonyabb, mint amennyi a Pi-nek kell |
| **A feszültség az indítás óta csökkent** | Korábban történt, például amikor a modem csatlakozott, vagy a motorok felpörögtek |
| **Lassítva (hő vagy tápellátás miatt)** | A processzor lassabban fut, hogy megóvja magát a hőtől vagy az alacsony feszültségtől |

Az adatokat a Raspberry Pi firmware-je szolgáltatja, ezért csak Raspberry Pi-n érhetők el.

## 1. ellenőrzés: Méretezze a tápellátást mindenre, ami rajta van

A Pi a modemet és az USB-kamerát az USB-portjain keresztül táplálja. A 4G-modem a csatlakozáskor és gyenge jelnél veszi fel a csúcsáramot.

1. Használjon olyan 5 V-os BEC-et vagy feszültségszabályzót, amely jóval nagyobb áramra méretezett, mint a Pi, a modem, a kamera és a közös tápsínen lévő minden más fogyasztó együttes árama. A hivatalos Raspberry Pi-tápegység-specifikációk felsorolják, mit igényel az egyes modellek.
2. Soha ne a repülésvezérlő TELEM- vagy USB-portjáról táplálja a Pi-t.
3. Ha a modem többet vesz fel, mint amennyit a Pi át tud engedni, a modemet közvetlenül a szabályzóról táplálja, külső tápellátású USB-elosztón vagy külön tápot kapó USB-kábelen keresztül.

## 2. ellenőrzés: Kábelek és csatlakozók

A vékony vagy hosszú kábelek terhelés alatt feszültséget veszítenek. Használjon rövid, vastag tápvezetékeket és jó minőségű USB-kábelt a modemhez. Egy telefontöltőhöz megfelelő kábel is okozhat alulfeszültséget csúcsáramnál.

## 3. ellenőrzés: Hő

A **Hőmérséklet** a **Rendszerinformáció** alatt mutatja a processzor hőmérsékletét. Egy zárt drónkeretben, napon videót kódoló Pi felforrósodik. Szereljen fel hűtőbordát vagy egy kis ventilátort, és biztosítson légáramlást a burkolatban. A Pi 5-nek aktív hűtés kell a folyamatos kódoláshoz.

## 4. ellenőrzés: Ellenőrizze a javítás után

A(z) **A feszültség az indítás óta csökkent** sor a következő indításig megmarad. Indítsa újra, futtasson egy tipikus missziót a padon (a modem csatlakozva, a kamera sugároz), és ellenőrizze, hogy a sor **Stabil** marad-e.

## Még mindig látja a figyelmeztetéseket?

A naplóletöltés tartalmazza a kernel tápellátási és USB-eseményeit a `diagnostics.txt` fájlban. [Töltse le a naplókat](https://docs.uavmatrix.com/hu/troubleshooting/collect-logs/), és küldje el őket a **[support@uavmatrix.com](mailto:support@uavmatrix.com)** címre a tápellátási bekötésről készült fotóval együtt.

Kapcsolódó: [Hardverkövetelmények](https://docs.uavmatrix.com/hu/get-started/hardware-requirements/) · [Műszerfal](https://docs.uavmatrix.com/hu/uavcast-pro/dashboard/)

Source: https://docs.uavmatrix.com/hu/troubleshooting/undervoltage-and-throttling/
