# Webové rozhranie sa neotvára

> Nedá sa otvoriť UAVcast-Pro na http://device-ip po inštalácii? Nájdite správnu adresu, skontrolujte službu uavcast-web, port servera a port 80.

Inštalátor skončil, ale `http://<device-ip>/` vyprší na časovom limite, odmietne spojenie alebo zobrazí stránku iného programu.

| Čo vidíte | Pravdepodobná príčina | Začnite na |
| --- | --- | --- |
| Časový limit alebo stránka sa nikdy nenačíta | Zlá adresa alebo váš počítač je v inej sieti | [Kontrola 1](https://docs.uavmatrix.com/sk/troubleshooting/web-interface-wont-open/#check-1) |
| Connection refused | Webová služba nebeží | [Kontrola 2](https://docs.uavmatrix.com/sk/troubleshooting/web-interface-wont-open/#check-2) |
| Iná webová stránka, napríklad nginx alebo Apache | Port 80 používa iný server | [Kontrola 3](https://docs.uavmatrix.com/sk/troubleshooting/web-interface-wont-open/#check-3) |
| Fungovalo predtým, po zmene nastavení prestalo | Zmenil sa port servera | [Kontrola 4](https://docs.uavmatrix.com/sk/troubleshooting/web-interface-wont-open/#check-4) |
| Načíta sa, ale každá stránka vás presmeruje na Aplikácia | Zatiaľ nie je aktívna žiadna licencia | [Kontrola 5](https://docs.uavmatrix.com/sk/troubleshooting/web-interface-wont-open/#check-5) |

## Kontrola 1: Použite správnu adresu

Webové rozhranie beží predvolene na **porte 80**, takže adresa je len `http://<device-ip>/`.

1. Zistite IP adresu zariadenia. Inštalátor ju vypíše na konci. Na zariadení môžete použiť aj `hostname -I`.
2. Na Raspberry Pi s predvoleným názvom hostiteľa skúste `http://raspberrypi.local/`.
3. Použite `http://`, nie `https://`. Webové rozhranie HTTPS neposkytuje.
4. Uistite sa, že váš počítač je v rovnakej sieti ako zariadenie alebo vo VPN. Cez 4G musíte použiť VPN adresu dronu.

## Kontrola 2: Beží webová služba?

Na zariadení spustite:

```bash
sudo systemctl status uavcast-web
```

Malo by hlásiť **active (running)**. Ak nie, spustite ju a zistite, prečo sa zastavila:

```bash
sudo systemctl restart uavcast-web
journalctl -u uavcast-web --since "1 hour ago"
```

Webové rozhranie potrebuje aj služby na pozadí. Skontrolujte ich rovnako: `uavcast-factory`, `mavlink-manager`, `uavcast-camera` a `redis-server`. Úplný zoznam je v [Služby a súbory](https://docs.uavmatrix.com/sk/reference/services-and-files/).

## Kontrola 3: Port 80 je už obsadený

Ak je na zariadení nainštalovaný iný webový server, môže držať port 80. Zistite, kto počúva:

```bash
sudo ss -ltnp | grep ':80 '
```

Zastavte a vypnite druhý server (napríklad `sudo systemctl disable --now nginx`) a potom reštartujte `uavcast-web`.

## Kontrola 4: Port servera bol zmenený

**Aplikácia → Nastavenia → Port servera** presunie webové rozhranie na iný port a adresa bude `http://<device-ip>:<port>/`. Ak si port nepamätáte, prečítajte ho na zariadení:

```bash
grep SERVER_PORT /etc/systemd/system/uavcast-web.service
```

## Kontrola 5: Každá stránka ide na Aplikácia

To je očakávané, kým na zariadení nie je aktívna licencia. Aktivujte ju v **Aplikácia → Správa licencií**. Ak to nepôjde, pozrite si [Licenciu sa nedarí aktivovať](https://docs.uavmatrix.com/sk/troubleshooting/license-activation-failed/).

## Kontrola 6: Inštalátor sa nedokončil

Ak `uavcast-web` neexistuje (`Unit uavcast-web.service could not be found`), inštalácia sa zastavila skoro. Pozrite si [Inštalácia zlyháva](https://docs.uavmatrix.com/sk/troubleshooting/installation-fails/).

## Stále to nejde?

Pošlite výstup príkazu `systemctl status uavcast-web` a `journalctl -u uavcast-web --since yesterday` a súbor `/opt/uavcast-pro/installer.log` na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Súvisiace: [Inštalácia UAVcast-Pro](https://docs.uavmatrix.com/sk/get-started/installation/) · [Nastavenia aplikácie](https://docs.uavmatrix.com/sk/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/sk/troubleshooting/web-interface-wont-open/
