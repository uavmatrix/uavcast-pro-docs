# Historie letů

> Přehrajte zaznamenaný let dronu na mapě Fleet Manageru, přečtěte si dobu trvání, maximální výšku a rychlost, uložte pojmenované lety a nastavte uchovávání telemetrie.

Fleet Manager zaznamenává telemetrii každého dronu jednou za sekundu, dokud je připojen: polohu, výšku, rychlost, kurs, baterii, letový režim, stav armování a GPS. **Historie letů** tento záznam přehrává na mapě.

## Otevření historie dronu

Na **Mapě flotily** vyberte značku dronu a potom v bublině tlačítko **Historie**. Na spodku mapy se otevře panel ***název* - Historie letů**.

![Panel historie letů pod mapou s výběrem relace, ovládáním přehrávání, statistikami a přehrávanou trasou letu](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--history.webp)

*Historie letů pro inspekční dron: vybraný uložený let Kontrola lopatek turbíny, přehrávání na 4x a hodnoty Doba trvání, Max. výška, Max. rychlost a Prům. baterie.*

## Výběr relace

**Vyberte záznam letu** vypisuje:

1. **Uložené lety** nahoře (s ikonou záložky), tedy ty, které váš tým pojmenoval.
2. Potom jeden záznam za **den** se zaznamenanou telemetrií za posledních 30 dní.

Den sdružuje veškerou telemetrii z daného data, takže více letů v jeden den se zobrazí jako jedna relace. Úsek, který vás zajímá, uložte jako pojmenovaný let, abyste ho pak našli rychleji.

## Přehrávání

- Přehrávejte a pozastavujte, posouvejte se o 5 % relace zpět nebo vpřed, případně skočte na začátek nebo konec. Přetažením časové osy přeskakujte v záznamu.
- Rychlosti: **0,5x**, **1x** (reálný čas), **2x**, **4x**, **8x**, **10x** a **20x**.
- Klávesnice: **Mezerník** přehrává a pozastavuje, **←** a **→** posouvají o krok, **Esc** zavře panel.

Na mapě ohraničují let zelená značka **Začátek** a červená značka **Konec**. Část, která už byla přehrána, je vykreslena tyrkysově, zbytek čárkovaně šedě a po trase se pohybuje ikona dronu s popiskem jeho výšky.

Panel statistik ukazuje **Doba trvání**, **Max. výška**, **Max. rychlost** a **Prům. baterie**. **Aktuální pozice** ukazuje v místě přehrávání **Výšku**, **Rychlost**, **Kurs** a **Režim**.

## Uložení, přejmenování a smazání letů

Vlastníci a správci mohou ukládat, přejmenovat a mazat pojmenované lety. Pozorovatelé je mohou přehrávat.

- **Uložit a pojmenovat tento let** uloží aktuální časový úsek pod názvem (až 100 znaků), například „Průzkum nad polem A“. Dva uložené lety se nesmějí překrývat: **Pro toto časové rozmezí už uložený záznam relace existuje**.
- **Přejmenovat let** změní název.
- **Smazat uložený let** odstraní jen název. Dialog **Smazat uložený let?** vysvětluje, že samotná telemetrie se nesmaže.

## Jak dlouho se historie uchovává

Vlastníci a správci nastavují uchovávání pro každou organizaci v **Nastavení → Historie** (**Historie telemetrie**):

- **Uchovávání:** 7, 14, 30, 60 nebo 90 dní, **6 měsíců** nebo **1 rok**. Výchozí a zároveň maximální hodnota je 1 rok.
- **Promazat nyní** smaže data starší než 7, 14, 30, 60 nebo 90 dní (výchozí 30) hned, po potvrzení dialogu **Promazat starou historii**.
- **Smazat historii dronu** (ikona koše u každého dronu), nebo **Vybrat vše** → **Smazat vybrané (n)** vymaže historii u zvolených dronů.
- Karty ukazují **Využité úložiště**, **Záznamů celkem** a **Uchovávání**.

Fleet Manager jednou denně odstraní data za dobou uchovávání. Starší data se po 7 dnech komprimují, takže rok historie u velké flotily zůstane snadno zvládnutelný.

![Záložka Historie v Nastavení s výběrem uchovávání, možnostmi promazání a seznamem historie po dronech](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--history.webp)

*Nastavení → Historie pro organizaci se 46 drony: Využité úložiště, Záznamů celkem, Uchovávání 90 dní a seznam po dronech s tlačítky Smazat.*

> **Žádný export logů**
>
> Fleet Manager nenabízí export historie letů do souboru a neukládá video ani logy řídicí jednotky (`.tlog`, DataFlash). Tyto věci si uchovávejte v softwaru pozemní stanice nebo na SD kartě řídicí jednotky. Záznamy videa z dronu najdete v [Nahrávkách a vyhodnocení letu](https://docs.uavmatrix.com/cs/guides/recording-flight-review/).

Odebráním dronu smažete celou jeho historii, včetně uložených letů. Viz [Opětovné spárování, odebrání nebo převod dronu](https://docs.uavmatrix.com/cs/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/cs/fleet-manager/map/flight-history/
