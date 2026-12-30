# Ikonekta ang ground station

> Pagkatapos ng pairing, ipinapakita na ng Fleet Manager ang drone mo nang walang VPN at walang kailangang i-set up. Lumipad mula sa MavCraft sa direct link ng drone, o mula sa QGroundControl o Mission Planner sa sarili nitong VPN ng drone.

Kapag naka-[pair](https://docs.uavmatrix.com/fil/fleet-manager/pair-uav/) na ang drone, ipinapakita na ito ng Fleet Manager sa live na mapa, sini-stream ang telemetry nito at hinahayaan kang kontrolin ito, nang walang VPN at walang kailangang i-set up. Dumadaan ang koneksyong iyon sa sarili nitong naka-encrypt na link ng drone, kaya para sa karamihan ng team **wala nang kailangang gawin dito**: ang Fleet Manager na mismo ang ground station mo, sa browser.

Kailangan mo lang ang natitirang bahagi ng pahinang ito kung gusto mo ring lumipad ng drone mula sa hiwalay na ground control software sa sarili mong computer.

> **Tinanggal na ang VPN ng Fleet Manager**
>
> Hindi na nagpapatakbo ng pribadong VPN para sa organisasyon mo ang Fleet Manager. Kumokonekta ang mga drone sa Fleet Manager sa sarili nilang naka-encrypt na koneksyon, at kumokonekta ang ground station sa pamamagitan ng direct link ng drone o sa sarili nitong VPN ng drone, gaya ng nasa ibaba. Gumagana pa rin ang sarili mong Tailscale o ZeroTier network na naka-set up sa UAVcast-Pro.

## Lumipad mula sa MavCraft

[MavCraft](https://docs.uavmatrix.com/fil/mavcraft/) ang ground control app ng UAVmatrix para sa Windows, macOS at Linux. Direktang kumokonekta ito sa drone sa pamamagitan ng **direct link** ng drone: walang VPN, walang port forwarding, at walang kailangang buksan sa router mo.

1. **Kopyahin ang Connect ID ng drone.** Sa Fleet Manager, buksan ang **Connect GCS** sa sidebar. Bawat drone mo ay may **Connect ID**, ang code na tumutukoy sa direct link nito. Kopyahin ang Connect ID ng drone na gusto mong liparan.
2. **Idagdag ang koneksyon sa MavCraft.** Sa MavCraft, magdagdag ng koneksyon at i-paste ang Connect ID. (Kapag binuksan mo ang card na **Open in MavCraft** ng drone sa Fleet Manager, awtomatikong nalalagay ang Connect ID para sa iyo.)
3. **Aprubahan ang ground station sa drone.** Buksan ang UAVcast-Pro, pumunta sa **Ground Control Stations**, at sa ilalim ng **Direct link**, piliin ang **Allow** para sa ground station na naghihintay. Kumpirmahin ang 6-digit na code na ipinapakita ng MavCraft.

Ngayon, tumatanggap na ang MavCraft ng video at telemetry ng drone sa pamamagitan ng direct link. Naaaprubahan ang bawat ground station kada drone, kaya hindi kailanman maaabot ng isang operator ang drone ng iba.

## Lumipad mula sa QGroundControl o Mission Planner

Ang QGroundControl at Mission Planner ay umaabot sa drone sa pamamagitan ng pribadong network, hindi sa direct link. Hindi na ito ibinibigay ng Fleet Manager, kaya gamitin ang **sariling VPN ng drone**:

1. **Mag-on ng VPN sa UAVcast-Pro.** Sa drone, buksan ang UAVcast-Pro at i-enable ang **Tailscale** o **ZeroTier** sa mga VPN setting. Tingnan ang [Abutin ang drone sa 4G gamit ang VPN](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/vpn/).

2. **Ilagay ang ground station sa parehong network.** Sumali ang laptop na may QGroundControl o Mission Planner sa parehong Tailscale tailnet o ZeroTier network, para magkaroon ito ng pribadong address na kapareho ng drone.

3. **Ipadala ang mga stream dito.** Sa UAVcast-Pro, buksan ang **Ground Control Stations** at magdagdag ng VPN address ng laptop bilang destination, kasama ang telemetry at video port nito. Tingnan ang [Ipadala ang telemetry at video sa ground station mo](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/).

4. **Ikonekta ang ground control software.**

   - **QGroundControl:** awtomatikong kumokonekta ang telemetry sa UDP 14550. Para sa video, buksan ang **Application Settings → Video**, itakda ang **Source** sa **UDP h.264 Video Stream**, at ilagay sa UDP port ang port na itinakda mo sa UAVcast-Pro.
   - **Mission Planner:** piliin ang **UDP** sa connection drop-down, piliin ang **Connect** at ilagay ang telemetry port.

Para sa maraming drone sa iisang laptop, at sa layout ng mga port, tingnan ang [Mag-stream sa maraming ground station](https://docs.uavmatrix.com/fil/guides/multiple-ground-stations/).

Source: https://docs.uavmatrix.com/fil/fleet-manager/connect-gcs/
