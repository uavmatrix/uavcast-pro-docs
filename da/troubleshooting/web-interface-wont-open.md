# Webgrænsefladen åbner ikke

> Kan du ikke åbne UAVcast-Pro på http://device-ip efter installationen? Find den rigtige adresse, og tjek uavcast-web-tjenesten, serverporten og port 80.

Installationsprogrammet blev færdigt, men `http://<device-ip>/` går i timeout, afvises eller viser en anden programs side.

| Hvad du ser | Sandsynlig årsag | Start ved |
| --- | --- | --- |
| Timeout, eller siden indlæses aldrig | Forkert adresse, eller din computer er på et andet netværk | [Tjek 1](https://docs.uavmatrix.com/da/troubleshooting/web-interface-wont-open/#check-1) |
| Forbindelse afvist | Webtjenesten kører ikke | [Tjek 2](https://docs.uavmatrix.com/da/troubleshooting/web-interface-wont-open/#check-2) |
| En anden webside, for eksempel nginx eller Apache | Noget andet bruger port 80 | [Tjek 3](https://docs.uavmatrix.com/da/troubleshooting/web-interface-wont-open/#check-3) |
| Virkede før, men stoppede efter en ændring af indstillinger | Serverporten er ændret | [Tjek 4](https://docs.uavmatrix.com/da/troubleshooting/web-interface-wont-open/#check-4) |
| Indlæses, men alle sider sender dig til Applikation | Ingen aktiv licens endnu | [Tjek 5](https://docs.uavmatrix.com/da/troubleshooting/web-interface-wont-open/#check-5) |

## Tjek 1: Brug den rigtige adresse

Webgrænsefladen kører på **port 80** som standard, så adressen er bare `http://<device-ip>/`.

1. Find enhedens IP. Installationsprogrammet skriver den ud til sidst. På enheden kan du også køre `hostname -I`.
2. På en Raspberry Pi med standardværtsnavnet prøver du `http://raspberrypi.local/`.
3. Brug `http://`, ikke `https://`. Webgrænsefladen serverer ikke HTTPS.
4. Sørg for, at din computer er på samme netværk som enheden, eller på samme VPN. Over 4G skal du bruge dronens VPN-adresse.

## Tjek 2: Kører webtjenesten?

Kør på enheden:

```bash
sudo systemctl status uavcast-web
```

Den skal vise **active (running)**. Hvis ikke, så start den, og læs hvorfor den stoppede:

```bash
sudo systemctl restart uavcast-web
journalctl -u uavcast-web --since "1 hour ago"
```

Webgrænsefladen har også brug for baggrundstjenesterne. Tjek dem på samme måde: `uavcast-factory`, `mavlink-manager`, `uavcast-camera` og `redis-server`. Den fulde liste findes i [Tjenester og filer](https://docs.uavmatrix.com/da/reference/services-and-files/).

## Tjek 3: Port 80 er allerede i brug

Er en anden webserver installeret på enheden, kan den optage port 80. Find ud af, hvem der lytter:

```bash
sudo ss -ltnp | grep ':80 '
```

Stop og deaktiver den anden server (for eksempel `sudo systemctl disable --now nginx`), og genstart derefter `uavcast-web`.

## Tjek 4: Serverporten er ændret

**Applikation → Indstillinger → Serverport** flytter webgrænsefladen til en anden port, og adressen bliver `http://<device-ip>:<port>/`. Kan du ikke huske porten, så læs den på enheden:

```bash
grep SERVER_PORT /etc/systemd/system/uavcast-web.service
```

## Tjek 5: Alle sider sender til Applikation

Det er forventet, indtil en licens er aktiv på enheden. Aktivér den under **Applikation → Licensadministration**. Mislykkes det, se [Licens aktiveres ikke](https://docs.uavmatrix.com/da/troubleshooting/license-activation-failed/).

## Tjek 6: Installationsprogrammet blev ikke færdigt

Findes `uavcast-web` ikke (`Unit uavcast-web.service could not be found`), stoppede installationen tidligt. Se [Installation fejler](https://docs.uavmatrix.com/da/troubleshooting/installation-fails/).

## Stadig ingen held?

Send outputtet af `systemctl status uavcast-web` og `journalctl -u uavcast-web --since yesterday` samt `/opt/uavcast-pro/installer.log` til **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Relateret: [Installér UAVcast-Pro](https://docs.uavmatrix.com/da/get-started/installation/) · [Applikationsindstillinger](https://docs.uavmatrix.com/da/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/da/troubleshooting/web-interface-wont-open/
