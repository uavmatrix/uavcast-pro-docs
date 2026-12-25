# Riešenie problémov vo Fleet Manager

> Riešenie častých problémov vo Fleet Manager: chyby párovania, drony zaseknuté na PÁROVANÍ alebo offline, Treba znova spárovať, chýbajúce streamy a zlyhané príkazy.

Začnite tým, čo vidíte. Každý riadok vás odkáže na riešenie buď nižšie, alebo na spoločných stránkach [riešenia problémov](https://docs.uavmatrix.com/sk/troubleshooting/).

| Čo vidíte | Pravdepodobná príčina | Kam ísť |
| --- | --- | --- |
| **Neplatný párovací kód**, **Platnosť tohto párovacieho kódu vypršala**, **Tento párovací kód už bol použitý** | Preklep, kód je starší ako 5 minút alebo už bol použitý | [Párovací kód je neplatný alebo vypršal](https://docs.uavmatrix.com/sk/troubleshooting/pairing-code-invalid/) |
| **Licenciu nevlastní žiadny člen tejto organizácie** | Licencia bola kúpená s e-mailom, ktorý nie je členom | [Licencie kúpené s iným e-mailom](https://docs.uavmatrix.com/sk/fleet-manager/licenses/#licenses-bought-with-another-email) |
| **Toto UAV je už spárované s organizáciou** | Dron ešte patrí inej organizácii | [Presun dronu](https://docs.uavmatrix.com/sk/fleet-manager/fleet/remove-or-transfer/#move-a-drone-to-another-organization) |
| UAVcast-Pro zobrazuje **Nenašla sa žiadna platná licencia** alebo **Neplatná alebo neaktívna licencia** | Licencia nie je aktivovaná na drone, vypršala alebo bola vrátená | [Licenciu sa nepodarilo aktivovať](https://docs.uavmatrix.com/sk/troubleshooting/license-activation-failed/) |
| Chýba tlačidlo **Spárovať zariadenie** | Ste pozorovateľ | [Roly a oprávnenia](https://docs.uavmatrix.com/sk/fleet-manager/team/roles-and-permissions/) |
| Dron zaseknutý na **PÁROVANÍ** | Dron sa ešte nepripojil k sprostredkovateľovi | [Zaseknutie na PÁROVANÍ](https://docs.uavmatrix.com/sk/fleet-manager/troubleshooting/#stuck-on-pairing) |
| Dron **OFFLINE** | Žiadny internet, blokovaný port 8883 alebo UAVcast-Pro nebeží | [Dron je offline vo Fleet Manager](https://docs.uavmatrix.com/sk/troubleshooting/drone-offline-fleet-manager/) |
| **Treba znova spárovať** | Starý certifikát pripojenia | [Opätovné spárovanie dronu](https://docs.uavmatrix.com/sk/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone) |
| **ŽIADNY MAVLINK** na mape | UAVcast-Pro nemá dáta z riadiacej jednotky letu | [Žiadny heartbeat MAVLink](https://docs.uavmatrix.com/sk/troubleshooting/no-mavlink-heartbeat/) |
| Priradenie zlyhá: **Konfiguráciu sa nepodarilo odoslať do dronu – možno je offline** | Dron je offline alebo nepotvrdil do 15 s | [Priradenie sa neuloží](https://docs.uavmatrix.com/sk/fleet-manager/troubleshooting/#binding-wont-save) |
| Priradenie existuje, v pozemnej stanici nie je telemetria ani video | Firewall, nesprávny port alebo vypnutý stream | [Žiadny stream v pozemnej stanici](https://docs.uavmatrix.com/sk/fleet-manager/troubleshooting/#no-stream-at-the-ground-station) |
| Pozemná stanica je vo VPN, ale nedosiahne dron | Typ zariadenia, dron nie je vo VPN alebo je blokované UDP | [VPN je pripojená, ale k dronu sa nedá dostať](https://docs.uavmatrix.com/sk/troubleshooting/vpn-cant-reach-drone/) |
| Príkazy nefungujú, **Vyžaduje sa aktualizácia UAVcast** | Dron je offline, rola Pozorovateľ alebo starý UAVcast-Pro | [Príkazy zlyhávajú](https://docs.uavmatrix.com/sk/fleet-manager/troubleshooting/#commands-fail) |
| **Časový limit požiadavky vypršal. UAVcast môže byť nedostupný.** pri vzdialenom otvorení UAVcast-Pro | Pomalé spojenie cez proxy | [Proxy je pomalá alebo neúplná](https://docs.uavmatrix.com/sk/fleet-manager/troubleshooting/#proxy-is-slow-or-incomplete) |
| Pozvánka e-mailom nedorazila | Filter spamu alebo nesprávna adresa | [Pozvánka nedorazila](https://docs.uavmatrix.com/sk/fleet-manager/troubleshooting/#invitation-not-received) |

## Zaseknutie na PÁROVANÍ

**PÁROVANIE** znamená, že Fleet Manager kód prijal a čaká na prvý heartbeat dronu cez MQTT.

1. Pozrite sa na stránku **Správa flotily** v UAVcast-Pro. Ak tam stále stojí **Čaká sa, kým Manager potvrdí párovanie...**, dron nestiahol svoj certifikát. Skontrolujte, či má internet.

2. Skontrolujte z dronu odchádzajúci TCP 8883:

   ```bash
   nc -vz fleet-manager.uavmatrix.com 8883
   ```

3. Ak ste zadali **starší** kód z toho istého dronu (napríklad po dvojitom výbere **Pripojiť k Fleet Manager**), UAVcast-Pro naň nečaká. Ak sa zobrazí, vyberte **Odpojiť od flotily**, získajte nový kód a spárujte znova do tej istej organizácie. Dron si svoj záznam zachová.

Dron má na stiahnutie certifikátu 15 minút po vypršaní kódu. Potom spárujte znova.

## Priradenie sa neuloží

Fleet Manager uloží priradenie, až keď ho dron potvrdí. Skontrolujte, či dron zobrazuje **ONLINE**, a skúste to znova. Ak je dron online, ale priradenia stále zlyhávajú, dron možno nie je vo VPN: skontrolujte ho v **Sieť → Pripojené zariadenia** s typom **UAV**, alebo použite **Odoslať do dronu**.

## Žiadny stream v pozemnej stanici

1. V **Sieť → Priradenia streamov** skontrolujte, či sú **Video** a **Telemetria** zapnuté, a poznačte si **Porty**.
2. Skontrolujte, či program pozemnej stanice počúva presne na týchto portoch. Iba prvý dron na notebooku používa 5600 / 14550; každý ďalší dron má vlastné porty.
3. Povoľte prichádzajúcu UDP komunikáciu na týchto portoch vo firewalle notebooku. Vo Windows povoľte QGroundControl alebo Mission Planner pre siete **Súkromné** a **Verejné**.
4. Spustite `tailscale status` na notebooku a skontrolujte, či je dron v zozname.

Viac podrobností: [Žiadna telemetria v pozemnej stanici](https://docs.uavmatrix.com/sk/troubleshooting/no-telemetry-in-gcs/) a [Žiadne video v pozemnej stanici](https://docs.uavmatrix.com/sk/troubleshooting/no-video-in-gcs/).

## Príkazy zlyhávajú

- Dron musí byť **ONLINE**.
- Príkazy môžu posielať iba vlastníci a správcovia. Pozorovatelia nevidia tlačidlá príkazov a server ich príkazy odmietne.
- Armovanie, disarmovanie a predletová kalibrácia vyžadujú UAVcast-Pro 6.3.0_rc13 alebo novší. [Aktualizujte UAVcast-Pro](https://docs.uavmatrix.com/sk/get-started/updating/).
- Riadiaca jednotka letu môže príkaz odmietnuť, napríklad armovanie pri neúspešných predletových kontrolách. Prečítajte si jej správu v bubline na mape alebo na karte **Záznamy**.

## Proxy je pomalá alebo neúplná

**Otvoriť cez proxy** posiela každú požiadavku stránky cez spojenie dronu, s 30 sekundami na požiadavku, a nepodporuje živé (WebSocket) funkcie. Pri slabom mobilnom spojení počkajte, kým sa stránka úplne načíta, alebo sa pripojte k VPN a použite **Otvoriť cez VPN**. Pozri [Otvorenie UAVcast-Pro na diaľku](https://docs.uavmatrix.com/sk/fleet-manager/fleet/remote-uavcast/).

## Pozvánka nedorazila

Požiadajte osobu, aby skontrolovala spam. V časti **Tím** skontrolujte e-mail v **Čakajúce pozvánky**. Ak je zlý, vyberte **Odvolať** a pozvite znova. Pozvánky vypršia po 7 dňoch.

## Stále to nefunguje

Otvorte tiket cez tlačidlo podpory so snímkou obrazovky alebo napíšte na [support@uavmatrix.com](mailto:support@uavmatrix.com). Uveďte názov dronu a jeho ID zariadenia (na jeho stránke UAV). Balík záznamov UAVcast-Pro (ZIP) pošlite e-mailom na [support@uavmatrix.com](mailto:support@uavmatrix.com) s číslom tiketu, lebo tikety prijímajú iba obrázky. Pozri [Podpora](https://docs.uavmatrix.com/sk/fleet-manager/support/) a [Zber záznamov](https://docs.uavmatrix.com/sk/troubleshooting/collect-logs/).

Source: https://docs.uavmatrix.com/sk/fleet-manager/troubleshooting/
