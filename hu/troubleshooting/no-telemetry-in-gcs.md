# Nincs telemetria a QGroundControl vagy a Mission Planner programban

> A repülésvezérlő csatlakozva az UAVcast-Pro-ban, de a QGroundControl vagy a Mission Planner várakozik? Ellenőrizze a Telemetria engedélyezése beállítást, az IP-címet, az UDP 14550-et és a VPN-t.

Az UAVcast-Pro a repülésvezérlőt **Csatlakozva** állapotúnak mutatja, de a QGroundControl *Waiting for vehicle connection* üzenetet ír ki, a Mission Planner pedig *No heartbeat packets received* hibával időtúllépést jelez. A drón hallja a repülésvezérlőt; a telemetria egyszerűen nem jut el a földi állomáshoz.

Ha maga az UAVcast-Pro **Nincs heartbeat** állapotot mutat, előbb azt javítsa: [Nincs MAVLink-heartbeat a repülésvezérlőtől](https://docs.uavmatrix.com/hu/troubleshooting/no-mavlink-heartbeat/).

| Amit lát | Valószínű ok | Kezdje itt |
| --- | --- | --- |
| Műszerfal: Földi állomás: Nincs beállítva, vagy Nincs küldés | Nincs cél, vagy a Telemetria engedélyezése ki van kapcsolva | [1. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/no-telemetry-in-gcs/#check-1) |
| A műszerfal szerint küldés folyik, a GCS mégsem lát semmit | Rossz IP-cím, tűzfal, vagy a GCS más porton figyel | [2. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/no-telemetry-in-gcs/#check-2) |
| Wi-Fi-n működött, 4G-n semmi | A cél helyi IP-cím a VPN-cím helyett | [3. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/no-telemetry-in-gcs/#check-3) |
| TCP 5760-on korábban csatlakozott, frissítés után leállt | A TCP 5760 zárva lett a v6.5.0-ban | [4. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/no-telemetry-in-gcs/#check-4) |
| A telemetria látszik, de a parancsok és a módváltások nem történnek meg | A Csak olvasható be van kapcsolva ennél a célnál | [5. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/no-telemetry-in-gcs/#check-5) |

## 1. ellenőrzés: Küldi a rendszer a telemetriát?

1. Nyissa meg a **Műszerfalat**, és olvassa el a **Földi állomás** sort az állapotkártyán.

   - **Nincs beállítva**: nincs cél. Vegyen fel egyet a 2. lépésben.
   - **Nincs küldés**: van cél, de semmi nem megy ki.
   - **Küldés ide: … · n csomag/s**: a telemetria elhagyja a drónt. Folytassa a 2. ellenőrzéssel.

2. Nyissa meg a **Földi állomások** részt. Ha a lista üres, nyomja meg a **Cél hozzáadása** gombot.

3. A számítógépe kártyáján kapcsolja be a **Végpont engedélyezése** és a **Telemetria engedélyezése** beállítást. Új célnál alapból mind a videó, mind a telemetria ki van kapcsolva.

4. Írja be a számítógép IPv4-címét a **Cél IP-címe vagy gépneve** mezőbe, a **Telemetriaport** maradjon `14550`-en.

![Telemetria szakasz egy célnál: a Telemetria engedélyezése be van kapcsolva, a Csak olvasható ki van kapcsolva](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--telemetry-enabled.webp)

*Földi állomások: egy cél, amelynél a Telemetria engedélyezése be van kapcsolva.*

> **Az érvénytelen címek kimaradnak**
>
> Az UAVcast-Pro csak olyan IPv4-címeket fogad el, mint például a `192.168.1.10`. Ha gépnevet ad meg, ez az üzenet jelenik meg: *Enter a valid IPv4 address, for example 192.168.1.10.* A hiányzó vagy érvénytelen cím kimarad a telemetria-routerből, a Repülésvezérlő oldal **Kapcsolat-ellenőrzés** része pedig felsorolja azt.

## 2. ellenőrzés: A földi állomás figyeljen

Az UAVcast-Pro UDP-n keresztül küld MAVLinket a megadott címre és portra. A földi állomásnak ezen a porton kell figyelnie.

- A **QGroundControl** alapértelmezés szerint az UDP 14550-en figyel. Ha módosította a **Telemetriaport** értékét, vegyen fel egy UDP-s kommunikációs kapcsolatot ugyanezen a porton a QGroundControl **Application Settings → Comm Links** részében.
- **Mission Planner**: a jobb felső sarokban lévő csatlakozási legördülő listából válassza az **UDP** lehetőséget, nyomja meg a **Connect** gombot, és erősítse meg a `14550` portot.
- Egy portot egyszerre csak egy program figyelhet. Zárja be a MAVProxy-t, a második QGroundControl-t vagy más eszközt, amely foglalhatja a 14550-es portot.
- Engedélyezze a bejövő UDP 14550-es forgalmat a tűzfalon. A parancsok itt találhatók: [Nincs videó, 3. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/no-video-in-gcs/#check-3).

## 3. ellenőrzés: A VPN-cím használata 4G-n

4G-n a drón nem éri el a helyi címet, például a `192.168.1.20`-at. Írja be a számítógép VPN-címét (Fleet Manager VPN, Tailscale vagy ZeroTier) a **Cél IP-címe vagy gépneve** mezőbe.

A számítógépről pingelje a drón VPN-címét. Ha a ping nem sikerül, a VPN a probléma: lásd [A VPN csatlakozik, de nem éri el a drónt](https://docs.uavmatrix.com/hu/troubleshooting/vpn-cant-reach-drone/).

## 4. ellenőrzés: A TCP 5760 már nem működik

A v6.5.0-tól a telemetria-router nem fogad TCP-kapcsolatot az 5760-as porton, így csak a hozzáadott és bekapcsolt földi állomások kapnak adatot. Ha régen TCP 5760-on csatlakozott a Mission Plannerrel, vegye fel a számítógépét célként, és UDP-n keresztül csatlakozzon.

## 5. ellenőrzés: A parancsokat a rendszer figyelmen kívül hagyja

Ha a telemetria látszik, de az élesítés, a módváltások vagy a misszió feltöltése nem történik meg, ellenőrizze a **Csak olvasható** beállítást azon a célon. A Csak olvasható minden olyan műveletet letilt, amely megváltoztatná a járművet (parancsok, módváltások, paraméter- és misszióírások), így a földi állomás csak figyelni tud. Ez az UAVcast-Pro 6.5.3-tól érvényes; a korábbi verziókon a Csak olvasható nem tiltja a paraméterírást. Egyes földi állomások ebben a módban figyelmeztetéseket mutatnak, mert néhány kérésükre nincs válasz.

## Még mindig semmi?

[Töltse le a naplókat](https://docs.uavmatrix.com/hu/troubleshooting/collect-logs/) úgy, hogy a **Mavlink-kezelő** legyen kiválasztva, és küldje el a **[support@uavmatrix.com](mailto:support@uavmatrix.com)** címre. Írja meg, melyik földi állomást használja, és annak az IP-címét.

Kapcsolódó: [Földi állomások](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/) · [Portok és protokollok](https://docs.uavmatrix.com/hu/reference/ports-and-protocols/)

Source: https://docs.uavmatrix.com/hu/troubleshooting/no-telemetry-in-gcs/
