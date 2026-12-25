# Vozidlo, Výstupy a Předletová kontrola

> Armujte, vzlétněte, změňte letový režim a zkontrolujte stav vozidla v MavCraft GCS. Pohybujte servy a relé, spouštějte pomocné funkce RC a nastavte kontrolní seznam před letem.

Tyto tři karty na pravém okraji se týkají vozidla před vámi.

## Akce

![Sekce Akce v panelu Vozidlo: Posuňte pro výzbroj, Uzbrojit a vzlétnout 10 m, Uzbrojit a spustit misi, RTL, Přistát, Výška vzletu 10 m a Rychlost nad zemí s tlačítkem Nastavit](https://docs.uavmatrix.com/cs/img/mavcraft/settings/vehicle-actions.webp)

- **Posuňte pro výzbroj:** táhněte jezdec až na konec. Posunutím znovu odarmujete.
- **Uzbrojit a vzlétnout:** armuje a vystoupá do **Výšky vzletu**, kterou nastavíte pod tlačítky.
- **Uzbrojit a spustit misi:** letí misí, která je ve vozidle.
- **RTL** se vrátí domů. **Přistát** přistane tam, kde vozidlo je.
- **Rychlost nad zemí:** mění rychlost za letu.

> **nebezpečí**
>
> Motory se mohou roztočit ihned, jakmile je vozidlo armované. Držte lidi mimo vrtule a při zkoušce na pracovním stole vrtule sundejte.

## Letové režimy

![Sekce Letové režimy: jedno tlačítko pro každý režim, například Stabilize, Guided, Loiter a RTL](https://docs.uavmatrix.com/cs/img/mavcraft/settings/vehicle-modes.webp)

Klikněte na režim, abyste na něj přepnuli. Seznam ukazuje režimy, které toto vozidlo má. Zatímco je vozidlo armované, MavCraft se zeptá, než přepne na režim, který potřebuje páčky pilota.

## Stav vozidla

![Sekce Stav vozidla: RC OK, rozptyl EKF 0,10, vibrace, zatížení CPU a kvalita spojení, s dobrými hodnotami v zeleném](https://docs.uavmatrix.com/cs/img/mavcraft/settings/vehicle-health.webp)

- **Rozptyl EKF:** jak si je autopilot jistý svou polohou. Zelená je dobrá. ArduPilot varuje od 0,8.
- **Vibrace:** na třech osách, v m/s². Zůstaňte pod 30.
- **Zatížení CPU** řídicí jednotky.
- **Spojení:** zpráv za sekundu a kolik jich bylo ztraceno.

## Nastavení a kalibrace

![Sekce Nastavení a kalibrace s tlačítky pro každou stránku nastavení a Restartovat vozidlo](https://docs.uavmatrix.com/cs/img/mavcraft/settings/vehicle-setup.webp)

Každé tlačítko otevře stránku v **Nastavení**, například rám, kompas, rádio a test motorů. **Restartovat vozidlo** restartuje řídicí jednotku. Funguje jen tehdy, když je vozidlo odarmované.

## Výstupy

Karta **Výstupy** ručně pohybuje servy a přepíná relé, například pro úchop, světlo nebo spoušť kamery.

> **varování**
>
> Výstupy, které řídí motory nebo řídicí plochy, mohou vozidlo pohnout. MavCraft je skryje, dokud neklikněte na **+4 výstupy motorů**, a před odesláním čehokoli na ně, nebo zatímco je vozidlo armované, se zeptá. Před zkouškou sundejte vrtule.

### Servové výstupy

![Sekce Servové výstupy: jeden řádek pro každý výstup s tlačítky Nízko, Střed, Vysoko a Přepínat. Výstup 9 se jmenuje Úchop a výstup 10 Světla](https://docs.uavmatrix.com/cs/img/mavcraft/settings/outputs-servos.webp)

- **Nízko**, **Střed** a **Vysoko** odešlou tuto hodnotu PWM. **Přepínat** přejde na Nízko, nebo na Vysoko, podle toho, která je dál.
- Klikněte na tužku, abyste **pojmenovali výstup** a nastavili jeho hodnoty Nízko a Vysoko. Začínají na 1100 a 1900 µs a ukládají se pro toto vozidlo.
- ArduPilot dovolí pohybovat jen výstupy, které nemají přiřazení, RC passthrough, úchop nebo postřikovač. Ostatní jsou označeny **používá se**.

### Relé

![Sekce Relé s jedním reléem pojmenovaným Reflektor a tlačítky Vypnuto, Zapnuto a Přepínat](https://docs.uavmatrix.com/cs/img/mavcraft/settings/outputs-relays.webp)

Jeden řádek pro každé relé, které je na vozidle nastaveno. Klikněte na tužku a pojmenujte je.

Žádné relé v seznamu? Nastavte funkci a pin relé v Parametrech, například:

```text
RELAY1_FUNCTION  1
RELAY1_PIN       54
```

### Pomocné funkce

![Sekce Pomocné funkce s řádky pro Spoušť kamery, Úchop, Povolení geofence a Relay2 zap/vyp, každý s Nízko, Střed a Vysoko](https://docs.uavmatrix.com/cs/img/mavcraft/settings/outputs-aux.webp)

Spustí jednu z pomocných funkcí RC ArduPilotu bez přepínače na vysílačce. Vyberte funkci v seznamu, pak klikněte na **Nízko**, **Střed** nebo **Vysoko**, jako byste přepnuli přepínač. Klikněte na **+**, abyste přidali řádek. Řádky se ukládají pro toto vozidlo.

### Výstupy PX4

![Sekce Offboard akční členy na vozidle PX4: Akční člen 1 na MAIN 5 a Akční člen 2 na MAIN 6, s Nízko, Střed a Vysoko](https://docs.uavmatrix.com/cs/img/mavcraft/settings/px4-actuators.webp)

Na PX4 můžete pohybovat výstupy nastavené na **Offboard Actuator Set 1** až **6**. Tuto funkci nejdřív nastavte v **Nastavení › Actuators**. **Živé výstupy** ukazují hodnotu na každém výstupu právě teď.

## Předletová kontrola

Karta **Předletová kontrola** ukazuje váš kontrolní seznam, s odděleným seznamem pro koptery, letadla, VTOL a rovery. MavCraft vybere seznam, který sedí k připojenému vozidlu. Počítadlo nahoře ukazuje, kolik položek prošlo.

### Kontroly autopilota

![Sekce Kontroly autopilota: Nelze armovat, s Kompas není kalibrován v červené a odkazem Opravit](https://docs.uavmatrix.com/cs/img/mavcraft/settings/preflight-autopilot.webp)

Co o armování říká samotný autopilot. Když nemůže armovat, každý důvod je tu vypsán a **Opravit** otevře stránku, kde ho můžete vyřešit.

### Automatické kontroly

![Sekce Automaticky: GPS fix, satelity, baterie, EKF a další kontroly se zeleným, žlutým nebo červeným bodem, aktuální hodnota a limit](https://docs.uavmatrix.com/cs/img/mavcraft/settings/preflight-automatic.webp)

MavCraft je čte z vozidla. Zelená znamená, že prošlo, červená že neprošlo, a žlutá, že zatím nejsou žádné informace. Šedé číslo vpravo je limit. Chcete-li změnit limity, nebo přidat či odebrat kontroly, klikněte na tužku nahoře v panelu.

### Ruční kontroly

![Sekce Ručně: seznam zaškrtávacích políček, například Vrtule pevné a nepoškozené, a Baterie přichycena](https://docs.uavmatrix.com/cs/img/mavcraft/settings/preflight-manual.webp)

Věci, které vidíte jen vy. Odškrtávejte je, když chodíte kolem vozidla. Zaškrtnutí se po každém letu vymažou. Tužkou si napište vlastní položky.

### Možnosti

![Sekce Možnosti se zapnutým Upozornit při zbrojení](https://docs.uavmatrix.com/cs/img/mavcraft/settings/preflight-options.webp)

**Upozornit při zbrojení** se zeptá, když jezdcem armujete s otevřenými položkami. Nikdy armování nezablokuje.

Source: https://docs.uavmatrix.com/cs/mavcraft/settings/vehicle/
