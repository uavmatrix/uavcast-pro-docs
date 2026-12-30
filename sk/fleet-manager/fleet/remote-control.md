# Vzdialené ovládanie

> Zmeňte letové režimy, armujte alebo disarmujte drony, spúšťajte misie a kalibráciu pred letom z ovládacieho panela UAV vo Fleet Manager, s bezpečnostnými kontrolami.

**Ovládací panel UAV** posiela príkazy riadiacej jednotke letu cez UAVcast-Pro, a to šifrovaným spojením služby Fleet Manager. Funguje cez akékoľvek internetové spojenie, ktoré má dron, vrátane 4G, a VPN nepotrebuje.

Otvoríte ho tlačidlom **Operácie** na karte [Flotila](https://docs.uavmatrix.com/sk/fleet-manager/fleet/) alebo tlačidlom **Ovládanie** v bublinke dronu na [mape flotily](https://docs.uavmatrix.com/sk/fleet-manager/map/). Na mape má panel aj karty **Terminál** a **Záznamy**.

![Ovládací panel UAV so stĺpcami Letový režim, Misia a Akcie pre armovaný štvorvrtuľník](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel.webp)

*Ovládací panel UAV pre armovaný štvorvrtuľník v režime LOITER: Letový režim s tlačidlami RTL, Kruh a Loiter, Misia s vybranou prieskumnou misiou s 18 bodmi trasy a Akcie s tlačidlami „Armovať“ a „Disarmovať“.*

Príkazy môžu posielať len používatelia s rolou **Vlastník** a **Správca**. Pozrite si [Roly a oprávnenia](https://docs.uavmatrix.com/sk/fleet-manager/team/roles-and-permissions/).

> **Vzdialené príkazy pohybujú skutočným dronom**
>
> Príkaz zo služby Fleet Manager pôsobí na dron rovnako, ako keby ho poslala pozemná stanica. Pri každom lete musí mať dron pod kontrolou pilot s pozemnou stanicou alebo rádiovým vysielačom RC. Dodržiavajte miestne pravidlá pre vzdialené operácie a operácie BVLOS a službu Fleet Manager berte ako nástroj na dohľad a dispečing, nie ako jediné spojenie s dronom.

## Hlavička

Hlavička ukazuje stav dronu, príznaky **ARMOVANÉ** a **FAILSAFE**, odznak **Failsafe GCS**, výber farby na mape (**Zmeniť farbu na mape**, s **Obnoviť automatickú**) a odkaz **Podrobnosti** na [stránku UAV](https://docs.uavmatrix.com/sk/fleet-manager/fleet/uav-details/).

Ak je GCS failsafe riadiacej jednotky letu vypnutý, panel zobrazí upozornenie: **Failsafe GCS nie je zapnutý. Bez failsafe GCS sa dron nevráti na miesto štartu, ak stratí spojenie s pozemnou stanicou.** Failsafe nastavte v softvéri pozemnej stanice (parameter ArduPilot `FS_GCS_ENABLE`) skôr, než začnete lietať mimo priamej viditeľnosti.

## Režim letu

Vyberte režim z rozbaľovacieho zoznamu alebo použite rýchle tlačidlá **RTL**, **Kruh** a **Loiter** (na roveroch **Hold**). Každá zmena režimu si vyžiada potvrdenie a čím nebezpečnejší režim je, tým prísnejšie overenie:

| Potvrdenie | Režimy |
| --- | --- |
| Jednoduché **Zmeniť na *REŽIM*?** | STABILIZE, ALT_HOLD, LOITER, POSHOLD, BRAKE, FLOWHOLD, HOLD, FBWA, FBWB, CRUISE, QHOVER, QLOITER, QSTABILIZE |
| Potvrdenie s popisom toho, čo režim robí | AUTO, GUIDED, RTL, SMART_RTL, CIRCLE, FOLLOW, ZIGZAG, QRTL, TAKEOFF, AVOID_ADSB, ACRO, MANUAL |
| Na potvrdenie napíšte názov režimu | LAND, SPORT, AUTOTUNE, FLIP, DRIFT, THROW, QLAND, QACRO, AUTOROTATE |

![Dialóg potvrdenia zmeny režimu, ktorý žiada napísať LAND na potvrdenie](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--mode-confirm.webp)

*Potvrdenie pre režim LAND, ktorý treba na potvrdenie napísať.*

Zoznamy režimov sú z ArduPilotu (Copter, Plane, Rover a Sub). Pri riadiacej jednotke letu PX4 zmeňte režimy v pozemnej stanici.

## Misia

Spúšťa [misie](https://docs.uavmatrix.com/sk/fleet-manager/missions/) uložené vo vašej organizácii:

- **Vyberte misiu** vyberie uloženú misiu. Počítadlo ukazuje aktuálny bod trasy a celkový počet bodov, napríklad `3/18`, alebo **Žiadne**.
- **Spustiť** najprv načíta misiu z dronu a porovná ju s vybranou. Ak sa líšia, zobrazí sa **Misia nie je nahraná v drone** a ponúkne sa **Nahrať a spustiť**.
- **Zastaviť**, **Načítať** (stiahne misiu z dronu) a **Vymazať**.

Každá akcia si vyžiada potvrdenie.

## Akcie

- **Armovať** a **Disarmovať**. Dialóg armovania hovorí **Tým sa UAV armuje. Pred armovaním sa uistite, že všetky osoby sú mimo dosahu vrtúľ.** Políčko **Vynútiť armovanie (obísť kontroly pred armovaním)** označte len pri pozemných testoch: preskočí kontroly, ktoré bránia nebezpečnému vzletu.
- **Vyberte akciu... → Predletová kalibrácia** kalibruje gyroskop a vyrovná akcelerometer. Nechajte dron úplne nehybný na rovnom povrchu a potom vyberte **Spustiť kalibráciu**.

![Dialóg armovania s upozornením na vrtule a políčkom Vynútiť armovanie](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--arm-confirm.webp)

*Dialóg armovania s upozornením na vrtule a neoznačeným políčkom „Vynútiť armovanie (obísť kontroly pred armovaním)“.*

Armovanie, disarmovanie a predletová kalibrácia vyžadujú na drone UAVcast-Pro **6.3.0_rc13** alebo novší. Na starších verziách panel zobrazí **Vyžaduje sa aktualizácia UAVcast**. Pozrite si [Aktualizácia](https://docs.uavmatrix.com/sk/get-started/updating/).

## Keď príkaz neprejde

- Dron musí byť online. Príkazy pre offline dron zlyhajú.
- Fleet Manager čaká, kým dron potvrdí každý príkaz. Ak riadiaca jednotka letu príkaz odmietne, napríklad pri armovaní s neúspešnými kontrolami pred armovaním, chyba sa zobrazí v paneli a v stavových správach dronu.
- Správy z riadiacej jednotky letu (zlyhania kontrol pred armovaním, zmeny režimov) sa zobrazia v bublinke dronu na mape a na karte [Záznamy](https://docs.uavmatrix.com/sk/fleet-manager/fleet/uav-details/#logs).

Pre obrazovky telefónov pozrite [Ľahké zobrazenie](https://docs.uavmatrix.com/sk/fleet-manager/lite-view/).

Source: https://docs.uavmatrix.com/sk/fleet-manager/fleet/remote-control/
