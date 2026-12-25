# Žiadna telemetria v QGroundControl alebo Mission Planner

> Riadiaca jednotka letu je pripojená v UAVcast-Pro, ale QGroundControl alebo Mission Planner stále čaká? Skontrolujte Zapnúť telemetriu, IP adresu, UDP 14550 a VPN.

UAVcast-Pro zobrazuje riadiacu jednotku letu ako **Pripojené**, ale QGroundControl hlási *Waiting for vehicle connection* alebo Mission Planner skončí na časovom limite s hlásením *No heartbeat packets received*. Dron počuje riadiacu jednotku letu, len telemetria sa k vašej pozemnej stanici nedostane.

Ak UAVcast-Pro sám zobrazuje **Žiadny heartbeat**, najprv to opravte: [Žiadny MAVLink heartbeat](https://docs.uavmatrix.com/sk/troubleshooting/no-mavlink-heartbeat/).

| Čo vidíte | Pravdepodobná príčina | Začnite na |
| --- | --- | --- |
| Dashboard: Pozemná stanica Nenastavené alebo Neodosiela sa | Chýba cieľ alebo je vypnuté Zapnúť telemetriu | [Kontrola 1](https://docs.uavmatrix.com/sk/troubleshooting/no-telemetry-in-gcs/#check-1) |
| Dashboard hlási odosielanie, pozemná stanica nič nevidí | Zlá IP adresa, firewall alebo pozemná stanica počúva na inom porte | [Kontrola 2](https://docs.uavmatrix.com/sk/troubleshooting/no-telemetry-in-gcs/#check-2) |
| Fungovalo na Wi-Fi, cez 4G nič | Cieľ je lokálna IP namiesto VPN adresy | [Kontrola 3](https://docs.uavmatrix.com/sk/troubleshooting/no-telemetry-in-gcs/#check-3) |
| Kedysi sa pripájal cez TCP 5760, po aktualizácii prestal | TCP 5760 bol zatvorený vo verzii v6.5.0 | [Kontrola 4](https://docs.uavmatrix.com/sk/troubleshooting/no-telemetry-in-gcs/#check-4) |
| Telemetria sa zobrazuje, ale príkazy a zmeny režimu nefungujú | Pre tento cieľ je zapnuté Iba na čítanie | [Kontrola 5](https://docs.uavmatrix.com/sk/troubleshooting/no-telemetry-in-gcs/#check-5) |

## Kontrola 1: Odosiela sa telemetria?

1. Otvorte **Dashboard** a prečítajte riadok **Pozemná stanica** v karte stavu.

   - **Nenastavené**: nie je nastavený žiadny cieľ. Pridajte ho v kroku 2.
   - **Neodosiela sa**: cieľ existuje, ale nič sa neodosiela.
   - **Odosiela sa na … · n packets/s**: telemetria opúšťa dron. Pokračujte kontrolou 2.

2. Prejdite na **Pozemné stanice**. Ak je zoznam prázdny, kliknite na **Pridať cieľ**.

3. Na karte svojho počítača zapnite **Zapnúť koncový bod** a **Zapnúť telemetriu**. Video aj telemetria sú pri novom cieli vypnuté.

4. Do poľa **Cieľová IP adresa alebo hostiteľ** zadajte IPv4 adresu počítača a nechajte **Port telemetrie** na `14550`.

![Časť telemetrie cieľa so zapnutým Zapnúť telemetriu a vypnutým Iba na čítanie](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--telemetry-enabled.webp)

*Pozemné stanice: cieľ so zapnutým Zapnúť telemetriu.*

> **Neplatné adresy sa preskočia**
>
> UAVcast-Pro prijíma iba IPv4 adresy, napríklad `192.168.1.10`. Ak sa pokúsite uložiť názov hostiteľa, dostanete hlásenie *Enter a valid IPv4 address, for example 192.168.1.10.* Chýbajúca alebo neplatná adresa sa vynechá z telemetrického smerovača a **Kontrola pripojenia** na stránke Riadiaca jednotka letu ju uvedie v zozname.

## Kontrola 2: Uistite sa, že pozemná stanica počúva

UAVcast-Pro posiela MAVLink cez UDP na adresu a port, ktoré nastavíte. Pozemná stanica musí počúvať na tomto porte.

- **QGroundControl** počúva predvolene na UDP 14550. Ak zmeníte **Port telemetrie**, pridajte UDP comm link na rovnaký port v **Application Settings → Comm Links**.
- **Mission Planner**: vyberte **UDP** v rozbaľovacom zozname spojenia v pravom hornom rohu, kliknite na **Connect** a potvrďte port `14550`.
- Na jednom porte môže počúvať len jeden program. Zatvorte MAVProxy, druhý QGroundControl alebo iný nástroj, ktorý môže držať 14550.
- Povoľte prichádzajúce UDP 14550 vo firewalle. Príkazy nájdete v [kontrole 3 pri chýbajúcom videu](https://docs.uavmatrix.com/sk/troubleshooting/no-video-in-gcs/#check-3).

## Kontrola 3: Cez 4G použite VPN adresu

Cez 4G dron nedosiahne lokálnu adresu ako `192.168.1.20`. Do poľa **Cieľová IP adresa alebo hostiteľ** zadajte VPN adresu vášho počítača (VPN služby Fleet Manager, Tailscale alebo ZeroTier).

Z počítača pošlite ping na VPN adresu dronu. Ak ping zlyhá, problém je vo VPN: pozrite si [VPN je pripojená, ale k dronu sa nedá dostať](https://docs.uavmatrix.com/sk/troubleshooting/vpn-cant-reach-drone/).

## Kontrola 4: TCP 5760 už nefunguje

Od verzie v6.5.0 smerovač telemetrie neprijíma TCP spojenia na porte 5760, takže dáta dostanú len pozemné stanice, ktoré pridáte a zapnete. Ak ste sa predtým pripájali cez Mission Planner na TCP 5760, pridajte svoj počítač ako cieľ a pripájajte sa cez UDP.

## Kontrola 5: Príkazy sa ignorujú

Ak telemetria funguje, ale armovanie, zmeny režimu alebo nahrávanie misií nereagujú, skontrolujte **Iba na čítanie** pri danom cieli. Iba na čítanie blokuje všetko, čo by zmenilo vozidlo (príkazy, zmeny režimu, zápis parametrov a misií), takže pozemná stanica môže iba sledovať. Platí od UAVcast-Pro 6.5.3; na starších verziách Iba na čítanie neblokuje zápis parametrov. Niektoré pozemné stanice v tomto režime zobrazujú upozornenia, lebo niektoré ich žiadosti zostanú bez odpovede.

## Stále nič?

[Stiahnite záznamy](https://docs.uavmatrix.com/sk/troubleshooting/collect-logs/) s vybratou položkou **Správca Mavlink** a pošlite ich na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Uveďte, akú pozemnú stanicu používate, a jej IP adresu.

Súvisiace: [Pozemné stanice](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/) · [Porty a protokoly](https://docs.uavmatrix.com/sk/reference/ports-and-protocols/)

Source: https://docs.uavmatrix.com/sk/troubleshooting/no-telemetry-in-gcs/
