# A VPN csatlakozik, de nem éri el a drónt

> A Fleet Manager VPN, a Tailscale vagy a ZeroTier csatlakozva mutatja, de a drón nem pingelhető? Ellenőrizze a jóváhagyást, a hálózatot vagy a tailnetet, az internetet és a GCS IP-címét.

A drón és a laptop is azt jelzi, hogy a VPN-en van, de a drón VPN-címére küldött `ping` időtúllépéssel jár, a webes felület nem nyílik meg a VPN-en keresztül, vagy a telemetria és a videó nem érkezik meg.

| Amit lát | Valószínű ok | Kezdje itt |
| --- | --- | --- |
| A ZeroTier-hálózat HOZZÁFÉRÉS MEGTAGADVA állapotot mutat, vagy nincs IP-címe | A drón nincs jóváhagyva a hálózaton | [1. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/vpn-cant-reach-drone/#check-1) |
| A drón rendben van, a laptop nem kap címet, vagy rosszat kap | A laptop másik hálózathoz vagy tailnethez csatlakozott | [2. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/vpn-cant-reach-drone/#check-2) |
| A Tailscale hetekig működött, aztán leállt | Lejárt az eszközkulcs | [3. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/vpn-cant-reach-drone/#check-3) |
| A drón VPN-je terepen soha nem csatlakozik | A drónnak nincs internete a modemen keresztül | [4. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/vpn-cant-reach-drone/#check-4) |
| A ping működik, de nincs telemetria vagy videó | A földi állomás célja rossz IP-címet használ | [5. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/vpn-cant-reach-drone/#check-5) |

## 1. ellenőrzés: Jóváhagyás a hálózaton

**ZeroTier:**

1. Az UAVcast-Pro-ban nyissa meg a **Virtuális magánhálózat** oldalt. Ellenőrizze, hogy a **VPN engedélyezése** értéke **Igen**, a **Szolgáltatások** értéke **ZeroTier**, a **Hálózatazonosító** pedig megegyezik a ZeroTier-vezérlőben lévővel.
2. Nézze meg a hálózatát a **Csatlakoztatott hálózatok** alatt. Ha az állapotjelzőn **HOZZÁFÉRÉS MEGTAGADVA** áll, a drón csatlakozott, de nincs jóváhagyva.
3. A ZeroTier-vezérlőben nyissa meg a hálózatot, és hagyja jóvá a tagot a drón csomópont-azonosítójával.
4. Térjen vissza az UAVcast-Pro-ba, és várja meg, amíg a hálózat állapota `OK`, és megjelenik egy IP-cím. Ezt a címet használja a laptopról.

Privát ZeroTier-hálózaton minden csatlakozó eszközt (drón, laptop, tablet) egyszer jóvá kell hagyni a vezérlőben, mielőtt címet kap. (Az UAVnet-hálózatok szintén privátok; az UAVnet-et éppen kivezetik, ezért térjen át a Fleet Manager VPN-re.)

**Tailscale:** ha a drón bent van, a **Csatlakozva** állapot és egy **IPv4-cím** (100.x.y.z) jelenik meg. Ha a **Nincs kapcsolat** áll, használja a **Webes bejelentkezés → Bejelentkezési URL létrehozása** lehetőséget, vagy a **Hitelesítési kulcs** fület a Tailscale-adminisztrációs konzolból származó kulccsal.

## 2. ellenőrzés: A laptop ugyanarra a hálózatra kerüljön

Mindkét végpontnak ugyanazon a ZeroTier-hálózaton vagy ugyanazon a tailneten kell lennie.

- **ZeroTier**: a laptopon csatlakozzon ugyanahhoz a **Hálózatazonosítóhoz**, és a laptopot is hagyja jóvá a vezérlőben. Windowson a ZeroTier tálcaikonját nézze meg; Linuxon futtassa az `sudo zerotier-cli listnetworks` parancsot. Az állapotnak `OK`-nak kell lennie.
- **Tailscale**: a Tailscale-kliens egyszerre csak egy tailneten lehet. A laptopon futtassa a `tailscale status` parancsot. A drónnak szerepelnie kell a listában. Ha nem, a laptop másik fiókba vagy tailnetbe van bejelentkezve.
- **Fleet Manager VPN**: ha a drónt Fleet Managerrel és VPN-nel párosították, az a szervezet hálózatán van, nem a személyes Tailscale-hálózatán. Csatlakoztassa a laptopot a Fleet Manager **Hálózat** alatt megadott paranccsal (`tailscale up --login-server=… --authkey=…`), és **a laptopon futtassa, a drónon soha**. Lásd: [Földi állomás csatlakoztatása](https://docs.uavmatrix.com/hu/fleet-manager/connect-gcs/).

> **A párosítás lecserélheti a drón VPN-jét**
>
> Ha a drónt a Fleet Managerben úgy párosítja, hogy be van kapcsolva az **A meglévő VPN lecserélése a Fleet Manager hálózatára** beállítás, a drón kilép a jelenlegi Tailscale-hálózatából, és a szervezet hálózatához csatlakozik. A régi tailnetben lévő laptopok már nem érik el.

## 3. ellenőrzés: Lejárt Tailscale-kulcs

A Tailscale-eszközkulcsok lejárnak. Ha a drón kulcsa lejár, addig nincs a tailneten, amíg újra be nem jelentkezik. A **Lejár** mező a **Virtuális magánhálózat** oldalon mutatja a dátumot. A Tailscale-adminisztrációs konzolban kikapcsolhatja a drón kulcsának lejáratát, így nem esik ki egy projekt közepén.

## 4. ellenőrzés: A drónnak előbb internet kell

A VPN a drón saját internetkapcsolatán fut. Ha a modemnek nincs internete, a VPN nem csatlakozott állapotot mutat, vagy egyáltalán nem kap címet. Előbb javítsa meg a kapcsolatot: [Van modem, de nincs internet](https://docs.uavmatrix.com/hu/troubleshooting/modem-no-internet/).

## 5. ellenőrzés: Elérhető, de nincs adat

Ha a `ping <drone-vpn-ip>` működik:

- **Webes felület**: nyissa meg a `http://<drone-vpn-ip>/` címet. Az élő előnézethez a VPN-en keresztül a 8889-es portnak is elérhetőnek kell lennie.
- **Telemetria és videó**: ezek a drónról a **Földi állomások → Cél IP-címe vagy gépneve** mezőben megadott címre mennek. Ennek a laptop VPN-címének kell lennie, nem a drón címének, és nem a laptop Wi-Fi-címének. Ezután lásd: [Nincs telemetria a földi állomáson](https://docs.uavmatrix.com/hu/troubleshooting/no-telemetry-in-gcs/) vagy [Nincs videó a földi állomáson](https://docs.uavmatrix.com/hu/troubleshooting/no-video-in-gcs/).
- **Lassú, de működik**: a Tailscale a **relé** használatát jelzi. A relén keresztüli kapcsolat működik, de késleltetést ad. Egyes mobilhálózatok nem engedik a közvetlen kapcsolatot, így azon a szolgáltatón a relé lehet a legjobb elérhető megoldás.

## Még mindig nem érhető el?

[Töltse le a naplókat](https://docs.uavmatrix.com/hu/troubleshooting/collect-logs/) úgy, hogy a **VPN-kezelő** legyen kiválasztva, és küldje el a **[support@uavmatrix.com](mailto:support@uavmatrix.com)** címre a `zerotier-cli listnetworks` vagy a `tailscale status` kimenetével együtt, mind a drónról, mind a laptopról.

Kapcsolódó: [VPN-beállítások](https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/vpn/) · [Fleet Manager-hálózat](https://docs.uavmatrix.com/hu/fleet-manager/network/)

Source: https://docs.uavmatrix.com/hu/troubleshooting/vpn-cant-reach-drone/
