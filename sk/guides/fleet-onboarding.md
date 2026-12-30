# Zavedenie flotily dronov do Fleet Manager

> Naplánujte licencie a potom pomenujte, spárujte a pripojte 20 a viac dronov UAVcast-Pro k službe UAVmatrix Fleet Manager, s rolami tímu a pozemnými stanicami.

Tento návod vás prevedie zavedením flotily, napríklad 20 dronov, do [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/sk/fleet-manager/) naraz: licencie, pomenovanie, párovanie a pripojenie pozemných staníc. Predpokladá, že každý dron už beží s UAVcast-Pro, má pripojenú riadiacu jednotku letu a prístup na internet.

## 1. Naplánujte licencie

Dve pravidlá rozhodujú, či sa dron dá spárovať:

- **Každý dron potrebuje aktívnu licenciu UAVcast-Pro** na zariadení. Jedna licencia môže pokryť viac dronov: počet **Povolené zariadenia** je počet slotov. Pre 20 dronov potrebujete celkovo 20 slotov, na jednej alebo viacerých licenciách.
- **Licencia musí patriť členovi organizácie**, do ktorej párujete. Fleet Manager páruje e-mailovú adresu účtu v obchode, ktorý licenciu kúpil, s e-mailovými adresami členov. Ak nákup prebehol pod iným účtom, pozvite ten účet do organizácie, alebo požiadajte podporu, aby pridala e-mail nákupu k vášmu používateľovi.

Skontrolujte to pred dňom párovania: dron, ktorého licencia patrí cudzej osobe, bude odmietnutý s hláškou **Licenciu nevlastní žiadny člen tejto organizácie**.

## 2. Nastavte organizáciu a tím

1. Prihláste sa na [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) svojím účtom uavmatrix.com a vytvorte organizáciu. Pozrite si [Nastavenie organizácie](https://docs.uavmatrix.com/sk/fleet-manager/set-up-organization/).
2. V časti **Tím** pozvite svojich ľudí. Vlastníci a správcovia môžu párovať, ovládať a odstraňovať drony; pozorovatelia ich môžu iba sledovať. Pozrite si [Roly a oprávnenia](https://docs.uavmatrix.com/sk/fleet-manager/team/roles-and-permissions/).
3. Ak máte veľa dronov, rozdeľte párovanie medzi dvoch alebo troch správcov. Každý používateľ môže vykonať 5 párovaní za minútu; tento limit bráni útokom hrubou silou a zároveň spomalí situáciu, keď jeden človek páruje 20 dronov za sebou.

## 3. Pred párovaním pomenujte každý dron

Názov, ktorý má dron v UAVcast-Pro, sa stane jeho názvom vo Fleet Manager. Dohodnite sa na vzore, napríklad `SURVEY-01` … `SURVEY-20`, a podľa neho označte rámy dronov.

Na každom drone otvorte UAVcast-Pro → **Správa flotily** a vyplňte **Názov zariadenia**. Bez názvu sa dron zobrazí so svojím názvom hosta (hostname). Názov môžete neskôr zmeniť vo Fleet Manager.

## 4. Spárujte každý dron

Opakujte pre každý dron. Ak máte dve okná prehliadača vedľa seba (UAVcast-Pro na drone a Fleet Manager), každé párovanie trvá asi minútu.

1. V UAVcast-Pro otvorte **Správa flotily** a stlačte **Pripojiť k Fleet Manager**. Zobrazí sa osemmiestny **Párovací kód**. Vyprší po 5 minútach.
2. Vo Fleet Manager prejdite na **Flotila → Spárovať zariadenie**.
3. Kliknite na **Vyberte organizáciu**, potom na **Zadajte párovací kód**.
4. **Potvrďte zariadenie**: skontrolujte názov, hostname, architektúru a verziu UAVcast, aby ste párovali ten dron, o ktorý naozaj ide.
5. **Dokončiť párovanie**. V UAVcast-Pro sa **Pripojenie k flotile** zmení na **Pripojené**.

![Sprievodca párovaním vo Fleet Manager na kroku Potvrďte zariadenie s názvom UAV, hostname, architektúrou a verziou UAVcast](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

*Flotila → Spárovať zariadenie, krok Potvrďte zariadenie.*

Chyby a ich význam: [Párovací kód je neplatný alebo vypršal](https://docs.uavmatrix.com/sk/troubleshooting/pairing-code-invalid/). Celý sprievodca je opísaný v [Spárovanie prvého UAV](https://docs.uavmatrix.com/sk/fleet-manager/pair-uav/).

## 5. Skontrolujte flotilu

Otvorte **Flotila**. Každý dron by mal byť uvedený ako online. Na **Mapa flotily** sa každý dron zobrazí na svojej GPS polohe, keď jeho riadiaca jednotka letu získa určenie polohy. Dron, ktorý ukazuje **Offline**, neposlal údaje 20 sekúnd: pozrite si [Dron je offline vo Fleet Manager](https://docs.uavmatrix.com/sk/troubleshooting/drone-offline-fleet-manager/).

## 6. Pripojte pozemné stanice

Samotný Fleet Manager zobrazí každý dron na živej mape s telemetriou a ovládaním, bez VPN a bez akéhokoľvek nastavovania. Ak chcete dron lietať z softvéru pozemnej stanice na počítači operátora:

- **MavCraft:** skopírujte Connect ID dronu zo stránky **Connect GCS** vo Fleet Manager a vložte ho do MavCraft. Operátor schváli pripojenie na drone v UAVcast-Pro v časti **Ground Control Stations → Direct link**. Bez VPN a bez presmerovania portov.
- **QGroundControl alebo Mission Planner:** v UAVcast-Pro nastavte vlastnú VPN dronu, Tailscale alebo ZeroTier, pripojte notebook do tej istej siete a pridajte ho ako cieľ na stránke **Ground Control Stations** dronu s vlastnými portami.

Podrobnosti: [Pripojenie pozemnej stanice](https://docs.uavmatrix.com/sk/fleet-manager/connect-gcs/).

## 7. Každodenná práca

- **Treba znova spárovať**: keď Fleet Manager zobrazí tento odznak, spárujte dron znova raz z UAVcast-Pro. Zachová si svoj názov aj históriu. Pozrite si [Odstránenie alebo prenos UAV](https://docs.uavmatrix.com/sk/fleet-manager/fleet/remove-or-transfer/).
- **Výmena SD karty alebo dosky dronu** sama o sebe nič neuvoľní: na každom drone, ktorý používa rovnakú licenciu, zrušte registráciu starého zariadenia v **Aplikácia → Správa licencií → Aktivované zariadenia** a potom spárujte nové.
- **Vzdialená práca na drone**: stránka s detailmi UAV vo Fleet Manager má terminál, záznamy a akcie, ako je reštart. Pozrite si [Detaily UAV](https://docs.uavmatrix.com/sk/fleet-manager/fleet/uav-details/).

Source: https://docs.uavmatrix.com/sk/guides/fleet-onboarding/
