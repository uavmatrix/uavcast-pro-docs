# Misie

> Kreslite misie s bodmi trasy na mape, vyberte príkazy MAVLink a referenčné výšky, ukladajte misie pre celú organizáciu a nahrajte ich do ľubovoľného online dronu.

**Misie** (v bočnom paneli **Správa flotily → Misie**) je plánovač bodov trasy v prehliadači. Misie sa ukladajú pre organizáciu, takže ich môže načítať ktokoľvek z tímu a Vlastník alebo Správca ich môže nahrať do ľubovoľného online dronu.

![Plánovač misií s prieskumným vzorom bodov trasy nakresleným na satelitnej mape](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions.webp)

*Plánovač misií v štýle Satellite s prieskumnou mriežkou z 18 bodov trasy, Takeoff a Return to Launch a hlavičkou s počtom 18 bodov trasy a celkovou vzdialenosťou.*

Pozorovatelia môžu otvárať a prezerať uložené misie. Ukladanie, nahrávanie a mazanie vyžaduje rolu Vlastník alebo Správca.

## Naplánovanie misie

1. Vyberte **Vytvoriť novú** (alebo **Misie → Nová misia**).
2. Kliknite na mapu a pridajte body trasy. Bod presuňte ťahaním. Počas umiestňovania zobrazuje **Ďalší WP** vzdialenosť od predchádzajúceho bodu (**Predch.:**) a od domova (**Domov:**).
3. Otvorte panel bodov trasy (**n bodov trasy**) a upravte každý riadok: **Príkaz**, **Param.**, **Výš.**, **Ref. rámec** a **Polomer**. Riadky presúvajte ťahaním, čím zmeníte ich poradie. Riadok **H** je domov.
4. Nastavte **Predvolené** hodnoty pre nové body v hornej časti panelu: **Výš.** (predvolene 50 m) a **Polomer WP** (predvolene 30 m).

![Panel bodov trasy so stĺpcami pre príkaz, parametre, súradnice, výšku, referenčný rámec, polomer a vzdialenosť](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--waypoint-drawer.webp)

*Panel bodov trasy s Takeoff, niekoľkými riadkami Waypoint, Change Speed a Return to Launch, Ref. rámec nastavený na Relatívna.*

### Referenčné rámce výšky

| Referenčný rámec | Výška sa meria od |
| --- | --- |
| **Relatívna** (predvolená) | Domovskej polohy |
| **Absolútna** | Priemernej hladiny mora |
| **Terén** | Zeme pod bodom trasy (vyžaduje dáta o teréne v riadiacej jednotke letu) |

### Príkazy

Výber **Command** sa dá vyhľadávať a zobrazuje príkazy misie MAVLink, ktoré rozumie ArduPilot. Sú zoskupené takto:

- **Navigácia:** Waypoint, Takeoff, Land, Return to Launch, Loiter Unlim, Loiter Turns, Loiter Time, Loiter to Alt, Spline Waypoint, Vtol Takeoff, Vtol Land, Payload Place, Delay a ďalšie.
- **Podmienky:** Delay, Change Alt, Distance, Yaw.
- **Príkazy Do:** Change Speed, Set ROI Location, Set Servo, Set Relay, Jump, Digicam Control, Set Cam Trigg Dist, Mount Control, Gripper, Parachute, VTOL Transition a ďalšie.

Príkazy s parametrami (napríklad čas oneskorenia, počet kružení, rýchlosť alebo PWM serva) majú upraviteľné polia v **Param.**.

Limity: výška 0 až 10 000 m, polomer 1 až 1 000 m, aspoň jeden bod trasy.

## Uloženie

Vyberte **Uložiť**, zadajte **Názov** (až 100 znakov) a voliteľný **Popis** a potvrďte **Uložiť misiu**. Hlavička zobrazuje **Neuložené**, kým sú zmeny. **Aktualizovať misiu** ich uloží. Uložené misie otvoríte v **Misie → Uložené misie**.

## Nahratie do dronu

1. Uložte misiu. Neuloženú misiu nemožno nahrať (**Misia nie je uložená**).
2. Vyberte **Nahrať do dronu**, vyberte UAV v časti **Vyberte UAV** a potvrďte.
3. Počkajte na potvrdenie. Ak dron neodpovie, nahrávanie sa po 30 sekundách preruší.

![Dialóg Nahrať misiu do dronu so zoznamom online UAV](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--upload.webp)

*Dialóg Nahrať misiu do dronu s online UAV, z ktorých môžete vybrať.*

Ak chcete s ňou letieť, v [ovládacom paneli](https://docs.uavmatrix.com/sk/fleet-manager/fleet/remote-control/#mission) dronu vyberte misiu a kliknite na **Spustiť**. Ak sa misia na drone líši od tej, ktorú ste vybrali, panel ponúkne **Nahrať a spustiť**.

## Načítanie misie z dronu

V časti **Misie → Načítať z dronu** vyberte online dron. Jeho aktuálna misia sa načíta do plánovača ako **Misia z *name***. Uložte ju, ak chcete zachovať kópiu, napríklad pred prepísaním.

> **Pred letom skontrolujte misiu v pozemnej stanici**
>
> Fleet Manager nahrá presne to, čo ste naplánovali. Pred automatickým letom skontrolujte misiu a failsafe vozidla v QGroundControl alebo Mission Planner, ako pri každom inom plánovacom nástroji.

Source: https://docs.uavmatrix.com/sk/fleet-manager/missions/
