# Žádná telemetrie v QGroundControl nebo Mission Planner

> Řídicí jednotka je v UAVcast-Pro připojená, ale QGroundControl nebo Mission Planner stále čeká? Zkontrolujte Zapnout telemetrii, IP adresu, UDP 14550 a VPN.

UAVcast-Pro ukazuje řídicí jednotku jako **Připojeno**, ale QGroundControl hlásí *Waiting for vehicle connection* nebo Mission Planner vyprší časový limit s *No heartbeat packets received*. Dron řídicí jednotku slyší, telemetrie se ale do pozemní stanice nedostane.

Pokud UAVcast-Pro sám ukazuje **Žádný heartbeat**, opravte to nejdřív: [Chybí heartbeat MAVLink](https://docs.uavmatrix.com/cs/troubleshooting/no-mavlink-heartbeat/).

| Co vidíte | Pravděpodobná příčina | Začněte u |
| --- | --- | --- |
| Přehled: Pozemní stanice Nic nenastaveno, nebo Neodesílá se | Chybí cíl, nebo je vypnuté Zapnout telemetrii | [Kontrola 1](https://docs.uavmatrix.com/cs/troubleshooting/no-telemetry-in-gcs/#check-1) |
| Přehled hlásí odesílání, ale pozemní stanice nic nevidí | Špatná IP adresa, firewall, nebo pozemní stanice poslouchá na jiném portu | [Kontrola 2](https://docs.uavmatrix.com/cs/troubleshooting/no-telemetry-in-gcs/#check-2) |
| Fungovalo přes Wi-Fi, přes 4G nic | Cíl je místní IP místo IP adresy VPN | [Kontrola 3](https://docs.uavmatrix.com/cs/troubleshooting/no-telemetry-in-gcs/#check-3) |
| Dřív se připojovalo přes TCP 5760, po aktualizaci přestalo | TCP 5760 bylo uzavřeno ve verzi v6.5.0 | [Kontrola 4](https://docs.uavmatrix.com/cs/troubleshooting/no-telemetry-in-gcs/#check-4) |
| Telemetrie se zobrazuje, ale příkazy a změny režimu nefungují | U tohoto cíle je zapnuté Jen ke čtení | [Kontrola 5](https://docs.uavmatrix.com/cs/troubleshooting/no-telemetry-in-gcs/#check-5) |

## Kontrola 1: Odesílá se telemetrie?

1. Otevřete **Přehled** a přečtěte řádek **Pozemní stanice** na kartě stavu.

   - **Nic nenastaveno**: cíl neexistuje. Přidejte ho v kroku 2.
   - **Neodesílá se**: cíl existuje, ale nic neodchází.
   - **Odesílá se na … · n paketů/s**: telemetrie opouští dron. Pokračujte kontrolou 2.

2. Přejděte na **Pozemní stanice**. Pokud je seznam prázdný, stiskněte **Přidat cíl**.

3. Na kartě svého počítače zapněte **Zapnout koncový bod** a **Zapnout telemetrii**. Video i telemetrie jsou u nového cíle vypnuté.

4. Do **Cílová IP adresa nebo hostitel** zadejte IPv4 adresu počítače a **Port telemetrie** nechte na `14550`.

![Sekce telemetrie cíle se zapnutým Zapnout telemetrii a vypnutým Jen ke čtení](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--telemetry-enabled.webp)

*Pozemní stanice: cíl se zapnutou telemetrií.*

> **Neplatné adresy se přeskočí**
>
> UAVcast-Pro přijímá jen IPv4 adresy, například `192.168.1.10`. Pokud se pokusíte uložit název hostitele, dostanete hlášku *Zadejte platnou IPv4 adresu, například 192.168.1.10.* Chybějící nebo neplatná adresa se vynechá z routeru telemetrie a **Kontrola spojení** na stránce Řídicí jednotka ji uvede v seznamu.

## Kontrola 2: Ověřte, že pozemní stanice naslouchá

UAVcast-Pro posílá MAVLink přes UDP na adresu a port, které nastavíte. Pozemní stanice musí na tomto portu naslouchat.

- **QGroundControl** naslouchá ve výchozím stavu na UDP 14550. Pokud jste změnili **Port telemetrie**, přidejte UDP komunikační spojení na stejném portu v **Application Settings → Comm Links**.
- **Mission Planner**: v rozbalovacím seznamu spojení vpravo nahoře vyberte **UDP**, stiskněte **Connect** a potvrďte port `14550`.
- Na portu může naslouchat jen jeden program. Zavřete MAVProxy, druhý QGroundControl nebo jiný nástroj, který může držet 14550.
- Povolte příchozí UDP 14550 ve firewallu. Příkazy najdete v [Žádné video, kontrola 3](https://docs.uavmatrix.com/cs/troubleshooting/no-video-in-gcs/#check-3).

## Kontrola 3: Přes mobilní síť použijte adresu VPN

Přes 4G dron nedosáhne na místní adresu jako `192.168.1.20`. Do **Cílová IP adresa nebo hostitel** zadejte VPN adresu svého počítače (síť VPN aplikace Fleet Manager, Tailscale nebo ZeroTier).

Z počítače pingněte VPN adresu dronu. Pokud ping selže, problém je ve VPN: viz [VPN je připojena, ale na dron nelze dosáhnout](https://docs.uavmatrix.com/cs/troubleshooting/vpn-cant-reach-drone/).

## Kontrola 4: TCP 5760 už nefunguje

Od verze v6.5.0 směrovač telemetrie nepřijímá TCP spojení na portu 5760, takže data dostanou jen pozemní stanice, které přidáte a zapnete. Pokud jste dřív připojovali Mission Planner přes TCP 5760, přidejte svůj počítač jako cíl a připojte se místo toho přes UDP.

## Kontrola 5: Příkazy se ignorují

Pokud se telemetrie zobrazuje, ale armování, změny režimu nebo nahrávání mise nic nedělají, zkontrolujte u tohoto cíle **Jen ke čtení**. Jen ke čtení blokuje vše, co by změnilo vozidlo (příkazy, změny režimu, zápis parametrů a misí), takže pozemní stanice může jen sledovat. Platí to od UAVcast-Pro 6.5.3. U starších verzí Jen ke čtení neblokuje zápis parametrů. V tomto režimu některé pozemní stanice zobrazují varování, protože některé jejich požadavky zůstanou bez odpovědi.

## Pořád nic?

[Stáhněte logy](https://docs.uavmatrix.com/cs/troubleshooting/collect-logs/) s vybranou položkou **Správce Mavlink** a pošlete je na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Uveďte, kterou pozemní stanici používáte, a její IP adresu.

Související: [Pozemní stanice](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/) · [Porty a protokoly](https://docs.uavmatrix.com/cs/reference/ports-and-protocols/)

Source: https://docs.uavmatrix.com/cs/troubleshooting/no-telemetry-in-gcs/
