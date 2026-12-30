# Repülés látótávolságon túl 4G-n

> Drón repülése 4G/LTE-n az UAVcast-Pro, egy mobilmodem és a saját Tailscale- vagy ZeroTier-VPN segítségével, telemetriával és élő videóval QGroundControlban vagy Mission Plannerben.

Ez az útmutató a drónt a műhelyasztaltól a mobilhálózaton át történő repülésig viszi: telemetria és élő videó QGroundControlban vagy Mission Plannerben, ahol mindkét végén van mobilhálózati lefedettség. 4G-n a drónnak nincs olyan nyilvános címe, amelyet a laptop elérne, ezért a drón és a laptop ugyanahhoz a VPN-hez csatlakozik – a saját Tailscale-tailnetjéhez vagy ZeroTier-hálózatához –, és egyik oldalnak sincs szüksége nyilvános IP-címre vagy porttovábbításra.

A [Fleet Manager](https://docs.uavmatrix.com/hu/fleet-manager/) VPN nélkül is megjeleníti és vezérli a drónt; ez az útmutató akkor kell, ha emellett saját földi állomást is szeretne használni.

**Időigény:** körülbelül egy óra. **Amire szüksége lesz:**

- Társszámítógép (Raspberry Pi 4 vagy 5, vagy egy másik [támogatott kártya](https://docs.uavmatrix.com/hu/reference/supported-hardware/)), az UAVcast-Pro [telepítve](https://docs.uavmatrix.com/hu/get-started/installation/) és a [licenc aktiválva](https://docs.uavmatrix.com/hu/get-started/license-activation/).
- MAVLink-kompatibilis repülésvezérlő (ArduPilot vagy PX4), USB-adatkábel vagy TELEM-bekötés.
- USB-s 4G/LTE modem és adathozzáférésű SIM-kártya. Először telefonon tiltsa le a SIM-kártya PIN-kódját, így elkerülheti a bajt.
- Kamera, ha videót is szeretne továbbítani.
- Laptop QGroundControllal vagy Mission Plannerrel, valamint a [Tailscale-kliens](https://tailscale.com/download) vagy a ZeroTier.
- Saját Tailscale-tailnet vagy ZeroTier-hálózat, olyan fiókkal, amellyel eszközöket tud bejelentkeztetni.

> **Szabályok a látótávolságon kívüli (BVLOS) repüléshez**
>
> A látótávolságon kívüli (BVLOS) repüléshez a legtöbb országban engedély szükséges. Az UAVcast-Pro a kapcsolatot biztosítja; a működési engedély, a kockázatelemzés és a failsafe-beállítások a pilóta felelőssége.

## Hogyan működik együtt

```text
Flight controller ──USB/UART── UAVcast-Pro ──4G──► internet ──► laptop
                                    │                               │
                                    └──── your VPN (Tailscale/ZeroTier) ────┘
                           telemetry and video to the laptop's VPN address
```

A drón a MAVLink-üzeneteket és a H.264 videót a laptop VPN-címére küldi. A VPN úgy teszi elérhetővé a laptopot 4G-n, mintha mindkettő ugyanazon a helyi hálózaton lenne.

## 1. A repülésvezérlő csatlakoztatása

1. Dugja be a repülésvezérlőt a társszámítógépbe USB-n keresztül, vagy kösse be a TELEM portot (TX→RX, RX→TX, GND→GND), és engedélyezze rajta a MAVLinket (`SERIALx_PROTOCOL = 2` ArduPilotnál, `MAV_x_CONFIG` PX4-nél).
2. Az UAVcast-Pro szoftverben nyissa meg a **Repülésvezérlő → Kapcsolat** menüt. A **Kapcsolat típusa** alatt válassza a **USB** vagy az **UART / soros** lehetőséget, a **Port** és a **Baud-ráta** mezőt pedig hagyja **Automatikus** értéken.
3. Várja meg, hogy az állapot **Csatlakozva** legyen, és a **Jármű** mezőben megjelenjen a jármű. Ha továbbra is a **Nincs heartbeat** felirat látszik, olvassa el a [MAVLink heartbeat hiánya](https://docs.uavmatrix.com/hu/troubleshooting/no-mavlink-heartbeat/) részt.

## 2. A modem beállítása

1. Dugja be a modemet, és nyissa meg a **Modem** menüt.
2. Az **Engedélyezi a mobil modemet?** beállítást állítsa **Igen** értékre, és válassza ki a **Modem típusát**: a **HiLink** típust azokhoz a modemekhez, amelyek USB-s hálózati adapterként működnek (például Huawei E3372h), a **Hagyományos (PPP)** típust a többihez.
3. Hagyományos modem esetén hagyja üresen a **Hozzáférési pontnév (opcionális)** mezőt. Az UAVcast-Pro megkeresi a SIM-kártyához tartozó APN-t, és megjegyzi.
4. A **Modem adatai** alatt várja meg, hogy megjelenjen a mobilszolgáltató és egy IPv4-cím.
5. Lépjen a **Hálózatok** menübe, és válassza a **Modem elsőbbsége (kültéri mód)** lehetőséget, hogy az adatforgalom a modemen keresztül távozzon akkor is, ha van Wi-Fi a közelben.

Részletek: [Mobilmodem](https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/cellular-modem/). Ha a modem csatlakozik, de semmi nem tölt be: [Modem csatlakozik, nincs internet](https://docs.uavmatrix.com/hu/troubleshooting/modem-no-internet/).

## 3. A drón VPN-re kötése

1. Az UAVcast-Pro szoftverben nyissa meg a **VPN** beállításait, és állítsa a **VPN engedélyezése** mezőt **Igen** értékre.
2. Válassza a **Tailscale**-t vagy a **ZeroTier**-t, és jelentkeztesse be a drónt: Tailscale esetén használja a **Webes bejelentkezés → Bejelentkezési URL létrehozása** lehetőséget vagy a **Hitelesítési kulcs** mezőt; ZeroTier esetén adja meg a **Hálózatazonosító** mezőt, és engedélyezze a drónt a ZeroTier-vezérlőjében.
3. Várja meg, amíg a **VPN-információ** **Csatlakozva** állapotot mutat, és `100.x.y.z` (Tailscale) vagy `10.x` (ZeroTier) címet.

Részletek: [Drón elérése 4G-n VPN-nel](https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/vpn/) és [Távoli elérés a Tailscale-lel](https://docs.uavmatrix.com/hu/guides/remote-access-tailscale/).

## 4. A laptop ugyanarra a VPN-re kötése

1. Telepítse a Tailscale vagy a ZeroTier kliensét a laptopra, és csatlakozzon ugyanahhoz a tailnethez vagy hálózathoz.
2. Jegyezze fel a laptop VPN-címét: a `tailscale ip` paranccsal (vagy a Tailscale alkalmazásból), illetve a ZeroTier-adapter címével.
3. Teszt: a laptopról futtassa a `ping <drone VPN IP>` parancsot. Ezután megnyithatja a drón webes felületét a `http://<drone VPN IP>/` címen.

## 5. Telemetria és videó küldése a laptopra

1. Az UAVcast-Pro szoftverben nyissa meg a **Ground Control Stations** oldalt, és válassza a **Cél hozzáadása** lehetőséget.
2. A **Cél IP-címe vagy gépneve** mezőbe a laptop **VPN**-címét írja be, ne a Wi-Fi-címét.
3. Állítsa be a telemetria- és a videóportot. Az alapértelmezett értékek `14550` és `5600`. Kapcsolja be a **Telemetria** és a **Videó** kapcsolót.
4. A laptopon engedélyezze a bejövő UDP-forgalmat ezeken a portokon a tűzfalban (a parancsok: [Nincs videó, 3. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/no-video-in-gcs/#check-3)).

## 6. A kamera indítása

1. Nyissa meg a **Kamera → Kamerabeállítások** menüt, az **Engedélyezi a kamerát?** beállítást állítsa **Igen** értékre, és a **Kamera kiválasztása** mezőben válassza ki a kamerát.
2. LTE-n kezdje a **Felbontás** 1280×720 értékkel, a **Válasszon FPS-t** 15–20 értékkel, a **Bitráta:** pedig körülbelül 1000–1500 kbps legyen.
3. A beállítások a módosításkor mentődnek. Ha a kamera még nem fut, nyomja meg az **Indítás** gombot.

## 7. A földi állomás megnyitása

- A **QGroundControl** magától csatlakozik az UDP 14550-es porthoz. Videóhoz a videóbeállításoknál állítsa be a **Source** mezőt **UDP h.264 Video Stream** értékre a cél videoportján.
- **Mission Planner**: válassza a **UDP**-t, nyomja meg a **Connect** gombot, és adja meg a cél telemetriaportját. Videóhoz állítsa be a GStreamer-forrást, ahogy a [Mission Planner](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/mission-planner/) oldalon le van írva.

## 8. 4G-s tesztelés repülés előtt

1. Kapcsolja ki a társszámítógép Wi-Fi-jét, vagy vigye messzebb a drónt tőle, hogy az egyetlen útvonal a modem legyen.
2. Ellenőrizze a **Műszerfalat**: a **Mobilhálózat** és a **VPN** legyen csatlakozva, a **Földi állomás** mezőben *Küldés* látszódjon, a **Videó** pedig fusson.
3. Figyelje a kapcsolatot 10 percen át a földön, lehetőleg a felszállási helyszínen. Figyeljen a videó megakadására és a telemetriahiányokra.
4. A **Repülésvezérlő → Kapcsolat** oldalon ellenőrizze a **GCS failsafe információ** részt. Ha az **Figyelmeztetés – GCS failsafe letiltva** feliratot mutatja, engedélyezze a GCS failsafe-et a repülésvezérlőn (ArduPilotnál: `FS_GCS_ENABL` Plane-en, `FS_GCS_ENABLE` Copteren; PX4-nél: `NAV_DLL_ACT`), és válassza ki a hozzá tartozó műveletet, hogy a drón a kapcsolat megszakadásakor magától cselekedjen.

> **Minden repülést rögzítsen**
>
> A **Kamera → Felvételek → Beállítások** menüben kapcsolja be az **Automatikus felvétel élesítéskor** beállítást. Így minden repülésről megkapja a videót és a telemetriai naplót, amelyet később visszanézhet: [Repülések rögzítése és visszanézése](https://docs.uavmatrix.com/hu/guides/recording-flight-review/).

> **A UAVnet megszűnik**
>
> A UAVnet, az UAVmatrix üzemeltetett ZeroTier-vezérlője, megszűnik. Ha a drónjai ma UAVnet-hálózatot használnak, a fentiek szerint költöztesse őket a saját Tailscale- vagy ZeroTier-hálózatukra.

## Következő lépések

- [Továbbítás több földi állomásra](https://docs.uavmatrix.com/hu/guides/multiple-ground-stations/)
- [RTK-korrekciók hozzáadása NTRIP-szerverről](https://docs.uavmatrix.com/hu/guides/rtk-ntrip-caster/)
- Több drónt kezel? [Flotta bevezetése a Fleet Managerrel](https://docs.uavmatrix.com/hu/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/hu/guides/bvlos-4g/
