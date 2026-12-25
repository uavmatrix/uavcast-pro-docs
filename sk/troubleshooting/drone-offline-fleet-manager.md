# Dron je v Fleet Manager offline

> Spárované UAV je v Fleet Manager offline alebo treba znova spárovať? Skontrolujte internet dronu, odchádzajúci port 8883, Správu flotily v UAVcast-Pro a licenciu.

UAV je spárované, ale Fleet Manager ho zobrazuje ako **Offline** (šedý na mape flotily), jeho telemetria zamrzla alebo má odznak **Treba znova spárovať**.

Fleet Manager označí UAV ako offline, keď od neho 20 sekúnd nepočuje nič. Dron komunikuje s Fleet Manager cez šifrované spojenie MQTT, vlastným internetovým pripojením.

| Čo vidíte | Pravdepodobná príčina | Začnite na |
| --- | --- | --- |
| Offline a Správa flotily v UAVcast-Pro hlási Odpojené | Dron nemá internet alebo je blokovaný port 8883 | [Kontrola 1](https://docs.uavmatrix.com/sk/troubleshooting/drone-offline-fleet-manager/#check-1) |
| Odznak Treba znova spárovať alebo hlásenie This UAV must be re-paired | Dron má starý certifikát | [Kontrola 2](https://docs.uavmatrix.com/sk/troubleshooting/drone-offline-fleet-manager/#check-2) |
| Offline hneď po preinštalovaní alebo resetovaní UAVcast-Pro | Spárovanie na drone bolo odstránené | [Kontrola 3](https://docs.uavmatrix.com/sk/troubleshooting/drone-offline-fleet-manager/#check-3) |
| Online, ale bez polohy a batérie | Riadiaca jednotka letu nie je pripojená k UAVcast-Pro | [Kontrola 4](https://docs.uavmatrix.com/sk/troubleshooting/drone-offline-fleet-manager/#check-4) |

## Kontrola 1: Pripojenie dronu k Fleet Manager

1. Na drone otvorte UAVcast-Pro a prejdite na **Správa flotily**. **Pripojenie k flotile** zobrazuje **Pripojené** alebo **Odpojené** a **Naposledy pripojené**.
2. Ak je **Odpojené**, skontrolujte, že dron má internet: riadok **Mobilné dáta** na Dashboard alebo `curl -I https://fleet-manager.uavmatrix.com` na zariadení. Najprv opravte spojenie podľa [Modem bez internetu](https://docs.uavmatrix.com/sk/troubleshooting/modem-no-internet/).
3. Dron musí mať možnosť otvoriť **odchádzajúce TCP spojenie na porte 8883** (MQTT cez TLS). Niektoré firemné siete, verejné Wi-Fi a niektoré IoT SIM tarify povoľujú len webové porty. Skúste inú sieť alebo požiadajte operátora, aby otvoril 8883.
4. Skontrolujte dátum a čas na zariadení príkazom `date`. Spojenie používa certifikáty, ktoré zlyhajú na zariadení so zlými hodinami.
5. Uistite sa, že licencia na drone je stále aktívna (**Aplikácia → Správa licencií**).

## Kontrola 2: Treba znova spárovať

Fleet Manager zmenil spôsob, akým sa drony pripájajú, takže UAV spárované pred touto zmenou treba spárovať ešte raz. Nič sa nestratí: UAV si ponechá názov aj históriu a v Fleet Manager ho nemusíte odstraňovať.

1. V UAVcast-Pro na drone otvorte **Správa flotily** a kliknite na **Odpojiť od flotily**, potom potvrďte.
2. Kliknite na **Pripojiť k Fleet Manager**. Zobrazí sa 8-miestny **Párovací kód** s odpočtom.
3. Vo Fleet Manager prejdite na **Flotila → Spárovať zariadenie**, vyberte organizáciu a zadajte kód.

## Kontrola 3: Dron stratil spárovanie

Reinštalácia s resetom databázy, **Resetovať databázu** alebo **Odpojiť od flotily** odstráni spárovanie na drone, takže dron prestane hlásiť. Spárujte ho znova podľa kontroly 2. Spárovanie do tej istej organizácie použije existujúci záznam UAV.

## Kontrola 4: Online, ale bez telemetrie

Poloha, batéria a letový režim pochádzajú z riadiacej jednotky letu. Ak je UAV online, ale tieto polia sú prázdne, UAVcast-Pro nepočuje riadiacu jednotku letu: pozrite si [Žiadny MAVLink heartbeat](https://docs.uavmatrix.com/sk/troubleshooting/no-mavlink-heartbeat/).

## Stále offline?

[Stiahnite záznamy](https://docs.uavmatrix.com/sk/troubleshooting/collect-logs/) z dronu s vybratou položkou **Všetky záznamy** a pošlite ich na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** s názvom UAV a organizácie. Ďalšie problémy s Fleet Manager sú popísané v [Riešenie problémov vo Fleet Manager](https://docs.uavmatrix.com/sk/fleet-manager/troubleshooting/).

Súvisiace: [Párovanie Fleet Manager v UAVcast-Pro](https://docs.uavmatrix.com/sk/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/sk/troubleshooting/drone-offline-fleet-manager/
