# Mabilis na simula

> Ikonekta ang MAVLink flight controller sa UAVcast-Pro at makakuha ng telemetry at live video sa Mission Planner o QGroundControl, unang sa LAN mo, pagkatapos sa 4G/LTE.

Dadalhin ka ng gabay na ito mula sa drone na may naka-install na UAVcast-Pro patungo sa live na telemetry at video sa Mission Planner o QGroundControl. Sa local network mo muna gagawin, kung saan mas kaunti ang maaaring magkamali, at saka lilipat sa 4G/LTE. Mga 10 minuto ang local na bahagi.

## Bago ka magsimula

- Naka-install ang UAVcast-Pro at na-reboot na ang device. Tingnan ang [Pag-install](https://docs.uavmatrix.com/fil/get-started/installation/).
- Ang license key mo. Tingnan ang [Pag-license at activation](https://docs.uavmatrix.com/fil/get-started/license-activation/).
- Nakakonekta at may power ang flight controller sa companion computer sa pamamagitan ng USB o TELEM port.
- Nakakonektang camera (opsyonal).
- Laptop na may Mission Planner o QGroundControl sa **parehong network** ng drone. Itala ang IP address ng laptop (`ipconfig` sa Windows, `ip a` sa Linux, **System Settings → Network** sa macOS).

## 1. I-activate ang license

> Kailangan mo ng license ng UAVcast-Pro para ma-activate ang drone. Bumili ng isa sa UAVmatrix store.
>
> [Bilhin ang UAVcast-Pro](https://uavmatrix.com/fil/checkout) · [Tingnan ang mga plano at presyo](https://uavmatrix.com/fil/products)

1. Buksan ang `http://<drone-ip>` sa browser. Mapupunta ka sa **Application**.
2. I-paste ang key mo sa **Ilagay ang License Key** at piliin ang **I-validate**.

Mabubuksan na ang sidebar. Ngayon, pumunta sa **Mga user**, piliin ang **Magdagdag ng user** at gumawa ng admin account, para hindi bukas sa sinumang nasa network ang web interface.

## 2. Ikonekta ang flight controller

1. Pumunta sa **Flight controller → Koneksyon**.
2. Sa ilalim ng **Uri ng link**, piliin ang **USB** o **UART / Serial** ayon sa wiring mo.
3. Iwanan ang **Port** at **Baud rate** sa **Automatic**.
4. Kung sinasabi ng status panel na **Huminto ang link**, piliin ang **Kumonekta**.
5. Hintayin na mapalitan ang estado ng **Konektado**. Mapupuno ang **Impormasyon ng MAVLink** ng uri ng sasakyan, flight mode, GPS at baterya, at ipapakita ng top bar ang **Konektado ang FC**.

![Pahina ng Koneksyon ng Flight Controller na nagpapakita ng Konektado sa USB, ang Pagsusuri ng koneksyon na may apat na pumasang hakbang, at ang MAVLink Inspector](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Flight controller → Koneksyon na may gumaganang USB link.*

Natigil sa **Naghihintay ng device**, **Tinutukoy ang baud rate** o **Walang heartbeat**? Piliin ang **Auto-detect** at basahin ang panel na **Pagsusuri ng koneksyon**: sinasabi nito kung ano ang unang mali. Mas marami pa sa [Flight controller](https://docs.uavmatrix.com/fil/uavcast-pro/flight-controller/).

## 3. Ipadala ang telemetry at video sa laptop

1. Pumunta sa **Mga ground station**. May isang walang lamang destination card na.
2. Ilagay ang **Pangalan**, halimbawa `Laptop`.
3. Sa **Destination IP o Host**, ilagay ang IPv4 address ng laptop mo, halimbawa `192.168.1.20`, at pindutin ang Enter. Kapag may berdeng check, naka-save na ito.
4. Iwanan ang **Telemetry port** sa `14550` at ang **Port ng Video** sa `5600`.
5. I-on ang toggle na **I-enable ang Telemetry**.
6. I-on ang toggle na **I-enable ang Video** kung may camera ka.

Awtomatikong sine-save ang mga field kapag umalis ka sa bawat isa. Walang Save button.

## 4. Simulan ang camera

Laktawan ito kung wala kang camera.

1. Pumunta sa **Camera → Mga setting ng camera**.
2. Itakda ang **I-enable ang Camera?** sa **Oo**.
3. I-click ang slot na **CAM 1** at piliin ang camera mo, halimbawa *Raspberry Pi Camera - imx708 (CSI)* o ang USB webcam mo.
4. Sa ilalim ng **Mga setting ng camera**, pumili ng **Resolution**. Magsimula sa `1280x720` o sa pinakamalapit na sukat na kayang ibigay ng camera mo.
5. Iwanan ang **Piliin ang FPS** sa **Auto**, at ang **Bitrate** sa `0` (auto).
6. Sa ilalim ng **Mga setting ng stream**, lagyan ng tsek ang **I-enable ang Live Preview?** at piliin ang **Simulan**. Ipinapakita ng **Live preview** ang larawan.

## 5. Buksan ang ground station mo

**QGroundControl**

Nakikinig ang QGroundControl sa UDP 14550 bilang default, kaya kusang lumalabas ang drone sa loob ng ilang segundo.

Para sa video: i-click ang **Q** icon → **Application Settings** → **Video** (sa mas lumang bersyon, ang seksyong **Video** sa ilalim ng **General**). Itakda ang **Source** sa **UDP h.264 Video Stream** at panatilihin ang default na UDP port na `5600`. Lalabas ang video sa Fly view.

**Mission Planner**

Sa kanang itaas, piliin ang **UDP**, piliin ang **Connect** at tanggapin ang port na `14550`.

![Flight Data view ng Mission Planner na nakakonekta sa UDP: sa kanang itaas na connection box ay makikita ang UDP, ang link na UDP14550-1-QUADRO at ang button na DISCONNECT; ipinapakita ng HUD ang DISARMED, Unhealthy AHRS at GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Mission Planner na nakakonekta sa UDP 14550: ipinapakita ng connection box (kanang itaas) ang link at ang DISCONNECT. Test bench na walang GPS, kaya Unhealthy AHRS at GPS: No Fix sa HUD.*

Para sa video: i-right-click ang HUD → **Video** → **Set GStreamer Source**, at i-paste ang:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Kumpletong gabay na may screenshot at ayos: [Mission Planner](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/qgroundcontrol/), [Android](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/android/), at GStreamer sa [Windows](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/gstreamer-linux/) o [macOS](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/gstreamer-macos/).

> **Firewall ng Windows**
>
> Hinaharangan ng Windows ang papasok na UDP maliban kung humiling ang app ng exception. Kung hindi dumarating ang telemetry o video, payagan ang Mission Planner o QGroundControl sa firewall para sa **private at public** na network, o buksan ang UDP 14550 at 5600.

Mayroon ka na ngayong telemetry at video sa local network mo. Ang row na **Ground station** sa dashboard ay nagbabasa ng *Nagpapadala · … packets/s*.

## 6. Lumipad sa 4G/LTE

Sa cellular network, walang address na maaabot ng laptop mo ang drone, kaya parehong sumasali sa iisang VPN. Kasama sa license mo ang Fleet Manager VPN.

1. Isaksak ang modem. Sa **Modem**, itakda ang **Uri ng modem** sa **HiLink** o **Traditional (PPP)**. Iwanang walang laman ang **Access Point Name (Opsyonal)**: hahanapin ng UAVcast-Pro ang APN. Tingnan ang [Cellular modem](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/cellular-modem/).
2. Mag-sign in sa [Fleet Manager](https://fleet-manager.uavmatrix.com/), buksan ang **Network**, at piliin ang **I-enable ang VPN network** kung hindi pa ito naka-on.
3. I-pair ang drone: sa UAVcast-Pro, pumunta sa **Pamamahala → Pamamahala ng fleet → Ikonekta sa Fleet Manager**, tapos ilagay ang code sa Fleet Manager sa ilalim ng **Fleet → I-pair ang device**. Panatilihing naka-check ang **I-enable ang VPN para sa UAV na ito**.
4. Ilagay ang laptop sa VPN: mag-install ng Tailscale at patakbuhin ang **Command ng koneksyon ng GCS** mula sa page na **Network** ng Fleet Manager, tapos markahan ang laptop bilang **Ground Control Station (GCS)**.
5. Sa **Network → Mga stream binding**, magdagdag ng binding mula sa drone papunta sa laptop. Ipinapadala ng Fleet Manager ang destination sa drone, at ipinapakita ng column na **Mga port** kung aling mga port ang dapat pakinggan.
6. Sa **Mga network**, piliin ang **Priyoridad ang Modem (Outdoor Mode)** para dumaan ang trapiko sa modem kapag nawala ang Wi-Fi.

Kumpletong gabay: [Lumipad nang lampas sa visual range sa 4G](https://docs.uavmatrix.com/fil/guides/bvlos-4g/). May sarili ka nang Tailscale o ZeroTier network? Sumali na lang ang drone at ang laptop doon, at gamitin ang VPN IP ng laptop bilang destination. Tingnan ang [VPN](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/vpn/).

> **Mag-set ng GCS failsafe bago lumipad sa LTE**
>
> Nawawala ang koneksyon sa cellular. Siguraduhing may naka-configure na GCS failsafe ang flight controller (`FS_GCS_ENABLE` sa ArduPilot, `NAV_DLL_ACT` sa PX4). Ipinapakita ng top bar ang **Naka-enable ang GCS failsafe** o **Naka-disable ang GCS failsafe**.

## Mga susunod na hakbang

- [Dalawang camera, RC switching at dual stream](https://docs.uavmatrix.com/fil/uavcast-pro/camera/multi-camera/)
- [I-record ang bawat lipad sa drone](https://docs.uavmatrix.com/fil/uavcast-pro/camera/recordings/)
- [RTK corrections sa 4G gamit ang NTRIP](https://docs.uavmatrix.com/fil/uavcast-pro/flight-controller/ntrip-rtk/)
- [I-pair ang drone sa Fleet Manager](https://docs.uavmatrix.com/fil/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/fil/get-started/quick-start/
