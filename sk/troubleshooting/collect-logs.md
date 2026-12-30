# Zber záznamov pre podporu

> Stiahnite archív záznamov UAVcast-Pro so súborom diagnostics.txt z Aplikácia, Záznam alebo cez SSH a pošlite ho podpore UAVmatrix s potrebnými údajmi.

Jedno stiahnutie záznamov zodpovie väčšinu otázok, na ktoré by sa inak podpora pýtala. Každý archív obsahuje vybrané servisné záznamy a snímku `diagnostics.txt`: verziu, OS a dosku, nastavenia, vygenerovanú konfiguráciu telemetrického smerovača, sériové zariadenia a to, kto ich drží, a udalosti napájania a USB z jadra. Heslá, kľúče a tokeny sa nikdy nezahŕňajú.

## Stiahnutie z webového rozhrania

1. Prejdite na **Aplikácia** a posuňte sa k **Záznam**.
2. V prvom zozname nechajte **Všetky záznamy**, alebo vyberte službu, ktorá zodpovedá problému (pozrite si tabuľku).
3. V druhom zozname vyberte časové obdobie, ktoré pokrýva problém. Predvolené je **Posledné 2 hodiny**.
4. Kliknite na **Stiahnuť**. Prehliadač uloží súbor `.zip`.

![Karta Záznam na stránke Aplikácia so zoznamom záznamov nastaveným na Všetky záznamy, časovým rozsahom Posledné 2 hodiny a tlačidlom Stiahnuť](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--logging.webp)

*Aplikácia → Záznam so Všetky záznamy a Posledné 2 hodiny.*

| Problém | Vyberte v zozname záznamov |
| --- | --- |
| Spojenie s riadiacou jednotkou letu, žiadny heartbeat, žiadna telemetria | **Správca Mavlink** |
| Kamera, video, náhľad | **Server kamery** |
| Modem, mobilné dáta | **Správca modemu** |
| ZeroTier, Tailscale | **Správca VPN** |
| RTK, NTRIP | **Klient NTRIP** |
| Licencia | **Správa licencií** |
| Dynamické DNS | **Správca DNS** |
| Inštalácia | **Inštalátor aplikácií** |
| Neviete, čo je problém | **Všetky záznamy** |

Záznamy môžu sťahovať iba správcovia. **Odstrániť všetky záznamy** odstráni každý súbor záznamu a nedá sa vrátiť späť, preto ich najprv stiahnite.

## Z príkazového riadka

Ak sa webové rozhranie neotvorí, zozbierajte záznamy cez SSH:

```bash
sudo tar czf ~/uavcast-logs.tar.gz /opt/uavcast-pro/logs /opt/uavcast-pro/installer.log
journalctl -u uavcast-web -u uavcast-factory -u mavlink-manager -u uavcast-camera --since "2 hours ago" > ~/uavcast-journal.txt
```

Oba súbory skopírujte do počítača, napríklad pomocou `scp`.

## Odošlite ich podpore

Napíšte e-mail na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** a pridajte:

- archív záznamov,
- verziu UAVcast-Pro (zobrazenú v dolnej časti bočného panela),
- dosku, OS, riadiacu jednotku letu, kameru a modem, ktoré používate,
- čo ste čakali, čo sa stalo a čo ste už vyskúšali z týchto stránok.

Môžete sa opýtať aj v [UAVmatrix Discord](https://discord.gg/xwqMTXh). Súbory záznamov nezverejňujte verejne: obsahujú IP adresy a názvy zariadení.

Súvisiace: [Nastavenia aplikácie](https://docs.uavmatrix.com/sk/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/sk/troubleshooting/collect-logs/
