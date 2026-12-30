# AI asistent

> Ako funguje voliteľný AI asistent MavCraft GCS: odpovede na návody s odkazmi na správnu stránku, diagnostika problémov s armovaním a pádov z letových záznamov, parametrov, letových režimov a návrhov misií, váš vlastný kľúč API a prečo nikdy nič neposiela riadiacej jednotke letu.

AI asistent odpovedá na otázky o MavCraft GCS a o vašom vozidle prirodzeným jazykom. Opýtajte sa „Ako nastavím tlačidlo na joysticku, aby menilo letový režim?“, „nastav prenosovú rýchlosť serial0 na 57600“, „prečo sa to nedá armovať?“, „prečo sa minulý let skončil pádom?“ alebo „zmapuj pole na mape vo výške 60 m“. Asistent vyhľadá odpoveď, prečíta zdravotný stav vozidla a letové záznamy, ukáže vám správnu stránku s tlačidlom, navrhne zmenu alebo pripraví návrh misie.

Asistent je **predvolene vypnutý**. Zapnete ho, vyberiete poskytovateľa AI a zadáte svoj vlastný kľúč API. Kým je vypnutý, nič sa poskytovateľovi neposiela.

> **Nikdy neposiela príkazy riadiacej jednotke letu**
>
> Asistent môže len čítať a navrhovať. Navrhnutá zmena parametra sa dostane na stránku Param. ako neuložená úprava a do vozidla sa odošle, až keď tam **vy** stlačíte **Zapísať**, rovnako ako zmenu, ktorú ste zadali sami. Navrhnutá misia sa dostane do zobrazenia Plán ako neuložené úpravy a do vozidla sa odošle, až keď tam **vy** stlačíte **Zapísať**. Asistent nemôže armovať, meniť režimy, zapisovať parametre, nahrávať misie ani posielať žiadny iný príkaz.

