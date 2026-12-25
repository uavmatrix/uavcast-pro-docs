# Vozidlo, Výstupy a Predletová kontrola

> Armovanie, vzlet, zmena letového režimu a kontrola stavu vozidla v MavCraft GCS. Posúvanie serv a relé, spúšťanie pomocných funkcií RC a nastavenie kontrolného zoznamu pred letom.

Tieto tri karty na pravom okraji sa týkajú vozidla pred vami.

## Akcie

![Sekcia Akcie v paneli Vozidlo: Posuňte na armovanie, Armovať a vzlietnuť 10 m, Armovať a spustiť misiu, RTL, Pristáť, Výška vzletu 10 m a Rýchlosť nad zemou s tlačidlom Nastaviť](https://docs.uavmatrix.com/sk/img/mavcraft/settings/vehicle-actions.webp)

- **Posuňte na armovanie:** potiahnite úchyt úplne na druhú stranu. Ak chcete disarmovať, posuňte znova.
- **Armovať a vzlietnuť:** armuje a stúpa do **Výška vzletu**, ktorú nastavíte pod tlačidlami.
- **Armovať a spustiť misiu:** poletí misiou, ktorá je na vozidle.
- **RTL** sa vráti domov. **Pristáť** pristane tam, kde vozidlo je.
- **Rýchlosť nad zemou:** mení rýchlosť za letu.

> **nebezpečenstvo**
>
> Motory sa môžu spustiť hneď, ako je vozidlo armované. Držte ľudí mimo vrtúľ a pri testovaní na stole vrtule zložte.

## Letové režimy

![Sekcia Letové režimy s jedným tlačidlom pre každý režim, napríklad Stabilize, Guided, Loiter a RTL](https://docs.uavmatrix.com/sk/img/mavcraft/settings/vehicle-modes.webp)

Kliknutím na režim sa prepnete do neho. Zoznam ukazuje režimy, ktoré má toto vozidlo. Keď je vozidlo armované, MavCraft sa opýta, skôr než prepne do režimu, ktorý potrebuje páčky pilota.

## Stav vozidla

![Sekcia Stav vozidla: RC OK, rozptyl EKF 0,10, vibrácie, zaťaženie CPU a kvalita spojenia, s dobrými hodnotami zelenou farbou](https://docs.uavmatrix.com/sk/img/mavcraft/settings/vehicle-health.webp)

- **Rozptyl EKF:** ako si je autopilot istý svojou polohou. Zelená je dobrá. ArduPilot varuje pri 0,8.
- **Vibrácie:** na troch osiach, v m/s². Zostaňte pod 30.
- **Zaťaženie CPU** riadiacej jednotky letu.
- **Spojenie:** správy za sekundu a koľko sa ich stratilo.

## Konfigurácia a kalibrácia

![Sekcia Konfigurácia a kalibrácia s tlačidlami pre každú stránku konfigurácie a Reštartovať vozidlo](https://docs.uavmatrix.com/sk/img/mavcraft/settings/vehicle-setup.webp)

Každé tlačidlo otvorí stránku v **Konfigurácia**, napríklad rám, kompas, rádio a test motorov. **Reštartovať vozidlo** reštartuje riadiacu jednotku letu. Funguje iba vtedy, keď je vozidlo disarmované.

## Výstupy

Karta **Výstupy** ručne posúva servá a prepína relé, napríklad pre uchopovač, svetlo alebo spúšť kamery.

> **upozornenie**
>
> Výstupy, ktoré ovládajú motory alebo riadiace plochy, môžu vozidlo pohnúť. MavCraft ich skryje, kým neklepnete na **+4 výstupy motorov**, a pred každým odoslaním do nich alebo keď je vozidlo armované sa opýta. Pred testovaním zložte vrtule.

### Servovýstupy

![Sekcia Servovýstupy: jeden riadok pre každý výstup s tlačidlami Nízka, Stred, Vysoká a Prepnúť. Výstup 9 sa volá Uchopovač a výstup 10 Svetlá](https://docs.uavmatrix.com/sk/img/mavcraft/settings/outputs-servos.webp)

- **Nízka**, **Stred** a **Vysoká** pošlú danú hodnotu PWM. **Prepnúť** ide na Nízka alebo Vysoká, podľa toho, ktorá je ďalej od aktuálnej.
- Kliknite na ceruzku, ak chcete **pomenovať výstup** a nastaviť jeho Nízka a Vysoká hodnoty. Začínajú na 1100 a 1900 µs a ukladajú sa pre toto vozidlo.
- ArduPilot dovolí posúvať iba výstupy, ktoré sú nepriradené, RC passthrough, uchopovač alebo postrekovač. Ostatné sú označené **používa sa**.

### Relé

![Sekcia Relé s jedným reléom pomenovaným Reflektor a tlačidlami Vypnúť, Zapnúť a Prepnúť](https://docs.uavmatrix.com/sk/img/mavcraft/settings/outputs-relays.webp)

Jeden riadok pre každé relé, ktoré je na vozidle nastavené. Kliknutím na ceruzku ich pomenujete.

Nemáte žiadne relé v zozname? Nastavte funkciu a pin relé v Param., napríklad:

```text
RELAY1_FUNCTION  1
RELAY1_PIN       54
```

### Pomocné funkcie

![Sekcia Pomocné funkcie s riadkami pre Spúšť kamery, Uchopovač, Povoliť geofence a Relay2 zap/vyp, každý s Nízka, Stred a Vysoká](https://docs.uavmatrix.com/sk/img/mavcraft/settings/outputs-aux.webp)

Spustí jednu z pomocných funkcií RC ArduPilot bez prepínača na vysielačke. Vyberte funkciu v zozname a potom kliknite na **Nízka**, **Stred** alebo **Vysoká**, ako keby ste prepli prepínač. Kliknutím na **+** pridáte riadok. Riadky sa ukladajú pre toto vozidlo.

### Výstupy PX4

![Sekcia Akčné členy Offboard na vozidle PX4: Akčný člen 1 na MAIN 5 a Akčný člen 2 na MAIN 6, s Nízka, Stred a Vysoká](https://docs.uavmatrix.com/sk/img/mavcraft/settings/px4-actuators.webp)

Na PX4 môžete posúvať výstupy, ktoré sú nastavené na **Offboard Actuator Set 1** až **6**. Najprv túto funkciu nastavte v **Konfigurácia › Akčné členy**. **Živé výstupy** zobrazí hodnotu na každom výstupe v tejto chvíli.

## Predletová kontrola

Karta **Predletová kontrola** zobrazuje váš kontrolný zoznam, s osobitným zoznamom pre koptery, lietadlá, VTOL a rovery. MavCraft vyberie zoznam, ktorý sa hodí k pripojenému vozidlu. Počítadlo hore ukazuje, koľko položiek prešlo.

### Kontroly autopilota

![Sekcia Kontroly autopilota: Nedá sa armovať, s Kompas nie je kalibrovaný červenou farbou a odkazom Opraviť](https://docs.uavmatrix.com/sk/img/mavcraft/settings/preflight-autopilot.webp)

Čo samotný autopilot hovorí o armovaní. Ak sa nedá armovať, každý dôvod je vypísaný tu a **Opraviť** otvorí stránku, kde to viete vyriešiť.

### Automatické kontroly

![Sekcia Automatické: GPS fix, satelity, batéria, EKF a ďalšie kontroly so zelenou, žltou alebo červenou bodkou, aktuálnou hodnotou a limitom](https://docs.uavmatrix.com/sk/img/mavcraft/settings/preflight-automatic.webp)

MavCraft ich číta z vozidla. Zelená znamená, že prešlo, červená, že nie, a žltá, že zatiaľ nie sú údaje. Sivé číslo vpravo je limit. Kliknutím na ceruzku hore v paneli zmeníte limity alebo pridáte a odstránite kontroly.

### Ručné kontroly

![Sekcia Ručné: zoznam políčok, napríklad Vrtule upevnené a nepoškodené, a Batéria pripevnená remienkom](https://docs.uavmatrix.com/sk/img/mavcraft/settings/preflight-manual.webp)

Veci, ktoré vidíte iba vy. Odškrtnite ich, keď obchádzate vozidlo. Zaškrtnutia sa vymažú po každom lete. Ceruzkou napíšte vlastné položky.

### Možnosti

![Sekcia Možnosti s zapnutým Upozorniť pri armovaní](https://docs.uavmatrix.com/sk/img/mavcraft/settings/preflight-options.webp)

**Upozorniť pri armovaní** sa pri posunutí na armovanie najprv opýta, ak máte otvorené položky. Nikdy to nezablokuje armovanie.

Source: https://docs.uavmatrix.com/sk/mavcraft/settings/vehicle/
