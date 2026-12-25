# NTRIP / RTK-korrekciók

> RTCM3-korrekciók streamelése NTRIP-szerverről 4G/LTE-n keresztül a repülésvezérlőnek RTK Fixed pozicionáláshoz. Szerver, csatlakozási pont, VRS és GGA-beállítások.

Az UAVcast-Pro beépített NTRIP-klienssel rendelkezik. NTRIP v1 vagy v2 szerverhez csatlakozik a drón internetkapcsolatán keresztül, RTCM3-korrekciókat fogad, és MAVLink `GPS_RTCM_DATA` üzenetként továbbítja a repülésvezérlőnek, ugyanúgy, ahogy a Mission Planner „GPS injektálása” funkciója, de magától a drónról. Nincs szükség földi állomásra vagy helyszíni bázisállomásra. Nyissa meg a **Repülésvezérlő → NTRIP / RTK** menüpontot.

## Előkészületek

- RTK-képes GPS a repülésvezérlőn: többfrekvenciás, fázismérő vevő, például u-blox F9P, Holybro H-RTK, CUAV C-RTK, Here3+ vagy Septentrio Mosaic. A szokásos M8/M10 GPS figyelmen kívül hagyja a korrekciókat.
- Fiók egy NTRIP-szerverhez: nemzeti CORS-hálózat, kereskedelmi szolgáltatás (Trimble, Hexagon, Topcon és mások), vagy az [RTK2go](http://rtk2go.com/). Kell hozzá a gépnév, a port, a csatlakozási pont, és általában a felhasználónév és a jelszó.
- Internetkapcsolat a drónon, és csatlakoztatott repülésvezérlő.

## Az NTRIP-kliens beállítása

1. Nyissa meg a **Repülésvezérlő → NTRIP / RTK** oldalt.
2. A **Szerver** alatt adja meg a **Szerver gazdagépe** mezőt (például `ntrip.example.com`), és a **Port** mezőt (a legtöbb szervernél `2101`).
3. A **Hitelesítés** alatt adja meg a **Felhasználónév** és a **Jelszó** mezőt. A **Kapcsolat tesztelése** gombbal ellenőrizze őket: *A szerver elfogadta a hitelesítő adatokat.*
4. Kattintson a **Csatlakozási pontok böngészése** gombra, válassza ki a listából a legközelebbit, majd kattintson a **Kijelölés** gombra. Vagy írja be a **Csatlakozási pont** mezőbe.
5. Ha a csatlakozási pont VRS vagy „legközelebbi bázis” adatfolyam (az **NMEA** oszlopban **Kötelező** áll), tartsa bekapcsolva a **GGA küldése felfelé** opciót.
6. Kapcsolja be az **NTRIP-kliens engedélyezése** opciót.

Az **Állapot** kártya **Korrekciók továbbítása** állapotra vált, és megmutatja az **Összesen fogadva**, az **Átviteli sebesség**, az **Utolsó RTCM-keret** és a **Legutóbbi üzenettípusok** értékeket. Tiszta égbolt mellett a repülésvezérlő **RTK-jele** a **3D-s jel** állapotból **RTK Float**, majd **RTK rögzített** állapotra vált, általában egy-két percen belül.

![NTRIP / RTK fül: az állapotpanel Letiltva állapottal és nulla számlálókkal, valamint a GPS-minőség kártya](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Repülésvezérlő → NTRIP / RTK, mielőtt a szerver be lenne állítva: állapot Letiltva, a számlálók nullán, nincs GPS-jel.*

## Beállítások leírása

| Beállítás | Alapérték | Értékek | Megjegyzés |
| --- | --- | --- | --- |
| **NTRIP-kliens engedélyezése** | Ki | Be, ki |  |
| **Szerver gazdagépe** | üres | gépnév vagy IP-cím | Kötelező. |
| **Port** | `2101` | 1–65535 | Néhány TLS-szerver a 2102-es vagy a 443-as portot használja. |
| **Csatlakozási pont** | üres | a szerver csatlakozási pontjának neve | Kötelező. A szerver forrástáblázatának olvasásához használja a **Csatlakozási pontok böngészése** gombot. |
| **TLS használata (HTTPS)** | Ki | Be, ki | TLS-t igénylő szerverekhez. A legtöbb nyilvános szerver sima TCP-t használ. |
| **Felhasználónév** / **Jelszó** | üres |  | Nyilvános szervereknél hagyja üresen. Az RTK2go valódi e-mail-címet vár felhasználónévnek, jelszó nélkül. |
| **GGA küldése felfelé** | Be | Be, ki | A pozícióját NMEA `$GPGGA` üzenetként küldi el, hogy a VRS- és a legközelebbi csatlakozási pontot használó szerverek a helyére készíthessenek korrekciót. |
| **Küldési időköz (másodperc)** | `10` | másodperc | A GGA küldésének gyakorisága. |
| **Pozíció forrása** | **Élő pozíció a repülésvezérlőtől** | **Élő pozíció a repülésvezérlőtől**, **Rögzített kézi pozíció** |  |
| **Szélesség** / **Hosszúság** / **Magasság (m)** | `0` |  | Kézi pozíció. Akkor is ezt használja, amíg a repülésvezérlőnek nincs GPS-jele. |

## A GPS-minőség kártya olvasása

A **GPS-minőség** kártya a repülésvezérlő élő jelét mutatja, plusz egy mérést, amely nem a vevő saját becslésére támaszkodik:

- **Jel típusa** és **Műholdak**.
- **Vízszintes pontosság** és **Függőleges pontosság**: a vevő saját becslése.
- **Pozíciós stabilitás (1σ)**: mennyit mozog a pozíció, miközben a drón áll, egy rövid időablakon mérve. Repülés közben **Mozog** jelenik meg.
- **Utolsó korrekció**: az utolsó RTCM-keret továbbítása óta eltelt idő. Ha ez folyamatosan nő, a korrekciók leálltak.

Ha a **Nincs RTK-állapot a vevőtől** felirat jelenik meg, a repülésvezérlő még soha nem jelentett RTK-állapotot. Ez általában azt jelenti, hogy a GPS nem RTK-képes. A korrekciókat ettől függetlenül továbbítja.

## Mobilhálózaton keresztül

A korrekciók kicsik (jellemzően 1–5 kbit/s), ezért könnyen beférnek a telemetria és a videó mellé. Rövid internetkiesés után a kliens másodpercek alatt újracsatlakozik. A szerver csendes kapcsolatát 15 másodpercen belül érzékeli, és újranyitja.

A [Műszerfal](https://docs.uavmatrix.com/hu/uavcast-pro/dashboard/) mutatja a kliens állapotát az **RTK-korrekciók** sorban.

## Hibaelhárítás

| Tünet | Ellenőrizze |
| --- | --- |
| Az állapot **Hiba**, a **Szerver válasza** `401`-et mutat | Hibás felhasználónév vagy jelszó, vagy a fiók nem használhatja ezt a csatlakozási pontot. |
| **Csatlakozva**, de nincsenek RTCM-keretek | A csatlakozási pont GGA-t igényel. Kapcsolja be a **GGA küldése felfelé** opciót, és győződjön meg róla, hogy a repülésvezérlőnek van 3D-s jele, vagy adjon meg kézi pozíciót. |
| RTCM érkezik, de a jel **3D-s jel** marad | A GPS nem RTK-képes, vagy a csatlakozási pont GNSS-rendszerei nem egyeznek a vevőjével. Nézze meg a **GNSS** oszlopot a forrástáblázatban. |
| **RTK Float**, soha nem **RTK rögzített** | A bázis túl messze van (törekedjen 20–30 km-en belülre), rossz az égbolt-kilátás, vagy többutas terjedés. Próbáljon közelebbi csatlakozási pontot. |

Az oldal alján lévő **NTRIP-szolgáltatás naplója** mutat minden csatlakozást, újracsatlakozást és a szerver válaszát.

További ellenőrzések: [Az RTK-korrekciók nem érkeznek](https://docs.uavmatrix.com/hu/troubleshooting/rtk-corrections-not-arriving/).

Source: https://docs.uavmatrix.com/hu/uavcast-pro/flight-controller/ntrip-rtk/