![Panel Asistent navrhuje novú hodnotu SERIAL0_BAUD na zobrazení Let](https://docs.uavmatrix.com/sk/assets/images/ai-assistant-drawer-ff3f7c36daa9ba36780b28b68bcec4ac.webp)

## Zapnutie

1. Otvorte panel **Asistent**: kartu s ikonou iskry na spodku pravého okraja zobrazenia Let. Kým nie je uložený kľúč, otvorí sa na karte **Nastavenia**. (**Aplikácia** › **AI asistent** má tlačidlo, ktoré vás tam tiež privedie.)

2. Vyberte **Poskytovateľ**:

   - **Anthropic** pre modely Claude. Kľúč vytvoríte na [console.anthropic.com](https://console.anthropic.com/).
   - **OpenAI** pre modely GPT. Kľúč vytvoríte na [platform.openai.com](https://platform.openai.com/api-keys).
   - **Vlastný server** pre ľubovoľný server kompatibilný s OpenAI, napríklad Ollama, LM Studio alebo vLLM, na vašom počítači alebo v sieti.

3. Skontrolujte **Model**. MavCraft predvolí model pre každého poskytovateľa. Tlačidlo **Otestovať pripojenie** načíta modely, ktoré váš kľúč môže použiť, takže z nich môžete vybrať iný.

4. Vložte svoj kľúč do poľa **Kľúč API** a stlačte tlačidlo **Uložiť kľúč**. Uloženie kľúča zapne **Asistent**. Lokálny server zvyčajne kľúč nepotrebuje: nastavte **Asistent** na **Zapnuté** sami.

5. Pri poskytovateľovi **Vlastný server** zadajte adresu do poľa **Adresa servera**, napríklad `http://localhost:11434/v1` pre Ollama.

6. Stlačte tlačidlo **Otestovať pripojenie** a skontrolujte, či kľúč a adresa fungujú.

Keď je kľúč uložený, panel sa prepne na kartu **Chat** a môžete sa začať pýtať. Medzi kartami **Chat** a **Nastavenia** môžete kedykoľvek prepínať v hornej časti panelu. Stlačte **Ctrl+K** (na macOS **Cmd+K**) a napíšte „asistent“ alebo „api key“, aby ste ho otvorili odkiaľkoľvek.

![Karta Nastavenia panela Asistent s bezpečnostnou poznámkou v hornej časti](https://docs.uavmatrix.com/sk/assets/images/ai-assistant-settings-2266a1433a4cf04d5695abb0d529c971.webp)

### Váš kľúč API

Kľúč je váš a poskytovateľ vám účtuje to, na čo sa opýtate. MavCraft ho ukladá do systémovej kľúčenky: Windows Credential Manager, macOS Keychain alebo Linux Secret Service. Ak kľúčenka nie je dostupná, kľúč sa uchová len dovtedy, kým MavCraft nezatvoríte, a nastavenia to uvedú. Ak ho chcete odstrániť, stlačte tlačidlo **Odstrániť kľúč** (vedľa neho **×**).

Kľúč sa odošle len poskytovateľovi, ktorého ste vybrali, a len vtedy, keď položíte otázku.

## Položenie otázky

Napíšte text do poľa na spodku panela a stlačte **Enter**. **Shift+Enter** pridá nový riadok. Príklady pod prázdnym rozhovorom sú dobrý začiatok.

Počas práce asistent vyhľadáva informácie v MavCraft: každú stránku, panel, gadget a nástroj Plánu a ako sa používajú, letové režimy vášho vozidla, názvy parametrov a ich dokumentáciu, sériové porty, posledné správy vozidla a kde sa nachádza každé nastavenie. Pod každou odpoveďou sa v časti **Pozreli sa na** zobrazí, čo skontroloval. Stlačením **Zastaviť** odpoveď zrušíte a tlačidlom **Nová konverzácia** začnete odznova.

Asistent odpovedá v jazyku, v ktorom píšete. Pozná názvy parametrov ArduPilot a PX4, vrátane tých, ktoré ArduPilot 4.7 premenoval, a parametre, ktoré MavCraft pozná na riadiacich jednotkách ACFLY.

### Ako na to?

Opýtajte sa, kde niečo je alebo ako to urobiť. Odpoveď uvedie cestu a kroky, napríklad **Konfigurácia › Rádio › Joystick** a ako tlačidlu priradiť akciu **Režim**. Tlačidlo pod odpoveďou, napríklad **Otvoriť Konfigurácia › Rádio › Joystick**, vás tam privedie.

### Letové režimy

Režimy sa medzi autopilotmi líšia: ArduPilot má **Loiter** a na lietadlách **Cruise**, zatiaľ čo PX4 a ACFLY majú **Position**. Asistent číta zoznam režimov vášho vozidla. Ak sa opýtate na režim, ktorý vaše vozidlo nemá, napríklad Cruise na multikoptére, poviete vám to a pomenuje najbližší zo svojich režimov.

## Navrhované zmeny

Keď je odpoveďou zmena, asistent ju zobrazí ako kartu označenú **Navrhovaná zmena · neodoslaná**:

- parameter, jeho aktuálnu hodnotu a navrhovanú hodnotu, s významom každej hodnoty
- jednotku a **Vyžaduje reštart**, keď vozidlo použije novú hodnotu až po reštarte
- prečo navrhuje túto zmenu
- upozornenia, keď sú dôležité: vozidlo je armované, hodnota je výsledok kalibrácie, port je USB port alebo by zmena vypla MAVLink na porte, cez ktorý ste pripojení

MavCraft skontroluje každý návrh skôr, ako kartu zobrazí. Parameter musí na vozidle existovať, nesmie byť len na čítanie a hodnota musí byť v rozsahu a jednou z povolených možností. Napríklad ArduPilot nemá prenosovú rýchlosť 57000, takže asistent navrhne 57600 (uložené ako `57`) a vysvetlí prečo.

### Kontrola a zápis

Na karte stlačte tlačidlo **Skontrolovať v Parametroch**. MavCraft otvorí stránku Param. filtrovanú na daný parameter, s navrhovanou hodnotou ako neuloženou úpravou označenou **od asistenta**.

![Stránka Param. s navrhovanou hodnotou ako neuloženou úpravou označenou od asistenta a tlačidlom Zapísať](https://docs.uavmatrix.com/sk/assets/images/ai-assistant-params-c478de8f8dfcbf8df8f326aaf24f4c80.webp)

Hodnotu skontrolujte a potom stlačte tlačidlo **Zapísať**, aby sa odoslala do vozidla. Ak ju chcete zahodiť, stlačte **×** v poli hodnoty. Nič sa nezapíše, kým nestlačíte **Zapísať**. Tlačidlo **Skryť** na karte navrhnutú zmenu ignoruje.

### Nastavenia MavCraft

Niektoré žiadosti sa týkajú samotného MavCraftu, nie vozidla: „presuň upozornenia na vrch okna“, „zobraz výšku v stopách“, „satelitná mapa“, „zväčši text“. Asistent pozná nastavenia MavCraftu, ich aktuálne hodnoty a každú voľbu pod názvom, ktorý aplikácia zobrazuje, a na tomto počítači ich zmení za vás:

- Bežné nastavenia (poloha vyskakovacích okien a veľkosť textu, jednotky, motív, jazyk, veľkosť rozhrania, mapa, video, predvolené hodnoty plánovania a podobne) sa zmenia hneď. Karta zobrazí **Zmenené**, s tlačidlom **Späť** na vrátenie a **Zobraziť**, ktoré otvorí panel na danom nastavení.
- Nastavenia, ktoré rozhodujú, či uvidíte alebo začujete varovanie (hlasové upozornenia, výstražné tóny, ktoré vyskakovacie okná sa zobrazia, úrovne varovaní pri batérii a spojení), čakajú na vás: karta zobrazí **Použiť** a nič sa nezmení, kým ho nestlačíte. Aj tam funguje **Späť**.

Nastavenia, ktoré asistent nemôže zmeniť, napríklad kľúče máp alebo adresy pripojení, dostanú tlačidlo, ktoré otvorí panel, kde sa nastavenie nachádza, a ukáže na neho. Žiadne z týchto nastavení sa nedostane do vozidla.

## Diagnostika problémov

Opýtajte sa asistenta, čo sa pokazilo, napríklad:

- „Prečo sa to nedá armovať?“
- „Prečo sa minulý let zrútil?“
- „Prečo prešiel do RTL?“
- „Je vibrácia na poslednom lete príliš vysoká?“
- „V režime Loiter krúži dokola, čo mám skontrolovať?“

Odpovedá na základe dôkazov, nie domnienok. Uvedie časy, hodnoty a správy, ktoré našiel, vysvetlí, čo znamenajú, a navrhne ďalší krok s tlačidlom na správnu stránku. Keď dôkazy nestačia, povie to a napíše, čo máte skontrolovať.

### Čo sleduje

- **Zdravie vozidla:** rovnaké kontroly armovania a senzorov ako v zozname Preflight a na hornom paneli, plus posledné správy PreArm pre každé pripojené vozidlo.
- **Letové záznamy:** súbory `.bin` a `.ulg` na stránke **Záznamy** a záznam otvorený v **Rozbor záznamu**. Najskôr prečíta súhrn letu (režimy, chyby, failsafe, udalosti, vibrácie, batériu, GPS, EKF, výstupy motorov a ako let skončil) a potom sa pozrie bližšie na moment, ktorý je dôležitý, napríklad na sekundy pred pádom. Telemetrický záznam `.tlog` obsahuje len to, čo sa poslalo cez spojenie, takže môže povedať menej.
- **Záznam aplikácie:** posledný vlastný záznam MavCraftu pre problémy so spojením, videom a pripojením.
- **Zmenené parametre:** parametre, ktoré sa líšia od predvolených hodnôt, kalibračné hodnoty sú uvedené zvlášť.
- **Príručka na riešenie problémov** pre bežné problémy (armovanie, kompas, GPS, EKF, vibrácie, pády, failsafe, batéria, napájanie, motory, ladenie, rádio, spojenie, video, misie) s parametrami a stránkami, ktoré ich opravujú.

Ak chcete, aby asistent čítal záznam letu, ktorý je ešte vo vozidle, najprv ho stiahnite: otvorte **Záznamy**, potom **Vo vozidle** a let stiahnite. Asistent číta záznamy len na tomto počítači.

Polohy (zemepisná šírka a dĺžka) sa poskytovateľovi nikdy neposielajú. Dostane udalosti, chyby a hodnoty ako výšku, rýchlosť, natočenie, vibrácie a batériu.

## Návrh misie

Požiadajte o body trasy alebo mapovanie, napríklad:

- „Zmapuj pole na mape vo výške 60 m“
- „Pridaj 6 bodov trasy do kruhu s polomerom 40 m okolo domovskej polohy“
- „Prelet koridorom pozdĺž tejto cesty, široký 50 m“

Asistent nevidí mapu. Misiu umiestni tam, kde je vycentrovaná mapa v zobrazení Plán (alebo okolo domovskej polohy, alebo na súradnice, ktoré zadáte), a mapovanie zostaví rovnakým nástrojom ako zobrazenie Plán. Karta označená **Navrhnutá misia · neodoslaná** ukáže počet riadkov, vzdialenosť, čas letu, výšku a fotky a upozorní na vzdušný priestor, do ktorého trasa vstupuje, alebo na letiská v okolí. Kontrola je rovnaká ako na paneli nástrojov Plánu.

Stlačte **Vložiť do Plánu**. Riadky sa objavia v zobrazení Plán ako neuložené úpravy. Mapovanie zostane upraviteľné: presuňte jeho rohy na skutočné pole a v paneli mapovania stlačte **Aktualizovať**. Skontrolujte misiu a potom stlačte **Zapísať**, aby sa odoslala do vozidla.

## Čo smie čítať

V časti **Čo smie čítať** na karte **Nastavenia** asistenta vyberiete, čo smie MavCraft zdieľať s poskytovateľom:

| Položka | Predvolene | Čo sa zdieľa |
| --- | --- | --- |
| Typ vozidla, firmvér a parametre | Zapnuté | Názvy parametrov, hodnoty a ich dokumentácia, sériové porty |
| Nastavenia MavCraft GCS | Zapnuté | Mapa, video, jednotky, vyskakovacie okná, upozornenia a ďalšie nastavenia aplikácie s aktuálnymi hodnotami a panelom, v ktorom sa každé nachádza. Vypnutie tiež zastaví ich zmeny |
| Správy vozidla, dôvody PreArm a zdravie | Zapnuté | Posledné stavové texty a kontroly armovania a senzorov, aby vedel vysvetliť zlyhanie PreArm |
| Letové záznamy a záznam aplikácie | Zapnuté | Udalosti, chyby a hodnoty z letových záznamov na tomto počítači (nikdy polohy) a posledný záznam aplikácie MavCraft |
| Upravovaná misia a oblasť mapy | Zapnuté | Body trasy, domovská poloha a stred mapy, aby mohol navrhovať misie |
| Telemetria a poloha naživo | Vypnuté | Režim, natočenie, rýchlosti, výška, poloha, GPS, batéria a kvalita spojenia |

Asistent vidí len to, čo je zaškrtnuté. Kópiu hodnôt dostane, keď sa opýtate, nie živé spojenie s vozidlom. Vaše otázky a zdieľané hodnoty idú poskytovateľovi, ktorého ste vybrali, podľa jeho podmienok ochrany súkromia. Pri **Vlastný server** nič neopustí vašu sieť.

## Ako MavCraft zabraňuje tomu, aby asistent lietal s vaším dronom

Pravidlo, že asistent nikdy neposiela nič riadiacej jednotke letu, je zabudované do MavCraftu, nie ponechané na AI model:

- Asistent má dva druhy nástrojov: nástroje, ktoré **čítajú** kópiu stavu MavCraftu, a nástroje, ktoré **navrhujú** zmenu ako kartu. Jediné, čo môže sám zmeniť, sú nastavenia MavCraftu na tomto počítači, každé zvlášť, s možnosťou **Späť**. Neexistuje nástroj, ktorý by zapísal parameter, nahral misiu alebo poslal príkaz.
- Časť MavCraftu, ktorá sa spája s poskytovateľom AI, nemá prístup k spojeniu s vozidlom.
- Navrhovaný parameter sa stane neuloženou úpravou na stránke Param. až vtedy, keď stlačíte **Skontrolovať v Parametroch**. Zápis si stále vyžaduje vaše stlačenie **Zapísať**, s rovnakými kontrolami ako pri každej inej zmene parametra. Navrhnutá misia funguje rovnako v zobrazení Plán.
- Automatizované testy pri každom vydaní overujú, že žiadny kód asistenta sa nedostane k častiam MavCraftu, ktoré posielajú údaje do vozidla.

Aj tak môžu byť odpovede AI nesprávne. Každý návrh si prečítajte skôr, než ho zapíšete, najmä pri failsafe, sériových portoch a kalibračných hodnotách, a zmeny skúšajte na zemi.

## Riešenie problémov

- **Nie je uložený žiadny kľúč:** vložte kľúč na karte **Nastavenia** asistenta a stlačte **Uložiť kľúč**.
- **Kľúč bol odmietnutý:** skontrolujte, či ste skopírovali celý kľúč a či patrí poskytovateľovi, ktorého ste vybrali.
- **Model sa nenašiel:** stlačte **Otestovať pripojenie** a vyberte model zo zoznamu.
- **Príliš veľa požiadaviek alebo došiel kredit:** počkajte chvíľu alebo skontrolujte stránku fakturácie vášho poskytovateľa.
- **Asistent nenašiel môj záznam:** stiahnite let z vozidla na **Záznamy** › **Vo vozidle** alebo ho otvorte v **Rozbor záznamu** a opýtajte sa znova.
- **Vlastný server neodpovedá:** skontrolujte adresu servera vrátane `/v1` na konci a či server beží a je dostupný z tohto počítača.

Source: https://docs.uavmatrix.com/sk/mavcraft/ai-assistant/
