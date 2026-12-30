# Sběr logů pro podporu

> Stáhněte archiv logů UAVcast-Pro s diagnostics.txt z Aplikace, Logování nebo přes SSH a pošlete ho podpoře UAVmatrix se správnými údaji.

Jedno stažení logů odpoví na většinu otázek, které by se podpora jinak ptala. Každý archiv obsahuje servisní logy, které si vyberete, a snímek `diagnostics.txt`: verzi, OS a typ desky, nastavení, vygenerovanou konfiguraci směrovače telemetrie, sériová zařízení a to, který proces je drží, a události napájení a USB z jádra. Hesla, klíče a tokeny se nikdy nepřidávají.

## Stažení z webového rozhraní

1. Přejděte na **Aplikace** a sjeďte na **Logování**.
2. V prvním seznamu ponechte **Všechny logy**, nebo vyberte službu, která odpovídá problému (viz tabulka).
3. Ve druhém seznamu vyberte časový rozsah, který problém pokrývá. Výchozí je **Poslední 2 hodiny**.
4. Stiskněte **Stáhnout**. Prohlížeč uloží soubor `.zip`.

![Karta Logování na stránce Aplikace se seznamem logů nastaveným na Všechny logy, časovým rozsahem Poslední 2 hodiny a tlačítkem Stáhnout](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--logging.webp)

*Aplikace → Logování s vybranými Všechny logy a Poslední 2 hodiny.*

| Problém | Vyberte v seznamu logů |
| --- | --- |
| Spojení s řídicí jednotkou, žádný heartbeat, žádná telemetrie | **Správce Mavlink** |
| Kamera, video, náhled | **Server kamery** |
| Modem, mobilní síť | **Správce modemu** |
| ZeroTier, Tailscale | **Správce VPN** |
| RTK, NTRIP | **Klient NTRIP** |
| Licence | **Správa licencí** |
| Dynamický DNS | **Správce DNS** |
| Instalace | **Instalátor aplikací** |
| Nejste si jistí | **Všechny logy** |

Logy mohou stahovat jen správci. **Vyčistit všechny logy** smaže každý soubor logu a nelze to vrátit zpět, proto nejdřív stáhněte.

## Z příkazového řádku

Pokud se webové rozhraní neotevře, shromážděte logy přes SSH:

```bash
sudo tar czf ~/uavcast-logs.tar.gz /opt/uavcast-pro/logs /opt/uavcast-pro/installer.log
journalctl -u uavcast-web -u uavcast-factory -u mavlink-manager -u uavcast-camera --since "2 hours ago" > ~/uavcast-journal.txt
```

Zkopírujte oba soubory do počítače, například pomocí `scp`.

## Odeslání podpoře

Napište na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** a přidejte:

- archiv s logy,
- verzi UAVcast-Pro (zobrazenou dole v bočním panelu),
- desku, OS, řídicí jednotku, kameru a modem, které používáte,
- co jste čekali, co se stalo a co jste už zkusili podle těchto stránek.

Můžete se také zeptat v [Discordu UAVmatrix](https://discord.gg/xwqMTXh). Logy nezveřejňujte veřejně: obsahují IP adresy a názvy zařízení.

Související: [Nastavení aplikace](https://docs.uavmatrix.com/cs/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/cs/troubleshooting/collect-logs/
