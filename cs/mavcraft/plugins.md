# Pluginy

> Co je plugin MavCraft GCS a jak ho používat: instalace z registru, štítky Oficiální, Komunitní, Ověřený a Neověřený, co plugin přidává (motivy, rozložení HUD, vrstvy mapy, kontrolní seznamy, skripty Lua, příkazy, nahrazená zobrazení, ovladače zařízení), návrhy parametrů a misí, štítek Ovládá dron a Přístup k letu, pluginy s plným přístupem, bezpečnostní pruh, podepisování a bezpečný start.

Pluginy přidávají gadgety, motivy, mapová data, příkazy, ovladače zařízení a další funkce do MavCraft GCS, aniž se mění samotná aplikace. Instalujete je na stránce **Pluginy**. Pluginy od UAVmatrix, například **Agent MCP** (viz [Řízení agentem (MCP)](https://docs.uavmatrix.com/cs/mavcraft/plugins/agent-control/)), jsou uvedeny v sekci **Od UAVmatrix**.

## Druhy pluginů

Stránka pluginu říká, o jaký druh jde.

| Druh | Co to je | Co běží |
| --- | --- | --- |
| **Pouze data** (balíček) | Barevné motivy, rozložení HUD, vrstvy mapy, předletové kontrolní seznamy a skripty Lua pro dron. | Nic. MavCraft používá samotná data. |
| **Gadgety a stránky** (UI plugin) | Malá webová stránka: gadgety, příkazy, stránka běžící na pozadí nebo stránka, která nahrazuje vestavěné zobrazení. | Jeho kód běží v sandboxu. K MavCraftu se dostane jen přes SDK. Viz [Sandbox](https://docs.uavmatrix.com/cs/mavcraft/plugins/#the-sandbox). |
| **Ovladač zařízení** | Čte zařízení, například sonar nebo plynový senzor, na jednom portu, který vyberete, a ukazuje jeho hodnoty. | V sandboxu uvnitř MavCraftu, s omezeným procesorem a pamětí. Dostane jen svůj port. Jen na desktopu. |
| **Program s plným přístupem** | Vlastní program na vašem počítači pro věci, které sandbox nezvládne, například software výrobce kamery nebo rádia. | Samostatný program s plnými právy vašeho uživatelského účtu. Viz [Plný přístup k tomuto počítači](https://docs.uavmatrix.com/cs/mavcraft/plugins/#full-access-to-this-computer). Jen na desktopu. |

## Instalace pluginu

1. Otevřete z levého panelu **Pluginy**. Pomocí čipů zobrazte jen **Balíčky**, **Ověřené** pluginy, **Aktualizace** nebo pluginy, které **Fungují s tímto dronem**.

2. Vyberte plugin. Panel vypisuje, co smí dělat, od nejrizikovějšího.

3. Klikněte na **Instalovat**. Dialog vás požádá, abyste souhlasili s každým oprávněním, které plugin uvádí.

   - Komunitní pluginy vyžadují zaškrtnutí políčka rizika.
   - Plugin, který umí ovládat dron, si vyžádá vlastní zaškrtnutí. Viz [Ovládá dron](https://docs.uavmatrix.com/cs/mavcraft/plugins/#flies-the-drone).
   - Plugin s plným přístupem vás při každé instalaci a každé aktualizaci požádá o zaškrtnutí **Rozumím, že tento program může dělat cokoli, co může můj uživatelský účet**.

4. Použijte, co přidává, z jeho stránky. Viz [Co přidává](https://docs.uavmatrix.com/cs/mavcraft/plugins/#what-it-adds).

Nainstalované pluginy spravujete v **Aplikace › Pluginy**. Tam můžete plugin zapnout nebo vypnout, vrátit aktualizaci zpět, odstranit ho, nebo najednou použít **Všechny pluginy vypnuté**.

Nic se samo nenainstaluje ani neaktualizuje. Aktualizace, která přidá oprávnění, se vás zeptá znovu. Aktualizace čekají, dokud nejsou všechny drony odarmované.

## Co přidává

Stránka pluginu má seznam **Co přidává**. Každá položka má tlačítko, které ji použije, takže nemusíte aplikaci nic hledat. Tlačítka fungují, dokud je plugin zapnutý.

| Položka | Tlačítko | Co se stane |
| --- | --- | --- |
| Gadget | **Přidat do Letu** nebo **Zobrazit** | Přidá gadget do zobrazení Let, nebo ukáže ten, který tam už je. |
| Barevný motiv | **Použít** | Přepne aplikaci na motiv. Vybrat ho můžete také v **Aplikace › Vzhled › Motiv pluginu**. |
| Rozložení HUD | **Použít v HUD** | Nahradí vaše rozložení HUD pro daný typ vozidla. **Obnovit** v editoru rozložení HUD vrátí výchozí. |
| Vrstva mapy | **Zobrazit** nebo **Skrýt** | Zobrazí vrstvu na každé mapě. Vrstvy pluginu najdete také v **Mapa › Vrstvy pluginu**. |
| Předletový kontrolní seznam | **Přidat do předletové kontroly** | Přidá položky do vaší předletové kontroly. Stanou se vašimi, takže zůstanou, i když plugin odstraníte. |
| Skript Lua | **Nainstalovat do dronu** | Zkopíruje skript do řídicí jednotky (jen ArduPilot). Jen když jsou všechny drony odarmované, a po potvrzení. |
| Příkaz | **Spustit** | Spustí příkaz Ctrl+K. Viz [Příkazy](https://docs.uavmatrix.com/cs/mavcraft/plugins/#commands). |
| Nahrazuje zobrazení | **Použít místo Letu** (nebo jiného zobrazení) | Viz [Zobrazení, které ukazuje plugin](https://docs.uavmatrix.com/cs/mavcraft/plugins/#views-shown-by-a-plugin). |
| Hodnota | (žádné) | Hodnota z ovladače zařízení. Viz [Ovladače zařízení](https://docs.uavmatrix.com/cs/mavcraft/plugins/#device-drivers). |

### Motivy

Motiv pluginu mění barvy a může změnit i písma, velikosti a tvary v celé aplikaci. Platí jen dokud je jeho plugin zapnutý. V bezpečném startu, když je plugin vypnutý, a po **Všechny pluginy vypnuté** se aplikace vrátí ke svému prostému vzhledu.

Zatímco je motiv pluginu zapnutý, [bezpečnostní pruh](https://docs.uavmatrix.com/cs/mavcraft/plugins/#the-safety-strip) se zobrazuje na spodku okna.

### Příkazy

Plugin může přidat příkazy na tři místa:

- **Ctrl+K**, paleta příkazů;
- **nabídka pravého kliknutí na každé mapě** s místem, na které jste klikli;
- **nabídka vozidla** s daným vozidlem.

Každý příkaz se zobrazuje s názvem pluginu. Příkaz nemůže dělat nic, co plugin už nemůže dělat: každé volání se kontroluje podle jeho oprávnění. Pokud příkaz potřebuje gadget pluginu a žádný není zobrazen, MavCraft vám řekne, abyste nejdřív zobrazili gadget.

Některé pluginy běží, když jsou zapnuté, na stránce bez okna, takže jejich příkazy fungují bez gadgetu. To je oprávnění **Běh na pozadí**.

### Návrhy

Plugin může navrhnout změny parametrů nebo misi. Nikdy je nezapisuje. Dostanete kartu, která říká, co plugin navrhuje:

1. Stiskněte **Zkontrolovat**. Změny se vloží do **Parametry**, nebo mise do **Plán**, jako nezapsané úpravy označené názvem pluginu.
2. Podívejte se na ně. Změňte je nebo je zahoďte, jak chcete.
3. Pouze vaše **Zapsat** něco odešle do dronu.

Stisknutím **Zavřít** návrh zahodíte.

### Zobrazení, které ukazuje plugin

Plugin s oprávněním **Nahrazovat vestavěná zobrazení** může ukázat svou vlastní stránku místo Letu, Plánu, Nastavení, Parametrů nebo Nástrojů. Nic se nemění, dokud nestisknete **Použít místo Letu** (nebo zobrazení, které plugin uvádí) na stránce pluginu.

Zobrazení pak nahoře ukazuje lištu: **Zobrazuje** plugin a **Použít vestavěné zobrazení**. Jedním kliknutím se vrátíte zpět a MavCraft si vaši volbu pro dané zobrazení zapamatuje. [Bezpečnostní pruh](https://docs.uavmatrix.com/cs/mavcraft/plugins/#the-safety-strip) zůstává dole. V bezpečném startu ani při vypnutém pluginu se nic nenahrazuje.

### Ovladače zařízení

Ovladač čte zařízení na sériovém portu tohoto počítače, na UDP socketu nebo na TCP spojení. Na stránce pluginu, pod **Port zařízení**:

1. Vyberte port (a rychlost pro sériový port), nebo napište adresu zařízení.
2. Stiskněte **Spustit**.

Stránka ukazuje, zda běží, kolik hodnot za sekundu čte, její hodnoty a poslední chybu. Číselné hodnoty se také zobrazují v **Stav** pod **Hodnoty pluginů**, ve výběru hodnot gadgetů (Rychlé hodnoty, ciferníky, ukazatele) a v pravidlech varování, pojmenované jako „Vzdálenost (Line sensor)“.

Ovladač nemůže zabrat sériový port, který používá spojení s dronem. Když selže, zkusí to ještě třikrát a pak zůstane zastavený, dokud nestisknete **Spustit**. Ovladače běží jen na desktopových počítačích.

## Štítky

Každý plugin nese jeden z těchto štítků.

| Štítek | Význam |
| --- | --- |
| **Oficiální** | Vytvořil UAVmatrix. |
| **Komunitní** | Vytvořil někdo jiný a do registru je zapsán přes pull request. UAVmatrix ho plně netestoval. Instalátor vás požádá o zaškrtnutí políčka rizika. Nejdřív ho vyzkoušejte v simulátoru. |
| **Ověřený** | Komunitní plugin, jehož aktuální verzi přečetl správce. Není to slib, že je bezpečné s ním létat. |
| **Neověřený** | Načtený ze složky ve vašem počítači, ne z registru. Viz [Neověřené pluginy](https://docs.uavmatrix.com/cs/mavcraft/plugins/#unverified-plugins). |

Dva červené štítky vás varují, co plugin umí:

- **Ovládá dron**: může posílat letové příkazy. Viz [Ovládá dron](https://docs.uavmatrix.com/cs/mavcraft/plugins/#flies-the-drone).
- **Plný přístup k tomuto počítači**: spouští vlastní program. Viz [Plný přístup](https://docs.uavmatrix.com/cs/mavcraft/plugins/#full-access-to-this-computer).

## Oprávnění

Instalační dialog vypisuje každé oprávnění dřív, než souhlasíte. Aktualizace, která přidá nové, se zeptá znovu.

| Oprávnění | V dialogu | Co pluginu umožní | Riziko |
| --- | --- | --- | --- |
| `telemetry.read` | Číst telemetrii | Číst polohu, výšku, rychlost, baterii a režim vašich dronů a hodnoty běžících ovladačů zařízení. | Nízké |
| `gadget` | Přidávat gadgety | Přidávat gadgety do zobrazení Let a ukládat jejich nastavení s vaším rozložením. | Nízké |
| `notify` | Zobrazovat zprávy | Zobrazovat krátká vyskakovací okna s jeho názvem, nejvýše 6 za minutu. | Nízké |
| `storage` | Uchovávat vlastní nastavení | Uchovávat malé úložiště na tomto počítači, až 256 KB. | Nízké |
| `net` | Připojit se k internetu | Stahovat https adresy, jen z hostitelů, které uvádí. Balíček je používá pro dlaždice mapy. | Střední |
| `service` | Běžet na pozadí | Spouštět stránku bez okna, dokud je plugin zapnutý. | Střední |
| `params.propose` | Navrhovat změny parametrů | Číst parametry dronu a navrhovat nové hodnoty. Nic se nezapíše, dokud nestisknete Zapsat. | Střední |
| `mission.propose` | Navrhovat mise | Číst plán a navrhovat misi. Nic se neodešle, dokud nestisknete Zapsat. | Střední |
| `ui.replace` | Nahrazovat vestavěná zobrazení | Zobrazovat vlastní stránku místo vestavěného zobrazení, jen poté, co to zapnete. | Střední |
| `local.server` | Naslouchat na tomto počítači | Naslouchat na 127.0.0.1, jen pro programy na tomto počítači. Agent MCP ho používá. | Střední |
| `device.port` | Používat port zařízení | Číst a zapisovat na jeden port, který na stránce vyberete. Žádné drony, soubory ani internet. Jen ovladače. | Vysoké |
| `vehicle.scripts` | Dávat skripty Lua na dron | Nabízet skripty Lua, které můžete nainstalovat do řídicí jednotky, jen když stisknete Instalovat a všechny drony jsou odarmované. | Vysoké |
| `flight.command` | Ovládá dron | Posílat letové příkazy přes bránu příkazů, jen na drony, které povolíte. Zobrazuje se s červeným štítkem **Ovládá dron**. | Vysoké |
| `system.full` | Plný přístup k tomuto počítači | Spouštět vlastní program s právy vašeho uživatelského účtu. MavCraft nemůže omezit, co dělá. | Plné (nad vysokým) |

Neexistuje oprávnění pro surové zprávy MAVLink, armování mimo bránu příkazů, zápis parametrů bez vás, spojení ani soubory. Port ovladače je ten, který vyberete vy, nikdy spojení s dronem.

## Ovládá dron

Plugin s oprávněním `flight.command` nese na svém výpisu, v instalačním dialogu i v seznamu pluginů červený štítek **Ovládá dron**. Jeho instalační dialog navíc vyžaduje jedno zaškrtnutí.

- **Jen přes bránu příkazů.** Plugin posílá typované požadavky, například vzlet, přejít na, kroužení, návrat nebo přistání. MavCraft každý z nich kontroluje podle typu dronu, jeho stavu a vašich limitů a jeho supervizor sleduje úlohu. Plugin nikdy neposílá příkazy přímo do dronu.
- **Nic nelétá, dokud to nepovolíte.** Instalace nic neuděluje. Na stránce pluginu, pod **Přístup k letu**, zvolte pro každý dron: **Ne (jen vidět)**, **Ptát se u každé úlohy** (každá úloha čeká, až ji schválíte v horní liště), nebo **Bez ptaní**. Zvolte **Tato relace** nebo **Vždy**.
- **Kdykoli ho zastavte.** **Odebrat** (pro každý dron, nebo **Odebrat vše**) zastaví úlohy pluginu okamžitě; drony drží pozici. **Zastavit** v horní liště nebo v bezpečnostním pruhu dělá totéž. Vypnutí pluginu, odstranění, aktualizace a **Všechny pluginy vypnuté** zastaví také jeho úlohy.
- **Vždy máte přednost.** Když změníte režim, pohnete páčkami nebo stisknete Return, úloha okamžitě uvolní daný dron.
- **Jen simulátory.** V této verzi je každý skutečný dron odmítnut, ať povolíte cokoli. Neověřený plugin smí ovládat jen simulátory.

Limity, které musí plugin dodržet, jako nejvyšší výška a největší vzdálenost, jsou ty v **Aplikace › Pluginy › Limity pro létající pluginy**. Platí pro každý létající plugin, včetně Agent MCP. Každý požadavek, odmítnutí a příkaz se zapisuje do `plugin-flight-audit.jsonl` ve složce logů.

Agent MCP najdete v [Řízení agentem (MCP)](https://docs.uavmatrix.com/cs/mavcraft/plugins/agent-control/).

## Plný přístup k tomuto počítači

Plugin s plným přístupem spouští vlastní program na vašem počítači s právy vašeho uživatelského účtu. Může číst, měnit a odesílat vaše soubory, používat síť a zařízení a dělat cokoli, co můžete vy. MavCraft ho nemůže uzavřít do sandboxu. Proto:

- nese největší červený štítek **Plný přístup k tomuto počítači** na své kartě, na své stránce i v **Aplikace › Pluginy**;
- instalační dialog vás při každé instalaci a každé aktualizaci požádá o zaškrtnutí **Rozumím, že tento program může dělat cokoli, co může můj uživatelský účet**;
- v registru musí být **open source**, jeho program je **sestavený registrem ze zdrojového kódu** a **každá verze je zkontrolována** správcem. MavCraft odmítne nainstalovat verzi, kterou správce nezkontroloval;
- MavCraft před každým spuštěním ověří, že program je ten, který registr podepsal. Pokud byl změněn, nespustí se.

Jeho letové příkazy stále jdou jen přes bránu příkazů, a to jen na drony, které povolíte.

Na stránce pluginu, pod **Program**, vidíte, zda běží, jak často se po pádu restartoval, a jeho log. **Zastavit** ho drží zastavený, dokud nestisknete **Spustit**. Pokud spadne třikrát za sebou, zůstane zastavený, dokud nestisknete **Spustit**.

Nikdy neběží v bezpečném startu. **Všechny pluginy vypnuté**, vypnutí, odstranění, aktualizace nebo vrácení zpět, zablokování z registru a zavření MavCraftu ho zastaví i všechno, co spustil. Pluginy s plným přístupem běží jen na desktopových počítačích.

Instalujte ho jen tehdy, když důvěřujete jeho autorovi a potřebujete to, co dělá.

## Bezpečnostní pruh

Zatímco je zapnutý motiv pluginu, zobrazuje se zobrazení, které plugin nahrazuje, nebo plugin zrovna létá, MavCraft drží na spodku okna tenký pruh. Žádný plugin ho nemůže překrýt ani přestylovat. Zobrazuje:

- kolik dronů je armovaných;
- nejnovější kritický alarm nebo failsafe;
- který plugin létá, s **Zastavit**;
- **Použít vestavěné zobrazení**, když plugin ukazuje zobrazení;
- **Všechny pluginy vypnuté**, což vás v samotném pruhu požádá o potvrzení.

## Podepisování a kontroly

Pluginy z registru se kontrolují, než se nainstalují.

- **Podepsaný seznam.** Registr zveřejňuje svůj seznam pluginů (`index.json`) s podpisem Ed25519. MavCraft obsahuje veřejné klíče registru. Seznam, který žádný z těchto klíčů neověří, se odmítne, včetně uložené kopie.
- **Kontrola balíčku.** Stažený balíček musí odpovídat velikosti a hashi SHA-256, které uvádí podepsaný seznam. Pokud ne, MavCraft ho nerozbalí.
- **Kontrola souborů.** Podepsaný seznam také obsahuje SHA-256 každého souboru v balíčku. Po rozbalení nesmí nic chybět, být změněno ani být navíc. Plugin s plným přístupem nelze nainstalovat bez tohoto seznamu.
- **Kontrola manifestu.** `plugin.toml` balíčku musí přesně odpovídat podepsanému záznamu, včetně jeho oprávnění, hostitelů, ke kterým smí přistupovat, a jeho gadgetů.
- **Bezpečné rozbalení.** Soubory se rozbalí do nové složky. Cesty, které by vedly mimo tuto složku, a odkazy se odmítnou.
- **Seznam blokovaných.** Registr může plugin zablokovat. MavCraft ho pak vypne: plugin, který umí ovládat dron, se zastaví okamžitě, ostatní při dalším odarmování. Zablokovaný plugin nelze znovu zapnout.

Pluginy načtené ze složky registr nepodepisuje, takže jsou vždy **Neověřené**.

## Neověřené pluginy

Plugin načtený ze složky ve vašem počítači běží jen se simulátorem, s ukázkou nebo s přehráním logu. Aby běžel se skutečnými drony, zapněte v **Aplikace › Pluginy** přepínač **Neověřené pluginy na skutečných dronech**. Až ho nebudete potřebovat, vypněte ho zase.

Tímto přepínačem se nikdy nemění dvě věci:

- Neověřený plugin smí ovládat jen simulátory.
- Program neověřeného pluginu s plným přístupem se spustí jen tehdy, když v **Aplikace › Pluginy** zapnete **Spouštět neověřené pluginy s plným přístupem**, a nikdy, když je připojen skutečný dron. Tento přepínač je určen pro vývojáře pluginů.

## Sandbox

Kód pluginu neběží v hlavním okně MavCraftu.

- Stránka UI pluginu se zobrazuje v sandboxovém rámci. Nemá cookies, lokální úložiště, přístup k vnitřním částem aplikace ani k oknu MavCraftu.
- Smí načítat jen své vlastní soubory. Nemůže sám otevírat síťová spojení ani rámce.
- Každé volání MavCraftu prochází zprostředkovatelem, který ho ověří podle oprávnění, se kterými jste souhlasili. Vypnutý plugin nedostane nic.
- Síťový přístup jde jen přes MavCraft, jen na hostitele, které plugin uvádí, a jen přes https.
- Ovladač zařízení běží v interpretu uvnitř MavCraftu s omezením procesoru a paměti. Dostane jen svůj port.

## Bezpečný start

Chcete-li spustit MavCraft se všemi pluginy vypnutými, spusťte ho s volbou `--no-plugins`. Můžete také stisknout **Aplikace › Pluginy › Všechny pluginy vypnuté** při běžícím MavCraftu. Nic neběží, dokud pluginy znovu nezapnete: žádné gadgety, motivy, nahrazená zobrazení, ovladače, programy ani letové úlohy. Stránka Pluginy zobrazí upozornění, když byl MavCraft spuštěn v bezpečném režimu.

## Dobré zvyky

- Instalujte jen to, co potřebujete, a než souhlasíte, přečtěte si oprávnění.
- Když je na výběr, dávejte přednost balíčku nebo ověřenému pluginu.
- Komunitní nebo neověřený plugin nejdřív vyzkoušejte v simulátoru nebo v ukázce.
- Přepínače **Neověřené pluginy na skutečných dronech** a **Spouštět neověřené pluginy s plným přístupem** nechte vypnuté, pokud nemáte důvod je zapnout.
- Škodlivý plugin nahlaste v [registru pluginů](https://github.com/uavmatrix/mavcraft-plugins/issues/new?template=report_plugin.yml).

## Příkladové pluginy

[Registr pluginů](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples) obsahuje příklad každého druhu. Načtěte ho přes **Pluginy › Načíst ze složky…**, abyste viděli, co dělá.

| Příklad | Ukazuje |
| --- | --- |
| Rain watch | Gadget s předpovědí deště a varováním. Viz [Rain watch](https://docs.uavmatrix.com/cs/mavcraft/plugins/rain-watch/). |
| Field pack | Motiv, rozložení HUD, vrstvy mapy, kontrolní seznam a skript Lua. |
| Quick commands | Příkazy v Ctrl+K a v nabídkách mapy a vozidla, s návrhy parametrů a misí. |
| Simple cockpit | Kokpit s velkými čísly, který můžete použít místo zobrazení Let. |
| Orbit here | Létající plugin: nechá simulátor kroužit kolem místa, kde je. |
| Line sensor | Ovladač zařízení pro sériový senzor vzdálenosti. |
| Hello (full access) | Program s plným přístupem, který zobrazí vyskakovací okno, když dron vystoupá nad 10 m. |

## Stránky v této sekci

- [Řízení agentem (MCP)](https://docs.uavmatrix.com/cs/mavcraft/plugins/agent-control/): plugin Agent MCP, který umožňuje AI agentům ovládat simulátory.
- [Rain watch](https://docs.uavmatrix.com/cs/mavcraft/plugins/rain-watch/): oficiální příkladový plugin.
- [Tvorba pluginu](https://docs.uavmatrix.com/cs/mavcraft/plugins/developers/): jak napsat plugin každého druhu, otestovat ho a zapsat do registru.

Source: https://docs.uavmatrix.com/cs/mavcraft/plugins/
