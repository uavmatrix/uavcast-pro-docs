# Pohled Let

> Použijte pohled Let v MavCraft GCS: HUD a jeho možnosti, editor rozložení HUD, nabídky pravého tlačítka na mapě, HUD a vozidla, a směrové čáry, popisky a vzdušný prostor mapy.

Pohled Let je místo, kde sledujete a ovládáte vozidlo. Mapa vyplňuje celou obrazovku. HUD je v panelu vlevo nahoře a pás zpráv běží podél spodního okraje. Horní lišta ukazuje název vozidla, firmware, stav armování, letový režim, stav GPS, baterii a spojení.

![Pohled Let s připojeným kopterem: HUD vlevo nahoře, mapa, pás telemetrie vlevo dole a záložky vysouvacích panelů vpravo](https://docs.uavmatrix.com/img/mavcraft/fly-main.webp)

- **Levý panel:** přepínání mezi Let, Plán, Nastavení, Parametry a Nástroje. Logy, Aplikace a Nápověda jsou dole.
- **Pravý panel:** otevírá vysouvací panely nastavení vozidla. Viz [Vysouvací panely nastavení](https://docs.uavmatrix.com/cs/mavcraft/settings/).
- **Pás telemetrie:** výška, rychlost nad zemí, stoupání, kurz, vzdálenost od domova, bod trasy, plyn a proud. Chcete-li přehlednější mapu, vypněte ho v **Mapa › Pás telemetrie**.
- **Ovládání letu** a **+ Přístroj** (vpravo nahoře) přidávají vlastní přístroje. Viz [Přístroje](https://docs.uavmatrix.com/cs/mavcraft/gadgets/).
- **Mapa nebo video v hlavním pohledu:** dvojklikem na panel HUD nebo videa jej prohodíte s hlavním pohledem.

## HUD

HUD je palubní displej: umělý horizont, žebřík sklonu, páska kurzu, pásy rychlosti a výšky a stavové položky. Přetažením ho přesunete a tažením rohu změníte jeho velikost. Pravým tlačítkem na něj otevřete jeho nabídku.

Připněte HUD k jednomu vozidlu volbou **Ponechat HUD na tomto vozidle** (v nabídce pravého tlačítka vozidla), aby ho výběr jiného vozidla nepřepnul.

### Možnosti HUD

Pravým tlačítkem na HUD (nebo na video) otevřete jeho nabídku:

| Volba | Co dělá |
| --- | --- |
| **Překryv HUD: Plný, Minimální, Vypnuto** | Kolik HUD se kreslí přes video. |
| **Hlavní pohled: Mapa nebo Video** | Který pohled vyplní obrazovku. |
| **Upravit rozložení HUD…** | Přesunout, změnit velikost, skrýt nebo upravit vzhled každého prvku. Viz níže. |
| **Uživatelské položky** | Přidá na HUD další hodnoty telemetrie. |
| **Barva oblohy a země** | Změní dvě barvy horizontu, nebo je obnoví. |
| **Napětí článku baterie** | Zobrazí volty na článek: vypnuto, automaticky podle napětí, nebo pevný počet článků. |
| **Syntetické vidění** | Zobrazí terén za HUD s mapou položenou na něm. |
| **Zobrazit ikony** | Zobrazí nebo skryje pruhy spojení a značky domova a bodů trasy. |
| **Pásy rychlosti a výšky** | Rychlost nad zemí nebo vzdušná, výška nad domovem nebo nad hladinou moře. |
| **Položky HUD** | Zobrazit nebo skrýt každou položku: kurz, rychlost, výška, spojení, odchylka od trasy, náklon a sklon, GPS, baterie, baterie 2, EKF, vibrace, stav PreArm, úhel náběhu, vítr, hodiny a zprávy autopilota. |
| **Prohodit mapu a video** | Prohodí pohledy (stiskněte **V**). |
| **Celá obrazovka** | Vyplní okno HUDem nebo videem. |

Nabídka má také **Video** (vyberte stream, nahrávejte ho nebo ho otevřete v samostatném okně), **Statistiky streamu** a **Klepnutím namířit gimbal**. Ty jsou popsány na záložce Video v [Vysouvacích panelech nastavení](https://docs.uavmatrix.com/cs/mavcraft/settings/#video).

### Editor rozložení HUD

Chcete-li HUD změnit, zvolte **Upravit rozložení HUD…**. Každý typ vozidla má vlastní rozložení: multikoptéra, vrtulník, letadlo, VTOL letadlo, rover, loď, ponorka a ostatní. Vaše první změna dá tomuto typu vlastní rozložení. Bez připojeného vozidla editor ukazuje ukázkové hodnoty.

- Prvek **přesunete** tažením. **Změnu velikosti** provedete za roh. Podržením **Alt** ho umístíte bez přichycení k mřížce.
- Prvek **skryjete** klávesou **Del** nebo ikonou oka v seznamu **Prvky**.
- **Zpět** a **Znovu** provedete klávesami **Ctrl+Z** a **Ctrl+Shift+Z**.
- U každého prvku můžete nastavit barvu, neprůhlednost, pozadí, velikost, tloušťku čáry, obrys a velikost a tloušťku textu. Žebřík sklonu má rozestup, rozsah, oblouk náklonu a nastavení značek.
- **Kopírovat do…** dá toto rozložení ostatním typům vozidel. **Exportovat** uloží rozložení do souboru a **Importovat** načte jedno.
- **Obnovit výchozí** vrátí každý prvek pro tento typ vozidla na výchozí hodnoty.
- **Přidat hodnotu** umístí na HUD libovolnou hodnotu telemetrie.

Editor opustíte stisknutím **Hotovo**.

![Editor rozložení HUD pro multikoptéru se seznamem Prvky vpravo](https://docs.uavmatrix.com/cs/assets/images/hud-editor-59a3ebfb04838abf185f135ee482b21d.webp)

![Nabídka pravého tlačítka na HUD](https://docs.uavmatrix.com/cs/assets/images/hud-menu-3b5f5cbbaaa982d950c8984bd23869b6.webp)

## Pravé tlačítko na mapě

Klikněte pravým tlačítkem kamkoli na mapu. Nahoře nabídky jsou souřadnice, výška a azimut od vozidla. Položky, které vyžadují letící vozidlo, jsou šedé, dokud není připojeno.

| Volba | Co dělá |
| --- | --- |
| **Letět sem** | Pošle vozidlo na tento bod a ponechá jeho výšku. Nejdřív náhled. |
| **Letět sem ve výšce…** | Totéž ve výšce, kterou zvolíte. |
| **Letět na souřadnice…** | Napište pozici, na kterou chcete letět. |
| **Kroužit zde…** | Kroužení kolem tohoto bodu: poloměr, směr, rychlost a výška. Úchyt na mapě přetažením změní poloměr. |
| **Vzlétnout…** | Vzlétnout a zvolit výšku. Nejdřív náhled. |
| **Namířit kameru sem** | Namíří vozidlo a gimbal na tento bod. **Namířit kameru na souřadnice…** dělá totéž pro napsanou pozici. |
| **Pořídit snímek nyní** a **Gimbal** | Spustí kameru, nebo se podívá přímo dolů nebo dopředu. **Přestat mířit** zruší cíl. |
| **Záběr kamery** | Nakreslí, co kamera vidí, a jeden záběr na snímek, aby se dal zkontrolovat překryv. |
| **Nastavit domov** | Nastaví domov sem, nebo nastaví počátek EKF pro let bez GPS. |
| **Přejít na bod mise** | Pokračuje v misi od jednoho z jejích bodů. |
| **Body zájmu** | Přidá bod zde, smaže body, nebo je uloží a načte jako soubor. |
| **Změřit vzdálenost odsud** | Kliknutím nastavíte koncový bod. Dalším kliknutím nebo stisknutím **Esc** zrušíte. |
| **Kopírovat souřadnice** | Zkopíruje pozici jako desetinné stupně, nebo jako stupně, minuty a vteřiny. |
| **Vzdálenost od geofence** | Nakreslí kruh o poloměru geofence kolem domova. |
| **Simulovat zde** | Spustí simulátor ArduPilot s domovem na tomto místě. |

![Nabídka pravého tlačítka na mapě bez připojeného vozidla](https://docs.uavmatrix.com/cs/assets/images/map-menu-46186684e4bb565df32594d26fe7e636.webp)

## Pravé tlačítko na vozidle

Klikněte pravým tlačítkem na vozidlo v seznamu flotily a otevřete jeho nabídku. Její položky zahrnují **Zobrazit na mapě**, **Nastavit jako aktivní**, **Připnout HUD**, **Nastavení**, **Parametry**, **Video**, **Název a barva**, styl a velikost ikony, **Popisky vozidel** a seskupování.

## Překryvy mapy

Záložka **Mapa** na pravém okraji řídí, co se kreslí na mapě. Úplný seznam najdete v [Vysouvací panely nastavení › Mapa](https://docs.uavmatrix.com/cs/mavcraft/settings/#map). Nejvíce používané překryvy jsou:

- **Směrové čáry:** každá čára má vlastní barvu a zobrazuje se jen tehdy, když je užitečná.

  - **Kurz** (červená): kam směřuje příď.
  - **Nav** (zelená, když je vozidlo armované): kurz, který chce autopilot.
  - **Bod trasy** (oranžová, když je vozidlo armované): azimut k aktuálnímu bodu trasy.
  - **Směr pohybu** (černá, nad 1 m/s): směr, kterým se vozidlo skutečně pohybuje.
  - **Zatáčení** (tyrkysová): oblouk, který vozidlo letí při své aktuální rychlosti a náklonu.

- **Legenda:** malý klíč, který pojmenovává barvu každé čáry. Skryje se bez skrytí čar.

- **Šipka větru:** směr a rychlost větru vedle vozidla, z jeho vlastního odhadu větru.

- **Ostatní vozidla:** kreslí čáry i u ostatních vozidel flotily: vypnuto, jen vybraná, nebo všechna.

- **Popisky vozidel:** zobrazí nad každým vozidlem popisek s jeho názvem, režimem, výškou, rychlostí, baterií nebo spojením. Vyberte **Vypnuto**, **Flotila** nebo **Vždy**.

- **Vzdušný prostor a letiště:** zobrazí letiště a jejich kruhy a podle nich kontroluje mise. Data vzdušného prostoru potřebují klíč openAIP a seznam letišť se stáhne při prvním použití.

- **Základní mapa:** vyberte poskytovatele, typ ulic nebo satelitu a tmavý styl, pokud ho poskytovatel nabízí.

> **Dlaždice mapy**
>
> Základní mapa načítá dlaždice od poskytovatele, kterého zvolíte. Pokud nemáte připojení k internetu, stáhněte si offline oblast v **Mapa › Offline mapy** ještě před odletem, nebo použijte vlastní server dlaždic.

Source: https://docs.uavmatrix.com/cs/mavcraft/fly/
