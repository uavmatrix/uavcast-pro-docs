# Aplikácia, záznamy a pomocník

> Zmeňte motív, jazyk a jednotky v MavCraft GCS, spravujte doplnky a aktualizácie, nájdite a prehrajte letové záznamy a pošlite diagnostiku podpore.

Tieto panely sú v **ľavom paneli**. Týkajú sa samotného MavCraftu, nie jedného vozidla.

## Vzhľad

![Sekcia Vzhľad: téma Tmavá alebo Svetlá, veľkosť rozhrania od 80 do 150, jazyk a Úvodná obrazovka zapnutá](https://docs.uavmatrix.com/sk/img/mavcraft/settings/app-appearance.webp)

- **Téma:** tmavá, alebo svetlá na jasnom dennom svetle.
- **Veľkosť rozhrania:** zväčší alebo zmenší všetko. **Ctrl +**, **Ctrl −** a **Ctrl 0** robia to isté.
- **Jazyk:** MavCraft hovorí 36 jazykmi. Zmena sa prejaví okamžite.
- **Úvodná obrazovka:** zobrazuje sa v zobrazení Let, keď nie je pripojený žiadny dron, s vašimi drónmi a tým, na čom ste pracovali naposledy.

## Jednotky

![Sekcia Jednotky: systémy Metrický, Imperiálny a Letecký a voľba pre vzdialenosť, výšku, rýchlosť, rýchlosť stúpania a teplotu](https://docs.uavmatrix.com/sk/img/mavcraft/settings/app-units.webp)

Vyberte **Systém**, alebo nastavte každú jednotku sami. **Letecký** systém používa stopy pre výšku, uzly a stopy za minútu a metre pre vzdialenosť.

Jednotky menia iba to, čo vidíte. Parametre vo vozidle si ponechajú svoje jednotky.

## Doplnky

![Sekcia Doplnky: Všetky doplnky vypnuté, nastavené na Vypnuté, a tlačidlo Otvoriť Doplnky](https://docs.uavmatrix.com/sk/img/mavcraft/settings/app-plugins.webp)

**Všetky doplnky vypnuté** zastaví naraz všetky doplnky. Použite ho, ak chcete zistiť, či problém spôsobuje doplnok. **Otvoriť Doplnky** zobrazí zoznam doplnkov, ktoré môžete nainštalovať. Pozri [Doplnky](https://docs.uavmatrix.com/sk/mavcraft/plugins/).

### Limity pre pluginy, ktoré lietajú

![Sekcia Limity pre pluginy, ktoré lietajú: najvyššia výška 120 m, najväčšia vzdialenosť od domova 500 m, najvyššia rýchlosť 15 m/s, najnižšia batéria 25 %, najväčší náklon 60° a najdlhšia úloha 30 minút](https://docs.uavmatrix.com/sk/img/mavcraft/settings/app-limits.webp)

Žiadny doplnok, ktorý lieta dronom, sa nesmie dostať mimo týchto limitov, a to vrátane AI agentov. Ďalej vyberáte pre každý dron a každý doplnok, či smie vôbec lietať. Pozri [Ovládanie agentmi](https://docs.uavmatrix.com/sk/mavcraft/plugins/agent-control/).

## Aktualizácie

- **Kontrolovať aktualizácie** hľadá novú verziu pri spustení aplikácie a potom každých pár hodín. Nič sa nesťahuje ani neinštaluje, kým sa na to nerozhodnete.
- **Kanál:** **Stabilný** je pre všetkých. **Beta** dostáva nové funkcie skôr.
- **Skontrolovať teraz** hľadá hneď.

Aktualizácia sa nikdy neinštaluje, keď je vozidlo armované.

## Otváranie súborov

MavCraft otvára telemetrické záznamy (`.tlog`), letové záznamy (`.bin`, `.ulg`) a misie (`.plan`, `.waypoints`), keď na ne dvakrát kliknete. Ak ho chcete nastaviť ako predvolenú aplikáciu:

**Windows**

Kliknite pravým tlačidlom na záznam a vyberte **Open with › Choose another app**. Vyberte MavCraft GCS a zaškrtnite **Always**.

**macOS**

Vyberte záznam vo Finderi a stlačte **⌘I**. V časti **Open with** vyberte MavCraft GCS a potom kliknite na **Change All**.

**Linux**

Kliknite pravým tlačidlom na záznam a vyberte **Open With**. Vyberte MavCraft GCS a nastavte ho ako predvolený. Na to potrebujete balík `.deb` alebo `.rpm`.

## Záznamy

Panel **Záznamy** zaznamenáva každý let a prehráva ho späť.

### Nahrávanie

![Sekcia Nahrávanie: telemetrický záznam Vždy, priečinok, uložiť záznam po každom lete zapnuté, zmazať staré záznamy Nikdy a uložiť záznam CSV vypnuté](https://docs.uavmatrix.com/sk/img/mavcraft/settings/logs-recording.webp)

- **Telemetrický záznam:** **Vždy** zaznamenáva všetko od chvíle, keď sa pripojíte. **Iba pri armovaní** ponechá iba relácie, v ktorých bolo vozidlo armované.
- **Priečinok:** kam sa záznamy ukladajú. Ikona priečinka ho otvorí.
- **Uložiť záznam po každom lete:** vytvorí jeden súbor na každý let.
- **Zmazať staré záznamy:** odstráni telemetrické záznamy staršie ako zvolený čas. Záznamy stiahnuté z vozidla sa zachovajú.
- **Uložiť záznam CSV:** zapíše aj súbor, ktorý môžete otvoriť v tabuľke.
- **Pridať záložku:** označí tento okamih v zázname. Počas letu stlačte **B**.

### Záznam operátora

![Sekcia Záznam operátora, zatiaľ prázdna: príkazy, zmeny režimu, zápisy parametrov a záložky sa tu zobrazia](https://docs.uavmatrix.com/sk/img/mavcraft/settings/logs-operator.webp)

Zoznam toho, čo ste robili: príkazy, zmeny režimov, zmenené parametre a záložky, s časom a odpoveďou vozidla.

### Súbory záznamov

![Sekcia Súbory záznamov s tlačidlom Otvoriť záznam na prehratie](https://docs.uavmatrix.com/sk/img/mavcraft/settings/logs-files.webp)

Vaše záznamy, najnovšie prvé. **Prehrať** prehrá let znova na mape a v HUD. **Exportovať** ho uloží ako CSV, KML pre Google Earth alebo GPX.

## Pomocník

Panel **Pomocník** obsahuje číslo verzie, odkazy a klávesové skratky a pomáha, keď niečo nefunguje.

### Diagnostika

![Sekcia Diagnostika: Stiahnuť diagnostiku, Kopírovať diagnostiku, Otvoriť stránku s problémami, podrobné zaznamenávanie vypnuté a záznam aplikácie s tlačidlom Zobraziť](https://docs.uavmatrix.com/sk/img/mavcraft/settings/help-diagnostics.webp)

Ak niečo nefunguje:

1. Zapnite **Podrobné zaznamenávanie**.
2. Vyvolajte problém znova.
3. Kliknite na **Stiahnuť diagnostiku** a pošlite súbor podpore, alebo ho priložte k problému na GitHube.

Kľúče, tokeny a heslá sa zo súboru odstránia. Nič sa nepošle samo od seba. Zaškrtnite **Zahrnúť najnovší letový záznam**, iba ak chcete zdieľať, kde ste lietali.

Source: https://docs.uavmatrix.com/sk/mavcraft/settings/app/
