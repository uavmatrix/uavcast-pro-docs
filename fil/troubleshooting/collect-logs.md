# Mangolekta ng log para sa support

> I-download ang log archive ng UAVcast-Pro kasama ang diagnostics.txt mula sa Application, Logging, o sa SSH, at ipadala ito sa support ng UAVmatrix kasama ang tamang detalye.

Isang log download lang ang sumasagot sa karamihan ng tanong na itatanong ng support. Bawat archive ay may kasamang service log na pipiliin mo at snapshot na `diagnostics.txt`: version, OS at board, mga setting, ang nabuong telemetry router config, mga serial device at kung sino ang gumagamit nito, at mga power at USB event mula sa kernel. Hindi kailanman kasama ang mga password, key, at token.

## I-download mula sa web interface

1. Pumunta sa **Application** at mag-scroll pababa sa **Logging**.
2. Sa unang listahan, iwan ang **Lahat ng Log**, o piliin ang service na tumutugma sa problema (tingnan ang table).
3. Sa pangalawang listahan, pumili ng time range na sakop ang problema. Ang default ay **Huling 2 oras**.
4. Pindutin ang **I-download**. Ise-save ng browser mo ang isang `.zip` file.

![Card na Logging sa pahina ng Application, nakatakda sa Lahat ng Log ang listahan ng log, sa Huling 2 oras ang time range, at ang button na I-download](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--logging.webp)

*Application → Logging na may napiling Lahat ng Log at Huling 2 oras.*

| Problema | Piliin sa listahan ng log |
| --- | --- |
| Link ng flight controller, walang heartbeat, walang telemetry | **Mavlink Manager** |
| Camera, video, preview | **Camera Server** |
| Modem, cellular | **Modem Manager** |
| ZeroTier, Tailscale | **VPN Manager** |
| RTK, NTRIP | **NTRIP Client** |
| License | **Pamamahala ng License** |
| Dynamic DNS | **DNS Manager** |
| Installation | **Application Installer** |
| Hindi sigurado | **Lahat ng Log** |

Admin lang ang puwedeng mag-download ng log. Binubura ng **Burahin ang Lahat ng Log** ang bawat log file at hindi na ito mababawi, kaya i-download muna ang mga ito.

## Mula sa command line

Kung hindi bumubukas ang web interface, mangolekta ng log sa pamamagitan ng SSH:

```bash
sudo tar czf ~/uavcast-logs.tar.gz /opt/uavcast-pro/logs /opt/uavcast-pro/installer.log
journalctl -u uavcast-web -u uavcast-factory -u mavlink-manager -u uavcast-camera --since "2 hours ago" > ~/uavcast-journal.txt
```

Kopyahin ang dalawang file sa computer mo, halimbawa gamit ang `scp`.

## Ipadala sa support

I-email ang **[support@uavmatrix.com](mailto:support@uavmatrix.com)** at isama ang:

- ang log archive,
- ang bersyon ng UAVcast-Pro mo (nakalagay sa ibaba ng sidebar),
- ang board, OS, flight controller, camera, at modem na gamit mo,
- kung ano ang inaasahan mo, kung ano ang nangyari, at ang mga nasubukan mo na mula sa mga pahinang ito.

Puwede ka ring magtanong sa [UAVmatrix Discord](https://discord.gg/xwqMTXh). Huwag mag-post ng log file sa publiko: naglalaman ang mga ito ng IP address at pangalan ng device.

Kaugnay: [Mga setting ng application](https://docs.uavmatrix.com/fil/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/fil/troubleshooting/collect-logs/
