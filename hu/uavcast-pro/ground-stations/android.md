# Android és tabletek

> Fogadja az UAVcast-Pro telemetriáját és élő videóját Android-telefonon vagy tableten a QGroundControllal, Wi-Fi-n vagy 4G-n VPN-en át, valamint iPadhez a böngészős megoldást.

Az Android-os QGroundControl az asztali változattal pontosan megegyezően fogadja az UAVcast-Pro telemetriáját az UDP 14550-es, a videót az UDP 5600-as porton. 4G-n telepítse a táblára a Tailscale vagy a ZeroTier alkalmazást, hogy a drón elérhesse.

## A QGroundControl beállítása Androidon

1. Telepítse a **QGroundControl** alkalmazást a [Google Play](https://play.google.com/store/apps/details?id=org.mavlink.qgroundcontrol) áruházból.

2. Csatlakoztassa a tabletet ahhoz a hálózathoz, amelyre a drón küld:

   - **Ugyanaz a Wi-Fi**: a tablet IP-címét a **Settings → Wi-Fi → (your network) → Advanced** vagy hasonló menüben találja.
   - **4G-n**: telepítse a [ZeroTier One](https://play.google.com/store/apps/details?id=com.zerotier.one) vagy a [Tailscale](https://play.google.com/store/apps/details?id=com.tailscale.ipn) alkalmazást, csatlakozzon ugyanahhoz a hálózathoz, mint a drón (lásd: [VPN](https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/vpn/)), és jegyezze fel a tablet VPN-címét.

3. A drónon adjon hozzá célt a [Földi állomások](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/) oldalon a tablet IP-címével, és kapcsolja be a **Telemetria engedélyezése** és a **Videó engedélyezése** beállítást.

4. Nyissa meg a QGroundControl alkalmazást. A jármű megjelenik, amint megérkezik a telemetria.

5. A videóhoz: a **Q** ikon → **Application Settings** → **Video** (régebbi verzióknál a **General** rész **Video** szakasza), állítsa a **Source** mezőt **UDP h.264 Video Stream** értékre, és ellenőrizze, hogy az UDP-cím az `5600` portot használja.

Ha működik, a **Fly** nézeten a térképen látja a drónt, az eszköztáron a repülési módot és az akkumulátort, a sarokban lévő kis videóablakban pedig a kamerakép látszik. Az ablakra koppintva felcserélheti a videót és a térképet.

> **A VPN-alkalmazás maradjon csatlakoztatva**
>
> Az Android a VPN-alkalmazásokat leállíthatja a háttérben az akkumulátor kímélése érdekében. Vegye ki a ZeroTier-t vagy a Tailscale-t az akkumulátor-optimalizálásból, és repüléskor tartsa bekapcsolva a VPN-t.

A videóbeállításokról, az alacsony késleltetésű módról és a gyakori problémákról a [QGroundControl oldalon](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/qgroundcontrol/) olvashat.

## iPad, iPhone és más eszközök: használja a böngészőt

Az UAVcast-Pro webes felülete bármely modern böngészőben fut. iPaden vagy telefonon nyissa meg a `http://<drone-ip>` címet (4G-n a VPN-címet), és használja a [Repülési térképet](https://docs.uavmatrix.com/hu/uavcast-pro/flight-map/): élő térkép, kokpit HUD, kameravideó, élesítés/lefegyverzés és RTL. Az itt látható videó az élő előnézet (WebRTC), ezért a böngészőnek el kell érnie a drón 8889-es portját.

## Gyakori problémák

| Tünet | Megoldás |
| --- | --- |
| A jármű 4G-n soha nem jelenik meg | A táblán a VPN-alkalmazás ki van kapcsolva, vagy a cél a Wi-Fi IP-címet használja. Használja a tablet VPN-címét. |
| Addig működik, amíg ki nem kapcsol a képernyő | Az Android szüneteltette a VPN-alkalmazást. Kapcsolja ki számára az akkumulátor-optimalizálást. |
| A telemetria működik, nincs videó | Ellenőrizze a **Videó engedélyezése** beállítást, a kamerát és a QGroundControl videóforrás-beállításait. |

Source: https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/android/
