# Analytika letu

> Vykreslite živú telemetriu MAVLink alebo nahraný súbor .tlog v UAVcast-Pro Analytika letu. Vyberte až 10 parametrov, porovnajte ich v čase a pozrite si let priamo na drone.

Analytika letu vykresľuje hodnoty MAVLink v čase, buď naživo z riadiacej jednotky letu, alebo z nahraného súboru `.tlog`. Použite ju na kontrolu vibrácií, poklesu napätia batérie, držania výšky alebo hodnôt signálu bez kopírovania záznamov do PC. Otvorte **Letová mapa → Analytika letu**.

![Karta Analytika letu s hláškou Nie je načítaný žiadny záznam, tlačidlom Otvoriť záznam, prepínačom Naživo a panelom Parametre](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--flight-analytics.webp)

*Analytika letu pred načítaním záznamu. Tlačidlo Otvoriť záznam načíta súbor .tlog.*

## Vykreslenie živej telemetrie

1. Vyberte **Naživo**. Zoznam parametrov sa plní, keď prichádzajú správy. Ak zostáva pri *Čaká sa na údaje MAVLink*, najprv pripojte riadiacu jednotku letu.
2. Vyhľadajte v **Parametroch** a označte hodnoty, ktoré chcete vykresliť. Naraz môžete vykresliť až **10**.
3. Zapnite **Zhromažďovať údaje**, aby sa uchovali všetky body (*Ukladajú sa všetky dátové body*). Ak je vypnuté, graf ukazuje posuvné okno (*Posledné … bodov*).

## Analýza nahraného záznamu

1. Vyberte **Otvoriť záznam**.
2. V dialógu **Vybrať záznam** vyberte nahraný súbor `.tlog`. Telemetrické záznamy pochádzajú z časti [Nahrávky](https://docs.uavmatrix.com/sk/uavcast-pro/camera/recordings/) (predvolene jeden pre každý let s armovaním).
3. Označte parametre na vykreslenie. Hore sa zobrazí **Trvanie** a počet **Parametrov** v súbore.

**Vymazať všetko** odstráni všetky vykreslené parametre.

## Odkiaľ pochádzajú záznamy

Telemetria sa zaznamenáva na drone podľa nastavenia **Nahrávať telemetriu** v časti **Kamera → Nahrávky → Nastavenia**: **Pri armovaní** (predvolené), **Vždy, keď je pripojené**, alebo **Vypnuté**. Rovnaké súbory `.tlog` sa otvoria v Mission Planner, MAVExplorer a UAV Log Viewer.

Bočná karta **Nahrávky** na Letovej mape zobrazuje rovnaké telemetrické záznamy s **Správami**, **Max. výškou** a **Vzdialenosťou**. Umožňuje **Stiahnuť .tlog**, **Odstrániť** alebo **Prehrať** záznam. Prehrávanie posiela nahranú telemetriu na mapu, akoby dron lietal.

Source: https://docs.uavmatrix.com/sk/uavcast-pro/flight-map/flight-analytics/
