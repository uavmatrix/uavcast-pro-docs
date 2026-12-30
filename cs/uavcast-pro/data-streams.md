# Datové toky

> Vytvořte přehledy Datových toků v UAVcast-Pro s grafy, ukazateli a dlaždicemi pro libovolné pole MAVLink nebo hodnotu senzoru NAMED_VALUE_FLOAT, s prahy, historií a importem a exportem JSON.

Datové toky vám umožní vytvářet vlastní živé přehledy telemetrie. Přidávejte číselné dlaždice, čárové grafy, ukazatele, sloupce a stavová světla a každý svažte s libovolnou hodnotou MAVLink, kterou řídicí jednotka posílá, nebo s jakýmkoli signálem `NAMED_VALUE_FLOAT` ze senzoru nebo [injektoru](https://docs.uavmatrix.com/cs/uavcast-pro/flight-controller/injectors/). Přehledy se ukládají na dronu, takže každý, kdo otevře webové rozhraní, vidí stejné panely. Otevřete **Datové toky** v bočním panelu.

Typické použití: obrazovka operátora nákladu se senzorovými hodnotami, panel spojení LTE s RSRP a SINR, nebo panel baterie a napájení pro dlouhé lety.

![Stránka Datové toky s textem Zatím žádné přehledy a tlačítkem Vytvořit přehled](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/mission-data.webp)

*Datové toky před prvním přehledem: Vytvořit přehled ho vytvoří.*

## Vytvoření přehledu

1. Vyberte **Vytvořit přehled** (nebo **Nový přehled**, pokud už nějaký máte), zadejte **Název** a vyberte **Vytvořit**.
2. Vyberte **Upravit** pro režim úprav, potom **Přidat widget** a zvolte typ.
3. Na záložce **Zdroj** vyhledejte signál a vyberte ho. Zelená tečka znamená, že vzorky přicházejí.
4. Nastavte název, jednotky a desetinná místa v **Zobrazení**, limity a barevné prahy v **Rozsah** a možnosti grafu v **Graf**. Vyberte **Uložit**.
5. Přetáhněte widgety a změňte jejich velikost, potom vyberte **Hotovo**.

Vytvářet a upravovat přehledy může jen správce. Uživatelé jen pro čtení je mohou zobrazit.

## Typy widgetů

| Typ | Zobrazuje |
| --- | --- |
| **Číselná dlaždice** | Aktuální hodnota velkým písmem, volitelně s předponou a příponou. |
| **Sparkline** | Malá čára trendu pod hodnotou. |
| **Čárový graf** | Jeden nebo více signálů v časovém okně. |
| **Měřidlo** | Hodnota na kruhové stupnici s barevnými prahy. |
| **Sloupcový ukazatel** | Hodnota jako sloupec mezi minimem a maximem. |
| **Stav** | Barevný stav podle prahů, například OK / varování / poplach. |
| **Tabulka pojmenovaných hodnot** | Každý signál `NAMED_VALUE_FLOAT` s **Hodnota**, **Stáří** a **Zdr**. **Filtr** přijme část názvu nebo `*.glob`. |

Widget ukazuje **Zastaralé**, když 5 sekund nepřišel žádný vzorek, a *Zatím žádné vzorky*, když signál ještě nebyl vidět.

## Signály

- **Pole MAVLink**: každé číselné pole, které řídicí jednotka posílá (postoj, VFR HUD, baterie, GPS, domovská pozice, RTK, failsafe, heartbeat a stavové hodnoty), se objeví automaticky, s přátelskými názvy a jednotkami, kde jsou známé.
- **Pojmenované hodnoty**: signály `NAMED_VALUE_FLOAT`, zobrazené jako `NAME@sysid:compid`, například `LTE_RSRP@1:194`.

Můžete napsat signál, který ještě neodesílá, a stisknutím Enter ho přidat. Přehled tak můžete připravit dřív, než zapojíte senzor. Ikonou tužky u vybraného zdroje mu nastavíte zobrazovaný název.

## Možnosti grafu

| Možnost | Hodnoty |
| --- | --- |
| **Okno** | **1 min**, **5 min**, **15 min**, **1 hodina**, nebo **Vlastní (sekundy)** |
| **Křivka** | **Lineární**, **Vyhlazená (monotónní)**, **Schodová**, **Schodová před**, **Schodová po**, **B-spline** |
| Ostatní | **Zobrazit legendu**, **Zobrazit mřížku**, **Tloušťka čáry**, **Výplň plochy**, **Zobrazit body dat**, **Referenční čáry prahů**, **Popisek osy Y** |

## Historie

UAVcast-Pro na dronu uchovává krátkou historii každého signálu (až 3600 vzorků na signál, zhruba hodinu při 1 Hz), takže se grafy naplní hned, jakmile přehled otevřete, i po obnovení stránky.

## Sdílení přehledů

- **Exportovat JSON** zkopíruje přehled do schránky.
- **Importovat JSON** vytvoří přehled z vloženého JSON. Použijte ho, když chcete přehled zkopírovat na jiný dron.
- **Duplikovat** a **Přejmenovat** jsou na panelu nástrojů. **Smazat** odstraní přehled i jeho widgety.
- **Celá obrazovka** skryje zbytek rozhraní, hodí se pro samostatný monitor.

Source: https://docs.uavmatrix.com/cs/uavcast-pro/data-streams/
