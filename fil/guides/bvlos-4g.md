# Lumipad nang lampas sa visual range sa 4G

> Lumipad ng drone sa 4G/LTE gamit ang UAVcast-Pro, cellular modem at sarili mong Tailscale o ZeroTier VPN, na may telemetry at live video sa QGroundControl o Mission Planner.

Dadalhin ka ng gabay na ito mula sa bench hanggang sa paglipad sa cellular network: telemetry at live video sa QGroundControl o Mission Planner, basta may mobile coverage ang magkabilang dulo. Sa 4G, walang public address na maaabot ng laptop mo ang drone, kaya sumasali ang drone at ang laptop sa iisang VPN, ang sarili mong Tailscale tailnet o ZeroTier network, at hindi kailangan ng public IP o port forwarding sa alinmang dulo.

Ipinapakita at kinokontrol ng [Fleet Manager](https://docs.uavmatrix.com/fil/fleet-manager/) ang drone nang walang VPN; ang gabay na ito ay para sa kapag gusto mo rin ng sarili mong ground station sa ibabaw nito.

**Oras:** mga isang oras. **Kailangan mo:**

- Isang companion computer (Raspberry Pi 4 o 5, o ibang [suportadong board](https://docs.uavmatrix.com/fil/reference/supported-hardware/)) na may naka-[install](https://docs.uavmatrix.com/fil/get-started/installation/) na UAVcast-Pro at [na-activate na license](https://docs.uavmatrix.com/fil/get-started/license-activation/).
- Isang MAVLink flight controller (ArduPilot o PX4), USB data cable o TELEM wiring.
- Isang USB 4G/LTE modem at data SIM. I-disable muna ang SIM PIN sa telepono, nakakatipid ito ng abala.
- Isang camera, kung gusto mo ng video.
- Isang laptop na may QGroundControl o Mission Planner, at ang [Tailscale client](https://tailscale.com/download) o ZeroTier.
- Sarili mong Tailscale tailnet o ZeroTier network, na may account na kaya mong pag-login-an ng mga device.

> **Mga patakaran sa paglipad na lampas sa visual line of sight**
>
> Ang paglipad na lampas sa visual line of sight (BVLOS) ay nangangailangan ng awtorisasyon sa karamihan ng bansa. Ang UAVcast-Pro ang nagbibigay ng link; ikaw ang responsable sa operational approval, risk assessment at mga fail-safe.

## Paano nagtutugma ang lahat

```text
Flight controller ──USB/UART── UAVcast-Pro ──4G──► internet ──► laptop
                                    │                               │
                                    └──── your VPN (Tailscale/ZeroTier) ────┘
                           telemetry and video to the laptop's VPN address
```

Ipinapadala ng drone ang MAVLink at H.264 video sa VPN address ng laptop mo. Ginagawa ng VPN na maabot ang laptop sa 4G na parang nasa iisang local network ang dalawa.

## 1. Ikonekta ang flight controller

1. Isaksak ang flight controller sa companion computer gamit ang USB, o ikabit ang TELEM port (TX→RX, RX→TX, GND→GND) at i-enable ang MAVLink sa port na iyon (`SERIALx_PROTOCOL = 2` sa ArduPilot, `MAV_x_CONFIG` sa PX4).
2. Sa UAVcast-Pro, buksan ang **Flight Controller → Connection**. Piliin ang **USB** o **UART / Serial** sa ilalim ng **Link type**, at iwanang **Automatic** ang **Port** at **Baud rate**.
3. Hintayin ang status na **Connected** at lumitaw ang isang sasakyan sa **Vehicle**. Kung nananatili itong nasa **No heartbeat**, tingnan ang [Walang MAVLink heartbeat](https://docs.uavmatrix.com/fil/troubleshooting/no-mavlink-heartbeat/).

## 2. I-set up ang modem

1. Isaksak ang modem at buksan ang **Modem**.
2. Itakda ang **Enable cellular Modem?** sa **Yes** at piliin ang **Modem type**: **HiLink** para sa mga modem na gumagana bilang USB network adapter (halimbawa Huawei E3372h), **Traditional (PPP)** para sa iba.
3. Para sa Traditional na modem, iwanang walang laman ang **Access Point Name (Optional)**. Hahanapin ng UAVcast-Pro ang APN para sa SIM mo at tatandaan ito.
4. Sa ilalim ng **Modem Information**, hintayin ang operator at IPv4 address.
5. Pumunta sa **Networks** at piliin ang **Modem Priority (Outdoor Mode)**, para dumaan ang trapiko sa modem kahit may Wi-Fi sa paligid.

Mga detalye: [Cellular modem](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/cellular-modem/). Kung nakakonekta ang modem pero walang nag-lo-load: [Konektado ang modem, walang internet](https://docs.uavmatrix.com/fil/troubleshooting/modem-no-internet/).

## 3. Ilagay ang drone sa VPN

1. Sa UAVcast-Pro, buksan ang mga setting ng **VPN** at itakda ang **Enable VPN** sa **Yes**.
2. Piliin ang **Tailscale** o **ZeroTier** at i-log in ang drone: para sa Tailscale, gamitin ang **Web Login → Generate Login URL** o isang **Auth Key**; para sa ZeroTier, ilagay ang **Network ID** mo at i-authorize ang drone sa ZeroTier controller mo.
3. Hintayin hanggang ipakita ng **VPN Information** ang **Connected** kasama ang address na `100.x.y.z` (Tailscale) o `10.x` (ZeroTier).

Mga detalye: [Abutin ang drone sa 4G gamit ang VPN](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/vpn/) at [Remote access gamit ang Tailscale](https://docs.uavmatrix.com/fil/guides/remote-access-tailscale/).

## 4. Ilagay ang laptop sa parehong VPN

1. I-install ang Tailscale o ZeroTier client sa laptop at sumali sa parehong tailnet o network.
2. Itala ang VPN address ng laptop: `tailscale ip` (o ang Tailscale app), o ang address ng ZeroTier adapter.
3. Subukan: `ping <drone VPN IP>` mula sa laptop. Puwede mo nang buksan ang web interface ng drone sa `http://<drone VPN IP>/`.

## 5. Ipadala ang telemetry at video sa laptop

1. Sa UAVcast-Pro, buksan ang **Ground Control Stations** at pindutin ang **Add Destination**.
2. Sa **Destination IP or Host**, ilagay ang **VPN** address ng laptop, hindi ang Wi-Fi address nito.
3. Itakda ang telemetry at video port. Ang mga default ay `14550` at `5600`. I-on ang **Telemetry** at **Video**.
4. Sa laptop, payagan ang incoming UDP sa mga port na iyon sa firewall (mga command sa [Walang video, suriin 3](https://docs.uavmatrix.com/fil/troubleshooting/no-video-in-gcs/#check-3)).

## 6. Simulan ang camera

1. Buksan ang **Camera → Camera settings**, itakda ang **Enable Camera?** sa **Yes** at piliin ang camera sa **Select Camera**.
2. Para sa LTE, magsimula sa **Resolution** na 1280×720, **Select FPS** na 15–20 at **Bitrate:** mga 1000–1500 kbps.
3. Awtomatikong nase-save ang mga setting habang binabago mo ang mga ito. Pindutin ang **Start** kung hindi pa tumatakbo ang camera.

## 7. Buksan ang ground station

- Awtomatikong kumokonekta ang **QGroundControl** sa UDP 14550. Para sa video, itakda ang **Source** sa **UDP h.264 Video Stream** sa video port ng destination, sa video settings.
- **Mission Planner**: piliin ang **UDP**, pindutin ang **Connect**, at ilagay ang telemetry port ng destination. Para sa video, itakda ang GStreamer source gaya ng nakasaad sa pahina ng [Mission Planner](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/mission-planner/).

## 8. Subukan sa 4G bago lumipad

1. I-off ang Wi-Fi ng companion computer, o ilayo ang drone dito, para modem lang ang daanan.
2. Tingnan ang dashboard: ang **Cellular** ay konektado, ang **VPN** ay konektado, ang **Ground station** ay *Sending*, at tumatakbo ang **Video**.
3. Bantayan ang link nang 10 minuto habang nasa lupa, mas mabuti sa lugar ng take-off. Hanapin ang pag-freeze ng video at ang mga puwang sa telemetry.
4. Sa **Flight Controller → Connection**, tingnan ang **GCS Failsafe Information**. Kung nakasaad ang **Warning - Failsafe Disabled**, i-enable ang GCS failsafe sa flight controller (ArduPilot: `FS_GCS_ENABL` sa Plane, `FS_GCS_ENABLE` sa Copter; PX4: `NAV_DLL_ACT`) at piliin ang aksyon nito, para kusang kumilos ang drone kapag bumagsak ang link.

> **I-record ang bawat flight**
>
> I-on ang **Record automatically when armed** sa ilalim ng **Camera → Recordings → Settings**. Makukuha mo ang video at telemetry log ng bawat flight para sa susunod na review: [I-record ang mga flight at i-review ang mga ito](https://docs.uavmatrix.com/fil/guides/recording-flight-review/).

> **Inaalis na ang UAVnet**
>
> Itinitigil na ang UAVnet, ang hosted na ZeroTier controller ng UAVmatrix. Kung gumagamit ng UAVnet network ang mga drone mo ngayon, ilipat sila sa sarili mong Tailscale o ZeroTier network ayon sa nakasaad sa itaas.

## Mga susunod na hakbang

- [Mag-stream sa maraming ground station](https://docs.uavmatrix.com/fil/guides/multiple-ground-stations/)
- [Magdagdag ng RTK correction mula sa NTRIP caster](https://docs.uavmatrix.com/fil/guides/rtk-ntrip-caster/)
- Maraming drone ang hawak mo? [I-onboard ang fleet gamit ang Fleet Manager](https://docs.uavmatrix.com/fil/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/fil/guides/bvlos-4g/
