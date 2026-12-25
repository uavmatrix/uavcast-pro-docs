# Zavedenie flotily dronov do Fleet Manager

> Naplánujte licencie a potom pomenujte, spárujte a pripojte 20 a viac dronov UAVcast-Pro k službe UAVmatrix Fleet Manager, s rolami tímu, VPN organizácie a priradeniami streamov.

Tento návod vás prevedie zavedením flotily, napríklad 20 dronov, do [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/sk/fleet-manager/) naraz: licencie, pomenovanie, párovanie, VPN organizácie a pripojenie pozemných staníc k dronom. Predpokladá, že každý dron už beží s UAVcast-Pro, má pripojenú riadiacu jednotku letu a prístup na internet.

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
5. **Pripojenie VPN**: označte **Zapnúť VPN pre toto UAV**, ak majú pozemné stanice k dronu pristupovať cez VPN organizácie. Ak už dron používa Tailscale, **Nahradiť existujúcu VPN sieťou Fleet Managera** ho presunie do siete organizácie.
6. **Dokončiť párovanie**. V UAVcast-Pro sa **Pripojenie k flotile** zmení na **Pripojené**.

![Sprievodca párovaním vo Fleet Manager na kroku Potvrďte zariadenie s názvom UAV, hostname, architektúrou a verziou UAVcast](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

*Flotila → Spárovať zariadenie, krok Potvrďte zariadenie.*

Chyby a ich význam: [Párovací kód je neplatný alebo vypršal](https://docs.uavmatrix.com/sk/troubleshooting/pairing-code-invalid/). Celý sprievodca je opísaný v [Spárovanie prvého UAV](https://docs.uavmatrix.com/sk/fleet-manager/pair-uav/).

## 5. Skontrolujte flotilu

Otvorte **Flotila**. Každý dron by mal byť uvedený ako online. Na **Mapa flotily** sa každý dron zobrazí na svojej GPS polohe, keď jeho riadiaca jednotka letu získa určenie polohy. Dron, ktorý ukazuje **Offline**, neposlal údaje 20 sekúnd: pozrite si [Dron je offline vo Fleet Manager](https://docs.uavmatrix.com/sk/troubleshooting/drone-offline-fleet-manager/).

## 6. Pripojte pozemné stanice

1. Prejdite na **Sieť** a stlačte **Zapnúť sieť VPN**, ak ešte nie je VPN organizácie zapnutá.
2. Stlačte **Pripojiť zariadenie**, vyberte **Riadiaca pozemná stanica (GCS)** a skopírujte **Príkaz na pripojenie GCS**. Spustite ho v termináli **na notebooku pozemnej stanice**, kde je nainštalovaný Tailscale. Nevkladajte ho do UAVcast-Pro.
3. Notebook sa objaví v časti **Pozemné stanice**, keď sa pripojí.
4. V časti **Priradenia streamov** stlačte **Pridať priradenie streamu** a priraďte každý dron k pozemnej stanici, ktorá ho má prijímať. Dron musí byť online, pretože mu Fleet Manager posiela cieľ.
5. Každé priradenie dostane vlastný blok portov na tejto pozemnej stanici: prvý dron používa predvolené hodnoty, 5600 (video) a 14550 (telemetria), a každý ďalší dron dostane ďalší voľný blok. Nastavte softvér pozemnej stanice s portami, ktoré sa zobrazia pri každom priradení.

![Stránka Sieť vo Fleet Manager s priradeniami streamov, ktoré prepájajú viac dronov s jednou pozemnou stanicou s automaticky pridelenými portami](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Sieť → Priradenia streamov: každé priradenie zobrazuje svoju pozemnú stanicu a porty videa a telemetrie.*

Podrobnosti: [Pripojenie pozemnej stanice](https://docs.uavmatrix.com/sk/fleet-manager/connect-gcs/) a [Priradenia streamov](https://docs.uavmatrix.com/sk/fleet-manager/network/stream-bindings/).

> **Dvojitý stream a zvuk**
>
> Každé priradenie dostane vlastný blok portov na pozemnej stanici, s miestom pre druhú kameru dronu a zvuk za jeho video portom, takže na jednej pozemnej stanici môže zdieľať video viacero dronov.

## 7. Každodenná práca

- **Treba znova spárovať**: keď Fleet Manager zobrazí tento odznak, spárujte dron znova raz z UAVcast-Pro. Zachová si svoj názov aj históriu. Pozrite si [Odstránenie alebo prenos UAV](https://docs.uavmatrix.com/sk/fleet-manager/fleet/remove-or-transfer/).
- **Výmena SD karty alebo dosky dronu** sama o sebe nič neuvoľní: na každom drone, ktorý používa rovnakú licenciu, zrušte registráciu starého zariadenia v **Aplikácia → Správa licencií → Aktivované zariadenia** a potom spárujte nové.
- **Vzdialená práca na drone**: stránka s detailmi UAV vo Fleet Manager má terminál, záznamy a akcie, ako je reštart. Pozrite si [Detaily UAV](https://docs.uavmatrix.com/sk/fleet-manager/fleet/uav-details/).

Source: https://docs.uavmatrix.com/sk/guides/fleet-onboarding/
