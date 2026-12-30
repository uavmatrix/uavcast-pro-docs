# AI asistent

> Jak funguje volitelný AI asistent v MavCraft GCS: odpovědi na návody s odkazy na správnou stránku, diagnostika armování a pádů z logů letu, parametrů, letových režimů a návrhů misí, váš vlastní API klíč a proč nikdy neposílá nic řídicí jednotce.

AI asistent odpovídá na otázky o MavCraft GCS a o vašem vozidle prostým jazykem. Zeptejte se „Jak přiřadit tlačítko joysticku ke změně letového režimu?“, „Nastav baud serial0 na 57600“, „Proč se nearmuje?“, „Proč při posledním letu spadl?“ nebo „Vytvoř průzkum pole na mapě ve výšce 60 m“. Asistent najde odpověď, přečte zdravotní stav vozidla a logy letů, ukáže správnou stránku tlačítkem, navrhne změnu nebo připraví návrh mise.

Asistent je **ve výchozím stavu vypnutý**. Zapnete ho, vyberete AI poskytovatele a zadáte svůj vlastní API klíč. Dokud je vypnutý, nic se neodesílá poskytovateli.

> **Nikdy neposílá příkazy řídicí jednotce**
>
> Asistent jen čte a navrhuje. Navržená změna parametru se dostane na stránku Parametry jako neuložená úprava a do vozidla se odešle, až ji tam **vy** potvrdíte tlačítkem **Zapsat**, stejně jako změnu, kterou jste zadali sami. Navržená mise se dostane do pohledu Plán jako neuložené úpravy a do vozidla se odešle, až ji tam **vy** potvrdíte tlačítkem **Zapsat**. Asistent nemůže armovat, měnit režimy, zapisovat parametry, nahrávat mise ani posílat jiné příkazy.

