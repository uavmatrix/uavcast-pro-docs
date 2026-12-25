# Mga service, file at opsyon ng installer

> Ang mga systemd service na ini-install ng UAVcast-Pro, kung saan nito itinatago ang database, log at recording, mga opsyon ng installer para sa version, at mga kapaki-pakinabang na SSH command.

Para ito kapag nagtatrabaho ka sa device sa pamamagitan ng SSH: kung aling mga service ang bumubuo sa UAVcast-Pro, kung nasaan ang mga file nito, at kung paano mag-install ng partikular na version.

## Mga service

Tumatakbo ang UAVcast-Pro bilang hanay ng mga systemd service. Awtomatikong nagre-restart ang bawat isa kapag pumalya.

| Service | Ano ang ginagawa |
| --- | --- |
| `uavcast-web` | Ang web interface (Node.js). Nakikinig sa port 80 maliban kung binago mo ang **Port ng server**. |
| `uavcast-factory` | Background API: license, modem, VPN, network, log, storage ng recording at koneksyon sa Fleet Manager. |
| `mavlink-manager` | Link ng flight controller at telemetry router papunta sa mga ground station. Nagsisimula nang hindi naghihintay ng internet. |
| `uavcast-camera` | Pagkuha ng camera, H.264 encoding, at UDP video stream. Nagsisimula nang hindi naghihintay ng internet. |
| `mediamtx` | Media server para sa preview sa browser, RTSP at mga recording. |
| `uavcast-ntrip` | NTRIP client para sa RTK correction. |
| `uavcast-dns` | Dynamic DNS updater. |
| `redis-server` | Internal message bus na kailangan ng iba pang service. |
| `zerotier-one`, `tailscaled` | VPN client, na ini-install ng installer ng UAVcast-Pro. |

Mga kapaki-pakinabang na command:

```bash
sudo systemctl status uavcast-web            # tumatakbo ba?
sudo systemctl restart uavcast-camera        # i-restart ang isang service
journalctl -u mavlink-manager -f             # sundan nang live ang log ng service
journalctl -u uavcast-web --since yesterday  # basahin ang mga kamakailang history
```

## Mga file at folder

Nasa ilalim ng `/opt/uavcast-pro` ang lahat.

| Path | Laman |
| --- | --- |
| `/opt/uavcast-pro/uavcast.db` | Settings database (SQLite). I-back up ito mula sa **Application → Database → I-backup ang Database**. |
| `/opt/uavcast-pro/logs/` | Mga service log, awtomatikong nire-rotate. I-download ang mga ito mula sa **Application → Logging**. |
| `/opt/uavcast-pro/recordings/` | Mga recording ng camera at telemetry log sa internal storage (maliban kung ang **Lokasyon ng storage** ay tumuturo sa USB drive o ibang folder). |
| `/opt/uavcast-pro/missions/` | Mga na-save na misyon. |
| `/opt/uavcast-pro/installer.log` | Log ng huling installation. |
| `/etc/systemd/system/uavcast-web.service` | Service ng web interface, kasama ang `SERVER_PORT`. |

## Mga opsyon ng installer

Iisang command lang ang installer. Patakbuhin ito ulit anumang oras para ayusin o i-update ang installation.

```bash
# I-install o i-update sa pinakabagong version
curl -fsSL https://install.uavmatrix.com | sudo bash

# Ilista ang mga version na available para sa architecture ng device na ito
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# I-install ang partikular na version
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

| Opsyon | Ibig sabihin |
| --- | --- |
| `-l` | Ilista ang mga available na version para sa architecture na ito (arm64 o amd64). |
| `-b <version>` | I-install ang version na iyon sa halip na ang pinakabago. |

Tinutukoy ng installer ang architecture at OS, ini-install ang mga system package, ZeroTier, Tailscale at ang mga camera package, kino-configure ang UART ng Raspberry Pi, inaayos ang mga service, at sinisimulan ang web interface. Nasa `/opt/uavcast-pro/installer.log` ang log nito.

Puwede ka ring mag-update mula sa web interface: **Application → I-update ang Application**, pumili ng version sa **Piliin ang version na i-a-update**, tapos **I-update ngayon**.

## Mga punto ng integration

Walang public REST API ang UAVcast-Pro. Para mag-integrate dito, gamitin ang:

- **MAVLink over UDP** papunta sa bawat destination ng ground station (port 14550 bilang default), para sa anumang software na may MAVLink.
- **Video** sa RTP/UDP (port 5600) o RTSP mula sa drone (port 8554). Tingnan ang [VLC at RTSP](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/vlc-and-rtsp/).
- **Mga injector** para itulak ang sarili mong sensor value sa MAVLink stream sa pamamagitan ng HTTP, UDP o serial. Tingnan ang [Mga injector](https://docs.uavmatrix.com/fil/uavcast-pro/flight-controller/injectors/).

Source: https://docs.uavmatrix.com/fil/reference/services-and-files/
