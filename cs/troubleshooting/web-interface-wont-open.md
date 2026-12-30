# Webové rozhraní se neotevře

> Po instalaci nejde otevřít UAVcast-Pro na adrese http://device-ip? Najděte správnou adresu, zkontrolujte službu uavcast-web, port serveru a port 80.

Instalátor doběhl, ale `http://<device-ip>/` vyprší, odmítne spojení, nebo ukáže stránku jiného programu.

| Co vidíte | Pravděpodobná příčina | Začněte u |
| --- | --- | --- |
| Časový limit, nebo se stránka nikdy nenačte | Špatná adresa, nebo váš počítač je v jiné síti | [Kontrola 1](https://docs.uavmatrix.com/cs/troubleshooting/web-interface-wont-open/#check-1) |
| Spojení odmítnuto | Webová služba neběží | [Kontrola 2](https://docs.uavmatrix.com/cs/troubleshooting/web-interface-wont-open/#check-2) |
| Jiná webová stránka, například nginx nebo Apache | Port 80 používá něco jiného | [Kontrola 3](https://docs.uavmatrix.com/cs/troubleshooting/web-interface-wont-open/#check-3) |
| Fungovalo dřív, po změně nastavení přestalo | Změnil se port serveru | [Kontrola 4](https://docs.uavmatrix.com/cs/troubleshooting/web-interface-wont-open/#check-4) |
| Načte se, ale každá stránka přeskočí na Aplikace | Zatím není aktivní licence | [Kontrola 5](https://docs.uavmatrix.com/cs/troubleshooting/web-interface-wont-open/#check-5) |

## Kontrola 1: Použijte správnou adresu

Webové rozhraní běží ve výchozím stavu na **portu 80**, takže adresa je jen `http://<device-ip>/`.

1. Najděte IP adresu zařízení. Instalátor ji vypíše na konci. Na zařízení můžete také spustit `hostname -I`.
2. Na Raspberry Pi s výchozím názvem hostitele zkuste `http://raspberrypi.local/`.
3. Používejte `http://`, ne `https://`. Webové rozhraní HTTPS neposkytuje.
4. Ujistěte se, že je váš počítač ve stejné síti jako zařízení, nebo ve stejné VPN. Přes 4G musíte použít VPN adresu dronu.

## Kontrola 2: Běží webová služba?

Na zařízení spusťte:

```bash
sudo systemctl status uavcast-web
```

Měla by hlásit **active (running)**. Pokud ne, spusťte ji a přečtěte si, proč se zastavila:

```bash
sudo systemctl restart uavcast-web
journalctl -u uavcast-web --since "1 hour ago"
```

Webové rozhraní potřebuje i služby na pozadí. Zkontrolujte je stejným způsobem: `uavcast-factory`, `mavlink-manager`, `uavcast-camera` a `redis-server`. Úplný seznam je v [Služby a soubory](https://docs.uavmatrix.com/cs/reference/services-and-files/).

## Kontrola 3: Port 80 už je obsazen

Pokud je na zařízení nainstalován jiný webový server, může port 80 držet. Zjistěte, kdo naslouchá:

```bash
sudo ss -ltnp | grep ':80 '
```

Zastavte a zakažte ten jiný server (například `sudo systemctl disable --now nginx`) a pak restartujte `uavcast-web`.

## Kontrola 4: Změnil se port serveru

**Aplikace → Nastavení → Port serveru** přesune webové rozhraní na jiný port a adresa je potom `http://<device-ip>:<port>/`. Pokud port nevíte, přečtěte si ho na zařízení:

```bash
grep SERVER_PORT /etc/systemd/system/uavcast-web.service
```

## Kontrola 5: Každá stránka přeskakuje na Aplikace

To je očekávané, dokud na zařízení není aktivní licence. Aktivujte ji v **Aplikace → Správa licencí**. Pokud to selže, viz [Licenci nelze aktivovat](https://docs.uavmatrix.com/cs/troubleshooting/license-activation-failed/).

## Kontrola 6: Instalátor nedoběhl

Pokud `uavcast-web` neexistuje (`Unit uavcast-web.service could not be found`), instalace se zastavila brzy. Viz [Instalace selže](https://docs.uavmatrix.com/cs/troubleshooting/installation-fails/).

## Pořád nic?

Pošlete výstup příkazu `systemctl status uavcast-web` a `journalctl -u uavcast-web --since yesterday`, a také `/opt/uavcast-pro/installer.log`, na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Související: [Instalace UAVcast-Pro](https://docs.uavmatrix.com/cs/get-started/installation/) · [Nastavení aplikace](https://docs.uavmatrix.com/cs/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/cs/troubleshooting/web-interface-wont-open/
