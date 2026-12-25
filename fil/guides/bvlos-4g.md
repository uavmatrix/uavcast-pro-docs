# Lumipad nang lampas sa visual range sa 4G

> Lumipad ng drone sa 4G/LTE gamit ang UAVcast-Pro, cellular modem at Fleet Manager VPN, na may telemetry at live video sa QGroundControl o Mission Planner.

Dadalhin ka ng gabay na ito mula sa bench hanggang sa paglipad sa cellular network: telemetry at live video sa QGroundControl o Mission Planner, basta may mobile coverage ang magkabilang dulo. Ginagamit nito ang VPN na kasama ng [Fleet Manager](https://docs.uavmatrix.com/fil/fleet-manager/), na kasama sa iyong UAVcast-Pro license, kaya hindi kailangan ng public IP o port forwarding sa alinmang dulo.

**Oras:** mga isang oras. **Kailangan mo:**

- Isang companion computer (Raspberry Pi 4 o 5, o ibang [suportadong board](https://docs.uavmatrix.com/fil/reference/supported-hardware/)) na may naka-[install](https://docs.uavmatrix.com/fil/get-started/installation/) na UAVcast-Pro at [na-activate na license](https://docs.uavmatrix.com/fil/get-started/license-activation/).
- Isang MAVLink flight controller (ArduPilot o PX4), USB data cable o TELEM wiring.
- Isang USB 4G/LTE modem at data SIM. I-disable muna ang SIM PIN sa telepono, nakakatipid ito ng abala.
- Isang camera, kung gusto mo ng video.
- Isang laptop na may QGroundControl o Mission Planner, at ang [Tailscale client](https://tailscale.com/download).
- Isang [organisasyon sa Fleet Manager](https://docs.uavmatrix.com/fil/fleet-manager/set-up-organization/) kung saan ikaw ang Owner o Admin.

> **Mga patakaran sa paglipad na lampas sa visual line of sight**
>
> Ang paglipad na lampas sa visual line of sight (BVLOS) ay nangangailangan ng awtorisasyon sa karamihan ng bansa. Ang UAVcast-Pro ang nagbibigay ng link; ikaw ang responsable sa operational approval, risk assessment at mga fail-safe.

## Paano nagtutugma ang lahat

```text
Flight controller ──USB/UART── UAVcast-Pro ──4G──► internet ──► laptop
                                    │                               │
                                    └──── Fleet Manager VPN ────────┘
                  telemetry at video sa mga port ng stream binding
```

Ipinapadala ng drone ang MAVLink at H.264 video sa VPN address ng laptop mo. Ginagawa ng VPN na maabot ang laptop sa 4G na parang nasa iisang local network ang dalawa.

> **Mas gusto mo bang sarili mong VPN?**
>
> Puwede mong gamitin ang sarili mong ZeroTier network o Tailscale tailnet sa halip na Fleet Manager: tingnan ang [VPN](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/vpn/) at [Remote access gamit ang Tailscale](https://docs.uavmatrix.com/fil/guides/remote-access-tailscale/). Mananatiling pareho ang mga hakbang 1, 2 at 7 hanggang 9 sa ibaba.

## 1. Ikonekta ang flight controller

1. Isaksak ang flight controller sa companion computer gamit ang USB, o ikabit ang TELEM port (TX→RX, RX→TX, GND→GND) at i-enable ang MAVLink sa port na iyon (`SERIALx_PROTOCOL = 2` sa ArduPilot, `MAV_x_CONFIG` sa PX4).
2. Sa UAVcast-Pro, buksan ang **Flight controller → Connection**. Piliin ang **USB** o **UART / Serial** sa ilalim ng **Uri ng link**, at iwanang **Automatic** ang **Port** at **Baud rate**.
3. Hintayin ang status na **Konektado** at lumitaw ang isang sasakyan sa **Sasakyan**. Kung nananatili itong nasa **Walang heartbeat**, tingnan ang [Walang MAVLink heartbeat](https://docs.uavmatrix.com/fil/troubleshooting/no-mavlink-heartbeat/).

## 2. I-set up ang modem

1. Isaksak ang modem at buksan ang **Modem**.
2. Itakda ang **I-enable ang cellular modem?** sa **Oo** at piliin ang **Uri ng modem**: **HiLink** para sa mga modem na gumagana bilang USB network adapter (halimbawa Huawei E3372h), **Traditional (PPP)** para sa iba.
3. Para sa Traditional na modem, iwanang walang laman ang **Access Point Name (Opsyonal)**. Hahanapin ng UAVcast-Pro ang APN para sa SIM mo at tatandaan ito.
4. Sa ilalim ng **Impormasyon ng modem**, hintayin ang operator at IPv4 address.
5. Pumunta sa **Mga network** at piliin ang **Priyoridad ang Modem (Outdoor Mode)**, para dumaan ang trapiko sa modem kahit may Wi-Fi sa paligid.

Mga detalye: [Cellular modem](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/cellular-modem/). Kung nakakonekta ang modem pero walang nag-lo-load: [Konektado ang modem, walang internet](https://docs.uavmatrix.com/fil/troubleshooting/modem-no-internet/).

## 3. I-on ang VPN sa Fleet Manager

Sa Fleet Manager, buksan ang **Network**. Kung may makitang **I-enable ang VPN network**, piliin ito. Gagawa ito ng pribadong network ng iyong organisasyon. Tingnan ang [Network at VPN](https://docs.uavmatrix.com/fil/fleet-manager/network/).

## 4. I-pair ang drone at ilagay ito sa VPN

1. Sa UAVcast-Pro, pumunta sa **Management → Fleet Management** at piliin ang **Ikonekta sa Fleet Manager**. Itala ang 8-digit na code.
2. Sa Fleet Manager, pumunta sa **Fleet → I-pair ang device**, ilagay ang code at kumpirmahin ang device.
3. Sa hakbang na **Koneksyon ng VPN**, iwanang naka-tsek ang **I-enable ang VPN para sa UAV na ito** at piliin ang **Tapusin ang pagpa-pair**.
4. Lalabas ang drone sa ilalim ng **Network → Mga konektadong device** na may uring **UAV** at address na `100.x.y.z`.

Buong gabay: [Idagdag ang unang drone mo sa Fleet Manager](https://docs.uavmatrix.com/fil/fleet-manager/pair-uav/).

## 5. Ilagay ang laptop sa VPN

1. I-install ang Tailscale sa laptop. Hindi mo kailangan ng Tailscale account: sarili nitong VPN server ang pinapatakbo ng Fleet Manager.
2. Sa Fleet Manager, sa **Network → Mga device**, kopyahin ang **Command ng koneksyon ng GCS** sa ilalim ng **Magkonekta ng device** at patakbuhin ito sa laptop bilang administrator (`sudo` sa macOS at Linux).
3. Lalabas ang laptop sa **Mga konektadong device**. Sa column na **Uri**, piliin ang **I-configure**, piliin ang **Ground Control Station (GCS)** at piliin ang **Tapusin ang setup**.
4. Subukan: `ping <drone VPN IP>` mula sa laptop. Maaari mo nang buksan ang web interface ng drone sa `http://<drone VPN IP>/`.

Mga detalye at screenshot: [Ikonekta ang ground station](https://docs.uavmatrix.com/fil/fleet-manager/connect-gcs/).

## 6. Ipadala ang telemetry at video sa laptop

1. Sa Fleet Manager, pumunta sa **Network → Mga stream binding** at piliin ang **Magdagdag ng binding**.
2. Piliin ang drone at ang laptop, pagkatapos piliin ang **Gumawa ng binding**. Ipinapadala ng Fleet Manager ang destination sa drone; lumilitaw ito sa page na **Mga ground station** ng drone na may cloud icon.
3. Basahin ang video at telemetry port ng binding sa column na **Mga port**. Para sa unang drone sa isang laptop, ang mga default ay `5600` at `14550`.
4. Sa laptop, payagan ang incoming UDP sa mga port na iyon sa firewall (mga command sa [Walang video, check 3](https://docs.uavmatrix.com/fil/troubleshooting/no-video-in-gcs/#check-3)).

## 7. Simulan ang camera

1. Buksan ang **Camera → Mga setting ng camera**, itakda ang **I-enable ang Camera?** sa **Oo** at piliin ang camera sa **Piliin ang camera**.
2. Para sa LTE, magsimula sa **Resolution** na 1280×720, **Piliin ang FPS** na 15–20 at **Bitrate:** mga 1000–1500 kbps.
3. Awtomatikong nase-save ang mga setting habang binabago mo ang mga ito. Pindutin ang **Simulan** kung hindi pa tumatakbo ang camera.

## 8. Buksan ang ground station

- Awtomatikong kumokonekta ang **QGroundControl** sa UDP 14550. Para sa video, itakda ang **Source** sa **UDP h.264 Video Stream** sa video port ng binding, sa video settings.
- **Mission Planner**: piliin ang **UDP**, pindutin ang **Connect**, at ilagay ang telemetry port ng binding. Para sa video, itakda ang GStreamer source gaya ng nakasaad sa pahina ng [Mission Planner](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/mission-planner/).

## 9. Subukan sa 4G bago lumipad

1. I-off ang Wi-Fi ng companion computer, o ilayo ang drone dito, para modem lang ang daanan.
2. Tingnan ang dashboard: ang **Cellular** ay konektado, ang **VPN** ay konektado, ang **Ground station** ay *Nagpapadala*, at tumatakbo ang **Video**.
3. Bantayan ang link nang 10 minuto habang nasa lupa, mas mabuti sa lugar ng take-off. Hanapin ang pag-freeze ng video at ang mga puwang sa telemetry.
4. Sa **Flight controller → Connection**, tingnan ang **GCS Failsafe Information**. Kung nakasaad ang **Babala - Naka-disable ang Failsafe**, i-enable ang GCS failsafe sa flight controller (ArduPilot: `FS_GCS_ENABL` sa Plane, `FS_GCS_ENABLE` sa Copter; PX4: `NAV_DLL_ACT`) at piliin ang aksyon nito, para kusang kumilos ang drone kapag bumagsak ang link.

> **I-record ang bawat flight**
>
> I-on ang **Awtomatikong mag-record kapag naka-arm** sa ilalim ng **Camera → Mga recording → Mga setting**. Makukuha mo ang video at telemetry log ng bawat flight para sa susunod na review: [I-record ang mga flight at i-review ang mga ito](https://docs.uavmatrix.com/fil/guides/recording-flight-review/).

> **Inaalis na ang UAVnet**
>
> Itinitigil na ang UAVnet, ang hosted na ZeroTier controller ng UAVmatrix, at papalitan ito ng Fleet Manager. Kung gumagamit ng UAVnet network ang mga drone mo ngayon, ilipat sila sa Fleet Manager VPN ayon sa nakasaad sa itaas.

## Mga susunod na hakbang

- [Mag-stream sa maraming ground station](https://docs.uavmatrix.com/fil/guides/multiple-ground-stations/)
- [Magdagdag ng RTK correction mula sa NTRIP caster](https://docs.uavmatrix.com/fil/guides/rtk-ntrip-caster/)
- Maraming drone ang hawak mo? [I-onboard ang fleet gamit ang Fleet Manager](https://docs.uavmatrix.com/fil/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/fil/guides/bvlos-4g/
