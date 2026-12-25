# Nem érkeznek az RTK-korrekciók

> Az NTRIP Csatlakozás folyamatban állapotban ragad, nincs továbbított RTCM, vagy nincs RTK rögzített? Ellenőrizze a szerver gazdagépét, a portot, a csatlakozási pontot, a hitelesítő adatokat, a GGA-küldést és a GPS-vevőt.

A **Repülésvezérlő → NTRIP / RTK** részben az állapot nem éri el a **Korrekciók továbbítása** értéket, a **Továbbított RTCM-üzenetek** nulla marad, vagy a korrekciók megérkeznek, de a repülésvezérlő sosem lép túl a **3D-s jel** vagy az **RTK float** állapoton.

A lánc négy szakaszból áll: internet → NTRIP-szerver → UAVcast-Pro → repülésvezérlő → GPS-vevő. Keresse meg az első szakaszt, amelyik elromlik.

![NTRIP / RTK fül a státuszpanellel, a számlálókkal és a szerver válaszsorával, valamint a GPS-minőség kártyával](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Repülésvezérlő → NTRIP / RTK egy olyan egységen, ahol nincs szerver beállítva: az állapot Disabled, a számlálók nullán, a szerver válasza üres. Egészséges állapot: Korrekciók továbbítása, 200-as szerverválasz és növekvő számlálók.*

| Amit lát | Valószínű ok | Kezdje itt |
| --- | --- | --- |
| Állapot: Csatlakozás folyamatban vagy Hiba, nincs válasz a szervertől | Rossz gazdagép vagy port, TLS-eltérés, vagy nincs internet | [1. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/rtk-corrections-not-arriving/#check-1) |
| A szerver válasza: 401 Unauthorized | Rossz felhasználónév, jelszó vagy csatlakozási pont | [2. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| A naplóban: caster returned sourcetable | A csatlakozási pont neve hibás | [2. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Csatlakozva, de nincs RTCM-adat, néhány másodpercenként újracsatlakozik | A szervernek előbb GGA-pozíció kell | [3. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/rtk-corrections-not-arriving/#check-3) |
| RTCM továbbítva, a megoldás 3D-s jelen marad | A repülésvezérlő kapcsolata megszakadt, vagy a vevő nem RTK-képes | [4. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/rtk-corrections-not-arriving/#check-4) |
| RTK float, sosem lesz RTK rögzített | Égboltláthatóság, távolság a bázistól, vagy az idő | [5. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/rtk-corrections-not-arriving/#check-5) |

## 1. ellenőrzés: Csatlakozzon a szerverhez

1. Ellenőrizze a **Szerver gazdagépe** és a **Port** mezőt. A legtöbb nyilvános szerver a `2101`-es porton, sima TCP-n érhető el.
2. A **TLS használata (HTTPS)** beállításnak egyeznie kell a szerverrel. A kereskedelmi szerverek (Trimble, Hexagon, Topcon és mások) gyakran TLS-t igényelnek, általában továbbra is a 2101-es porton, néha a 2102-es vagy a 443-as porton. A nyilvános szerverek általában nem használnak TLS-t.
3. Győződjön meg róla, hogy a drónnak van internete: a **Műszerfal → Mobilhálózat** sornak csatlakozva kell lennie. Ha nem, lásd: [Van modem, de nincs internet](https://docs.uavmatrix.com/hu/troubleshooting/modem-no-internet/).
4. Egyes mobilcsomagok blokkolják a szokatlan kimenő portokat. Ha a szerver a 443-as portot kínálja, próbálja azt.

## 2. ellenőrzés: Hitelesítő adatok és csatlakozási pont

1. Nyomja meg a **Kapcsolat tesztelése** gombot. Az **A szerver elfogadta a hitelesítő adatokat.** üzenet azt jelenti, hogy a felhasználónév és a jelszó helyes.
2. Az rtk2go.com szervernél valódi e-mail-címet használjon a **Felhasználónév** mezőben, a **Jelszó** mezőt pedig hagyja üresen.
3. Nyomja meg a **Csatlakozási pontok böngészése** gombot, és a listából válasszon csatlakozási pontot a név kézi beírása helyett. Válasszon olyat, amely a repülés helyszínéhez közel van.

Ha a szerver adatok helyett a forrástáblázatát küldi vissza, az NTRIP-naplóban ez áll: *caster returned sourcetable — check mountpoint*. A csatlakozási pont neve hibás, vagy már nem létezik.

## 3. ellenőrzés: A GGA küldése felfelé

A VRS-szerverek és a legközelebbi csatlakozási pontot használó szerverek csak azután küldenek korrekciót, hogy tudják, hol van a vevő. A csatlakozási pontok böngészőjében az **NMEA** oszlop **Kötelező** értéket mutat ezekhez a pontokhoz.

1. Ellenőrizze, hogy a **GGA küldése felfelé** be van-e kapcsolva (alapértelmezés szerint be van). A **Küldési időköz (másodperc)** alapértelmezése 10.
2. **Pozíció forrása**: repülés közben a **Élő pozíció a repülésvezérlőtől** a helyes beállítás. Amíg a repülésvezérlő nem jelez GPS-jelet, az UAVcast-Pro a **Rögzített kézi pozíciót** használja, ezért padon végzett teszteléshez adjon meg a közelben lévő szélességi és hosszúsági koordinátát.
3. Figyelje, hogy az **Utoljára küldött GGA** frissül-e.

Ha a szerver elhallgat, az UAVcast-Pro magától újracsatlakozik, a naplóban pedig ez áll: *no data from caster for …s — reconnecting*. Rövid internetkiesés után a korrekciók másodperceken belül folytatódnak.

## 4. ellenőrzés: Az UAVcast-Pro-tól a vevőig

A korrekciók a repülésvezérlő-kapcsolaton keresztül jutnak el a GPS-ig, MAVLink `GPS_RTCM_DATA` üzenetként.

1. A repülésvezérlőnek **Csatlakozva** állapotban kell lennie a **Repülésvezérlő → Kapcsolat** oldalon. Ha nincs, lásd: [Nincs MAVLink-heartbeat a repülésvezérlőtől](https://docs.uavmatrix.com/hu/troubleshooting/no-mavlink-heartbeat/).
2. Nézze meg a **GPS-minőség** kártyát. A **Nincs RTK-állapot a vevőtől** azt jelenti, hogy a repülésvezérlő még soha nem jelzett RTK-állapotot. A csatlakoztatott GPS valószínűleg nem RTK-képes: az RTK-hoz vivőfázisú RTK-vevő kell, például u-blox F9P, Here3+ vagy Septentrio Mosaic. Egy szokásos M8N vagy M10 navigációs modul nem tud RTK-t.
3. A **Legutóbbi üzenettípusok** között szerepelniük kell a vevő által használt műholdrendszereknek (például 1077 GPS, 1087 GLONASS, 1097 Galileo, 1127 BeiDou), és egy bázispozíció-üzenetnek (1005 vagy 1006).

## 5. ellenőrzés: Float, de sosem Fixed

- Biztosítson nyílt égboltot az antennának. A fák, az épületek és a drón saját elektronikája többutas terjedést és zajt okoz.
- Várjon. A hidegindítás jó körülmények között is akár egy-két percig tarthat.
- Válasszon közelebbi bázist. A pontosság és a fix esélye a bázisállomástól mért távolsággal csökken.
- A **GPS-minőség** részben az **Utolsó korrekció** értéke maradjon néhány másodperc körül. Ha nő, a korrekciók elvesznek a kapcsolaton.

## Még mindig nem működik?

[Töltse le a naplókat](https://docs.uavmatrix.com/hu/troubleshooting/collect-logs/) úgy, hogy az **NTRIP-kliens** legyen kiválasztva, és küldje el őket a **[support@uavmatrix.com](mailto:support@uavmatrix.com)** címre a szolgáltatóval és a GPS-modell típusával együtt. A teljes beállítás itt található: [RTK beállítása NTRIP-szerverrel](https://docs.uavmatrix.com/hu/guides/rtk-ntrip-caster/).

Kapcsolódó: [NTRIP / RTK-beállítások](https://docs.uavmatrix.com/hu/uavcast-pro/flight-controller/ntrip-rtk/)

Source: https://docs.uavmatrix.com/hu/troubleshooting/rtk-corrections-not-arriving/
