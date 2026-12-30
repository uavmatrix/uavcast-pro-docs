# Analýza letu

> Vykreslujte živou telemetrii MAVLink nebo nahraný soubor .tlog v Analýze letu v UAVcast-Pro. Vyberte až 10 parametrů, porovnejte je v čase a prohlédněte si let na dronu.

Analýza letu vykresluje hodnoty MAVLink v čase, buď živě z řídicí jednotky, nebo ze záznamu `.tlog`. Použijte ji ke kontrole vibrací, poklesu baterie, udržení výšky nebo hodnot signálu, aniž byste kopírovali logy do počítače. Otevřete **Letová mapa → Analýza letu**.

![Karta Analýza letu s textem Není načten žádný soubor logu, tlačítkem Otevřít soubor logu, přepínačem Živě a panelem Parametry](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--flight-analytics.webp)

*Analýza letu před načtením logu. Tlačítko Otevřít soubor logu načte .tlog.*

## Vykreslení živé telemetrie

1. Zvolte **Živě**. Seznam parametrů se plní, jak přicházejí zprávy. Pokud zůstane na *Čeká se na data MAVLink*, nejdřív připojte řídicí jednotku.
2. Vyhledejte v části **Parametry** a zaškrtněte hodnoty k vykreslení. Naráz můžete vykreslit až **10**.
3. Zapněte **Nahromadit data**, aby se uchoval každý bod (*Ukládají se všechny datové body*). Když je vypnuto, graf drží posuvné okno (*Posledních … bodů*).

## Analýza nahraného logu

1. Zvolte **Otevřít soubor logu**.
2. V **Vyberte soubor logu** vyberte nahraný `.tlog`. Logy telemetrie pocházejí z [Nahrávek](https://docs.uavmatrix.com/cs/uavcast-pro/camera/recordings/) (ve výchozím nastavení jeden za každý armovaný let).
3. Zaškrtněte parametry k vykreslení. Nahoře se zobrazí **Doba trvání** a počet **Parametrů** v souboru.

**Vymazat vše** odebere všechny vykreslené parametry.

## Odkud logy pochází

Telemetrie se na dronu zapisuje podle volby **Nahrávat telemetrii** v **Kamera → Nahrávky → Nastavení**: **Při zbrojení** (výchozí), **Vždy, když je připojeno**, nebo **Vypnuto**. Stejné soubory `.tlog` se dají otevřít v Mission Planner, MAVExplorer a UAV Log Viewer.

Na boční záložce **Nahrávky** v Letové mapě jsou stejné logy telemetrie s údaji **Zprávy**, **Max. výška** a **Vzdálenost**. Můžete je **Stáhnout .tlog**, **Smazat** nebo **Přehrát**. Přehrávání posílá zaznamenanou telemetrii na mapu, jako by dron letěl.

Source: https://docs.uavmatrix.com/cs/uavcast-pro/flight-map/flight-analytics/
