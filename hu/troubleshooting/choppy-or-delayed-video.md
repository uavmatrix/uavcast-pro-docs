# Akadozó, késleltetett vagy szürke videó 4G-n

> Az UAVcast-Pro akadozó, szürke foltokkal teli vagy lemaradó videójának javítása LTE-n vagy VPN-en: a bitráta, a felbontás, az FPS és az adatfolyam-helyreállítás hozzáigazítása a kapcsolathoz.

A kép megérkezik, de akad, megfagy, szürke blokkok csúsznak át a képernyőn, vagy másodpercekkel lemarad. Szinte mindig az történik, hogy az adatfolyam több adatot kér, mint amennyit a kapcsolat el tud vinni, vagy hogy a kódoló túl ritkán küld kulcskockát ahhoz, hogy az elveszett csomagok után helyreálljon a kép.

| Amit lát | Valószínű ok | Kezdje itt |
| --- | --- | --- |
| Szürke vagy zöld foltok, amelyek egy-két másodperc múlva eltűnnek | Elveszett csomagok, és túl kevés kulcskocka a helyreállításhoz | [2. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/choppy-or-delayed-video/#check-2) |
| Wi-Fi-n sima, LTE-n akad vagy megfagy | A bitráta meghaladja, amit a mobilhálózati felmenő kapcsolat elbír | [1. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/choppy-or-delayed-video/#check-1) |
| Helyi hálózaton is akad | A drón processzora a határán van, vagy a GCS nem tud elég gyorsan dekódolni | [3. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/choppy-or-delayed-video/#check-3) |
| A videó másodpercekkel lemarad a drónhoz képest | A böngészős előnézetet nézi, vagy a GCS pufferel | [4. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/choppy-or-delayed-video/#check-4) |

## 1. ellenőrzés: Csökkentse a bitrátát és a felbontást

A mobilhálózati felmenő kapcsolat sokkal lassabb, mint a letöltési sebessége, és változik, ahogy a drón cellát vált. Kezdjen alacsony értékekkel, és lépjen feljebb.

1. Nyissa meg a **Kamera → Kamerabeállítások** menüpontot.
2. Állítsa a **Felbontás** értékét 1280×720-ra vagy alacsonyabbra.
3. Állítsa a **Válasszon FPS-t** beállítást 15-re vagy 20-ra.
4. Húzza a **Bitráta:** csúszkát nagyjából 1000–1500 kbps-ra. A `0` az automatikus értéket jelenti.
5. A beállítások a változtatáskor mentődnek, és a kamera azonnal átveszi őket.
6. Repüljön vagy hajtson végig azon az útvonalon, amelyen fontos a videó. Ha rendben van, egyszerre csak egy értéket emeljen.

![Kamerabeállítások kártya: Felbontás, Válasszon FPS-t, Bitráta és Adatfolyam-helyreállítási sebesség](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--settings.webp)

*Kamera → Kamerabeállítások: a Felbontást, a Válasszon FPS-t, a Bitrátát és az Adatfolyam-helyreállítási sebességet kell a felmenő kapcsolathoz hangolni.*

> **Mennyit bír el a kapcsolat?**
>
> A **Műszerfal → Hálózati forgalom** interfészenként mutatja az aktuális adási (TX) sebességet. Ha a modem interfész a beállított bitrátától függetlenül ugyanott tetőzik, az a határ a felmenő kapcsolat sebessége.

## 2. ellenőrzés: Gyorsabb adatfolyam-helyreállítás beállítása

A szürke foltokat az elveszett csomagok okozzák. A dekóder csak a következő kulcskockánál tudja megjavítani a képet. Az **Adatfolyam-helyreállítási sebesség** határozza meg, milyen gyakran küldjön a rendszer kulcskockákat.

1. A **Kamera → Kamerabeállítások** oldalon keresse meg az **Adatfolyam-helyreállítási sebesség** beállítást.
2. Húzza a csúszkát az **Auto** állásától az **Ultra gyors** felé: kevesebb képkocka van a kulcskockák között, ezért a kép gyorsabban helyreáll, de több sávszélességet használ. A **Sávszélesség-takarékos** állás sávszélességet takarít meg, de lassabban áll helyre a kép. A csúszka alatti súgó (például *VPN/WiFi-barát*) azt mutatja, melyik állás mire való.
3. Mentse, és hasonlítsa össze az eredményt. Ha a kapcsolat nagyon lassú, kombinálja a gyorsabb helyreállítási sebességet alacsonyabb bitrátával (1. ellenőrzés).

Az **Auto** beállításnál az UAVcast-Pro másodpercenként egy kulcskockát küld (minden *FPS* képkockánként egyet, vagy 30 képkockánként, ha az FPS értéke automatikus).

## 3. ellenőrzés: Nézze meg a processzor terhelését

Az UAVcast-Pro szoftveresen kódolja a H.264-et. Raspberry Pi Zero 2 W-n, vagy ha két kamera egyszerre sugároz, a processzor kapacitása kifogyhat.

1. Nyissa meg a **Kamera → Kamerabeállítások** oldalt, és nézze meg a **Rendszerterhelés** kártyát.
2. Ha ez szerepel rajta: **A processzor a határához közel jár. Csökkentse a felbontást vagy a bitrátát.**, pontosan ezt tegye.
3. Ha a **Kettős adatfolyam** be van kapcsolva, csökkentse az egyik adatfolyam felbontását vagy bitrátáját, vagy kapcsolja ki a második adatfolyamot.
4. A **Műszerfalon** a **Tápellátás** sornál nézze meg, hogy megjelenik-e a **Lassítva (hő vagy tápellátás miatt)** állapot. A lassított processzor lassabban kódol. Lásd: [Alulfeszültség és CPU-lassítás](https://docs.uavmatrix.com/hu/troubleshooting/undervoltage-and-throttling/).

## 4. ellenőrzés: Tudja, melyik adatfolyamot nézi

A böngészőben látható **Élő előnézet** és a **Repülési térkép** videóablaka a beépített médiaszerveren keresztül megy, ami késleltetést okoz. Ezek beállításra valók, repülésre nem. A földi állomásnak küldött adatfolyam közvetlenül UDP-n megy, ezért sokkal kisebb a késleltetése.

Ha maga a földi állomás késik:

- A QGroundControl videóbeállításaiban ellenőrizze, hogy be van-e kapcsolva a low-latency mode.
- GStreamer-pipeline-ban használjon `sync=false` beállítást a videó sink elemen, ahogy a [tesztparancsban](https://docs.uavmatrix.com/hu/troubleshooting/no-video-in-gcs/#check-5) is szerepel.
- VPN-en keresztül győződjön meg róla, hogy a ZeroTier vagy a Tailscale közvetlenül éri el a drónt, és nem relén keresztül. A Tailscale a **Virtuális magánhálózat** oldalon, a **relé** alatt mutatja, ha relé van használatban.

## 5. ellenőrzés: Ellenőrizze a mobiljel erősségét

Nyissa meg a **Modem** oldalt, és nézze meg a **Jelminőség** és a **Technológia** értékét a **Modem adatai** alatt. A gyenge jel, vagy ha az LTE-ről 3G-re esik vissza a kapcsolat, elvágja a felmenő kapcsolatot. Helyezze távolabb a modemet a repülésvezérlőtől, az ESC-któl és a tápvezetékektől, vagy használjon külső antennás modemet.

## Még mindig akad?

[Töltse le a naplókat](https://docs.uavmatrix.com/hu/troubleshooting/collect-logs/) (**Kameraszerver**, az utolsó 30 perc), és küldje el a **[support@uavmatrix.com](mailto:support@uavmatrix.com)** címre a kamera típusát, a felbontást, az FPS-t, a bitrátát és azt, hogy milyen kapcsolaton repül.

Kapcsolódó: [Kamerabeállítások](https://docs.uavmatrix.com/hu/uavcast-pro/camera/) · [Mobilmodem](https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/cellular-modem/)

Source: https://docs.uavmatrix.com/hu/troubleshooting/choppy-or-delayed-video/
