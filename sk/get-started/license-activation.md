# Licencovanie a aktivácia

> Ako kúpiť licenciu UAVcast-Pro, aktivovať ju na drone, skontrolovať sloty pre zariadenia, predĺžiť ju a presunúť na nové Raspberry Pi alebo SD kartu zrušením registrácie starého zariadenia.

UAVcast-Pro potrebuje na každom drone aktivovaný licenčný kľúč. Licenciu kúpite v obchode UAVmatrix, kľúč vložíte do **Aplikácia → Správa licencií** na drone a vyberiete **Overiť**. Každá licencia má určitý počet slotov pre zariadenia. Aktivácia dronu zaberie jeden slot; zrušením registrácie sa slot uvoľní pre ďalší dron.

> Na aktiváciu dronu potrebujete licenciu UAVcast-Pro. Kúpte si ju v obchode UAVmatrix.
>
> [Kúpiť UAVcast-Pro](https://uavmatrix.com/sk/checkout) · [Pozrieť balíky a ceny](https://uavmatrix.com/sk/products)

## Kúpa licencie

Licencie sa predávajú na [uavmatrix.com/products](https://uavmatrix.com/products/). Každá licencia zahŕňa aktualizácie počas celého obdobia platnosti a [Fleet Manager](https://docs.uavmatrix.com/sk/fleet-manager/) vrátane jeho VPN na dosah dronu cez 4G.

| Plán | Sloty pre zariadenia | Platnosť |
| --- | --- | --- |
| Basic | 1 | 1 rok |
| Silver | 2 | 1 rok |
| Gold | 4 | 2 roky |

Stránka obchodu vždy zobrazuje aktuálne plány a ceny. Bezplatná skúšobná licencia neexistuje.

Po zaplatení dostanete potvrdzujúci e-mail s **licenčným kľúčom**, ktorý tvoria päť skupín po štyroch znakoch.

Kľúč nájdete aj vo svojom účte v obchode v časti **Licencie**, spolu s počtom slotov a dátumom vypršania.

> **Platnosť licencie začína prvou aktiváciou**
>
> Licencia kúpená dnes a aktivovaná o mesiac vyprší jedno obdobie po dátume aktivácie, nie po dátume kúpy.

## Aktivácia licencie na drone

Dron počas aktivácie potrebuje pripojenie na internet (Wi-Fi, Ethernet alebo modem).

1. Otvorte webové rozhranie UAVcast-Pro. Nelicencované zariadenie sa vždy otvorí na stránke **Aplikácia**.
2. V časti **Správa licencií** vložte kľúč do poľa **Zadajte licenčný kľúč**.
3. Vyberte **Overiť**. Uvidíte hlásenie *Licencia bola úspešne aktivovaná* a zvyšok bočného panela sa odomkne.

![Správa licencií v UAVcast-Pro so stavom aktívnej licencie, registrovaným názvom, povolenými a zostávajúcimi zariadeniami, dátumom vypršania a tabuľkou aktivovaných zariadení](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Aplikácia → Správa licencií po aktivácii. Aktuálne zariadenie je v tabuľke Aktivované zariadenia označené ako Aktuálne.*

**Podrobnosti licencie** zobrazujú:

| Pole | Význam |
| --- | --- |
| **Registrovaný názov** | Účet v obchode, ku ktorému licencia patrí. |
| **Stav licencie** | **Aktívna**, **Neaktívne** alebo **Vypršala**. |
| **Povolené zariadenia** | Celkový počet slotov pre zariadenia. |
| **Zostávajúce zariadenia** | Voľné sloty. |
| **Dátum aktivácie** / **Dátum vypršania** | Kedy platnosť licencie začala a kedy skončí. |

**Aktivované zariadenia** uvádza každý dron s touto licenciou, jeho **Názov zariadenia**, **Názov hostiteľa** a **Dátum aktivácie**. Dron, na ktorom práve ste, je označený ako **Aktuálne**. Vyberte **Upraviť** a dajte zariadeniu názov, ktorý spoznáte.

### Chyby aktivácie

| Hláška | Čo robiť |
| --- | --- |
| *Dosiahnutý maximálny počet aktivácií. Najprv deaktivujte iné zariadenie alebo rozšírte licenciu.* | Všetky sloty sú obsadené. [Zrušte registráciu zariadenia](https://docs.uavmatrix.com/sk/get-started/license-activation/#unregister-a-device) alebo pridajte sloty. |
| *Neplatný licenčný kľúč* | Skontrolujte preklepy alebo medzery navyše. Skopírujte kľúč z účtu v obchode. |
| *Licencia je na tomto zariadení už aktivovaná* | Netreba nič robiť. Toto zariadenie už má slot (napríklad po novej inštalácii na tej istej SD karte). |
| *Chyba siete! Nepodarilo sa načítať údaje o licencii…* | Zariadenie nemá pripojenie na internet. Skontrolujte **Siete** a skúste znova. |

## Ako sa licencia kontroluje

- Dron kontroluje licenciu na licenčnom serveri UAVmatrix každé **4 hodiny**.
- Ak sa server nedá dosiahnuť, dron si ponechá naposledy známy stav. Môžete lietať aj bez pripojenia na internet; nič sa nezamkne, kým ste offline.
- Zariadenie sa identifikuje sériovým číslom procesora a sériovým číslom štartovacieho disku (SD karta alebo SSD). Nová inštalácia na tom istom Pi a tej istej karte ponechá rovnakú identitu a slot. Nová SD karta alebo SSD sa počíta ako **nové zariadenie**.
- Licenčné údaje na drone sú zašifrované podľa tejto identity, takže [záloha databázy](https://docs.uavmatrix.com/sk/uavcast-pro/application-settings/#database) obnovená na inom hardvéri vyžaduje, aby sa licencia znova aktivovala.

## Zrušenie registrácie zariadenia

Zrušením registrácie sa slot okamžite uvoľní. Zrušiť registráciu môžete **ľubovoľnému** zariadeniu na licencii z **ľubovoľného** dronu, kde je licencia aktívna, nielen z dronu, na ktorom práve ste.

1. Prejdite na **Aplikácia → Správa licencií → Aktivované zariadenia**.
2. Nájdite zariadenie a vyberte **Zrušiť registráciu**. Uvidíte hlásenie *Registrácia zariadenia bola úspešne zrušená*.

Ak zrušíte registráciu dronu, s ktorým pracujete, stane sa nelicencovaným a webové rozhranie sa zamkne na stránke **Aplikácia**, kým znova neaktivujete kľúč.

> **Registráciu nezrušíte v obchode**
>
> Obchod zobrazuje registrované zariadenia, ale nemôže ich odstrániť. Zrušte registráciu v UAVcast-Pro na jednom zo zariadení licencie. Ak sú všetky zariadenia na licencii stratené alebo vymazané, napíšte na [support@uavmatrix.com](mailto:support@uavmatrix.com) a uveďte svoj licenčný kľúč.

## Presun na nový hardvér

Použite to, keď vymeníte Pi, zameníte SD kartu alebo prechádzate z testovacieho stola na lietadlo.

1. Na **starom** zariadení prejdite na **Aplikácia → Správa licencií** a vyberte **Zrušiť registráciu** pri ňom. Urobte to skôr, ako kartu vymažete.
2. Nainštalujte UAVcast-Pro na nový hardvér. Pozrite [Inštalácia](https://docs.uavmatrix.com/sk/get-started/installation/).
3. Aktivujte ten istý kľúč na novom zariadení.

Ak je staré zariadenie nefunkčné, zrušte jeho registráciu z iného dronu na tej istej licencii, alebo kontaktujte podporu.

## Predĺženie alebo zmena plánu

Vo svojom účte v obchode otvorte licenciu a vyberte **Možnosti upgradu**:

- **Predĺžiť predplatné** pridá ďalšie obdobie. Ak je licencia stále platná, nové obdobie sa pripočíta k aktuálnemu dátumu vypršania; ak už vypršala, začne sa dátumom obnovenia. Kľúč zostáva rovnaký.
- **Pridať zariadenia** pridá sloty na licenciu. Vypršanú licenciu treba najprv obnoviť.
- **Zvýšiť úroveň** presunie licenciu na plán s väčším počtom slotov.

Dron prevezme nový dátum vypršania a sloty pri najbližšej kontrole, do 4 hodín. Ak to chcete obnoviť hneď, vyberte **Zmeniť** v **Správa licencií**, zadajte ten istý kľúč a vyberte **Overiť**.

## Keď licencia vyprší

> **Vypršaná licencia zamkne UAVcast-Pro**
>
> Keď licencia vyprší, UAVcast-Pro sa na žiadnom z jej dronov už nedá používať. Nebeží ďalej ani v nainštalovanej verzii.

Ak licenčný server hlási, že licencia vypršala, dron sa sám označí ako nelicencovaný: webové rozhranie otvorí iba **Aplikácia** a telemetria, video, NTRIP a dynamický DNS sa zastavia pri najbližšom reštarte ich služieb. Licenciu obnovte pred dátumom vypršania, aby ste sa vyhli výpadku, a kľúč na drone znova overte (alebo počkajte na ďalšiu kontrolu, do 4 hodín), aby sa odomkol.

## Licencie a Fleet Manager

Služba Fleet Manager je súčasťou vašej licencie UAVcast-Pro a používa tú istú licenciu. Dron možno spárovať s organizáciou iba vtedy, ak jeho licencia patrí členovi tejto organizácie. Ak ste licenciu kúpili s iným e-mailom, ako je ten, ktorým sa prihlasujete do služby Fleet Manager, pridajte tento e-mail priamo v službe Fleet Manager (pozrite [Licencie vo službe Fleet Manager](https://docs.uavmatrix.com/sk/fleet-manager/licenses/)). Pozrite [Spárovanie dronu so službou Fleet Manager](https://docs.uavmatrix.com/sk/uavcast-pro/fleet-pairing/).

Problémy s aktiváciou: pozrite [Aktivácia licencie zlyhala](https://docs.uavmatrix.com/sk/troubleshooting/license-activation-failed/).

Source: https://docs.uavmatrix.com/sk/get-started/license-activation/
