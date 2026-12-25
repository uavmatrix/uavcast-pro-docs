# Hindi bumubukas ang web interface

> Hindi mabuksan ang UAVcast-Pro sa http://device-ip pagkatapos mag-install? Hanapin ang tamang address, suriin ang uavcast-web service, ang server port, at port 80.

Natapos ang installer, pero nagta-timeout ang `http://<device-ip>/`, tumatanggi ang connection, o may ibang page ng ibang program na lumalabas.

| Ano ang makikita mo | Malamang na sanhi | Magsimula sa |
| --- | --- | --- |
| Timeout, o hindi nag-l-load ang page | Maling address, o nasa ibang network ang computer mo | [Pagsusuri 1](https://docs.uavmatrix.com/fil/troubleshooting/web-interface-wont-open/#check-1) |
| Connection refused | Hindi tumatakbo ang web service | [Pagsusuri 2](https://docs.uavmatrix.com/fil/troubleshooting/web-interface-wont-open/#check-2) |
| Ibang web page, halimbawa nginx o Apache | May ibang gumagamit ng port 80 | [Pagsusuri 3](https://docs.uavmatrix.com/fil/troubleshooting/web-interface-wont-open/#check-3) |
| Gumana dati, tumigil pagkatapos ng pagbabago sa setting | Nabago ang server port | [Pagsusuri 4](https://docs.uavmatrix.com/fil/troubleshooting/web-interface-wont-open/#check-4) |
| Nag-load, pero lahat ng page ay napupunta sa Application | Wala pang aktibong license | [Pagsusuri 5](https://docs.uavmatrix.com/fil/troubleshooting/web-interface-wont-open/#check-5) |

## Suriin 1: Gamitin ang tamang address

Tumatakbo ang web interface sa **port 80** bilang default, kaya `http://<device-ip>/` lang ang address.

1. Hanapin ang IP ng device. Ipinapakita ito ng installer sa dulo. Sa device, puwede mo ring patakbuhin ang `hostname -I`.
2. Sa Raspberry Pi na may default na hostname, subukan ang `http://raspberrypi.local/`.
3. Gamitin ang `http://`, hindi `https://`. Hindi nagseserve ng HTTPS ang web interface.
4. Tiyaking nasa parehong network ang computer mo at ang device, o nasa parehong VPN. Sa 4G, kailangan mong gamitin ang VPN address ng drone.

## Suriin 2: Tumatakbo ba ang web service?

Sa device, patakbuhin ang:

```bash
sudo systemctl status uavcast-web
```

Dapat nakasaad ang **active (running)**. Kung hindi, simulan ito at basahin kung bakit ito tumigil:

```bash
sudo systemctl restart uavcast-web
journalctl -u uavcast-web --since "1 hour ago"
```

Kailangan din ng web interface ang mga background service. Suriin ang mga ito sa parehong paraan: `uavcast-factory`, `mavlink-manager`, `uavcast-camera`, at `redis-server`. Kumpleto ang listahan sa [Mga service at file](https://docs.uavmatrix.com/fil/reference/services-and-files/).

## Suriin 3: Gamit na ang port 80

Kung may naka-install na ibang web server sa device, maaaring hawak nito ang port 80. Alamin kung sino ang nakikinig:

```bash
sudo ss -ltnp | grep ':80 '
```

Ihinto at i-disable ang kabilang server (halimbawa `sudo systemctl disable --now nginx`), saka i-restart ang `uavcast-web`.

## Suriin 4: Nabago ang server port

Inililipat ng **Application → Mga setting → Port ng server** ang web interface sa ibang port, at magiging `http://<device-ip>:<port>/` ang address. Kung hindi mo na maalala ang port, basahin ito sa device:

```bash
grep SERVER_PORT /etc/systemd/system/uavcast-web.service
```

## Suriin 5: Lahat ng page ay napupunta sa Application

Inaasahan ito hangga't walang aktibong license sa device. I-activate ito sa ilalim ng **Application → Pamamahala ng License**. Kung pumalya iyon, tingnan ang [Hindi mag-activate ang license](https://docs.uavmatrix.com/fil/troubleshooting/license-activation-failed/).

## Suriin 6: Hindi natapos ang installer

Kung wala ang `uavcast-web` (`Unit uavcast-web.service could not be found`), maagang huminto ang installation. Tingnan ang [Pumapalya ang pag-install](https://docs.uavmatrix.com/fil/troubleshooting/installation-fails/).

## Wala pa ring nangyayari?

Ipadala ang output ng `systemctl status uavcast-web` at `journalctl -u uavcast-web --since yesterday`, pati ang `/opt/uavcast-pro/installer.log`, sa **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Kaugnay: [I-install ang UAVcast-Pro](https://docs.uavmatrix.com/fil/get-started/installation/) · [Mga setting ng application](https://docs.uavmatrix.com/fil/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/fil/troubleshooting/web-interface-wont-open/
