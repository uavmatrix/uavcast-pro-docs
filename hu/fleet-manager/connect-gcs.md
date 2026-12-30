# Földi állomás csatlakoztatása

> A párosítás után a Fleet Manager VPN nélkül, előzetes beállítás nélkül is megjeleníti a drónt. Repüljön vele MavCraftból a drón közvetlen kapcsolatán, vagy QGroundControlból és Mission Plannerből a drón saját VPN-jén.

Miután a drón [párosítva](https://docs.uavmatrix.com/hu/fleet-manager/pair-uav/) van, a Fleet Manager már megjeleníti az élő térképen, továbbítja a telemetriáját, és lehetővé teszi a vezérlését, VPN és előzetes beállítás nélkül. Ez a kapcsolat a drón saját, titkosított kapcsolatán fut, ezért a legtöbb csapatnak **itt nincs más teendője**: a Fleet Manager a böngészőben működő földi állomás.

Az oldal további része csak akkor kell, ha a drónt a saját számítógépén futó, külön földi irányítószoftverből is repülni szeretné.

> **A Fleet Manager VPN megszűnt**
>
> A Fleet Manager már nem működtet privát VPN-t a szervezetének. A drónok a saját, titkosított kapcsolatukon keresztül érik el a Fleet Managert, a földi állomás pedig vagy a drón közvetlen kapcsolatán (Direct link), vagy a drón saját VPN-jén keresztül csatlakozik, az alábbiak szerint. Az UAVcast-Pro szoftverben beállított saját Tailscale- vagy ZeroTier-hálózat továbbra is működik.

## Repülés MavCraftból

A [MavCraft](https://docs.uavmatrix.com/hu/mavcraft/) az UAVmatrix földi irányítóalkalmazása Windowsra, macOS-re és Linuxra. Közvetlenül a drón **Direct link** kapcsolatán csatlakozik a drónhoz: nincs szükség VPN-re, porttovábbításra, és a routeren sincs mit megnyitni.

1. **Másolja ki a drón Connect ID-ját.** A Fleet Managerben nyissa meg az oldalsávban a **Connect GCS** menüpontot. Minden drónjánál látszik a **Connect ID**, az a kód, amely a drón közvetlen kapcsolatát azonosítja. Másolja ki a repülni kívánt drón Connect ID-ját.
2. **Adja hozzá a kapcsolatot a MavCraftban.** A MavCraftban adjon hozzá egy kapcsolatot, és illessze be a Connect ID-t. (Ha a Fleet Managerben megnyitja a drón **Open in MavCraft** kártyáját, a Connect ID automatikusan kitöltődik.)
3. **Hagyja jóvá a földi állomást a drónon.** Nyissa meg az UAVcast-Pro szoftvert, lépjen a **Ground Control Stations** oldalra, és a **Direct link** alatt a várakozó földi állomásnál válassza az **Allow** gombot. Erősítse meg a MavCraftban megjelenő 6 számjegyű kódot.

A MavCraft ezután a direct linken keresztül kapja a drón videóját és telemetriáját. Minden földi állomást drónonként hagy jóvá, így egy kezelő sem érheti el egy másik üzemeltető drónját.

## Repülés QGroundControlból vagy Mission Plannerből

A QGroundControl és a Mission Planner nem a direct linken, hanem egy privát hálózaton keresztül éri el a drónt. A Fleet Manager ezt a hálózatot már nem biztosítja, ezért a drón **saját VPN-jét** használja:

1. **Kapcsoljon be VPN-t az UAVcast-Pro szoftverben.** A drónon nyissa meg az UAVcast-Pro szoftvert, és a VPN-beállításoknál engedélyezze a **Tailscale**-t vagy a **ZeroTier**-t. Lásd: [Drón elérése 4G-n VPN-nel](https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/vpn/).

2. **Csatlakoztassa a földi állomást ugyanarra a hálózatra.** Csatlakoztassa a QGroundControlt vagy a Mission Plannert futtató laptopot ugyanarra a Tailscale-tailnetre vagy ZeroTier-hálózatra, hogy privát címet kapjon a drónnal együtt.

3. **Küldje ide az adatfolyamokat.** Az UAVcast-Pro szoftverben nyissa meg a **Ground Control Stations** oldalt, és adja hozzá a laptop VPN-címét célként a telemetria- és videóportjaival. Lásd: [Telemetria és videó küldése a földi állomásra](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/).

4. **Csatlakoztassa a földi irányítószoftvert.**

   - **QGroundControl:** a 14550-es UDP-porton érkező telemetria automatikusan csatlakozik. A videóhoz nyissa meg az **Application Settings → Video** menüt, állítsa a **Source** értékét **UDP h.264 Video Stream** értékre, az UDP-portot pedig állítsa be az UAVcast-Pro szoftverben beállított portra.
   - **Mission Planner:** a kapcsolódási legördülő listában válassza az **UDP**-t, nyomja meg a **Connect** gombot, és adja meg a telemetriaportot.

Több drón egy laptopra, és a portok kiosztása: lásd [MAVLink és videó továbbítása több földi állomásra](https://docs.uavmatrix.com/hu/guides/multiple-ground-stations/).

Source: https://docs.uavmatrix.com/hu/fleet-manager/connect-gcs/
