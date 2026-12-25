# Doplnky

> Čo je doplnok MavCraft GCS a ako ho používať: inštalácia z katalógu, štítky Oficiálne, Komunitné, Overené a Neoverené, čo doplnok pridá (motívy, rozloženia HUD, vrstvy mapy, kontrolné zoznamy, skripty Lua, príkazy, nahradené zobrazenia, ovládače zariadení), návrhy parametrov a misií, štítok Lieta dronom a Prístup k letu, doplnky s plným prístupom, bezpečnostný pás, podpisovanie a bezpečný štart.

Doplnky pridávajú gadgety, motívy, mapové dáta, príkazy, ovládače zariadení a ďalšie funkcie do MavCraft GCS bez zmeny samotnej aplikácie. Inštalujete ich zo stránky **Doplnky**. Doplnky od UAVmatrix, napríklad **Agent MCP** (pozri [Ovládanie agentmi (MCP)](https://docs.uavmatrix.com/sk/mavcraft/plugins/agent-control/)), sú v sekcii **Od UAVmatrix**.

## Druhy doplnkov

Stránka doplnku hovorí, o aký druh ide.

| Druh | Čo to je | Čo beží |
| --- | --- | --- |
| **Iba dáta** (balík) | Farebné motívy, rozloženia HUD, vrstvy mapy, kontrolné zoznamy pred letom a skripty Lua pre dron. | Nič. MavCraft používa samotné dáta. |
| **Gadgety a stránky** (UI doplnok) | Malá webová stránka: gadgety, príkazy, stránka bežiaca na pozadí alebo stránka, ktorá nahrádza vstavané zobrazenie. | Jej kód beží v sandboxe. K MavCraftu sa dostane iba cez SDK. Pozri [Sandbox](https://docs.uavmatrix.com/sk/mavcraft/plugins/#the-sandbox). |
| **Ovládač zariadenia** | Číta zariadenie, napríklad sonar alebo plynový senzor, na jednom porte, ktorý vyberiete, a zobrazuje jeho hodnoty. | V sandboxe vnútri MavCraftu, s obmedzeným procesorom a pamäťou. Dostane iba svoj port. Iba na počítačoch. |
| **Program s plným prístupom** | Vlastný program na vašom počítači pre veci, ktoré sandbox nezvládne, napríklad softvér kamery alebo rádia od výrobcu. | Samostatný program s plnými právami vášho používateľského účtu. Pozri [Plný prístup k tomuto počítaču](https://docs.uavmatrix.com/sk/mavcraft/plugins/#full-access-to-this-computer). Iba na počítačoch. |

## Inštalácia doplnku

1. Otvorte **Doplnky** z ľavého panela. Štítkami zobrazte iba **Balíky**, **Overené** doplnky, **Aktualizácie** alebo doplnky, ktoré **Fungujú s týmto dronom**.

2. Vyberte doplnok. Panel vypíše, čo smie robiť, od najrizikovejšieho.

3. Kliknite na **Nainštalovať**. Dialóg vás požiada, aby ste súhlasili s každým oprávnením, ktoré doplnok uvádza.

   - Komunitné doplnky vyžadujú zaškrtnutie políčka rizika.
   - Doplnok, ktorý môže lietať s dronom, si vyžiada vlastné zaškrtnutie. Pozri [Lieta dronom](https://docs.uavmatrix.com/sk/mavcraft/plugins/#flies-the-drone).
   - Doplnok s plným prístupom si vyžiada zaškrtnutie **Rozumiem, že tento program môže robiť všetko, čo môže môj používateľský účet.** pri každej inštalácii a každej aktualizácii.

4. Použite, čo doplnok pridáva, zo svojej stránky. Pozri [Čo doplnok pridáva](https://docs.uavmatrix.com/sk/mavcraft/plugins/#what-it-adds).

Nainštalované doplnky spravujete v **Aplikácia › Doplnky**. Tam môžete doplnok zapnúť alebo vypnúť, vrátiť aktualizáciu späť, odstrániť ho alebo naraz vypnúť **Všetky doplnky vypnuté**.

Nič sa nenainštaluje ani neaktualizuje samo. Aktualizácia, ktorá pridá oprávnenie, sa vás opýta znova. Aktualizácie čakajú, kým sú všetky drony disarmované.

## Čo doplnok pridáva

Stránka doplnku má zoznam s názvom **Čo pridáva**. Každá položka má tlačidlo, ktoré ju použije, takže nemusíte nič hľadať v aplikácii. Tlačidlá fungujú, kým je doplnok zapnutý.

| Položka | Tlačidlo | Čo sa stane |
| --- | --- | --- |
| Gadget | **Pridať do Letu** alebo **Zobraziť** | Pridá gadget do zobrazenia Let, alebo zobrazí ten, ktorý tam už je. |
| Farebný motív | **Použiť** | Prepne aplikáciu na tento motív. Vyberiete ho aj v **Aplikácia › Vzhľad › Motív doplnku**. |
| Rozloženie HUD | **Použiť v HUD** | Nahradí vaše rozloženie HUD pre tento typ vozidla. **Obnoviť** v editore rozloženia HUD vráti predvolené. |
| Vrstva mapy | **Zobraziť** alebo **Skryť** | Zobrazí vrstvu na každej mape. Vrstvy doplnkov nájdete aj v **Mapa › Vrstvy doplnku**. |
| Kontrolný zoznam pred letom | **Pridať do predletovej kontroly** | Pridá položky do vášho kontrolného zoznamu pred letom. Stanú sa vašimi, takže zostanú, aj keď doplnok odstránite. |
| Skript Lua | **Nainštalovať na dron** | Skopíruje skript do riadiacej jednotky letu (iba ArduPilot). Iba keď sú všetky drony disarmované a po potvrdení. |
| Príkaz | **Spustiť** | Spustí príkaz Ctrl+K. Pozri [Príkazy](https://docs.uavmatrix.com/sk/mavcraft/plugins/#commands). |
| Nahrádza zobrazenie | **Použiť namiesto Letu** (alebo iné zobrazenie) | Pozri [Zobrazenia, ktoré zobrazuje doplnok](https://docs.uavmatrix.com/sk/mavcraft/plugins/#views-shown-by-a-plugin). |
| Hodnota | (žiadne) | Hodnota z ovládača zariadenia. Pozri [Ovládače zariadení](https://docs.uavmatrix.com/sk/mavcraft/plugins/#device-drivers). |

### Motívy

Motív doplnku mení farby a môže zmeniť aj písma, veľkosti a tvary v celej aplikácii. Platí iba kým je jeho doplnok zapnutý. V bezpečnom štarte, keď je doplnok vypnutý, a po **Všetky doplnky vypnuté** sa aplikácia vráti k svojmu základnému vzhľadu.

Kým je motív doplnku zapnutý, dole v okne sa zobrazuje [bezpečnostný pás](https://docs.uavmatrix.com/sk/mavcraft/plugins/#the-safety-strip).

### Príkazy

Doplnky môžu pridať príkazy na tri miesta:

- **Ctrl+K**, paleta príkazov;
- **ponuka pravým tlačidlom myši na každej mape**, s miestom, na ktoré ste klikli;
- **ponuka vozidla**, s týmto vozidlom.

Každý príkaz sa zobrazí s menom doplnku. Príkaz nemôže urobiť nič, čo doplnok už nemôže urobiť: každé volanie sa kontroluje podľa jeho oprávnení. Ak príkaz potrebuje gadget doplnku a žiadny sa nezobrazuje, MavCraft vám povie, aby ste najprv zobrazili gadget.

Niektoré doplnky spúšťajú stránku bez okna, kým sú zapnuté, takže ich príkazy fungujú aj bez gadgetu. Na to slúži oprávnenie **Bežať na pozadí**.

### Návrhy

Doplnok môže navrhnúť zmeny parametrov alebo misiu. Nikdy ich nezapíše. Dostanete kartu, ktorá hovorí, čo doplnok navrhuje:

1. Stlačte **Skontrolovať**. Zmeny sa dostanú do **Parametre**, alebo misia do **Plán**, ako neuložené úpravy označené menom doplnku.
2. Pozrite si ich. Zmeňte ich alebo ich odstráňte podľa seba.
3. Na dron niečo odošle iba vaše **Zapísať**.

Návrh zahodíte stlačením **Zavrieť**.

### Zobrazenia, ktoré zobrazuje doplnok

Doplnok s oprávnením **Nahradiť vstavané zobrazenia** môže zobraziť vlastnú stránku namiesto Let, Plán, Konfigurácia, Param. alebo Nástroje. Nič sa nezmení, kým na stránke doplnku nestlačíte **Použiť namiesto Letu** (alebo zobrazenie, ktoré uvádza).

Zobrazenie potom hore ukazuje lištu: **Zobrazuje** doplnok a **Použiť vstavaný pohľad**. Jedným kliknutím sa vrátite späť a MavCraft si zapamätá vašu voľbu pre dané zobrazenie. [Bezpečnostný pás](https://docs.uavmatrix.com/sk/mavcraft/plugins/#the-safety-strip) zostáva dole. Nič sa nenahrádza v bezpečnom štarte ani keď je doplnok vypnutý.

### Ovládače zariadení

Ovládač číta zariadenie na sériovom porte tohto počítača, na UDP sockete alebo cez TCP spojenie. Na stránke doplnku v časti **Port zariadenia**:

1. Vyberte port (a rýchlosť pre sériový port), alebo napíšte adresu zariadenia.
2. Stlačte **Spustiť**.

Stránka ukazuje, či beží, koľko hodnôt za sekundu číta, jeho hodnoty a poslednú chybu. Číselné hodnoty sa zobrazujú aj v **Stav** pod **Hodnoty doplnku**, vo výbere hodnôt gadgetov (Rýchle hodnoty, ciferníky, ukazovatele) a v pravidlách varovaní, s názvom ako „Vzdialenosť (Line sensor)“.

Ovládač nemôže zabrať sériový port, ktorý používa spojenie s dronom. Ak zlyhá, skúsi to znova trikrát, potom zostane zastavený, kým nestlačíte **Spustiť**. Ovládače bežia iba na stolových počítačoch.

## Štítky

Každý doplnok má jeden z týchto štítkov.

| Štítok | Význam |
| --- | --- |
| **Oficiálne** | Vytvorené spoločnosťou UAVmatrix. |
| **Komunitné** | Vytvoril ho niekto iný a zapísal ho do katalógu cez pull request. UAVmatrix ho nepreskúšal úplne. Jeho inštalátor vyžaduje zaškrtnutie políčka rizika. Najprv ho vyskúšajte v simulátore. |
| **Overené** | Komunitný doplnok, ktorého aktuálnu verziu prečítal správca. Nie je to záruka, že je bezpečné lietať s ním. |
| **Neoverené** | Načítaný zo priečinka na vašom počítači, nie z katalógu. Pozri [Neoverené doplnky](https://docs.uavmatrix.com/sk/mavcraft/plugins/#unverified-plugins). |

Dva červené štítky vás upozorňujú na to, čo doplnok dokáže:

- **Lieta dronom**: môže posielať letové príkazy. Pozri [Lieta dronom](https://docs.uavmatrix.com/sk/mavcraft/plugins/#flies-the-drone).
- **Plný prístup k tomuto počítaču**: spúšťa vlastný program. Pozri [Plný prístup](https://docs.uavmatrix.com/sk/mavcraft/plugins/#full-access-to-this-computer).

## Oprávnenia

Inštalačný dialóg vypíše každé oprávnenie, skôr než súhlasíte. Aktualizácia, ktorá pridá jedno, sa opýta znova.

| Oprávnenie | V dialógu | Čo doplnku umožňuje | Riziko |
| --- | --- | --- | --- |
| `telemetry.read` | Čítať telemetriu | Čítať polohu, výšku, rýchlosť, batériu a režim vašich dronov a hodnoty bežiacich ovládačov zariadení. | Nízke |
| `gadget` | Pridávať gadgety | Pridávať gadgety do zobrazenia Let a uchovávať ich nastavenia spolu s vaším rozložením. | Nízke |
| `notify` | Zobrazovať správy | Zobrazovať krátke vyskakovacie okná s jeho menom, najviac 6 za minútu. | Nízke |
| `storage` | Uchovávať vlastné nastavenia | Uchovávať malé úložisko v tomto počítači, najviac 256 KB. | Nízke |
| `net` | Pristupovať na internet | Sťahovať adresy https, iba z hostiteľov, ktoré uvádza. Balík ju používa na dlaždice mapy. | Stredné |
| `service` | Bežať na pozadí | Spúšťať stránku bez okna, kým je doplnok zapnutý. | Stredné |
| `params.propose` | Navrhovať zmeny parametrov | Čítať parametre dronu a navrhovať nové hodnoty. Nič sa nezapíše, kým nestlačíte Zapísať. | Stredné |
| `mission.propose` | Navrhovať misie | Čítať plán a navrhovať misiu. Nič sa neodošle, kým nestlačíte Zapísať. | Stredné |
| `ui.replace` | Nahrádzať vstavané zobrazenia | Zobrazovať vlastnú stránku namiesto vstavaného zobrazenia, až potom, čo to zapnete. | Stredné |
| `local.server` | Počúvať na tomto počítači | Počúvať na 127.0.0.1, iba pre programy na tomto počítači. Agent MCP ho používa. | Stredné |
| `device.port` | Používať port zariadenia | Čítať a zapisovať jediný port, ktorý vyberiete na jeho stránke. Žiadne drony, súbory ani internet. Iba ovládače. | Vysoké |
| `vehicle.scripts` | Dávať skripty Lua na dron | Ponúkať skripty Lua, ktoré môžete nainštalovať do riadiacej jednotky letu, iba keď stlačíte Nainštalovať a všetky drony sú disarmované. | Vysoké |
| `flight.command` | Lietať s dronom | Posielať letové príkazy cez bránu príkazov, iba dronom, ktoré povolíte. Zobrazuje sa s červeným štítkom **Lieta dronom**. | Vysoké |
| `system.full` | Plný prístup k tomuto počítaču | Spúšťať vlastný program s právami vášho používateľského účtu. MavCraft nemôže obmedziť, čo robí. | Plné (nad vysokým) |

Neexistuje oprávnenie na surové správy MAVLink, armovanie mimo brány príkazov, zápis parametrov bez vás, spojenia ani súbory. Port ovládača je ten, ktorý vyberiete, nikdy nie spojenie s dronom.

## Lieta dronom

Doplnok s oprávnením `flight.command` nesie červený štítok **Lieta dronom** v katalógu, v inštalačnom dialógu a v zozname doplnkov. Jeho inštalačný dialóg si vyžiada ešte jedno zaškrtnutie.

- **Iba cez bránu príkazov.** Doplnok posiela typované požiadavky, napríklad vzlet, let na bod, kruženie, návrat alebo pristátie. MavCraft každú z nich overí podľa typu dronu, jeho stavu a vašich limitov a jeho supervízor sleduje úlohu. Doplnok nikdy neposiela príkazy priamo na dron.
- **Nič nelieta, kým to nepovolíte.** Inštalácia nič nepovoľuje. Na stránke doplnku v časti **Prístup k letu** zvoľte pre každý dron: **Nie (iba pozerať)**, **Pýtať sa pri každej úlohe** (každá úloha čaká, kým ju schválite na hornom paneli) alebo **Bez pýtania**. Zvoľte **Táto relácia** alebo **Vždy**.
- **Zastavte ho kedykoľvek.** **Odobrať** (pre každý dron, alebo **Odobrať všetko**) okamžite zastaví úlohy doplnku; drony podržia polohu. **Zastaviť** na hornom paneli alebo v bezpečnostnom páse urobí to isté. Vypnutie doplnku, jeho odstránenie, aktualizácia a **Všetky doplnky vypnuté** zastavia aj jeho úlohy.
- **Vy vždy prevezmete kontrolu.** Ak zmeníte režim, pohnete páčkami alebo stlačíte Enter, úloha ten dron okamžite uvoľní.
- **Iba simulátory.** V tejto verzii sa každý skutočný dron odmietne, nech povolíte čokoľvek. Neoverený doplnok smie lietať iba so simulátormi.

Limity, ktoré musí doplnok dodržať, napríklad najvyššia výška a najväčšia vzdialenosť, sú tie v **Aplikácia › Doplnky › Limity pre pluginy, ktoré lietajú**. Platia pre každý lietajúci doplnok vrátane Agent MCP. Každá požiadavka, odmietnutie a príkaz sa zapisuje do `plugin-flight-audit.jsonl` v priečinku záznamov.

Agent MCP nájdete v [Ovládanie agentmi (MCP)](https://docs.uavmatrix.com/sk/mavcraft/plugins/agent-control/).

## Plný prístup k tomuto počítaču

Doplnok s plným prístupom spúšťa vlastný program na vašom počítači s právami vášho používateľského účtu. Dokáže čítať, meniť a odosielať vaše súbory, používať sieť a zariadenia a robiť všetko, čo dokážete vy. MavCraft ho nemôže uzavrieť do sandboxu. Preto:

- nesie najväčší červený štítok, **Plný prístup k tomuto počítaču**, na svojej karte, na svojej stránke a v **Aplikácia › Doplnky**;
- inštalačný dialóg si vyžiada zaškrtnutie **Rozumiem, že tento program môže robiť všetko, čo môže môj používateľský účet.** pri každej inštalácii a každej aktualizácii;
- v katalógu musí byť **open source**, katalóg ho **zostavuje zo zdrojového kódu** a **každú verziu skontroluje** správca. MavCraft neinštaluje ten, ktorý nie je skontrolovaný;
- MavCraft pred každým spustením overí, že program je ten, ktorý katalóg podpísal. Ak bol zmenený, nespustí sa.

Jeho letové príkazy aj tak idú iba cez bránu príkazov, a to len k dronom, ktoré povolíte.

Na stránke doplnku v časti **Program** vidíte, či beží, ako často sa po páde reštartoval a jeho záznam. **Zastaviť** ho nechá zastavený, kým nestlačíte **Spustiť**. Ak spadne trikrát za sebou, zostane zastavený, kým nestlačíte **Spustiť**.

V bezpečnom štarte nikdy nebeží. **Všetky doplnky vypnuté**, vypnutie, odstránenie, aktualizácia alebo vrátenie aktualizácie späť, zablokovanie v katalógu a zatvorenie MavCraftu ho zastavia aj všetko, čo spustil. Doplnky s plným prístupom bežia iba na stolových počítačoch.

Nainštalujte ho iba vtedy, keď dôverujete jeho autorovi a potrebujete to, čo robí.

## Bezpečnostný pás

Keď je zapnutý motív doplnku, zobrazenie ukazuje doplnok alebo doplnok lieta, MavCraft drží tenký pás dole v okne. Žiadny doplnok ho nemôže prekryť ani preštylizovať. Zobrazuje:

- koľko dronov je armovaných;
- najnovší kritický alarm alebo failsafe;
- ktorý doplnok lieta, s tlačidlom **Zastaviť**;
- **Použiť vstavaný pohľad**, keď doplnok zobrazuje zobrazenie;
- **Všetky doplnky vypnuté**, ktoré vás požiada o potvrdenie priamo v páse.

## Podpisovanie a kontroly

Doplnky z katalógu sa kontrolujú pred inštaláciou.

- **Podpísaný zoznam.** Katalóg zverejňuje svoj zoznam doplnkov (`index.json`) s podpisom Ed25519. MavCraft obsahuje verejné kľúče katalógu. Zoznam, ktorý žiadny z týchto kľúčov neoverí, sa odmietne, a to aj uložená kópia.
- **Kontrola balíka.** Stiahnutý balík musí zodpovedať veľkosti a hodnote SHA-256, ktoré uvádza podpísaný zoznam. Ak nie, MavCraft ho nerozbalí.
- **Kontrola súborov.** Podpísaný zoznam obsahuje aj SHA-256 každého súboru v balíku. Po rozbalení nesmie nič chýbať, byť zmenené ani navyše. Doplnok s plným prístupom sa bez tohto zoznamu nedá nainštalovať.
- **Kontrola manifestu.** `plugin.toml` balíka musí presne zodpovedať podpísanému záznamu vrátane oprávnení, hostiteľov, na ktorých sa smie pripojiť, a jeho gadgetov.
- **Bezpečné rozbalenie.** Súbory sa rozbalia do nového priečinka. Cesty, ktoré by skončili mimo tohto priečinka, a odkazy sa odmietnu.
- **Zoznam blokovaných.** Katalóg môže doplnok zablokovať. MavCraft ho potom vypne: doplnok, ktorý môže lietať, sa zastaví okamžite, ostatné pri najbližšom disarmovaní. Zablokovaný doplnok sa nedá znova zapnúť.

Doplnky načítané zo priečinka katalóg nepodpisuje, takže sú vždy **Neoverené**.

## Neoverené doplnky

Doplnok načítaný zo priečinka na vašom počítači beží iba so simulátorom, ukážkou alebo prehrávaním záznamu. Ak ho chcete nechať bežať so skutočnými dronmi, zapnite **Neoverené doplnky na skutočných dronoch** v **Aplikácia › Doplnky**. Keď ho už nepotrebujete, znova ho vypnite.

Tento prepínač nikdy nezmení dve veci:

- Neoverený doplnok smie lietať iba so simulátormi.
- Program neovereného doplnku s plným prístupom sa spustí, iba keď v **Aplikácia › Doplnky** zapnete **Spúšťať neoverené doplnky s úplným prístupom**, a nikdy, keď je pripojený skutočný dron. Tento prepínač je určený pre vývojárov doplnkov.

## Sandbox

Kód doplnku nebeží v hlavnom okne MavCraftu.

- Stránka UI doplnku sa zobrazuje v izolovanom rámci. Nemá cookies, lokálne úložisko, prístup k vnútorným častiam aplikácie ani k oknu MavCraftu.
- Môže načítať iba vlastné súbory. Sama od seba nemôže otvárať sieťové spojenia ani rámce.
- Každé volanie MavCraftu ide cez sprostredkovateľa, ktorý ho overí podľa oprávnení, s ktorými ste súhlasili. Vypnutý doplnok nedostane nič.
- Prístup na sieť ide iba cez MavCraft, iba na hostiteľov, ktorých doplnok uvádza, a iba cez https.
- Ovládač zariadenia beží v interpretri vnútri MavCraftu s limitmi procesora a pamäte. Dostane iba svoj port.

## Bezpečný štart

Ak chcete spustiť MavCraft so všetkými vypnutými doplnkami, spustite ho s voľbou `--no-plugins`. Môžete tiež stlačiť **Aplikácia › Doplnky › Všetky doplnky vypnuté**, kým MavCraft beží. Nič nebeží, kým doplnky znova nezapnete: žiadne gadgety, motívy, nahradené zobrazenia, ovládače, programy ani letové úlohy. Stránka Doplnky zobrazí upozornenie, keď bol MavCraft spustený v bezpečnom režime.

## Dobré návyky

- Inštalujte iba to, čo potrebujete, a pred súhlasom si prečítajte oprávnenia.
- Ak máte na výber, dajte prednosť balíku alebo overenému doplnku.
- Komunitný alebo neoverený doplnok najprv vyskúšajte v simulátore alebo v ukážke.
- Nechajte **Neoverené doplnky na skutočných dronoch** a **Spúšťať neoverené doplnky s úplným prístupom** vypnuté, ak na ich zapnutie nemáte dôvod.
- Škodlivý doplnok nahláste v [katalógu doplnkov](https://github.com/uavmatrix/mavcraft-plugins/issues/new?template=report_plugin.yml).

## Príklady doplnkov

[Katalóg doplnkov](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples) obsahuje príklad každého druhu. Načítajte ho cez **Doplnky › Načítať z priečinka…**, aby ste videli, čo robí.

| Príklad | Ukazuje |
| --- | --- |
| Rain watch | Gadget s predpoveďou dažďa a varovaním. Pozri [Rain watch](https://docs.uavmatrix.com/sk/mavcraft/plugins/rain-watch/). |
| Field pack | Motív, rozloženie HUD, vrstvy mapy, kontrolný zoznam a skript Lua. |
| Quick commands | Príkazy v Ctrl+K a v ponukách mapy a vozidla, s návrhmi parametrov a misií. |
| Simple cockpit | Kokpit s veľkými číslami, ktorý môžete použiť namiesto zobrazenia Let. |
| Orbit here | Lietajúci doplnok: nechá simulátor krúžiť okolo miesta, kde je. |
| Line sensor | Ovládač sériového senzora vzdialenosti. |
| Hello (plný prístup) | Program s plným prístupom, ktorý zobrazí vyskakovacie okno, keď dron stúpne nad 10 m. |

## Stránky v tejto sekcii

- [Ovládanie agentmi (MCP)](https://docs.uavmatrix.com/sk/mavcraft/plugins/agent-control/): plugin Agent MCP, ktorý umožňuje AI agentom lietať so simulátormi.
- [Rain watch](https://docs.uavmatrix.com/sk/mavcraft/plugins/rain-watch/): oficiálny príkladový doplnok.
- [Tvorba doplnku](https://docs.uavmatrix.com/sk/mavcraft/plugins/developers/): ako napísať doplnok každého druhu, otestovať ho a zapísať ho do katalógu.

Source: https://docs.uavmatrix.com/sk/mavcraft/plugins/
