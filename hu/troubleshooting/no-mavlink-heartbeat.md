# Nincs MAVLink-heartbeat a repülésvezérlőtől

> Az UAVcast-Pro Nincs heartbeat vagy Eszközre várakozás üzenetet mutat? Ellenőrizze az USB-kábelt, a TELEM-bekötést, a SERIAL-protokollt és a baud-rátát, majd használja az Automatikus észlelést.

A **Repülésvezérlő → Kapcsolat** oldalon **Nincs heartbeat**, **Eszközre várakozás**, **Baud-ráta észlelése** vagy **Keresés** látszik, a műszerfal **Repülésvezérlő** sora pedig nem vált zöldre. Az UAVcast-Pro egyelőre nem hallja a repülésvezérlőt.

Az oldalon élő **Kapcsolat-ellenőrzés** fut, amely másodpercenként tesztel minden lépést, és elmagyarázza az első talált problémát. Először ezt olvassa el: általában gyorsabb, mint ez az oldal.

![Kapcsolat-ellenőrzés kártya négy sorral: a repülésvezérlő csatlakoztatva, olvasható repülésvezérlő-adat, a repülésvezérlő válaszol, és küldés a földi állomásnak](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--connection-check.webp)

*A Kapcsolat-ellenőrzés működő kapcsolaton: mind a négy lépés sikeres. Ha a kapcsolat hibázik, az első hibás lépés meg van jelölve és el van magyarázva.*

