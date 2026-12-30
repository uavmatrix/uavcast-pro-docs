# Zprávy a upozornění

> Vyberte, které zprávy se objeví v MavCraft GCS, jak dlouho zůstanou a co se řekne nahlas. Nastavte úrovně varování pro baterii a spojení a vytvořte si vlastní pravidla varování.

Karta **Zprávy a upozornění** na pravém okraji nastavuje, jak se dozvíte o problémech. Tato nastavení platí pro tento počítač. Nemění, co vozidlo dělá. K tomu viz [Bezpečnost](https://docs.uavmatrix.com/cs/mavcraft/settings/safety/).

## Vyskakovací zprávy

![Sekce Vyskakovací zprávy: výběr polohy, velikost textu, nejnižší úroveň, která vyskočí u zpráv aplikace a u textů autopilota, jak dlouho každá úroveň zůstane a tlačítko Zobrazit testovací zprávu](https://docs.uavmatrix.com/cs/img/mavcraft/settings/alerts-popups.webp)

- **Poloha** a **Velikost textu:** kde se vyskakovací okna objeví a jak velká budou.
- **Zprávy aplikace vyskakují od:** nejnižší úroveň, od které vyskakují zprávy samotného MavCraftu.
- **Texty autopilota vyskakují od:** totéž pro texty, které vozidlo posílá.
- **Zůstává po dobu:** jak dlouho každá úroveň zůstane na obrazovce. **Dokud nezavřete** ji tam nechá.
- **Zobrazit testovací zprávu** vám ukáže výsledek.

Všechno je vždy vypsáno v panelu Zprávy, i když nevyskočí. Bezpečnostní alarmy z armovaného vozidla vždy vyskočí.

## Panel zpráv

![Sekce Panel zpráv: Seskupovat opakování zapnuto, připojit opakování, které přijde do 2 minut, a sloupec Nyní aktivní zapnutý](https://docs.uavmatrix.com/cs/img/mavcraft/settings/alerts-panel.webp)

- **Seskupovat opakování:** stejný text znovu přičte k počítadlu místo nového řádku.
- **Připojit opakování, které přijde do:** jak dlouho čekat, než opakování dostane nový řádek.
- **Sloupec Nyní aktivní:** ukazuje varování a chyby, které pořád trvají.

## Dočasně ztišeno

![Sekce Dočasně ztišeno s jednou zprávou, GPS 1: zjištěno rušení, zbývá 15 minut, a tlačítkem Zrušit ztišení](https://docs.uavmatrix.com/cs/img/mavcraft/settings/alerts-silenced.webp)

Klikněte pravým tlačítkem na vyskakovací okno nebo na řádek v Zprávách, abyste ho ztišili na 1 minutu až 1 hodinu, nebo na **tento let**. Je pořád vypsána v Zprávách, ale nevyskočí a nemluví. Ztišené zprávy jsou vypsány zde, s tlačítkem, které je vrátí zpět.

Zatímco je vozidlo armované, lze bezpečnostní alarm ztišit nejvýše na 5 minut.

## Ztlumené texty

![Sekce Ztlumené texty s jedním textem, EKF3 IMU0 is using GPS, tlačítkem Zrušit ztlumení a Obnovit nastavení zpráv](https://docs.uavmatrix.com/cs/img/mavcraft/settings/alerts-muted.webp)

Ztlumený text zůstává tichý, dokud ho neodtlumíte. Ztlumte text z jeho řádku v panelu Zprávy. **Obnovit nastavení zpráv** vrátí výchozí hodnoty.

## Hlas

![Sekce Hlas: Hlasově hlásit upozornění zapnuto, Hlas Ava English, hlasitost, rychlost mluvení, výstražné tóny a tlačítko Test](https://docs.uavmatrix.com/cs/img/mavcraft/settings/alerts-voice.webp)

- **Hlasově hlásit upozornění:** zapne nebo vypne hlas.
- **Hlas:** **Ava** je nahraný anglický hlas. Přichází jako bezplatný plugin. **Výchozí systémový** používá hlas vašeho počítače.
- **Nahrávat nová jména a texty:** poprvé, když Ava potřebuje nové jméno nebo text, se tato slova jednou pošlou společnosti UAVmatrix k nahrání a nahrávka zůstane na tomto počítači. Text se neukládá. Vypněte to, pokud nechcete nic odesílat.
- **Výstražné tóny:** jeden tón pro varování, dva pro kritické.
- **Test** přehraje ukázku.

## Oznamování

![Sekce Oznamování: přepínač pro změny režimu, armování, body trasy, baterii, spojení, GPS, zprávy autopilota a provoz, a hlášení výšky](https://docs.uavmatrix.com/cs/img/mavcraft/settings/alerts-announce.webp)

Vyberte, co se nahlas oznamuje.

- **Hlásit zprávy od:** jak vážná musí být zpráva autopilota, aby byla přečtena nahlas.
- **Hlášení výšky:** řekne výšku každých tolik metrů. 0 to vypne.
- **Hlášení stavu:** řekne výšku, rychlost a baterii každých tolik sekund. 0 to vypne.

Kritická baterie se vždy oznámí nahlas.

## Prahové hodnoty varování

![Sekce Prahové hodnoty varování: baterie nízká 30 %, baterie kritická 15 %, napětí, rozdíl článků, signál rádia, ztráta paketů, výška a vzdálenost od domova](https://docs.uavmatrix.com/cs/img/mavcraft/settings/alerts-thresholds.webp)

Úrovně, při kterých vás MavCraft varuje na HUD, v horní liště a hlasem. 0 vypne kontrolu.

- Použijte obě úrovně **napětí**, když procento baterie není kalibrované. Platí pro celou baterii.
- **Varování o rozdílu článků** potřebuje baterii, která hlásí každý článek.
- **Výška nad domovem** a **Vzdálenost od domova** jen varují. Vozidlo nezastaví. K tomu použijte [geofence](https://docs.uavmatrix.com/cs/mavcraft/settings/safety/#geofence).

## Pravidla varování

Vytvořte si vlastní varování pro libovolnou hodnotu, kterou vozidlo posílá.

![Otevřené pravidlo varování: hodnota Aktuální, když nad 45 A, po dobu alespoň 3 s, řekne Vysoký proud, závažnost Varování, pak mluvit, tón a zpráva, pro aktivní vozidlo, opakovat každých 30 s](https://docs.uavmatrix.com/cs/img/mavcraft/settings/alerts-rule-open.webp)

1. Klikněte na **Přidat pravidlo**.
2. Vyberte **Hodnotu**, například **Aktuální**.
3. V **Kdy** vyberte, zda nad, nebo pod, a napište limit. **Nyní** ukazuje hodnotu v tuto chvíli.
4. **Trvat alespoň** je, jak dlouho musí trvat. Pár sekund zabrání falešným poplachům.
5. V **Říct** napište, co chcete slyšet a vidět.
6. Vyberte **Závažnost** a co se má stát: **Mluvit**, **Tón** nebo **Zpráva**.
7. Klikněte na **Test**, abyste ho vyzkoušeli.

Několik užitečných pravidel:

| Pravidlo | Hodnota | Kdy | Trvat alespoň |
| --- | --- | --- | --- |
| Vysoký proud | Aktuální | nad 45 A | 3 s |
| Blízko limitu výšky | Výška | nad 110 m | 1 s |
| Málo satelitů | Satelity | pod 8 | 5 s |

Source: https://docs.uavmatrix.com/cs/mavcraft/settings/messages-and-alerts/
