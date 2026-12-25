# Hálózat és VPN

> Engedélyezze a szervezete privát WireGuard VPN-jét a Fleet Managerben, csatlakoztassa a drónokat és a földi állomás laptopjait, és kezelje az eszközlistát.

Minden szervezetnek lehet saját privát VPN-je: a drónok és a földi állomások közötti WireGuard-hálózat, amelyet a Fleet Manager üzemeltet. Ezen minden eszköz fix `100.x.y.z` címet kap, és egymást közvetlenül elérhetik, akár 4G-n, Wi-Fi-n vagy műholdas kapcsolaton vannak, porttovábbítás és nyilvános IP-címek nélkül.

A Fleet Manager ezt a hálózatot használja az [adatfolyam-hozzárendelések](https://docs.uavmatrix.com/hu/fleet-manager/network/stream-bindings/) irányítására: a videó és a MAVLink a drónról azokhoz a laptopokhoz jut el, ahol a pilóták a QGroundControl vagy a Mission Planner szoftvert futtatják.

Mindez a **Hálózat** oldalon található (oldalsáv: **Flottakezelés → Hálózat**).

## Mikor van szükség VPN-re?

A VPN **nem kötelező**: a Fleet Manager VPN nélkül is megjeleníti, térképen mutatja és vezérli a drónokat a drón saját titkosított kapcsolatán keresztül. Akkor kapcsolja be, ha azt szeretné, hogy az adatfolyamok eljussanak a földi állomásokhoz.

| Ajánlott a VPN | VPN nem szükséges |
| --- | --- |
| A drón és a földi állomás különböző hálózatokon van (4G, távoli helyszínek) | A drón és a földi állomás ugyanazon a helyi Wi-Fi-n van |
| Közvetlen videó- és telemetriai adatfolyamot szeretne | Közvetlen USB- vagy soros telemetriakapcsolatot használ |
| Helyszínek között titkosított kapcsolatokra van szüksége | Ellenőrzött környezetben tesztel |
| Több helyszínen üzemeltet |  |

## VPN engedélyezése

Csak tulajdonosok és adminok.

1. Nyissa meg a **Hálózat** oldalt. Ha a VPN ki van kapcsolva, az oldal a **VPN-hálózat engedélyezése** gombot mutatja a vele járó előnyökkel együtt: biztonságos WireGuard-alapú kapcsolatok, alacsony késleltetésű videó- és telemetriai adatfolyam, és működés bármilyen hálózaton.
2. Válassza a **VPN-hálózat engedélyezése** gombot.

![Hálózat oldal a VPN-hálózat engedélyezése kártyával egy VPN nélküli szervezetnél](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--enable.webp)

*Hálózat oldal a VPN engedélyezése előtt, a három előnnyel és a VPN-hálózat engedélyezése gombbal.*

Ha a VPN be van kapcsolva, az oldalon négy számláló látható (**Összes eszköz**, **Online**, **UAV-k**, **Földi állomások**), valamint három fül: **Eszközök**, **Adatfolyam-hozzárendelések** és **Beállítások**.

![Hálózat oldal Eszközök fülével, állapotszámlálókkal és a csatlakoztatott eszközök táblázatával](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network.webp)

*Hálózat → Eszközök egy nagy üzemeltetőnél: Összes eszköz 51, Online 39, UAV-k 44, Földi állomások 7, és a Csatlakoztatott eszközök táblázata.*

## Drónok csatlakoztatása a VPN-re

A drónoknak soha nincs szükségük kézi parancsra. Két mód van:

- **Párosításkor.** Ha a VPN a párosítás előtt be van kapcsolva, a varázsló **VPN-kapcsolat** lépése csatlakoztatja a drónt. Lásd: [Első drón hozzáadása](https://docs.uavmatrix.com/hu/fleet-manager/pair-uav/).
- **Küldés a drónra.** A VPN bekapcsolása előtt párosított drónokhoz az **Eszközök** fülön lévő **Küldés a drónra** kártya listázza azokat a drónokat, amelyek nincsenek a hálózatán. Válassza a **Csatlakozás** gombot a drón mellett, hogy elküldje neki a VPN-beállításokat. A drónnak online állapotban kell lennie.

Ha egy drón már másik Tailscale-hálózaton van, **Meglévő VPN** jelvénye lesz. A **Csatlakozás** ekkor megerősítést kér (**Meglévő VPN-kapcsolat észlelve**), a **Csere és csatlakozás** pedig átteszi a szervezete hálózatára.

A drón a **Csatlakoztatott eszközök** között az **UAV** típussal és a VPN-címével jelenik meg, az UAV oldalán pedig megjelenik a **Megnyitás VPN-en át** gomb.

## Földi állomások csatlakoztatása a VPN-re

A földi állomások egyetlen Tailscale-paranccsal csatlakoznak, az **Eszköz csatlakoztatása** lehetőségből. Kövesse a [Földi állomás csatlakoztatása](https://docs.uavmatrix.com/hu/fleet-manager/connect-gcs/) leírását.

## Csatlakoztatott eszközök

A táblázat a hálózaton lévő összes eszközt listázza:

| Oszlop | Mutatja |
| --- | --- |
| **Állapot** | A VPN-en online vagy offline |
| **Eszköz** | A név és a gépnév |
| **Típus** | **UAV**, **GCS** vagy **Ismeretlen**. Az ismeretlen eszközökön **Beállítás** gomb van. |
| **IP-cím** | Az eszköz VPN-címe (`100.x.y.z`) |
| **Utolsó bejelentkezés** | Mikor látták utoljára az eszközt a hálózaton |

A lista frissítéséhez a VPN-szerverről válassza a **Szinkronizálás** gombot. Minden sor műveletmenüjében a következők érhetők el:

- **Átnevezés**: olvasható név, például „Terepi laptop – Észak csapat”.
- **Típus módosítása**: váltás az **UAV**, a **GCS** és az **Ismeretlen** típus között. UAV esetén válassza ki, melyik párosított drónról van szó.
- **Eszköz eltávolítása**: kiveszi az eszközt a hálózatról. Drón esetén a Fleet Manager utasítja, hogy hagyja el a VPN-t, és az adatfolyam-hozzárendelései törlődnek.

### Ismeretlen eszköz beállítása

Az új földi állomások **Ismeretlen** állapottal jelennek meg, a sáv pedig megszámolja a beállítást igénylő eszközöket. Válassza a **Beállítás** gombot, és válaszoljon a **Milyen típusú ez az eszköz?** kérdésre.

- **Földi irányítóállomás (GCS):** QGroundControl, Mission Planner vagy hasonló szoftvert futtató számítógép. Videót és telemetriát fog **fogadni**, és elérhetővé válik az adatfolyam-hozzárendelésekhez.
- **Drón / UAV:** UAVcast-Pro szoftvert futtató drón. Válassza ki, melyik párosított drón ez, hogy kezelhesse az adatfolyamát.

Válassza a **Folytatás**, majd a **Beállítás befejezése** gombot.

## Beállítások fül

A **Veszélyzóna → Hálózat törlése** véglegesen törli a VPN-hálózatot, az összes csatlakoztatott eszközt, az összes hitelesítési kulcsot és az összes adatfolyam-hozzárendelést. Az eszközök kiesnek a hálózatból, és minden földi állomást és drónt újra kellene csatlakoztatni.

A hálózat törlése a szervezetnél a VPN-t is kikapcsolja, az online UAV-k pedig utasítást kapnak a VPN elhagyására. A Hálózat oldalon ezután újra megjelenik a **VPN-hálózat engedélyezése** gomb, amely új, üres hálózatot hoz létre. A VPN kikapcsolására nincs külön kapcsoló: erre a **Hálózat törlése** szolgál.

## Hálózati követelmények

| Eszköz | Kimenő kapcsolat igénye |
| --- | --- |
| Drón (Fleet Manager-kapcsolat) | HTTPS (TCP 443) a `fleet-manager.uavmatrix.com` címre, TCP 8883 TLS-sel védett MQTT-hez |
| Drón és földi állomás (VPN) | HTTPS (TCP 443) a `vpn-connect.uavmatrix.com` címre, továbbá UDP a WireGuardhoz. Alapértelmezés szerint a Tailscale a UDP 41641 portot használja. |

A legtöbb mobil- és irodai hálózat engedi ezt. Ha az eszközök csatlakoznak a VPN-re, de nem érik el egymást, lásd: [A VPN csatlakozott, de a drón nem érhető el](https://docs.uavmatrix.com/hu/troubleshooting/vpn-cant-reach-drone/).

Ha két eszköz nem éri el egymást közvetlenül UDP-n, a forgalmukat a Tailscale nyilvános DERP-átjátszó szerverei közvetítik HTTPS-en (TCP 443). A forgalom végig titkosított marad, de az átjátszás késleltetést okoz, ezért ahol lehet, engedélyezze a kimenő UDP-forgalmat.

Source: https://docs.uavmatrix.com/hu/fleet-manager/network/