| Amit lát | Valószínű ok | Kezdje itt |
| --- | --- | --- |
| Eszközre várakozás, vagy A repülésvezérlő csatlakoztatva: Nem észlelhető | Nincs adatkábel, vagy a kártya nincs táplálva | [1. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/no-mavlink-heartbeat/#check-1) |
| Jel van a vezetéken, de nincs olvasható adat | Rossz baud-ráta, felcserélt TX/RX, vagy a port nincs MAVLinkre állítva | [2. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/no-mavlink-heartbeat/#check-2) |
| Az olvasható adat magas sérült %-ot mutat | Laza vagy hosszú vezeték, hiányzó földelés, vagy elektromos zaj | [3. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/no-mavlink-heartbeat/#check-3) |
| A port másik program használatában jelenik meg | Valami más foglalja a soros portot | [4. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/no-mavlink-heartbeat/#check-4) |
| Az állapot Ki, vagy A kapcsolat leállt | A kapcsolat ki van kapcsolva | [5. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/no-mavlink-heartbeat/#check-5) |

## 1. ellenőrzés: Látja egyáltalán a rendszer a repülésvezérlőt?

**USB-n keresztül:**

1. Ellenőrizze, hogy a repülésvezérlő kapott-e áramot, és az USB-kábel a társszámítógéphez megy-e.
2. Próbáljon másik kábelt. Sok USB-kábel csak töltésre való, adatot nem visz. Ha a kártya világít, de az **A repülésvezérlő csatlakoztatva** mező **Nem észlelhető** értéket mutat, a kábel a leggyakoribb ok.
3. A **Kapcsolat típusa** alatt válassza az **USB** lehetőséget, és hagyja a **Port** beállítást **Automatikus** értéken. Az automatikus mód megtalálja a repülésvezérlőt, és követi, ha megváltozik az eszközszám.

**TELEM porton keresztül (UART / soros):**

1. A **Kapcsolat típusa** alatt válassza az **UART / soros** lehetőséget.
2. Ellenőrizze a bekötést: a repülésvezérlő **TX → RX**, **RX → TX** és **GND → GND** kapcsolatát a társszámítógépen.
3. Soha ne a TELEM portról táplálja a Raspberry Pi-t. Külön áramforrást használjon.

> **Raspberry Pi soros portja**
>
> A telepítő engedélyezi a Pi UART-portját, és eltávolítja a soros konzolt a `cmdline.txt` fájlból. Pi 3, 4 vagy Zero 2 W esetén a Bluetooth-t is letiltja, hogy a teljes UART szabad legyen. Ha az UAVcast-Pro telepítése után újratelepítette az operációs rendszert, futtassa újra a telepítőt.

## 2. ellenőrzés: A repülésvezérlő portbeállításainak egyeztetése

TELEM porton a repülésvezérlőnek MAVLinket kell beszélnie azzal a sebességgel, amelyen az UAVcast-Pro figyel. USB-kapcsolatnál nincs szükség baud-rátára.

1. Csatlakoztassa a repülésvezérlőt USB-n a Mission Planner vagy a QGroundControl programhoz.
2. Nyissa meg a teljes paraméterlistát, és keresse meg a bekötött soros portot: `SERIAL1` a TELEM1-hez, `SERIAL2` a TELEM2-höz.
3. Állítsa be a `SERIALx_PROTOCOL` értékét `2`-re (MAVLink2). Mentse a paramétereket, és indítsa újra a repülésvezérlőt.
4. Jegyezze fel a `SERIALx_BAUD` értékét. Az UAVcast-Pro-ban hagyja a **Baud-ráta** beállítást **Automatikus** értéken, vagy válassza ugyanezt az értéket.

**Automatikus** beállítás mellett az UAVcast-Pro a 57600, 115200, 921600, 1500000, 460800, 230400 és 500000 baudot próbálja ki, és megjegyzi azt a sebességet, amelyik működött. Keresés közben az állapot a *Trying … baud (n of 7)* üzenetet mutatja.

> **Hagyja, hogy az UAVcast-Pro keressen**
>
> Nyomja meg az **Automatikus észlelés** gombot. Ilyenkor szünetelteti a kapcsolatot, minden portot és baud-rátát hallgat, majd elmenti, amit talál. Ez akár egy percig is tarthat. Ha a **Nem található repülésvezérlő** üzenet jelenik meg, nyissa meg a **Megjelenítés, mi lett kipróbálva** részt, és nézze meg, melyik portot és sebességet próbálta ki.

## 3. ellenőrzés: Sérült adatok

Ha az **Olvasható repülésvezérlő-adat** mezőben *sérült* százalék látszik, bájtok érkeznek, de sérültek. Ez általában laza vagy hosszú vezetéket, hiányzó földelést vagy a motorok és a tápvezetékek zaját jelenti.

- Illessze újra a csatlakozókat, és rövidítse le a kábelt.
- Vezesse a jelvezetékeket távol az ESC-kről és az akkumulátor-vezetékektől.
- Próbálkozzon alacsonyabb `SERIALx_BAUD` értékkel, például 57600 vagy 115200 értékkel.

## 4. ellenőrzés: A port foglalt

A **Port** listában jelölve vannak azok a portok, amelyeket másik program foglal le (*in use by …*). Állítsa le azt a programot, például a MAVProxy-t vagy egy második routert, amelyet kézzel indított el, vagy válasszon másik portot.

## 5. ellenőrzés: Be van kapcsolva a kapcsolat?

Az oldal tetején a **Kapcsolat engedélyezve** beállításnak be kell lennie kapcsolva. Ha az állapot **A kapcsolat leállt**, nyomja meg a **Csatlakozás** gombot. A beállítások azonnal érvénybe lépnek, újraindítás nélkül.

## Még mindig nincs heartbeat?

[Töltse le a naplókat](https://docs.uavmatrix.com/hu/troubleshooting/collect-logs/) úgy, hogy a **Mavlink-kezelő** legyen kiválasztva. A mellékelt `diagnostics.txt` felsorolja a soros eszközöket, azt, hogy melyik program használja őket, és a kernel USB- és tápellátási eseményeit, ami a kapcsolati problémák kivizsgálásához a támogatásnak kell.

Ha a repülésvezérlő már **Csatlakozva** állapotot mutat, de a földi állomás még mindig vár, lépjen tovább ide: [Nincs telemetria a földi állomáson](https://docs.uavmatrix.com/hu/troubleshooting/no-telemetry-in-gcs/).

Kapcsolódó: [Repülésvezérlő-kapcsolat](https://docs.uavmatrix.com/hu/uavcast-pro/flight-controller/) · [Hardverkövetelmények](https://docs.uavmatrix.com/hu/get-started/hardware-requirements/)

Source: https://docs.uavmatrix.com/hu/troubleshooting/no-mavlink-heartbeat/
