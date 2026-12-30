# Aplikace, logy a nápověda

> Změňte motiv, jazyk a jednotky MavCraft GCS, řiďte pluginy a aktualizace, najděte a přehrajte letové logy a pošlete diagnostiku podpoře.

Tyto panely jsou v **levém panelu**. Týkají se samotného MavCraftu, ne jednoho vozidla.

## Vzhled

![Sekce Vzhled: motiv Tmavý nebo Světlý, velikost rozhraní od 80 do 150, jazyk a Úvodní obrazovka zapnutá](https://docs.uavmatrix.com/cs/img/mavcraft/settings/app-appearance.webp)

- **Motiv:** tmavý, nebo světlý pro jasné denní světlo.
- **Velikost rozhraní:** zvětší nebo zmenší všechno. **Ctrl +**, **Ctrl −** a **Ctrl 0** dělají totéž.
- **Jazyk:** MavCraft mluví 36 jazyky. Změna se projeví okamžitě.
- **Úvodní obrazovka:** zobrazuje se na Letu, když není připojen žádný dron, se seznamem vašich dronů a toho, na čem jste naposledy pracovali.

## Jednotky

![Sekce Jednotky: soustavy Metrické, Imperiální a Letecké a volba pro vzdálenost, výšku, rychlost, stoupání a teplotu](https://docs.uavmatrix.com/cs/img/mavcraft/settings/app-units.webp)

Vyberte **Systém**, nebo nastavte každou jednotku sami. **Letecké** používá stopy pro výšku, uzly a stopy za minutu a metry pro vzdálenost.

Jednotky mění jen to, co vidíte. Parametry na vozidle si zachovávají vlastní jednotky.

## Pluginy

![Sekce Pluginy: Všechny pluginy vypnuté, nastavená na Vypnuto, a tlačítko Otevřít Pluginy](https://docs.uavmatrix.com/cs/img/mavcraft/settings/app-plugins.webp)

**Všechny pluginy vypnuté** zastaví každý plugin naráz. Použijte to, když chcete zjistit, zda problém nezpůsobuje plugin. **Otevřít Pluginy** ukáže seznam pluginů, které můžete nainstalovat. Viz [Pluginy](https://docs.uavmatrix.com/cs/mavcraft/plugins/).

### Limity pro létající pluginy

![Sekce Limity pro létající pluginy: nejvyšší výška 120 m, největší vzdálenost od domova 500 m, nejvyšší rychlost 15 m/s, nejnižší baterie 25 %, největší náklon 60° a nejdelší úloha 30 minut](https://docs.uavmatrix.com/cs/img/mavcraft/settings/app-limits.webp)

Žádný plugin, který ovládá dron, nesmí překročit tyto limity, a to ani AI agenti. Také zvolíte pro každý dron a každý plugin zvlášť, zda smí vůbec létat. Viz [Řízení agentem](https://docs.uavmatrix.com/cs/mavcraft/plugins/agent-control/).

## Aktualizace

- **Kontrolovat aktualizace** hledá novou verzi při spuštění aplikace a pak každých několik hodin. Nic se nestáhne ani nenainstaluje, dokud se k tomu sami nerozhodnete.
- **Kanál:** **Stabilní** je pro každého. **Beta** dostává nové funkce dřív.
- **Zkontrolovat nyní** hledá ihned.

Aktualizace se nikdy nenainstaluje, zatímco je vozidlo armované.

## Otevírání souborů

MavCraft otevírá telemetrické logy (`.tlog`), letové logy (`.bin`, `.ulg`) a mise (`.plan`, `.waypoints`), když na ně dvakrát kliknete. Chcete-li z něj udělat výchozí aplikaci:

**Windows**

Klikněte pravým tlačítkem na log a zvolte **Otevřít pomocí › Vybrat jinou aplikaci**. Vyberte MavCraft GCS a zaškrtněte **Vždy**.

**macOS**

Vyberte log ve Finderu a stiskněte **⌘I**. V části **Otevřít v aplikaci** vyberte MavCraft GCS a klikněte na **Změnit vše**.

**Linux**

Klikněte pravým tlačítkem na log a zvolte **Otevřít pomocí**. Vyberte MavCraft GCS a nastavte ho jako výchozí. To vyžaduje balíček `.deb` nebo `.rpm`.

## Logy

Panel **Logy** zaznamenává každý let a umí ho přehrát.

### Záznam

![Sekce Záznam: telemetrický log Vždy, složka, ukládat log po každém letu zapnuto, mazat staré logy Nikdy a ukládat CSV log vypnuto](https://docs.uavmatrix.com/cs/img/mavcraft/settings/logs-recording.webp)

- **Telemetrický log:** **Vždy** zaznamenává všechno od okamžiku připojení. **Jen při zbrojení** ponechá jen relace, kdy bylo vozidlo armované.
- **Složka:** místo, kam se logy ukládají. Ikona složky ji otevře.
- **Uložit log po každém letu:** vytvoří jeden soubor na každý let.
- **Mazat staré logy:** odstraní telemetrické logy starší než tato doba. Logy stažené z vozidla se zachovají.
- **Uložit CSV log:** zapíše také soubor, který můžete otevřít v tabulkovém procesoru.
- **Přidat záložku:** označí tento okamžik v logu. Za letu stiskněte **B**.

### Provozní log

![Sekce Provozní log, zatím prázdná: příkazy, změny režimů, zápisy parametrů a záložky se zobrazí zde](https://docs.uavmatrix.com/cs/img/mavcraft/settings/logs-operator.webp)

Seznam toho, co jste dělali: příkazy, změny režimů, změněné parametry a záložky, s časem a odpovědí vozidla.

### Soubory logů

![Sekce Logy se seznamem souborů a tlačítkem Otevřít log k přehrání](https://docs.uavmatrix.com/cs/img/mavcraft/settings/logs-files.webp)

Vaše logy, od nejnovějšího. **Přehrát** přehraje let znovu na mapě a v HUD. **Exportovat** uloží ho jako CSV, KML pro Google Earth, nebo GPX.

## Nápověda

Panel **Nápověda** obsahuje číslo verze, odkazy a klávesové zkratky a pomůže, když něco nefunguje.

### Diagnostika

![Sekce Diagnostika: Stáhnout diagnostiku, Kopírovat diagnostiku, Otevřít stránku problémů, podrobné protokolování vypnuto a aplikační log s tlačítkem Zobrazit](https://docs.uavmatrix.com/cs/img/mavcraft/settings/help-diagnostics.webp)

Když něco nefunguje:

1. Zapněte **Podrobné protokolování**.
2. Vyvolejte problém znovu.
3. Klikněte na **Stáhnout diagnostiku** a pošlete soubor podpoře, nebo ho připojte k problému na GitHubu.

Klíče, tokeny a hesla se ze souboru odstraní. Nic se neodesílá samo. Zaškrtněte **Přiložit nejnovější letový log**, jen pokud chcete sdílet, kde jste létali.

Source: https://docs.uavmatrix.com/cs/mavcraft/settings/app/
