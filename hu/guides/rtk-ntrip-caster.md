# RTK GPS 4G-n NTRIP-szerverrel

> RTCM3-korrekciók továbbítása NTRIP-szerverről LTE-n át a repülésvezérlőhöz az UAVcast-Pro segítségével, RTK Fixed pozícióhoz, helyszíni bázisállomás nélkül.

Az UAVcast-Pro a drón saját internetkapcsolatán keresztül RTCM3-korrekciókat tud lekérni egy NTRIP-szerverről, és továbbítja azokat a repülésvezérlőnek. Így RTK Float vagy RTK Fixed pozíciót kap anélkül, hogy bázisállomást vagy külön rádiót kellene vinnie. Bármely szabványos NTRIP v1 vagy v2 szerver működik.

```text
NTRIP-szerver ──RTCM3 TCP/TLS felett──► UAVcast-Pro ──MAVLink GPS_RTCM_DATA──► repülésvezérlő ──► RTK GPS
      ▲                                    │
      └──────── GGA pozíció (VRS) ────────┘
```

**Amire szüksége lesz:**

- Egy RTK-képes GPS a repülésvezérlőn, például u-blox F9P modul, Here3+ vagy Septentrio Mosaic. A szokásos M8N/M10 navigációs modulok nem tudnak RTK-t.
- UAVcast-Pro, a repülésvezérlő **Csatlakozva** állapotban és internet a drónon.
- Szerverfiók: egy nemzeti CORS-hálózat, egy kereskedelmi szolgáltatás (Trimble, Hexagon, Topcon …) vagy az ingyenes közösségi szerver, az rtk2go.com.

## 1. A szerver megadása

1. Nyissa meg a **Repülésvezérlő → NTRIP / RTK** menüt.
2. Adja meg a **Szerver gazdagépe** és a **Port** mezőt (általában `2101`).
3. Csak akkor kapcsolja be a **TLS használata (HTTPS)** beállítást, ha a szolgáltatója megköveteli. A kereskedelmi szervereknél gyakran, a nyilvánosaknál ritkán.
4. Adja meg a **Felhasználónév** és a **Jelszó** mezőt. Az rtk2go.com esetén a felhasználónév az e-mail-címe legyen, a jelszó mezőt pedig hagyja üresen.
5. Nyomja meg a **Kapcsolat tesztelése** gombot. Várja meg a **A szerver elfogadta a hitelesítő adatokat.** üzenetet.

## 2. Csatlakozási pont kiválasztása

1. Nyomja meg a **Csatlakozási pontok böngészése** gombot. Az UAVcast-Pro betölti a szerver listáját.
2. Válassza ki a repülési helyéhez legközelebbi csatlakozási pontot. A lista mutatja a **Formátum**, a **GNSS**, az **Ország**, a **Hely** mezőket, és azt, hogy szükséges-e pozíció (**NMEA**: **Kötelező**).
3. Nyomja meg a **Kijelölés** gombot. A név a **Csatlakozási pont** mezőbe kerül.

![Szerverkártya az NTRIP-kliens engedélyezésével, a szerver gazdagépével, a 2101-es porttal, a csatlakozási pont mezővel, a Csatlakozási pontok böngészése gombbal és a TLS használatával](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip-caster.webp)

*A szerverkártya. A Csatlakozási pontok böngészése gomb a Csatlakozási pont mező mellett nyitja meg a csatlakozási pontok listáját.*

## 3. A pozíció küldése (VRS és legközelebbi csatlakozási pontot használó szerverek)

A VRS- és a legközelebbi csatlakozási pontos szerverek a helyhez készítik a korrekciókat, ezért a pozíciót NMEA GGA mondatban kell küldeni.

1. Hagyja bekapcsolva a **GGA küldése felfelé** beállítást (ez az alapértelmezés), a **Küldési időköz (másodperc)** értéke 10 maradjon.
2. A **Pozíció forrása** beállítás maradjon **Élő pozíció a repülésvezérlőtől** értéken.
3. A kézi pozíció alatt adja meg a **Szélesség**, a **Hosszúság** és a **Magasság (m)** értékeket is. Az UAVcast-Pro ezeket használja, amíg a repülésvezérlő GPS-jelet nem kap.

Egyetlen rögzített bázis esetén a GGA nem árt, de ki is kapcsolhatja.

## 4. Az adatfolyam indítása

Kapcsolja be az **NTRIP-kliens engedélyezése** beállítást. Másodperceken belül az állapotpanelen ezeknek kell látszania:

1. **Állapot**: **Korrekciók továbbítása**, és az **A szerver válasza** mezőben például `ICY 200 OK` látszik.
2. A **Továbbított RTCM-üzenetek** száma nő, az **Utolsó RTCM-keret** pedig *éppen most* értéket mutat.
3. A **Legutóbbi üzenettípusok** a használt műholdrendszereknek megfelelően, például 1005, 1077, 1087, 1097.
4. Nyílt égbolt alatt az RTK-jelzés a **3D-s jel** állapotból **RTK Float**, majd **RTK rögzített** állapotba vált.

![NTRIP / RTK fül az állapotpanellel, amely Letiltva állapotot és nulla számlálókat mutat, valamint a GPS-minőség kártya, amely Nincs jel állapotot mutat](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Az állapotpanel és a GPS-minőség kártya, még a szerver beállítása előtt (Letiltva, nincs GPS-jel). Amint a korrekciók folynak, ezek a mezők a figyelendők.*

A **GPS-minőség** kártya a vevő által jelentett pontosságot és a mért **Pozíciós stabilitás (1σ)** értéket mutatja, amely nem a vevő saját becslésére támaszkodik. A műszerfal az **RTK-korrekciók** alatt mutatja az állapotot, a **GPS** alatt pedig a jel típusát.

## Előbeállítások

```text
Szerver gazdagépe   rtk2go.com
Port                2101
TLS                 ki
Felhasználónév      you@example.com
Jelszó              (üres)
Csatlakozási pont   a legközelebbi a Csatlakozási pontok böngészése listából
```

```text
Szerver gazdagépe   a szolgáltató gazdagépneve
Port                2101 (néha 2102 vagy 443)
TLS                 a szolgáltató szerint
Felhasználónév      szolgáltatói fiók
Jelszó              szolgáltatói jelszó
Csatlakozási pont   a szolgáltató VRS csatlakozási pontja
GGA küldése felfelé be, 10 s, élő pozíció a repülésvezérlőtől
```

## Jó tudni

- A korrekciók ugyanazon a MAVLink-kapcsolaton érkeznek, mint a telemetria, ezért a repülésvezérlő-kapcsolatnak működnie kell.
- Rövid internetkiesés után a korrekciók másodperceken belül folytatódnak. Ha a szerver elnémul, az UAVcast-Pro magától újracsatlakozik.
- A pontosság romlik, ha nő a távolság a bázisállomástól. Válassza a legközelebbi csatlakozási pontot, vagy használjon VRS-szolgáltatást.

## Hibaelhárítás

Ha a **Csatlakozás** állapotban ragad, `401` választ kap, nincs RTCM-adat vagy nincs RTK-jel: [Az RTK-korrekciók nem érkeznek](https://docs.uavmatrix.com/hu/troubleshooting/rtk-corrections-not-arriving/). Az ezen az oldalon lévő összes beállítást ebben írjuk le: [NTRIP / RTK](https://docs.uavmatrix.com/hu/uavcast-pro/flight-controller/ntrip-rtk/).

Source: https://docs.uavmatrix.com/hu/guides/rtk-ntrip-caster/
