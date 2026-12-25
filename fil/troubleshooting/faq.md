# Mga madalas itanong

> Maikling sagot tungkol sa hardware ng UAVcast-Pro, LTE modem, ground station, port, offline na paggamit, licensing, update, pag-record, at pag-pair sa Fleet Manager.

## Hardware at setup

### Kailangan ko ba ng LTE modem?

Hindi. Gumagana ang UAVcast-Pro sa anumang IP connection: 4G/LTE, Wi-Fi, o Ethernet. Ang modem ang nagpapahintulot na lumipad nang lampas sa saklaw ng Wi-Fi. Maraming operator ang nagte-test sa Wi-Fi at lumilipat sa modem bago lumipad, sa pamamagitan ng **Mga network → Priyoridad ng Network → Priyoridad ang Modem (Outdoor Mode)**.

### Anong computer ang puwedeng magpatakbo ng UAVcast-Pro?

Anumang 64-bit na Linux board o PC na arm64 o amd64 na may Raspberry Pi OS, Debian, o Ubuntu: Raspberry Pi Zero 2 W, 3, 4 at 5, NVIDIA Jetson, Orange Pi, at x86 mini PC. Ang komportableng pagpipilian para sa video ay Raspberry Pi 4 o 5. Tingnan ang [Suportadong hardware](https://docs.uavmatrix.com/fil/reference/supported-hardware/).

### Anong flight controller ang suportado?

Anumang flight controller na nagsasalita ng MAVLink sa USB o TELEM port: ArduPilot (Copter, Plane, Rover, VTOL, at iba pang uri ng sasakyan) at PX4, sa mga board ng pamilyang Pixhawk at Cube, Matek at katulad nito. Gumagana ang telemetry, video, at routing papunta sa ground station sa lahat ng ito. Ang mga button ng flight mode sa Flight Map at sa Fleet Manager ay gumagamit ng mga pangalan ng mode ng ArduPilot; sa PX4, baguhin ang mode mula sa ground station mo.

### Puwede ba akong kumonekta sa USB port ng flight controller?

Puwede, at ito ang pinakasimpleng paraan: isaksak lang ito at iwanang naka-**Automatic** ang **Port**. Gumamit ng maikling cable na may dalang data. Tingnan ang [Walang MAVLink heartbeat](https://docs.uavmatrix.com/fil/troubleshooting/no-mavlink-heartbeat/) kung hindi ito nahanap.

## Ground station at network

### Anong ground station ang gumagana?

Anumang software na tumatanggap ng MAVLink sa UDP, kasama ang QGroundControl, Mission Planner, at MAVProxy. Ang video ay H.264 sa RTP/UDP, na diretsong ipinapakita ng QGroundControl at Mission Planner. Gumagana rin ang GStreamer at VLC: tingnan ang [Ground station at video](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/).

### Puwede bang manood ang ilang ground station nang sabay?

Oo. Magdagdag ng isang destination bawat computer sa ilalim ng **Mga ground station**, bawat isa ay may sariling switch para sa video at telemetry. Gamitin ang **Read only** para sa mga station na dapat manood lang. Tingnan ang [I-stream sa maraming ground station](https://docs.uavmatrix.com/fil/guides/multiple-ground-stations/).

### Anong port ang ginagamit ng UAVcast-Pro?

Bilang default, napupunta ang telemetry sa UDP **14550** at ang video sa UDP **5600** sa bawat ground station. Ang pangalawang camera ay gumagamit ng video port + 1, at ang audio ay video port + 2. Ang web interface ay nasa port **80**. Kumpleto ang listahan sa [Mga port at protocol](https://docs.uavmatrix.com/fil/reference/ports-and-protocols/).

### Kailangan ko ba ng port forwarding sa router ko?

Hindi. Sa 4G, ilagay ang drone at ground station sa iisang VPN: ang VPN ng Fleet Manager (kasama sa license mo), o sarili mong Tailscale o ZeroTier network. Ipinapadala ng drone ang telemetry at video sa VPN address ng ground station. Tingnan ang [Lumipad nang lampas sa visual range sa 4G](https://docs.uavmatrix.com/fil/guides/bvlos-4g/).

### Puwede pa rin ba akong kumonekta sa TCP 5760?

Hindi. Mula v6.5.0, sarado na ang TCP 5760 para ang mga ground station na idinagdag mo lang ang makakatanggap ng data. Idagdag ang computer mo bilang destination at gumamit ng UDP.

### Gumagana ba ito nang walang internet?

Oo. Nagsisimula ang koneksyon sa flight controller, telemetry, at video pagka-power-on nang hindi naghihintay ng internet, kaya gumagana ang lokal na Wi-Fi network o radio link. Kailangan ng internet nang isang beses ang pag-activate ng license. Pagkatapos nito, hindi nila dinidisable ang device dahil lang sa nabigong license check dahil sa nawalang koneksyon.

## License at account

> Kailangan mo ng license ng UAVcast-Pro para ma-activate ang drone. Bumili ng isa sa UAVmatrix store.
>
> [Bilhin ang UAVcast-Pro](https://uavmatrix.com/fil/checkout) · [Tingnan ang mga plano at presyo](https://uavmatrix.com/fil/products)

### Hindi mag-activate ang license ko. Ano ang gagawin?

Tingnan ang [Hindi mag-activate ang license](https://docs.uavmatrix.com/fil/troubleshooting/license-activation-failed/). Karaniwang sanhi ang maling na-type na key, walang bakanteng device slot, o walang internet sa device.

### Ano ang mangyayari kapag nag-expire ang license ko?

Naka-lock ang UAVcast-Pro: ang web interface ay bumubukas lang sa **Application**, at humihinto ang telemetry, video, at iba pang service hanggang i-renew mo. I-renew ito sa store bago ang expiry date, saka i-validate ang key sa drone. Tingnan ang [Kapag nag-expire ang license](https://docs.uavmatrix.com/fil/get-started/license-activation/#when-a-license-expires).

### Kasama ba ang Fleet Manager sa license ko?

Oo. Kasama ang Fleet Manager, pati ang VPN nito, sa UAVcast-Pro license mo nang walang dagdag na bayad.

### Pinalitan ko ang SD card. Kailangan ko ba ng bagong license?

Hindi, pero bilang bagong device ang tingin dito at kumukuha ito ng isang slot. I-unregister ang lumang entry sa ilalim ng **Application → Pamamahala ng License → Mga na-activate na device**.

### Hiwalay bang produkto ang Fleet Manager?

Ang Fleet Manager ay web dashboard ng UAVmatrix para sa pamamahala ng maraming drone sa [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/). Kasama ito sa UAVcast-Pro license mo. Mag-sign in gamit ang uavmatrix.com account mo, at ang bawat drone na ipi-pair mo ay nangangailangan ng aktibong UAVcast-Pro license na pag-aari ng isang miyembro ng organisasyon mo. Tingnan ang [Fleet Manager](https://docs.uavmatrix.com/fil/fleet-manager/).

### Paano ko ipi-pair ang drone sa Fleet Manager?

Sa UAVcast-Pro, buksan ang **Pamamahala ng fleet** at pindutin ang **Ikonekta sa Fleet Manager**. Ilagay ang 8-digit na code sa Fleet Manager sa ilalim ng **Fleet → I-pair ang device** sa loob ng 5 minuto. Tingnan ang [I-pair ang unang UAV mo](https://docs.uavmatrix.com/fil/fleet-manager/pair-uav/) at, kung pumalpak ito, ang [Di-wastong o nag-expire na pairing code](https://docs.uavmatrix.com/fil/troubleshooting/pairing-code-invalid/).

## Mga update at data

### Paano ko i-update ang UAVcast-Pro?

Pumunta sa **Application → I-update ang Application**, pumili ng version sa **Piliin ang version na i-a-update**, at pindutin ang **I-update ngayon**. Kung nagpapakita ang card ng **Naghihintay ng Restart**, pindutin ang **I-restart ngayon**. Puwede mo ring patakbuhin ulit ang installer.

### Puwede ko bang i-import ang mga setting mula v4 o v5?

Hindi. Gumagamit ang v6 ng bagong database, kaya i-set up ulit ito pagkatapos ng fresh install. Sa loob ng v6, gamitin ang **Application → Database → I-backup ang Database** at **I-restore ang Database** para ilipat ang mga setting sa pagitan ng mga install.

### Puwede bang mag-record ng video ang UAVcast-Pro?

Oo, mula v6.5.1. Nagre-record ito ng camera 1 at 2 mula sa flight map, o awtomatiko habang naka-arm ang drone, kasama ang telemetry log. Tingnan ang [I-record ang mga flight at i-review ang mga ito](https://docs.uavmatrix.com/fil/guides/recording-flight-review/).

### Saan itinatago ng UAVcast-Pro ang mga file nito?

Sa ilalim ng `/opt/uavcast-pro`: ang database na `uavcast.db`, at ang mga folder na `logs/`, `recordings/`, at `missions/`. Tingnan ang [Mga service at file](https://docs.uavmatrix.com/fil/reference/services-and-files/).

### Nakalimutan ko ang admin password.

Walang password reset sa web interface. Puwedeng burahin ng ibang admin ang user mo sa ilalim ng **Mga user** at gawin itong muli. Kung ikaw lang ang admin, hindi ito maaayos nang mag-isa: makipag-ugnayan sa **[support@uavmatrix.com](mailto:support@uavmatrix.com)** kasama ang mga detalyeng nakalista sa [Nakalimutan ang admin password](https://docs.uavmatrix.com/fil/uavcast-pro/users/#forgot-the-admin-password).

### Saan ako makakakuha ng tulong?

Mangolekta ng mga log gaya ng nakasaad sa [Mangolekta ng log para sa support](https://docs.uavmatrix.com/fil/troubleshooting/collect-logs/) at mag-email sa **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, o magtanong sa [UAVmatrix Discord](https://discord.gg/xwqMTXh).

Source: https://docs.uavmatrix.com/fil/troubleshooting/faq/
