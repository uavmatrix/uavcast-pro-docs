# Živá mapa

> Sledujte každý dron ve flotile na jedné živé mapě se stavovými kruhy, čarami kurzu, pětiminutovými stopami, režimem sledování a vrstvami vzdušného prostoru OpenAIP.

**Mapa flotily** (v postranním panelu **Přehled → Mapa flotily**) zobrazuje každý dron ve vybrané organizaci na jedné mapě, která se aktualizuje živě, jak přicházejí data telemetrie. Je navržena pro řídicí místnost: necháte ji otevřenou a na první pohled vidíte, které drony jsou ve vzduchu, kam směřují a které potřebují pozornost.

![Mapa flotily s mnoha barevnými značkami dronů, čarami kurzu a stopami letu nad oblastí](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map.webp)

*Mapa flotily ve tmavém stylu nad přístavem Rotterdam: každý dron má vlastní barvu, čáru kurzu a stopu, offline značky jsou šedé s popisky, jak dlouho byly naposledy vidět.*

## Čtení značky

Každý dron je vykreslen vlastní barvou, s ikonou podle typu vozidla: kvadrokoptéra, hexakoptéra, letadlo, VTOL, rover, loď nebo ponorka. Kruhy a odznaky kolem značky upozorňují na problémy:

| Na značce | Význam |
| --- | --- |
| Barva dronu, bez kruhu | Online a v pořádku. |
| Šedá značka, šedý přerušovaný kruh a odznak hodin | **Offline**: 20 sekund nepřišlo nic. |
| Oranžový kruh s odznakem **!** | **BEZ MAVLINK**: UAVcast-Pro je online, ale 10 sekund nepřišla žádná telemetrie z řídicí jednotky. Zkontrolujte spojení s řídicí jednotkou. |
| Červený přerušovaný kruh | **Ztráta GPS**: žádné družice nebo žádný fix. |
| Žlutý přerušovaný kruh | **SLABÉ GPS**: méně než 6 družic nebo jen 2D fix. |
| Značka **H** | Domovská pozice dronu, nastavená při armování. Po najetí kurzorem uvidíte jeho výšku (AMSL). |

Samotná značka neukazuje, zda je dron armovaný. Otevřete bublinu, nebo [ovládací panel](https://docs.uavmatrix.com/cs/fleet-manager/fleet/remote-control/), a uvidíte **Armováno**.

Popisek vedle značky má tvar `Name • FLIGHTMODE` a přidá se k němu **BEZ MAVLINK**, **BEZ GPS** nebo **SLABÉ GPS**, pokud platí. U offline dronu je to `Name • OFFLINE • 5 mins ago`.

### Linie kurzu a stopa

- **Linie kurzu** je přerušovaná čára v barvě dronu, která ukazuje, kam směřuje příď. Je skrytá, když je dron offline.
- **Stopa letu** ukazuje posledních **5 minut** trasy jako přerušovanou čáru v barvě dronu (u offline dronu šedou). Nový bod se přidává zhruba každých 11 m pohybu.

## Bublina dronu

Vyberte značku a otevře se její bublina: název, organizace a stav, potom **Baterie**, **Výška**, **Režim**, **Armováno**, **GPS** (družice a typ fixu: No Fix, 2D, 3D, DGPS nebo RTK), **Signál** a při offline stavu **Naposledy viděn**. Objeví se i poslední stavová zpráva z řídicí jednotky, což je často nejrychlejší způsob, jak přečíst chybu předletové kontroly.

**Signál** je doba odezvy mezi Fleet Managerem a dronem tam a zpět, měřená každých 10 sekund: výborný pod 100 ms, dobrý pod 300 ms, přijatelný pod 600 ms, slabý nad tím nebo po třech vynechaných odpovědích.

![Bublina dronu na mapě s řádky baterie, výšky, režimu, armování, GPS a signálu a tlačítky Sledovat, Historie a Ovládání](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--popup.webp)

*Bublina armovaného průzkumného dronu v režimu AUTO: Baterie 71 %, Výška 85,5 m, GPS 20 družic (3D), Signál 61 ms (Výborný), s tlačítky Sledovat, Historie a Ovládání.*

Tři tlačítka:

- **Sledovat** udržuje dron v záběru. Viz níže.
- **Historie** otevře [historii letů](https://docs.uavmatrix.com/cs/fleet-manager/map/flight-history/) pro tento dron.
- **Ovládání** otevře [ovládací panel dronu](https://docs.uavmatrix.com/cs/fleet-manager/fleet/remote-control/).

## Sledování dronu

Vyberte v bublině **Sledovat**. Mapa se přiblíží (nejméně na úroveň 14) a vycentruje dron. Posouvá se až tehdy, když se dron přiblíží k okraji obrazovky, aby mapa necukala. Objeví se banner **Sleduji *název***. Sledování zastavíte jeho **X**, nebo tlačítkem **Přestat sledovat**. Otevření **Historie** sledování také zastaví.

![Mapa sledující jeden dron s bannerem Sleduji nahoře](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--follow.webp)

*Režim sledování u letounu s pevnými křídly, který mapuje koridor, s bannerem Sleduji a stopou za ním.*

## Drony bez GPS

Drony, které jsou online, ale ještě nemají polohu, jsou uvedeny v rámečku **Drony bez GPS** na mapě. Vyberte jeden a otevře se jeho ovládací panel. Počítadlo **n dronů na mapě** ukazuje, kolik jich je vykresleno.

## Nastavení mapy

Kliknutím na ikonu ozubeného kola vpravo nahoře otevřete **Nastavení mapy**. Vaše volby se ukládají v tomto prohlížeči.

| Sekce | Volba | Výchozí |
| --- | --- | --- |
| **Překryvné vrstvy** | **Vrstvy vzdušného prostoru**: omezený prostor, letiště, heliporty | Vypnuto |
| **Filtr dronů** | **Všechny drony**, **Jen online** nebo **Jen offline** | Všechny drony |
| **Možnosti značek** | **Linie kurzu** | Zapnuto |
|  | **Popisek značky**: název na značkách | Zapnuto |
|  | **Vždy viditelný**: popisek trvale místo zobrazení po najetí kurzorem | Zapnuto |
|  | **Stopa letu**: poslední trasa letu (5 min) | Zapnuto |
| **Styl mapy** | **Satelit**, **Světlý** nebo **Tmavý** | Tmavý |

![Panel Nastavení mapy s překryvnými vrstvami, filtrem dronů, možnostmi značek a stylem mapy](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--settings.webp)

*Panel Nastavení mapy se zapnutými Vrstvami vzdušného prostoru, Filtrem dronů nastaveným na Jen online a Stylem mapy Satelit.*

> **Pro přeplněnou mapu**
>
> Při 20 a více dronech na jednom místě vypněte **Vždy viditelný**, aby se popisky ukazovaly jen po najetí kurzorem, a pomocí **Jen online** skryjte zaparkované drony.

## Vrstvy vzdušného prostoru

**Vrstvy vzdušného prostoru** vykreslují na mapu omezený prostor, letiště a heliporty z OpenAIP. Vrstva se zobrazí od úrovně přiblížení 7 a výše. Jde o jednu společnou vrstvu; kategorie nelze přepínat zvlášť.

> **Nenahrazuje oficiální kontroly vzdušného prostoru**
>
> Vrstva vzdušného prostoru slouží k přehledu situace. Před každým letem zkontrolujte NOTAMy a vnitrostátní mapu dronů nebo službu UTM.

Source: https://docs.uavmatrix.com/cs/fleet-manager/map/
