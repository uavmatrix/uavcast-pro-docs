# Seznam změn

> Co se změnilo v jednotlivých vydáních UAVcast-Pro v6, od přepsání v Rustu ve verzi 6.0.0 po nahrávání, vyhodnocení letu, zvuk, RTK přes NTRIP a Fleet Manager.

Všechna vydání UAVcast-Pro v6, od nejnovějšího. Aktualizujte přes **Aplikace → Aktualizovat aplikaci**, nebo spusťte instalátor znovu.

## v6.6.7 (30. prosince 2026)

**Novinky**

- **Síťové kamery (IP)**: IP kamera nebo gimbal, který posílá RTSP, ať už na Ethernet portu dronu nebo přes switch, lze nyní přidat jako kteroukoli jinou kameru. V **Kamera → Nastavení kamery** nabízí obě kamerové pozice **Síťová kamera (RTSP)…**. Dialog doplní adresu pro SIYI, ViewPro, Hikvision, Dahua, Axis a další kamery a **Otestovat připojení** ukáže, co kamera posílá, nebo co není v pořádku a co zkontrolovat. Síťová kamera používá váš seznam pozemních stanic, přímé spojení, živý náhled, nahrávání, dvojitý stream a přepínání mezi dvěma kamerami přepínačem na RC vysílačce a funguje vedle kamery USB nebo CSI. Video H.264 a H.265 se předává beze změny, bez kódování na dronu. Nastavení obrazu, která pak neplatí, se skryjí, a **Nové kódování v dronu** je znovu zobrazí. Dron čeká na kameru při startu a připojí se znovu sám. Stránka Kamera ukazuje stav každé síťové kamery a důvod, proč nevysílá. Heslo kamery zůstane v dronu a už se nikdy nezobrazí. Zvuk ze síťové kamery zatím nepředáváme. Viz [Síťové kamery (IP)](https://docs.uavmatrix.com/cs/uavcast-pro/camera/network-camera/).

**Vylepšení**

- **Správa flotily**: stránka je přepracovaná kolem jednoho úkolu, připojení dronu k aplikaci Fleet Manager. Kód přežije znovunačtení stránky, ukáže, že vypršel, a otevře aplikaci Fleet Manager s vyplněným kódem. **Připojeno** nyní znamená, že Fleet Manager skutečně slyší dron, a ne jen to, že je dron spárovaný. Viz [Párování s Fleet Management](https://docs.uavmatrix.com/cs/uavcast-pro/fleet-pairing/).

**Opravy**

- Po výpadku internetu mohl dron přestat hlásit do aplikace Fleet Manager, dokud nebyl restartován. Nyní se hlášení obnoví samo, jakmile je internet zpět.

## v6.6.6 (25. prosince 2026)

**Novinky**

- **36 jazyků**: UAVcast-Pro je nyní k dispozici ve 36 jazycích místo 10. Nové jsou arabština, bulharština, čeština, dánština, filipínština, finština, francouzština, hebrejština, hindština, chorvatština, indonéština, japonština, korejština, litevština, maďarština, malajština, němčina, norština, rumunština, řečtina, slovenština, srbština, švédština, thajština, ukrajinština a vietnamština. Přeložené jsou i texty, které byly v ostatních jazycích ještě anglicky, například stránka Správa flotily. Data a čísla se řídí zvoleným jazykem a arabština a hebrejština mají rozvržení zprava doleva. Některé zprávy, které posílá sám dron, například proč selhalo spojení s řídicí jednotkou, jsou stále anglicky.
- **Nová nabídka jazyků**: přihlašovací stránka, uživatelská nabídka a stránka Aplikace mají nyní stejnou nabídku s vlajkou u každého jazyka a vyhledávacím polem. Jazyk, který jste si už zvolili, zůstane zachovaný.

**Vylepšení**

- Dlouhé texty už nevytlačují tlačítka a pole mimo viditelnou oblast na stránkách kamery, řídicí jednotky, NTRIP, správy flotily, pozemních stanic a mapy letu. Na telefonu jsou nyní dostupné i nástroje mapy letu, které byly mimo obrazovku.
- Stránka Aplikace nabízí aktualizaci, jen když je novější než vaše verze. Dronu s beta verzí se už nenabízí starší stabilní verze jako aktualizace.

**Opravy**

- **Ztracený mikrofon ztlumí jen svou kameru**: v dvojitém streamu odpojení jedné kamery vypnulo zvuk oběma a přerušilo obraz druhé a zvuk se vrátil až po dalším restartu. Nyní si druhá kamera obraz i zvuk zachová a ztracený mikrofon se po opětovném připojení vrátí sám. Stránka Kamera ukazuje chybu zvuku jen u kamery, která o mikrofon přišla.
- Když se dron nemohl spojit se serverem aktualizací, stránka Aplikace tvrdila, že máte nejnovější verzi. Nyní ukazuje **Aktualizace nelze zkontrolovat** a tlačítko **Zkusit znovu**.

## v6.6.5 (22. prosince 2026)

**Novinky**

- **Zvuk AAC**: v sekci Zvuk na stránce Kamera je nové nastavení **Formát**, **Opus** (výchozí) nebo **AAC**, pro kameru 1 i kameru 2. Vyberte AAC, když streamovací server nebo přehrávač Opus nepodporuje. RTMP server pak může převzít RTSP obraz a zvuk dronu bez nového kódování. AAC se používá také v záznamech a ve zvuku posílaném na pozemní stanice a přidává o něco víc zpoždění než Opus. Živý náhled přehrává zvuk v obou formátech. Pro přehrávání AAC musí být MavCraft aktuální. Viz [Volba Opus nebo AAC](https://docs.uavmatrix.com/cs/uavcast-pro/camera/audio/#aac).

## v6.6.4 (18. prosince 2026)

**Novinky**

- **Zvuk kamery přes přímé spojení**: když je zvuk kamery zapnutý a zapnuté **Přímé spojení**, MavCraft dostane zvuk i tehdy, když je **Posílat zvuk pozemním stanicím** vypnuté. MavCraft ho přehraje, když zapnete zvuk u daného videa. Zvuk dostanou jen pozemní stanice, které jste pro video schválili.
- **Zvuk pro kameru 2**: v dvojitém streamu má sekce Zvuk nyní **Zvuk s kamerou 1** a **Zvuk s kamerou 2**. Kamera 2 může použít vlastní mikrofon, jiné záchytné zařízení, zkušební tón nebo **Stejný zvuk jako kamera 1**. Její zvuk se přehraje v náhledu kamery 2 a posílá se na každou pozemní stanici na port videa kamery 2 + 2 (výchozí 5603). Každý náhled ukazuje vlastní úroveň zvuku.
- **Převrácení a otočení pro obě kamery** v režimu přepínání (dvě kamery, jedna odesílaná najednou): stránka Kamera vypisuje nastavení obou kamer, s označením **LIVE** u té, která se odesílá, takže kameru 2 lze převrátit, aniž byste na ni museli přepnout.
- **Každá stránka ve vašem jazyce**: asi 530 textů na jazyk bylo ještě v angličtině (kamera, přehled, řídicí jednotka, pozemní stanice, VPN, stránky Aplikace a přihlášení). Nyní jsou přeloženy do všech deseti jazyků, stejně jako názvy letových režimů, popisy a potvrzovací dialogy na letové mapě. Po aktualizaci prohlížeč načte nové překlady hned.

**Vylepšení**

- **Aktualizace už nezamrzají stránku**: obrazovka aktualizace se zastavila na „Stopping UAVcast services...“ (14 %) až do konce instalace a neúspěšná instalace nechala webovou stránku i spojení s řídicí jednotkou vypnuté. Nyní vše běží dál, zatímco se aktualizace instaluje, a každá služba se na konci restartuje jednou na nové verzi, takže telemetrie a video se pozastaví jen na několik sekund. Průběh se dohoní, i když stránka něco zmeškala.
- **Bez připojené kamery**: kamera teď čeká, až se kamera objeví, místo aby se každých 10 sekund restartovala. Stránka Kamera a přehled se tak už nepřepínají mezi **LIVE** a zastaveno. Stránka Kamera ukazuje **Čeká se na kameru**, přehled ukazuje **Kamera nenalezena** a streamování se spustí samo, jakmile připojíte kameru.
- **Přehled**: žádné falešné **Spojení zastaveno** a **1 problém** během prvních sekund po otevření, když je řídicí jednotka připojena. Doba provozu se zobrazuje ve vašem jazyce a ukazuje „1 h 44 min“ místo dřívějšího „0 days 1 hours 44 minutes“. Název procesoru už neopakuje výrobce („Intel Intel(R) …“).
- **Letové režimy**: ArduPlane nyní nabízí **Manual** a **Training**, ArduSub nabízí **Manual** a decakoptéry dostaly seznam režimů.
- **Sítě**: když je **Rozhraní pro streamování** prázdné, stránka vysvětlí proč: NetworkManager na této desce neřídí žádné rozhraní, takže video a telemetrie používají výchozí trasu systému.
- **Záznamy akcí** na stránce Řídicí jednotka se už při každém otevření letové mapy nenaplňují hlášeními o souborech misí.
- Instalátor už nezastaví první krok na systémech bez příkazu `ping`.

**Opravy**

- ArduPilot při každém připojení hlásil „No ap_message for mavlink id (252)“ a zpráva se předávala všem pozemním stanicím. UAVcast-Pro už nežádá o streamy, které ArduPilot nemá.
- **RTL** na ponorce bylo vždy odmítnuto; nyní přepne do režimu Surface. **Loiter Unl** na roveru bylo vždy odmítnuto; nyní přepne do režimu Loiter.
- HDOP a VDOP se zobrazovaly 100× větší (například 121,00 místo 1,21) a karta mapy označovala HDOP v metrech.
- Výška a stoupání na zemi mohly ukazovat „-0.0“.
- U letadel byl ukazatel rychlosti vzduchu na HUD mimo střední osu a „GS“ se kreslilo přes pásku.
- Kontrola spojení s řídicí jednotkou ukazovala název portu dvakrát, například „Hardware UART (ttyS0) (ttyS0)“.
- Odkaz **podporovaná zařízení** na stránce Modem nic neudělal a pole PPP byla stísněná.

## v6.6.3 (17. prosince 2026)

**Vylepšení**

- **Dvojitý stream pokračuje, když jedna kamera vypadne**: u dvou USB kamer vytažení jedné (nebo uvolněný konektor, který se chvěje za letu) zastavilo obě a první kamera se vrátila až po ručním odpojení druhé. Nyní zastaví jen ztracenou kameru. Druhá dál streamuje všem pozemním stanicím i do svého náhledu a zvuk se nepřerušuje. Ztracená kamera se vrátí sama, když ji znovu připojíte, i když se vrátí jako jiné zařízení `/dev/video`. Kamera, která chybí nebo se nedá otevřít při startu, už nebrání spuštění té druhé.
- **Seznam kamer je aktuální**: seznam kamer na stránce Kamera se obnoví, když otevřete nabídku kamery, a každých 15 sekund, takže kamera připojená později se objeví v **Přidat kameru**.
- **Převrácení pro USB kamery**: **Vodorovné převrácení** a **Svislé převrácení** jsou nyní na stránce Kamera (a v nastavení dvojitého streamu) i pro USB kamery, ne jen pro kamery Raspberry Pi. Pokud je obraz zrcadlový a text je pozpátku, zapněte **Vodorovné převrácení**.
- **Přehlednější otočení**: tlačítka **Otočení** nyní říkají, jak je kamera namontovaná, při pohledu zezadu: **Normálně**, **Otočeno doprava**, **Vzhůru nohama** nebo **Otočeno doleva**, s malým obrázkem. Video se otočí zpět do správné polohy.

**Opravy**

- Při hardwarovém (GPU) zpracování videa se otočení ztrácelo, když bylo zapnuté i převrácení, takže 180° plus **Vodorovné převrácení** dalo jen převrácení. Nyní se použijí obě, stejně jako u softwarového zpracování.

## v6.6.2 (14. prosince 2026)

**Opravy**

- **Živý náhled na Raspberry Pi**: náhled na stránce Kamera na Raspberry Pi a dalších deskách arm64 hlásil „could not load reader.js“ a nic nepřehrál. Nyní funguje a náhled se sám znovu pokusí, když se přehrávač zpočátku nenačte, také v okně, které uložilo starou chybu.
- **Plynulé video z USB kamer se Snímková frekvence na Auto**: Auto mohlo vybrat nezpracovaný režim, který kamera běží jen na 5 fps (častý případ u 1080p přes USB 2.0), takže video trhalo a po ztrátě paketu několik sekund zamrzalo. Auto nyní používá MJPEG se stejnou velikostí, s nejlepší rychlostí až 30 fps, a posílá klíčový snímek každou sekundu, aby se obraz rychle obnovil.
- **Živá diagnostika** na stránce Kamera ukazuje skutečný datový tok a stav odesílání pro každou pozemní stanici. Dříve stanice ukazovaly asi 1 kbit/s a **Neodesílá se**, i když video šlo ven.

## v6.6.1 (13. prosince 2026)

**Novinky**

- **Podepsané aktualizace**: každá aktualizace UAVcast-Pro je nyní podepsaná společností UAVmatrix a dron před jejím odstraněním nebo rozbalením ověří podpis. Aktualizace, která neprojde kontrolou, nebo byla vytvořena pro jiný kanál, typ desky nebo verzi, se odmítne a dron dál běží na své verzi. Instalační příkaz podpis také kontroluje.

**Vylepšení**

- Když aktualizace selže, stránka Aplikace nyní řekne proč: stahování selhalo, balíček neprošel kontrolou podpisu, nebo se instalace zastavila v půli.

## v6.6.0 (11. prosince 2026)

**Novinky**

- **Přímé spojení**: létejte s MavCraft přes 4G/5G odkudkoli, bez nastavování VPN. Zapněte ho v **Pozemní stanice → Přímé spojení**, vložte **Connect ID** dronu do MavCraft a potvrďte pozemní stanici přepsáním šestimístného kódu, který zobrazí. Spojení je šifrované od konce ke konci (s výměnou klíčů odolnou vůči kvantovým počítačům) a jde přímo mezi oběma stranami. Server UAVmatrix jen obě strany propojí a přenáší provoz, pokud je přímá cesta blokovaná. Zapnutí vyžaduje účet správce a na dronu bez něj zůstane spojení vypnuté.
- **Pozemní stanice přepracované**: cíle IP v jedné tabulce s přepínačem zapnutí u každého řádku a postranní panel pro přidání nebo úpravu s předvolbami pro Mission Planner, QGroundControl a MavCraft. **Který potřebuji?** otevře animovaný diagram, který vysvětluje cíle IP a přímé spojení.
- **Přehled přepracovaný** jako živá cesta spojení: řídicí jednotka a kamera, toto zařízení, každá síť (mobilní, Ethernet, Wi-Fi, VPN), pak pozemní stanice a RTK, se stavem každé a tím, co mezi nimi protéká. Pod tím je provoz sítě podle rozhraní, paměť a úložiště.
- **Rozhraní pro streamování** na stránce Sítě: vyberte pořadí Ethernetu, Wi-Fi a mobilní sítě, vypněte rozhraní a použijte **Automatický přechod**, aby se přeskočilo rozhraní bez internetu. Bez uloženého pořadí jsou nyní Ethernet a modem před Wi-Fi, takže stream už nezůstává na domácí Wi-Fi, když je připojený modem.
- **VPN** má vlastní stránku v **Sítě → VPN**, s nastavením 1-2-3 pro ZeroTier nebo Tailscale a adresou VPN dronu s tlačítkem kopírování.
- Stránka **Kamera** přepracovaná: všechna nastavení v jednom seznamu, s živým náhledem, stavem streamu a místem, kam video jde, připnutými vpravo.
- **Hardwarové kódování videa**: kamera kóduje H.264 na GPU nebo video enkodéru desky, pokud ho má (Intel/AMD VA-API, NVIDIA, Jetson, Rockchip, USB kamery Raspberry Pi 4 a další enkodéry V4L2), což spotřebuje mnohem méně procesoru. UAVcast-Pro kontroluje, že enkodér stíhá snímkovou frekvenci, a jinak se vrátí na softwarové kódování. Vyberte ho novým nastavením **Enkodér**; stránka Kamera ukazuje, který se používá a proč.
- **Živá diagnostika** na stránce Kamera: zatížení procesoru kamerou, snímková frekvence a datový tok oproti nastavení, co kamera posílá, zahozené snímky kamery, použitý enkodér a stav odesílání každé pozemní stanice.
- **Přehrávač živého náhledu** s menším zpožděním: ukazuje aktuální zpoždění a sám dohání, když zaostane.
- **Název desky**: pojmenujte každý dron v **Aplikace → Název desky**. Název se zobrazí v horní liště a na záložce prohlížeče a posílá se do Fleet Manager a MavCraft.
- Stránka **Aplikace** přepracovaná, s jasnými zprávami o licenci: každý problém (neznámý klíč, všechny drony obsazené, vypršelá licence, bez internetu) říká, co se stalo, a ukazuje tlačítko, které to opraví. **Změnit klíč** začne od celého aktuálního klíče (jen správci).
- Nová **přihlašovací stránka**: Tab přejde z uživatelského jména rovnou na heslo, **Alt+F8** ukáže nebo skryje heslo a čerstvá instalace žádá o vytvoření účtu správce.
- **Letová mapa**: každé vozidlo má ikonu svého rámu (quad, hexa, octo, heli, letadlo, VTOL, rover, loď, ponorka a další). Vozidlo, které ztratí spojení, je zešedlé na poslední pozici a označeno **Bez spojení**.

**Vylepšení**

- **Kamera se spustí sama** po restartu nebo aktualizaci. **Zastavit** si pamatuje, dokud nestisknete **Start**, a změny nastavení kamery se použijí bez ručního restartu.
- Jedna pomalá pozemní stanice už nemůže zdržet video pro ostatní ani pro živý náhled.
- **USB kamery**: režimy, které kamera nabízí jen jako MJPEG, nyní fungují, a lze vybrat 5, 10 a 15 fps.
- **Řídicí jednotky na USB-sériových kabelech** (FTDI, CP210x, CH340, PL2303) fungují spolehlivěji: instalátor zabrání správci modemů a ovladačům braille v jejich obsazení a nastaví nižší latenci FTDI. Na počítačích x86 **Sériový automaticky** nejdřív zkouší USB-sériové kabely a prázdné sériové porty se už nenabízejí.
- UAVcast-Pro nyní běží na dronu **celý v Rustu** (bez Node.js, Redis a Pythonu) a stažení je o asi 25 MB menší.
- Nový vzhled instalátoru v terminálu: seznam kroků s průběhem, souhrn s webovou adresou na konci a jasná chybová karta, když něco selže.
- Návrat na starší verzi, z stránky Aplikace nebo instalátorem, opět funguje.
- Tlačítka **Kopírovat** fungují, když je UAVcast-Pro otevřené přes prostý `http://`. Pokud prohlížeč kopírování stále blokuje, text se pro vás označí.
- Nastavení **Jazyk** už není na čerstvé instalaci prázdné, když jazyk prohlížeče není mezi deseti podporovanými.
- Soubor diagnostiky v stahování logů obsahuje více podrobností o systému, USB, video zařízeních a SSH pro podporu.
- Přepracované stránky nesou značku **Nové** v bočním panelu, dokud je neotevřete.
- Průvodce prohlídkou je odstraněn.

## v6.5.3 (4. prosince 2026)

**Novinky**

- **Přepínač RTSP stream** na stránce Kamera, s volitelným uživatelským jménem a heslem. Ostatní zařízení mohou stahovat video přes RTSP (port 8554) jen při zapnutém přepínači, a když je nastaveno uživatelské jméno, musí se přihlásit. Živý náhled v prohlížeči to neovlivní. **RTSP je po aktualizaci vypnuté**: pokud nahrávací počítač, přehrávač videa nebo pozemní stanice stahuje video přes RTSP, zapněte **RTSP stream**.
- **Alarm failsafe ve Fleet Manager**: když řídicí jednotka spustí failsafe, dron to nahlásí a Fleet Manager ukáže **Failsafe aktivní** s důvodem, například *Failsafe rádia*. Alarm se vymaže, když řídicí jednotka failsafe zruší.
- **Rychlost vzduchu pro letadla a VTOL**: kokpitový pohled a přehrávač vyhodnocení letu ukazují nejdřív rychlost vzduchu, pod ní rychlost nad zemí. Rychlost nad zemí je označena jako nespolehlivá bez 3D fixu GPS.

**Vylepšení**

- Zařízení **Jen ke čtení** už nemohou na vozidle nic změnit: zápisy parametrů, nahrávání misí, příkazy a RC override z nich jsou blokovány. Dříve Jen ke čtení neblokovalo zápisy parametrů.
- Instalátor nyní funguje na **libovolné desce arm64** (Jetson, Orange Pi, Banana Pi a další), ne jen na Raspberry Pi. Balíčky kamery Raspberry Pi a nastavení sériového portu se používají jen na Pi.
- Vlastní **Port serveru** nastavený na stránce Aplikace se při aktualizaci zachová (dřívější verze ho vracely na 80). Přijímají se jen celá čísla portů od 80 do 65535.
- **Odinstalace** opět funguje. Žádá o potvrzení a ponechá vaše záznamy letů, pokud nepřidáte `--delete-recordings`.
- **RTK**: velké korekční zprávy (například MSM7 s mnoha satelity) se nyní předávají GPS místo zahazování.
- Když vaše přihlášení vypršelo, UAVcast-Pro nyní napíše **byli jste odhlášeni** a otevře přihlašovací stránku, pak vás vrátí na stránku, kde jste byli. Dříve se zobrazovaly nesouvisející chyby, například *Insufficient permissions*.
- Port videa kamery 2 nastavený ručně se zachová, když Fleet Manager aktualizuje cíle pozemních stanic.
- Opraveny odkazy na dokumentaci.

## v6.5.2 (21. listopadu 2026)

- Opraveno: zapnutí kamery mohlo zobrazit **„Insufficient permissions“**.
- Opraveno: kamera se zastavila, když se vypnul **živý náhled** při zapnutém nahrávání. Video k pozemní stanici nyní běží dál a náhled i nahrávání se samy vrátí, až bude video server znovu dostupný.
- Opraveno: služba kamery se mohla po automatickém restartu videa zaseknout, dokud se služba ručně nerestartovala.

## v6.5.1 (16. listopadu 2026)

**Novinky**

- **Nahrávání kamery**: nahrávejte kameru 1 a kameru 2 jedním kliknutím z letové mapy, nebo automaticky při armování dronu. Nahrávání používá už zakódovaný stream, takže nestojí žádný další procesor a nikdy nepřeruší živé video k pozemní stanici.
- **Správa úložiště**: nahrávejte na interní disk, USB disk nebo SSD, držte rezervu volného místa a nejstarší nahrávky odstraňte automaticky dřív, než se disk zaplní (nebo místo toho nahrávání zastavte).
- Stránka **Kamera → Nahrávky**: každý let s videem a telemetrií, náhledy, značka **LIVE** během nahrávání, stahování MP4 a mazání (jen video, nebo video a telemetrie).
- **Přehrávač vyhodnocení letu**: video letu spolu se stopou na mapě, kokpitovým pohledem a daty letu na jedné časové ose, se značkami armování a odarmování a režimů letu, rychlostmi 0,5×–4× a rozloženími pro dvě kamery.
- Nastavení **Nahrávat telemetrii**: při armování (výchozí), vždy, když je připojeno, nebo vypnuto.
- Tlačítko **ARM / DISARM** na letové mapě, vždy s potvrzením. Rozhodují stále vlastní bezpečnostní kontroly řídicí jednotky.
- Seznam **Zprávy** na letové mapě: každá zpráva řídicí jednotky, s aktuálními problémy před armováním zobrazenými zvlášť. Zprávy, které přicházejí v dávkách, se už neztrácejí.
- **Automatické APN**: nechte APN prázdné a UAVcast-Pro najde správné pro vaši SIM a zapamatuje si ho.

**Vylepšení**

- **Vymazat misi** nyní smaže misi z řídicí jednotky a počká na její potvrzení. Dříve ji jen skryl na mapě.
- Výška **AGL** nyní ukazuje výšku nad místem vzletu (dříve ukazovala výšku nad hladinou moře).
- Kokpitový pohled přepracovaný tak, aby se žádný text nepřekrýval při žádné velikosti panelu. Boční panel má viditelnou rukojeť pro změnu velikosti.
- Okno kamery přepracované: zachovává vlastní tvar kamery (bez černých pruhů), s ovládacími prvky, které se objeví při najetí myší.
- **Nižší latence videa na Raspberry Pi 5**: asi poloviční spotřeba procesoru, žádné ukládání snímků do vyrovnávací paměti a plná snímková frekvence u kamer CSI.
- Živý náhled se sám obnoví, když se video server restartuje.
- **Uživatelé jen pro čtení** mohou sledovat vše, ale už nemohou ovládat dron ani nahrávky.
- Automatické připojení modemu opraveno na Ubuntu a dalších systémech s netplan. Připojený modem se nyní ve výchozím stavu připojí sám.
- Spolehlivější připojení modemu, včetně modemů, které se připojily, aniž dostaly internetovou adresu.
- Stránka modemu zobrazuje své informace hned po otevření.
- Nainstalovaná verze je zobrazena v bočním panelu.

## v6.5.0 (9. listopadu 2026)

- Nový **zvuk kamery**: zvuk z USB mikrofonu nebo vestavěného mikrofonu USB kamery, kódovaný jako Opus. Vestavěný mikrofon kamery se vybere automaticky, pokud ho má.
- Zvuk je přenášen v **živém náhledu** (ztlumení přehrávače vypnete, abyste ho slyšeli) a může být posílán na každou pozemní stanici jako samostatný stream RTP/Opus na **Port videa + 2** pro přijímače GStreamer nebo VLC.
- Nový **indikátor zvuku** na stránce Kamera: měřič úrovně živě, aktivní zařízení a srozumitelný důvod, když zvuk nemohl začít. Selhávající mikrofon nikdy nepřeruší video.
- Výběr kamery, která nedokáže dodat nastavené rozlišení, už nezastaví video. Stream se vrátí k největší podporované velikosti a log říká, které rozlišení zvolit.
- Závažná chyba videa nyní automaticky restartuje pipeline.
- **Rychlejší obnova NTRIP/RTK**: po krátkém výpadku internetu se korekce obnoví během několika sekund místo až asi 18 minut. Tichý spoj s casterem se zjistí do 15 s a znovu připojí.
- **Přepínač telemetrie nyní plně řídí přístup**: telemetrický router už nepřijímá TCP spojení na portu 5760, takže pozemní stanice s vypnutou telemetrií nedostane žádná data. Pokud jste se připojovali přes TCP 5760, přidejte svůj počítač jako pozemní stanici a připojte se přes UDP.
- Vypnutí **Zapnout koncový bod** u pozemní stanice nyní zastaví i její video a zvuk, ne jen telemetrii.
- Světlé a tmavé vrstvy letové mapy už nezobrazují „API key required“.
- Názvy výšek přejmenovány na letecké pojmy: **REL → AGL** a **MSL → AMSL**.
- Opravena akce služeb (přepínač živého náhledu, start a stop kamery), které selhávaly ve vývojových instalacích.

## v6.4.3 (2. října 2026)

- **Spojení s řídicí jednotkou přestavěno pro spolehlivost**: spojení se po restartu řídicí jednotky, výpadku USB nebo pozdním zapnutí napájení samo znovu připojí.
- Nový **automatický port a přenosová rychlost** (výchozí, i po aktualizaci): UAVcast-Pro najde řídicí jednotku, zapamatuje si, co fungovalo, a sleduje ji, když se změní název zařízení.
- Nové tlačítko **Automaticky zjistit** a živá **Kontrola spojení** na stránce Řídicí jednotka. Krok za krokem ukazuje, zda je zařízení nalezeno, zda přicházejí data a zda telemetrie dorazí ke každé pozemní stanici, s srozumitelnou opravou pro první nalezený problém.
- Telemetrie a video **se spouštějí při zapnutí bez čekání na internet** a začnou streamovat, jakmile je spojení nahoře, ať modem startuje jakkoli dlouho.
- Přepracovaná **karta stavu přehledu** se souhrnem zdraví, typem GPS fixu, baterií, signálem mobilní sítě, provozem pozemních stanic a varováním napájení (podpětí).
- **Stahování logů** nyní obsahuje snímek `diagnostics.txt` (nastavení, sériové porty, události napájení a USB).
- Výběr typu řídicí jednotky odstraněn (jen ArduPilot). Nastavení spojení se použijí okamžitě, bez restartu.

## v6.4.2 (26. července 2026)

- Spolehlivější instalace na méně výkonných deskách (Pi Zero 2 W), s realistickým odhadem času.
- Úplné, trvalé logování ve všech službách, zabalené do stahovatelného archivu logů, a jasnější logování spojení s řídicí jednotkou.
- Opraveno: chybějící nebo neplatná cílová IP adresa mohla rozbít spojení s řídicí jednotkou. Takové adresy se nyní odmítnou v rozhraní a telemetrický router je přeskočí.

## v6.4.1 (9. července 2026)

- Nový **dvojitý stream kamer**: streamujte dvě kamery současně, každou s vlastním rozlišením, FPS a datovým tokem.
- Nový **indikátor zatížení procesoru** na stránce Kamera, který varuje, když se softwarové kódování H.264 blíží limitu.
- **Letová mapa** ukazuje okno videa pro každý aktivní stream, které lze skrýt jako záložky dole na mapě.
- Instalátor řeší přejmenované balíčky kamer (`rpicam-apps` → `rpicam-apps-core`) a pluginy GStreamer, takže opravuje instalace na novějším Raspberry Pi OS a Debianu.
- Streamování CSI se vrací ke GStreamer pipeline x264, když rpicam-apps nemá podporu H.264 (Raspberry Pi OS Lite / Debian trixie na Pi 5).
- Více kamer a dvojitý stream se spolehlivě spouštějí na každém podporovaném OS, s automatickým zotavením, když se stream zasekne.
- Nepodporovaná rozlišení už nebrání spuštění kamery (včetně **Použít rozlišení kamery 1**). Zachytávání se vrátí a výstup se změní měřítko.

## v6.4.0 (20. května 2026)

- Nová stránka **Datové toky**: vlastní přehledy telemetrie s grafy, měřidly, sparkliny a číselnými dlaždicemi navázanými na libovolnou hodnotu MAVLink nebo signál `NAMED_VALUE_FLOAT`. Více desek, rozložení s přetahováním a změnou velikosti, historie se zachová i po znovunačtení stránky.
- Nové **telemetrické injektory** (Řídicí jednotka → Injektory): přivádějí data externích senzorů do streamu MAVLink přes HTTP, UDP nebo sériově jako `NAMED_VALUE_FLOAT` / `NAMED_VALUE_INT`. Posluchači se spouštějí při startu bez toho, aby bylo webové rozhraní otevřené.
- Nová záložka **NTRIP / RTK**: připojte se ke casteru NTRIP, procházejte jeho mountpointy a streamujte korekce RTCM do řídicí jednotky, včetně castrů s TLS.
- Díky Bobby Russellovi za návrh funkce a zpětnou vazbu z jeho letů balónem ve velké výšce, které inspirovaly Datové toky a injektory.

## v6.3.2 (13. dubna 2026)

- Aktualizace závislostí kvůli bezpečnosti a výkonu (Vite, Axios, knihovny backendu a frontendu, crates Rust).

## v6.3.1 (20. března 2026)

- Opraven instalátor na Raspberry Pi Compute Module.
- Více možností přenosové rychlosti pro sériovou telemetrii.
- Lepší zpracování chyb a zpětná vazba.
- Aktualizace závislostí.

## v6.3.0 (19. února 2026)

- Nová **Správa flotily**: připojte zařízení UAVcast-Pro k Fleet Manager a sledujte a spravujte celou flotilu z jednoho místa.
- Jednotný vzhled UAVcast-Pro, Fleet Manager a obchodu.
- Živý náhled pro vlastní pipeline s streamy RTSP na stránce Kamera.

## v6.2.3 (12. ledna 2026)

- Více kamer CSI se objeví jako samostatná zařízení (například „Raspberry Pi Camera 0 - imx219“ a „Raspberry Pi Camera 1 - imx708“).
- Rozlišení a maximální FPS kamer CSI se zjišťují z připojeného senzoru.

## v6.2.2 (5. ledna 2026)

- Kategorie v bočním panelu.
- Opraveno obnovení aplikace z zálohy databáze.
- Vylepšené ikony na letové mapě.
- Odkaz na seznam změn v kartě aktualizace.
- Opraveno ukládání nahrávek do špatné složky.
- Instalátor přidává `rpicam-apps` na Ubuntu a Debian na Raspberry Pi pro kamery CSI a zvyšuje paměť CMA (128 MB → 512 MB) v `config.txt` pro sestavy s více kamerami.
- Opraveno ruční přepínání kamer po vypnutí přepínání kanálem RC.
- Opraveno nenačítání dat MAVLink na záložkách Rádio a Inspektor bez znovunačtení stránky.

## v6.2.1 (29. prosince 2025)

- Čínština (tradiční) jako jazyk.
- Vylepšené ověřování licence. Někteří uživatelé nemohli odregistrovat starší zařízení.

## v6.2.0 (20. prosince 2025)

- **Podpora arm64 a amd64**: UAVcast-Pro už není omezeno na Raspberry Pi a běží na NVIDIA Jetson, počítačích x86/x64 a dalších zařízeních arm64/amd64.

## v6.1.0 (7. prosince 2025)

- **Podpora dvou kamer** s okamžitým přepínáním z rozhraní nebo kanálem RC (kanály 1–18).

## v6.0.5

- Opraveno neukládání portu telemetrie, když se lišil od 14550.
- Opraveny konflikty názvů koncových bodů u více cílů na stejné IP a různých portech.

## v6.0.4

- Podpora všech typů vozidel ArduPilot, včetně VTOL.
- Stabilnější zpracování spojení MAVLink.

## v6.0.3

- Nová stránka **Analýza letu** s daty MAVLink v grafech.
- Záznam MAVLink do souboru pro analýzu.
- Přísnější oprávnění pro uživatele jen pro čtení.

## v6.0.2

- ID systému MAVLink a verze MAVLink se zjišťují z řídicí jednotky.

## v6.0.1

- Spolehlivější instalátor na zařízeních s malými zdroji, jako je Raspberry Pi Zero 2 W.
- Vylepšené nastavení UART na Pi Zero 2 W.

## v6.0.0

- Hlavní vydání: backend přepsán v Rustu kvůli výkonu a nižší spotřebě zdrojů a balíček je asi o 70 % menší.
- Nové stránky **Letová mapa**, **Mission Planner**, **Inspektor MAVLink** a **Rádio**.
- Nové nastavení **priorita sítí** pro volbu mezi Wi-Fi a modemem.
- Nová **Správa uživatelů** s rolemi.
- Nová správa kamer a živý náhled založený na MediaMTX.
- Verze v6 používá novou databázi: nastavení z verzí v4 a v5 nelze importovat.

Source: https://docs.uavmatrix.com/cs/reference/changelog/