![Vysouvací panel Asistent navrhuje novou hodnotu SERIAL0_BAUD v pohledu Let](https://docs.uavmatrix.com/cs/assets/images/ai-assistant-drawer-ff3f7c36daa9ba36780b28b68bcec4ac.webp)

## Zapnutí

1. Otevřete vysouvací panel **Asistent**: záložku se jiskřičkou na pravém okraji pohledu Let, dole. Dokud není uložen klíč, otevře se na záložce **Nastavení**. (Tlačítko v **Aplikace** › **AI asistent** vás tam také přenese.)

2. Vyberte **Poskytovatel**:

   - **Anthropic** pro modely Claude. Klíč vytvoříte na [console.anthropic.com](https://console.anthropic.com/).
   - **OpenAI** pro modely GPT. Klíč vytvoříte na [platform.openai.com](https://platform.openai.com/api-keys).
   - **Vlastní server** pro libovolný server kompatibilní s OpenAI, například Ollama, LM Studio nebo vLLM, na vašem počítači nebo ve vaší síti.

3. Zkontrolujte **Model**. MavCraft u každého poskytovatele doplní výchozí model. Tlačítko **Otestovat připojení** načte modely, které váš klíč může používat, takže můžete vybrat jiný ze seznamu.

4. Vložte svůj **API klíč** a stiskněte **Uložit klíč**. Uložením klíče se **Asistent** zapne. Místní server obvykle klíč nepotřebuje: nastavte **Asistent** na **Zapnuto** sami.

5. U **Vlastní server** zadejte **URL serveru**, například `http://localhost:11434/v1` pro Ollama.

6. Stiskněte **Otestovat připojení** a ověřte, že klíč i URL fungují.

Jakmile je klíč uložen, panel přepne na záložku **Chat** a můžete začít psát. Mezi **Chat** a **Nastavení** můžete kdykoli přepínat nahoře v panelu. Stisknutím **Ctrl+K** (na macOS **Cmd+K**) a zadáním „asistent“ nebo „API klíč“ ho otevřete odkudkoli.

![Záložka Nastavení vysouvacího panelu Asistent s bezpečnostní poznámkou nahoře](https://docs.uavmatrix.com/cs/assets/images/ai-assistant-settings-2266a1433a4cf04d5695abb0d529c971.webp)

### Váš API klíč

Klíč je váš a poskytovatel účtuje to, na co se ptáte. MavCraft ho ukládá do systémové klíčenky: Správce pověření Windows, klíčenku macOS nebo Linux Secret Service. Pokud žádná klíčenka není dostupná, klíč zůstane uložen jen do chvíle, kdy MavCraft zavřete, a nastavení to uvede. Stisknutím **Odebrat klíč** (tlačítko **×** vedle něj) ho smažete.

Klíč se odesílá jen poskytovateli, kterého jste vybrali, a jen ve chvíli, kdy položíte otázku.

## Pokládání otázek

Pište do pole dole v panelu a stiskněte **Enter**. **Shift+Enter** přidá nový řádek. Příklady pod prázdnou konverzací jsou dobrý začátek.

Během práce asistent hledá v MavCraftu: každou stránku, panel, gadget a nástroj Plánu i to, k čemu slouží, režimy letu vašeho vozidla, názvy parametrů a jejich dokumentaci, sériové porty, nedávné zprávy vozidla a kde je které nastavení. Pod každou odpovědí **Podíval se na** ukazuje, co zkontroloval. Stisknutím **Zastavit** dotaz zrušíte a **Nová konverzace** začnete znovu.

Asistent odpovídá jazykem, ve kterém píšete. Zná názvy parametrů ArduPilot a PX4, včetně těch, které ArduPilot ve verzi 4.7 přejmenoval, a parametry, které MavCraft zná u řídicích jednotek ACFLY.

### Jak na to?

Zeptáte-li se, kde něco je nebo jak to udělat, odpověď uvede cestu a kroky, například **Nastavení › Rádio › Joystick** a jak přiřadit tlačítku akci **Režim**. Tlačítko pod odpovědí, například **Otevřít Nastavení › Rádio › Joystick**, vás tam přenese.

### Letové režimy

Režimy se mezi autopiloty liší: ArduPilot má **Kroužení** a u letadel **Cruise**, zatímco PX4 a ACFLY mají **Poloha**. Asistent čte seznam režimů, který vaše vozidlo samo hlásí. Pokud se zeptáte na režim, který vaše vozidlo nemá, například Cruise u multikoptéry, řekne to a nabídne nejbližší ze svých režimů.

## Navržené změny

Když je odpovědí změna, asistent ji ukáže jako kartu s označením **Navrhovaná změna · neodesláno**:

- parametr, jeho aktuální hodnotu a navrženou hodnotu, u každé s vysvětlením, co znamená
- jednotku a **Vyžaduje restart**, když vozidlo použije novou hodnotu až po restartu
- důvod, proč změnu navrhuje
- varování, pokud na tom záleží: vozidlo je armované, hodnota je výsledek kalibrace, port je port USB, nebo by změna vypnula MAVLink na portu, přes který jste připojeni

MavCraft ověří každý návrh dřív, než kartu ukáže. Parametr musí ve vozidle existovat, nesmí být jen pro čtení a hodnota musí být v rozsahu a mezi povolenými možnostmi. Například ArduPilot nemá přenosovou rychlost 57000, takže asistent navrhne 57600 (uložené jako `57`) a řekne proč.

### Kontrola a zápis

Na kartě stiskněte **Zkontrolovat v Parametrech**. MavCraft otevře stránku Parametry filtrovanou na daný parametr a navrženou hodnotu jako neuloženou úpravu označenou **od asistenta**.

![Stránka Parametry s navrženou hodnotou nahranou jako neuložená úprava označená od asistenta a tlačítkem Zapsat](https://docs.uavmatrix.com/cs/assets/images/ai-assistant-params-c478de8f8dfcbf8df8f326aaf24f4c80.webp)

Zkontrolujte hodnotu a stisknutím **Zapsat** ji odešlete do vozidla. Chcete-li ji zahodit, stiskněte **×** u hodnoty. Dokud nestisknete **Zapsat**, nic se nezapíše. **Zavřít** na kartě návrh ignoruje.

### Nastavení MavCraftu

Některé požadavky se týkají samotného MavCraftu, ne vozidla: „Přesuň upozornění nahoru do okna“, „Ukaž výšku ve stopách“, „Satelitní mapa“, „Zvětši text“. Asistent zná nastavení MavCraftu, jejich aktuální hodnoty a každou volbu pod názvem, který aplikace ukazuje, a změní je za vás na tomto počítači:

- Běžná nastavení (místo vyskakovacích oken a velikost textu, jednotky, motiv, jazyk, velikost rozhraní, mapa, video, výchozí hodnoty plánování a podobně) se změní hned. Karta ukáže **Změněno**, s tlačítkem **Zpět**, kterým změnu vrátíte, a **Zobrazit**, kterým otevřete panel na tomto nastavení.
- Nastavení, která určují, zda uvidíte nebo uslyšíte varování (hlasová upozornění, tóny varování, která vyskakovací okna se zobrazí, úrovně varování baterie a spojení), čekají na vás: karta ukáže **Použít** a nic se nezmění, dokud ho nestisknete. **Zpět** funguje i tady.

Nastavení, která asistent změnit nemůže, například klíče map nebo adresy připojení, dostanou tlačítko, které otevře panel s daným nastavením a ukáže na něj. Žádné z těchto nastavení se nedostane do vozidla.

## Diagnostika problémů

Zeptejte se asistenta, co se pokazilo, například:

- „Proč se nearmuje?“
- „Proč při posledním letu spadl?“
- „Proč přešel do RTL?“
- „Jsou vibrace při posledním letu příliš vysoké?“
- „V Kroužení to krouží dokola jako voda v míse, co mám zkontrolovat?“

Odpovídá podle důkazů, ne podle odhadů. Pojmenuje časy, hodnoty a zprávy, které našel, vysvětlí, co znamenají, a navrhne další krok s tlačítkem na správnou stránku. Když důkazů není dost, řekne to a napíše, co zkontrolovat.

### Co kontroluje

- **Stav vozidla:** stejné kontroly armování a senzorů jako seznam Předletová kontrola a horní lišta, plus poslední zprávy PreArm pro každé připojené vozidlo.
- **Logy letů:** soubory `.bin` a `.ulg` na stránce **Logy** a log otevřený v **Analýze logů**. Nejdřív přečte souhrn letu (režimy, chyby, selhání, události, vibrace, baterii, GPS, EKF, výstupy motorů a to, jak let skončil) a pak se podívá blíže na okamžik, který je důležitý, například na posledních několik sekund před pádem. Telemetrický log `.tlog` obsahuje jen to, co bylo odesláno přes spojení, takže může říct méně.
- **Log aplikace:** nedávný log samotného MavCraftu pro problémy se spojením, videem a připojením.
- **Změněné parametry:** parametry, které se liší od výchozích hodnot, s hodnotami kalibrace zvlášť.
- **Průvodce řešením problémů** pro časté potíže (armování, kompas, GPS, EKF, vibrace, pády, selhání, baterie, napájení, motory, ladění, rádio, spojení, video, mise), s parametry a stránkami, které je opraví.

Log letu, který je stále ve vozidle, si nechte přečíst tak, že ho nejdřív stáhnete: otevřete **Logy**, pak **Na vozidle** a let stáhněte. Asistent čte logy jen na tomto počítači.

Polohy v logu (zeměpisná šířka a délka) se nikdy neodesílají poskytovateli. Dostává události, chyby a údaje jako výšku, rychlost, natočení, vibrace a baterii.

## Návrh mise

Požádejte o body trasy nebo průzkum, například:

- „Vytvoř průzkum pole na mapě ve výšce 60 m“
- „Přidej 6 bodů trasy v kruhu o poloměru 40 m kolem domova“
- „Naplánuj koridor podél této silnice, 50 m široký“

Asistent nevidí mapu. Umístí misi tam, kde je střed mapy Plánu (nebo kolem domova, nebo na souřadnice, které zadáte), a průzkumy vytvoří stejným nástrojem jako pohled Plán. Karta označená **Navržená mise · neodesláno** ukáže počet řádků, vzdálenost, dobu letu, výšku a počet fotografií a upozorní na vzdušný prostor, do kterého trasa vstupuje, nebo na letiště v okolí. Kontrola je stejná jako v liště nástrojů Plánu.

Stiskněte **Vložit do Plánu**. Řádky se objeví v pohledu Plán jako neuložené úpravy. Průzkum zůstane upravitelný: přetáhněte jeho rohy na skutečné pole a stiskněte **Aktualizovat** v panelu průzkumu. Zkontrolujte misi a pak ji stisknutím **Zapsat** odešlete do vozidla.

## Co může číst

Pod **Co může číst** na záložce **Nastavení** asistenta vyberete, co smí MavCraft sdílet s poskytovatelem:

| Položka | Výchozí | Co se sdílí |
| --- | --- | --- |
| Typ vozidla, firmware a parametry | Zapnuto | Názvy parametrů, hodnoty a jejich dokumentace, sériové porty |
| Nastavení MavCraft GCS | Zapnuto | Mapa, video, jednotky, vyskakovací okna, upozornění a další nastavení aplikace s aktuálními hodnotami a panelem, ve kterém každé je. Vypnutí mu také zabrání je měnit |
| Zprávy vozidla, důvody PreArm a stav | Zapnuto | Nedávné stavové texty a kontroly armování a senzorů, aby mohl vysvětlit selhání PreArm |
| Logy letů a log aplikace | Zapnuto | Události, chyby a údaje z logů letů na tomto počítači (nikdy poloha) a nedávný log aplikace MavCraft |
| Upravovaná mise a oblast mapy | Zapnuto | Body trasy, domov a střed mapy, aby mohl navrhovat mise |
| Živá telemetrie a poloha | Vypnuto | Režim, natočení, rychlosti, výška, poloha, GPS, baterie a kvalita spojení |

Asistent vidí jen to, co je zaškrtnuté. Kopii hodnot dostane, až se zeptáte, ne živé spojení s vozidlem. Vaše dotazy a sdílené hodnoty jdou poskytovateli, kterého jste vybrali, podle jeho zásad ochrany soukromí. U **Vlastní server** nic neopustí vaši síť.

## Jak MavCraft zabrání, aby vám létal s dronem

Pravidlo, že asistent nikdy neposílá nic řídicí jednotce, je zabudované do MavCraftu, nenechává se na AI modelu:

- Asistent má dva druhy nástrojů: nástroje, které **čtou** kopii stavu MavCraftu, a nástroje, které **navrhují** změnu jako kartu. Jediné, co sám změní, jsou nastavení MavCraftu na tomto počítači, vyjmenovaná jedno po druhém, každé s možností Zpět. Neexistuje žádný nástroj, který by zapisoval parametr, nahrával misi nebo posílal příkaz.
- Část MavCraftu, která komunikuje s AI poskytovatelem, nemá přístup ke spojení s vozidlem.
- Navržený parametr se stane neuloženou úpravou na stránce Parametry, až stisknete **Zkontrolovat v Parametrech**. Zapsání stále vyžaduje vaše stisknutí **Zapsat**, se stejnými kontrolami jako u jakékoli jiné změny parametru. Navržená mise funguje stejně v pohledu Plán.
- Automatické testy při každém vydání ověřují, že žádný kód asistenta nemůže dosáhnout na části MavCraftu, které posílají data do vozidla.

I tak mohou být odpovědi AI chybné. Každý návrh si přečtěte, než ho zapíšete, zvlášť u failsafe, sériových portů a kalibračních hodnot, a změny zkoušejte na zemi.

## Řešení problémů

- **Není uložen žádný klíč:** vložte klíč na záložce **Nastavení** asistenta a stiskněte **Uložit klíč**.
- **Klíč byl odmítnut:** zkontrolujte, že jste zkopírovali celý klíč a že patří poskytovateli, kterého jste vybrali.
- **Model nebyl nalezen:** stiskněte **Otestovat připojení** a vyberte model ze seznamu.
- **Překročen limit požadavků nebo došel kredit:** počkejte chvíli, nebo zkontrolujte fakturační stránku svého poskytovatele.
- **Nenajde můj log:** stáhněte let z vozidla na **Logy** › **Na vozidle**, nebo ho otevřete v **Analýze logů**, a pak se zeptejte znovu.
- **Vlastní server neodpovídá:** zkontrolujte URL serveru včetně `/v1` na konci a to, že server běží a je z tohoto počítače dostupný.

Source: https://docs.uavmatrix.com/cs/mavcraft/ai-assistant/
