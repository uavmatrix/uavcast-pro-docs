# Párovanie s Fleet Manager

> Pripojte dron s UAVcast-Pro k UAVmatrix Fleet Manager: získajte párovací kód na dronu, zadajte ho vo Fleet Manager, skontrolujte spojenie, premenujte alebo zrušte párovanie.

Párovanie pripojí dron s UAVcast-Pro k vašej organizácii v [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/sk/fleet-manager/), cloudovej nástenke vašej flotily. Po spárovaní dron udržiava šifrované spojenie s Fleet Manager overené certifikátom a po reštarte alebo zmene siete sa samo znova pripojí. Párovanie začnete na dronu a dokončíte vo Fleet Manager. Trvá to asi dve minúty.

## Predtým, ako začnete

- UAVcast-Pro s **aktivovanou licenciou** na dronu. Bez nej sa párovanie odmietne (*Nenašla sa platná licencia. Najprv aktivujte licenciu.*).
- Používateľ so správcovskými právami v UAVcast-Pro. **Správa flotily** je pre používateľov iba na čítanie skrytá.
- Účet Fleet Manager s rolou **Vlastník** alebo **Správca** v organizácii. Licencia dronu musí patriť členovi tejto organizácie.
- Internet na dronu s povoleným odchádzajúcim TCP **8883** (MQTT cez TLS) a HTTPS (443).

## Spárovanie dronu

1. Vo webovom rozhraní dronu otvorte **Správa → Správa flotily**.
2. Vyberte **Pripojiť k Fleet Manager**. Dron si od Fleet Manager vyžiada kód a zobrazí **Párovací kód** s odpočtom **Vyprší o**, potom *Čaká sa, kým Manager potvrdí párovanie...*.
3. V inej karte sa prihláste na [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) a otvorte **Flotila → Spárovať zariadenie**.
4. Zadajte kód z dronu a potvrďte, že údaje o zariadení (názov hostiteľa, architektúra, verzia UAVcast-Pro) zodpovedajú dronu, ktorý máte pred sebou.
5. Dokončite kroky vo Fleet Manager (výber VPN a názov).
6. Späť na dronu sa stránka prepne na **Pripojenie k flotile** so stavom **Pripojené**.

![Karta Pripojiť k Fleet Manager s tlačidlom Pripojiť k Fleet Manager](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

*Správa → Správa flotily na dronu, ktorý ešte nie je spárovaný. Výberom Pripojiť k Fleet Manager túto kartu nahradí 8-miestny Párovací kód a jeho odpočet Vyprší o.*

> **Kód platí 5 minút**
>
> Ak vyprší skôr, ako ho zadáte, vyberte znova **Pripojiť k Fleet Manager** a získajte nový kód.

Časť vo Fleet Manager vrátane organizácií, VPN a toho, čo s dronom robiť, keď je vo flotile, je popísaná v [Pridanie prvého dronu do Fleet Manager](https://docs.uavmatrix.com/sk/fleet-manager/pair-uav/).

## Po spárovaní

Karta **Pripojenie k flotile** zobrazuje:

| Pole | Význam |
| --- | --- |
| **Pripojené** / **Odpojené** | Či dron práve komunikuje s Fleet Manager. |
| **Názov zariadenia** | Názov zobrazený vo Fleet Manager. Upraviť ho môžete tu alebo vo Fleet Manager. *Spravuje Fleet Manager* znamená, že názov je nastavený tam. |
| **Názov hostiteľa**, **ID zariadenia** | Ako Fleet Manager identifikuje tento dron. |
| **URL Manageru** | Inštancia Fleet Manager, s ktorou je dron spárovaný. |
| **Naposledy pripojené** | Kedy sa dron naposledy pripojil k Fleet Manager. |

Fleet Manager z dronu dostáva živú telemetriu (poloha, batéria, GPS, stav letu), stav systému UAVcast-Pro a vzdialené ovládanie služieb. Cieľové pozemné stanice, ktoré Fleet Manager vytvorí cez naviazania streamu (stream bindings), sa zobrazia na [Pozemných riadiacich staniciach](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/) s ikonou cloudu.

Ak neskôr chcete dron pripojiť k VPN vašej organizácie, použite kartu **Fleet Manager** v časti [Virtuálna privátna sieť (VPN)](https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/vpn/).

## Zrušenie párovania

1. Otvorte **Správa → Správa flotily**.
2. Vyberte **Odpojiť od flotily** a potvrďte.

Tým sa odstráni párovanie a certifikáty dronu. Ak chcete dron znova používať vo Fleet Manager, spárujte ho znova s novým kódom. Odstráňte dron z flotily aj vo Fleet Manager, aby nezostal v zozname ako offline.

## Riešenie problémov

| Príznak | Čo skontrolovať |
| --- | --- |
| *Nenašla sa platná licencia. Najprv aktivujte licenciu.* | Aktivujte licenciu na **Aplikácia**. Pozrite si [Licencia a aktivácia](https://docs.uavmatrix.com/sk/get-started/license-activation/). |
| Fleet Manager hlási, že licencia nepatrí členovi organizácie | Licencia bola kúpená e-mailom, ktorý nie je členom organizácie. Pridajte tento e-mail vo Fleet Manager (pozrite [Licencie](https://docs.uavmatrix.com/sk/fleet-manager/licenses/)), alebo pozvite tento účet do organizácie. |
| Kód vypršal | Znova vyberte **Pripojiť k Fleet Manager**. |
| Spárované, ale stav zostáva **Odpojené** | Dron sa nemôže pripojiť k Fleet Manager na TCP 8883. Niektoré siete ho blokujú. Skontrolujte internetové pripojenie dronu a firewall. |

Ďalšia pomoc: [Párovací kód je neplatný](https://docs.uavmatrix.com/sk/troubleshooting/pairing-code-invalid/) a [Dron je v Fleet Manager offline](https://docs.uavmatrix.com/sk/troubleshooting/drone-offline-fleet-manager/).

Source: https://docs.uavmatrix.com/sk/uavcast-pro/fleet-pairing/
