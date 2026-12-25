# Zobrazenie Let

> Používajte zobrazenie Let v MavCraft GCS: HUD a jeho možnosti, editor rozloženia HUD, ponuky pravým tlačidlom na mape a na vozidlách a smerové čiary, popisky a vzdušný priestor na mape.

Zobrazenie Let slúži na sledovanie a ovládanie vozidla. Mapa vypĺňa celú obrazovku. HUD je v paneli v ľavom hornom rohu a pás správ beží pozdĺž spodku. Horný panel ukazuje názov vozidla, firmvér, stav armovania, letový režim, stav GPS, batériu a spojenie.

![Zobrazenie Let s pripojeným multikoptérom: HUD vľavo hore, mapa, pás telemetrie vľavo dole a karty panelov na pravom okraji](https://docs.uavmatrix.com/img/mavcraft/fly-main.webp)

- **Ľavý panel:** prepínanie medzi Let, Plán, Konfigurácia, Param. a Nástroje. Záznamy, Aplikácia a Pomocník sú dole.
- **Pravý panel:** otvára panely nastavení vozidla. Pozri [Panely nastavení](https://docs.uavmatrix.com/sk/mavcraft/settings/).
- **Pás telemetrie:** výška, rýchlosť nad zemou, stúpanie, kurz, vzdialenosť k domovskej polohe, bod trasy, plyn a prúd. Vypnite ho v **Mapa › Pás telemetrie**, ak chcete prehľadnejšiu mapu.
- **Ovládanie letu** a **Gadget** (vpravo hore) pridávajú vlastné prístroje. Pozri [Gadgety](https://docs.uavmatrix.com/sk/mavcraft/gadgets/).
- **Mapa alebo video v hlavnom zobrazení:** dvakrát kliknite na panel HUD alebo videa a vymeníte ho s hlavným zobrazením.

## HUD

HUD je kokpitový displej: umelý horizont, stupnica sklonu, páska kurzu, pásy rýchlosti a výšky a položky stavu. Ak ho chcete presunúť, potiahnite ho. Zmenu veľkosti urobíte potiahnutím rohu. Kliknutím pravým tlačidlom otvoríte jeho ponuku.

HUD pripnite na jedno vozidlo cez **Ponechať HUD na tomto vozidle** (v ponuke pravým tlačidlom na vozidle), aby výber iného vozidla HUD nepresunul.

### Možnosti HUD

Kliknite pravým tlačidlom na HUD (alebo na video), aby sa otvorila jeho ponuka:

| Možnosť | Čo robí |
| --- | --- |
| **Prekryv HUD: Plný, Minimálny, Vypnutý** | Koľko HUD sa kreslí cez video. |
| **Hlavné zobrazenie: Mapa alebo Video** | Ktoré zobrazenie vyplní obrazovku. |
| **Upraviť rozloženie HUD…** | Presuňte, zmeňte veľkosť, skryte alebo upravte štýl každého prvku. Pozri nižšie. |
| **Vlastné položky** | Pridajte ďalšie telemetrické hodnoty do HUD. |
| **Farba oblohy a zeme** | Zmeňte dve farby horizontu alebo ich obnovte. |
| **Napätie článkov batérie** | Zobrazte volty na článok: vypnuté, automaticky podľa napätia alebo nastavený počet článkov. |
| **Syntetické videnie** | Zobrazte terén za HUD s mapou prekrytou cez neho. |
| **Zobraziť ikony** | Zobraziť alebo skryť pásy spojenia a značky domovskej polohy a bodu trasy. |
| **Pásy rýchlosti a výšky** | Rýchlosť z rýchlosti nad zemou alebo vzdušnej rýchlosti a výška nad domovskou polohou alebo nad hladinou mora. |
| **Položky HUD** | Zobrazte alebo skryte každú položku: kurz, rýchlosť, výšku, spojenie, bočnú odchýlku od trasy, náklon a sklon, GPS, batériu, batériu 2, EKF, vibrácie, stav pred armovaním, uhol nábehu, vietor, hodiny a správy autopilota. |
| **Vymeniť mapu a video** | Vymeňte zobrazenia (stlačte **V**). |
| **Celá obrazovka** | Vyplňte okno HUD alebo videom. |

Ponuka má aj **Video** (výber streamu, jeho nahrávanie alebo otvorenie v samostatnom okne), **Štatistiky streamu** a **Klepnutím namieriť gimbal**. Tie sú opísané na karte Video v [Panely nastavení](https://docs.uavmatrix.com/sk/mavcraft/settings/#video).

### Editor rozloženia HUD

Vyberte **Upraviť rozloženie HUD…**, aby ste zmenili HUD. Každý typ vozidla má vlastné rozloženie: multikoptéra, vrtuľník, lietadlo, VTOL lietadlo, rover, loď, ponorka a ostatné. Vaša prvá zmena dá tomu typu vlastné rozloženie. Bez pripojeného vozidla editor ukazuje vzorové hodnoty.

- **Presunúť** prvok potiahnutím. **Zmeniť veľkosť** potiahnutím za roh. Podržte **Alt**, aby ste prvok umiestnili bez prichytávania k mriežke.
- **Skryť** prvok klávesom **Del** alebo ikonou oka v zozname **Prvky**.
- **Späť** a **Znova** sa ovládajú klávesmi **Ctrl+Z** a **Ctrl+Shift+Z**.
- Pri každom prvku môžete nastaviť jeho farbu, nepriehľadnosť, pozadie, veľkosť, hrúbku čiary, obrys a veľkosť a hrúbku textu. Stupnica sklonu má nastavenia rozstupu, rozsahu, oblúka náklonu a značiek.
- **Kopírovať do…** dá ostatným typom vozidiel toto rozloženie. **Exportovať** uloží rozloženie do súboru a **Importovať** ho načíta.
- **Obnoviť predvolené** vráti každý prvok pre daný typ vozidla späť.
- **Pridať hodnotu** umiestni na HUD ľubovoľnú telemetrickú hodnotu.

Stlačte **Hotovo**, aby ste editor opustili.

![Editor rozloženia HUD pre multikoptéru so zoznamom Prvky vpravo](https://docs.uavmatrix.com/sk/assets/images/hud-editor-59a3ebfb04838abf185f135ee482b21d.webp)

![Ponuka HUD pravým tlačidlom](https://docs.uavmatrix.com/sk/assets/images/hud-menu-3b5f5cbbaaa982d950c8984bd23869b6.webp)

## Kliknutie pravým tlačidlom na mapu

Kliknite pravým tlačidlom kdekoľvek na mapu. Horná časť ponuky ukazuje súradnice a výšku a smer od vozidla. Položky, ktoré vyžadujú lietajúce vozidlo, sú zašedené, kým nie je pripojené.

| Možnosť | Čo robí |
| --- | --- |
| **Preletieť sem** | Pošle vozidlo na tento bod a zachová jeho výšku. Najprv zobrazí náhľad. |
| **Preletieť sem vo výške…** | Rovnaké, vo výške, ktorú zvolíte. |
| **Preletieť na súradnice…** | Napíšte polohu, na ktorú chcete preletieť. |
| **Krúžiť nad miestom…** | Krúžiť okolo tohto bodu: polomer, smer, rýchlosť a výška. Potiahnutím úchytu na mape zmeníte polomer. |
| **Vzlet…** | Vzlietnite a zvoľte výšku. Najprv zobrazí náhľad. |
| **Nasmerovať kameru sem** | Namierte vozidlo a gimbal na tento bod. **Nasmerovať kameru na súradnice…** urobí to isté pre zadanú polohu. |
| **Odfotiť teraz** a **Gimbal** | Spustite kameru alebo sa pozrite priamo dole či dopredu. **Prestať mieriť** zruší cieľ. |
| **Záber kamery** | Nakreslite, čo kamera vidí, a jeden záber na každú fotku, aby ste skontrolovali prekrytie. |
| **Nastaviť domov** | Nastavte domovskú polohu tu, alebo nastavte počiatok EKF pre lietanie bez GPS. |
| **Preskočiť na položku misie** | Pokračujte v misii od jednej z jej položiek. |
| **Body záujmu** | Pridajte bod tu, zmažte body, alebo ich uložte a načítajte ako súbor. |
| **Merať vzdialenosť odtiaľto** | Kliknutím nastavte koncový bod. Kliknite znova alebo stlačte **Esc**, aby ste ho zrušili. |
| **Kopírovať súradnice** | Skopírujte polohu ako desatinné stupne alebo stupne, minúty a sekundy. |
| **Vzdialenosť geofence** | Nakreslite kruh na polomer geofence okolo domovskej polohy. |
| **Simulovať tu** | Spustite simulátor ArduPilot s domovskou polohou na tomto mieste. |

![Ponuka pravým tlačidlom na mapu bez pripojeného vozidla](https://docs.uavmatrix.com/sk/assets/images/map-menu-46186684e4bb565df32594d26fe7e636.webp)

## Kliknutie pravým tlačidlom na vozidlo

Kliknite pravým tlačidlom na vozidlo v zozname flotily a otvorte jeho ponuku. Jej položky zahŕňajú **Zobraziť na mape**, **Nastaviť ako aktívne**, **Pripnúť HUD**, **Konfigurácia**, **Parametre**, **Video**, **Názov a farba**, štýl a veľkosť ikony, **Popisky vozidiel** a zoskupovanie.

## Prekryvy mapy

Karta **Mapa** na pravom okraji ovláda, čo sa kreslí na mapu. Úplný zoznam nájdete v [Panely nastavení › Mapa](https://docs.uavmatrix.com/sk/mavcraft/settings/#map). Najpoužívanejšie prekryvy sú:

- **Smerové čiary:** každá čiara má vlastnú farbu a zobrazí sa len vtedy, keď je užitočná.

  - **Kurz** (červená): kam smeruje nos.
  - **Nav** (zelená, keď je armované): kurz, ktorý chce autopilot.
  - **Bod trasy** (oranžová, keď je armované): smer k aktuálnemu bodu trasy.
  - **Smer pohybu** (čierna, nad 1 m/s): smer, ktorým vozidlo skutočne letí.
  - **Zatáčanie** (tyrkysová): oblúk, ktorým vozidlo letí pri svojej aktuálnej rýchlosti a náklone.

- **Legenda:** malý kľúč, ktorý pomenúva farbu každej čiary. Skryť ju môžete bez skrytia samotných čiar.

- **Šípka vetra:** smer a rýchlosť vetra vedľa vozidla z jeho vlastného odhadu vetra.

- **Ostatné vozidlá:** kreslí čiary aj na ďalšie vozidlá flotily: vypnuté, vybrané alebo všetky.

- **Popisky vozidiel:** zobrazí popisok nad každým vozidlom s jeho názvom, režimom, výškou, rýchlosťou, batériou alebo spojením. Vyberte **Vypnuté**, **Flotila** alebo **Vždy**.

- **Vzdušný priestor a letiská:** zobrazí letiská a ich kruhy a kontroluje misie voči nim. Údaje o vzdušnom priestore potrebujú kľúč openAIP a zoznam letísk sa stiahne pri prvom použití.

- **Základná mapa:** vyberte poskytovateľa, typ ulice alebo satelitu a tmavý štýl, ak ho poskytovateľ má.

> **Mapové dlaždice**
>
> Základná mapa načíta dlaždice od poskytovateľa, ktorého vyberiete. Ak nemáte pripojenie na internet, pred odchodom stiahnite offline oblasť v **Mapa › Offline mapy**, alebo použite vlastný server dlaždíc.

Source: https://docs.uavmatrix.com/sk/mavcraft/fly/
