# Zoznam zmien

> Čo sa zmenilo v jednotlivých vydaniach UAVcast-Pro v6, od prepisu do Rustu vo verzii 6.0.0 po nahrávanie, rozbor letu, zvuk, RTK cez NTRIP a Fleet Manager.

Všetky vydania UAVcast-Pro v6, od najnovšieho. Aktualizujte cez **Aplikácia → Aktualizovať aplikáciu**, alebo spustite inštalátor znova.

## v6.6.7 (30. decembra 2026)

**Nové**

- **Sieťové kamery (IP)**: IP kamera alebo gimbal, ktorý posiela RTSP, pripojený k ethernetovému portu dronu alebo cez prepínač, sa teraz pridá ako ktorákoľvek iná kamera. V sekcii **Kamera → Nastavenia kamery** obe kamery ponúkajú **Sieťová kamera (RTSP)…**. Dialóg doplní adresu pre kamery SIYI, ViewPro, Hikvision, Dahua, Axis a ďalšie, a **Otestovať pripojenie** ukáže, čo kamera posiela, alebo čo nie je v poriadku a čo skontrolovať. Sieťová kamera používa váš zoznam pozemných staníc, priame spojenie, živý náhľad, nahrávanie, dvojitý stream a prepínanie kamier prepínačom na vysielačke RC, a funguje vedľa kamery USB alebo CSI. Video H.264 a H.265 sa odovzdáva bez zmeny, bez kódovania na drone. Nepotrebné nastavenia obrazu sa skryjú a **Nové kódovanie v drone** ich vráti. Dron pri štarte čaká na kameru a pripája sa znova sám. Stránka Kamera ukazuje stav každej sieťovej kamery a dôvod, prečo neposiela obraz. Heslo kamery zostáva na drone a už sa nezobrazuje. Zvuk zo sieťovej kamery sa zatiaľ neodovzdáva. Pozrite si [Sieťové kamery (IP)](https://docs.uavmatrix.com/sk/uavcast-pro/camera/network-camera/).

**Vylepšené**

- **Správa flotily**: stránka je prepracovaná okolo jednej úlohy, pripojenia dronu k Fleet Manager. Kód zostane zachovaný aj po obnovení stránky, ukáže, kedy vypršal, a otvorí Fleet Manager s kódom už vyplneným. **Pripojené** teraz znamená, že Fleet Manager naozaj prijíma signál od dronu, nie len to, že je dron spárovaný. Pozrite si [Párovanie s Fleet Management](https://docs.uavmatrix.com/sk/uavcast-pro/fleet-pairing/).

**Opravené**

- Po výpadku internetu mohol dron prestať posielať údaje do Fleet Manager, kým sa nereštartoval. Teraz sa po obnovení internetu začne znova hlásiť sám.

## v6.6.6 (25. decembra 2026)

**Nové**

- **36 jazykov**: UAVcast-Pro je teraz dostupný v 36 jazykoch namiesto 10. Nové sú arabčina, bulharčina, čeština, dánčina, filipínčina, fínčina, francúzština, gréčtina, hebrejčina, hindčina, chorvátčina, indonézština, japončina, kórejčina, litovčina, maďarčina, malajčina, nemčina, nórčina, rumunčina, slovenčina, srbčina, švédčina, thajčina, ukrajinčina a vietnamčina. Preložené sú aj texty, ktoré boli v ostatných jazykoch ešte po anglicky, napríklad na stránke Správa flotily. Dátumy a čísla sa riadia zvoleným jazykom a arabčina a hebrejčina sú rozložené sprava doľava. Niektoré správy, ktoré posiela sám dron, napríklad prečo zlyhalo spojenie s riadiacou jednotkou letu, sú stále po anglicky.
- **Nová ponuka jazykov**: prihlasovacia stránka, používateľská ponuka a stránka Aplikácia teraz používajú rovnakú ponuku s vlajkou pri každom jazyku a vyhľadávacím poľom. Jazyk, ktorý ste si už vybrali, zostane zachovaný.

**Vylepšené**

- Dlhé texty už nevytláčajú tlačidlá a polia mimo viditeľnej oblasti na stránkach kamery, riadiacej jednotky letu, NTRIP, správy flotily, pozemných staníc a letovej mapy. Na telefóne sú teraz dostupné aj nástroje letovej mapy, ktoré boli mimo obrazovky.
- Stránka Aplikácia ponúka aktualizáciu, len keď je novšia ako vaša verzia. Dronu s beta verziou sa už neponúka staršia stabilná verzia ako aktualizácia.

**Opravené**

- **Stratený mikrofón stlmí len svoju kameru**: pri dvojitom streame odpojenie jednej kamery vyplo zvuk obom a prerušilo obraz druhej a zvuk sa vrátil až po ďalšom reštarte. Teraz si druhá kamera zachová obraz aj zvuk a stratený mikrofón sa po opätovnom pripojení vráti sám. Stránka Kamera ukazuje chybu zvuku len pri kamere, ktorá prišla o mikrofón.
- Keď sa dron nemohol spojiť so serverom aktualizácií, stránka Aplikácia tvrdila, že máte najnovšiu verziu. Teraz ukazuje **Nedá sa skontrolovať aktualizácia** a tlačidlo **Skúsiť znova**.

## v6.6.5 (22. decembra 2026)

**Nové**

- **Zvuk AAC**: sekcia Zvuk na stránke Kamera má nové nastavenie **Formát**, **Opus** (predvolené) alebo **AAC**, pre kameru 1 aj kameru 2. Vyberte AAC, keď streamovací server alebo prehrávač nepodporuje Opus. Server RTMP potom môže prevziať obraz a zvuk z RTSP drona bez opätovného kódovania. AAC sa používa aj v nahrávkach a v zvuku posielanom pozemným staniciam a pridáva o niečo väčšie oneskorenie ako Opus. Živý náhľad má zvuk v oboch formátoch. Na prehrávanie AAC musí byť MavCraft aktuálny. Pozrite si [Výber Opus alebo AAC](https://docs.uavmatrix.com/sk/uavcast-pro/camera/audio/#aac).

## v6.6.4 (18. decembra 2026)

**Nové**

- **Zvuk kamery cez priame spojenie**: keď je zvuk kamery zapnutý a zapnuté je **Priame spojenie**, MavCraft dostane zvuk aj vtedy, keď je **Posielať zvuk pozemným staniciam** vypnuté. MavCraft ho prehrá, keď pre dané video zapnete zvuk. Zvuk dostanú iba pozemné stanice, ktoré ste schválili pre video.
- **Zvuk pre kameru 2**: pri dvojitom streame má sekcia Zvuk nové položky **Zvuk s kamerou 1** a **Zvuk s kamerou 2**. Kamera 2 môže používať vlastný mikrofón, ľubovoľné iné zariadenie na záznam zvuku, testovací tón alebo **Rovnaký zvuk ako kamera 1**. Jej zvuk sa prehráva v náhľade kamery 2 a posiela sa každej pozemnej stanici na port videa kamery 2 + 2 (predvolene 5603). Každý náhľad zobrazuje vlastnú úroveň zvuku.
- **Preklopenie a otočenie pre obe kamery** v prepínacom režime (dve kamery, jedna odosielaná naraz): stránka Kamera zobrazuje nastavenia oboch kamier, s odznakom **NAŽIVO** pri tej, ktorá sa odosiela. Kameru 2 môžete preklopiť bez toho, aby ste na ňu najprv prepínali.
- **Každá stránka vo vašom jazyku**: asi 530 textov na jazyk ešte bolo v angličtine (stránky kamery, dashboardu, riadiacej jednotky letu, pozemných staníc, VPN, Aplikácie a prihlásenia). Teraz sú preložené do všetkých desiatich jazykov, rovnako ako názvy režimov letu, popisy a potvrdzovacie dialógy na letovej mape. Po aktualizácii prehliadač načíta nové preklady hneď.

**Vylepšené**

- **Aktualizácie už nezamŕzajú stránku**: obrazovka aktualizácie sa zastavila na hlásení „Stopping UAVcast services...“ (14 %) až do konca inštalácie a neúspešná inštalácia nechala spojenie s webovou stránkou aj s riadiacou jednotkou letu nefunkčné. Teraz všetko beží počas inštalácie aktualizácie a každá služba sa na konci raz reštartuje v novej verzii, takže telemetria a video sa pozastavia len na niekoľko sekúnd. Priebeh sa dobehne, aj keď stránka niečo zmeškala.
- **Žiadna pripojená kamera**: kamera teraz čaká na kameru, namiesto aby sa reštartovala každých 10 sekúnd, takže stránka Kamera a dashboard už nepreskakujú medzi **NAŽIVO** a zastavením. Stránka Kamera zobrazuje **Čaká sa na kameru**, dashboard **Nenašla sa žiadna kamera** a streamovanie sa spustí samo, keď sa kamera pripojí.
- **Dashboard**: žiadne falošné **Spojenie zastavené** a **1 problém** v prvých sekundách po otvorení s pripojenou riadiacou jednotkou letu. Doba prevádzky sa zobrazuje vo vašom jazyku a číta sa „1 h 44 min“ namiesto „0 days 1 hours 44 minutes“. Názov procesora sa už neopakuje ako výrobca („Intel Intel(R) …“).
- **Režimy letu**: ArduPlane teraz ponúka **Ručný** a **Výcvik**, ArduSub ponúka **Ručný** a pre decakoptéry sa zobrazí zoznam režimov.
- **Siete**: keď je **Rozhrania pre streamovanie** prázdne, stránka vysvetlí dôvod: NetworkManager nespravuje žiadne rozhranie na tejto doske, takže video a telemetria používajú predvolenú trasu systému.
- **Záznamy akcií** na stránke riadiacej jednotky letu sa už pri každom otvorení letovej mapy nezapĺňajú správami o súboroch misie.
- Inštalátor sa už nezastaví na prvom kroku na systémoch bez príkazu `ping`.

**Opravené**

- ArduPilot pri každom pripojení hlásil „No ap_message for mavlink id (252)“ a správa sa posielala každej pozemnej stanici. UAVcast-Pro už nežiada streamy, ktoré ArduPilot nemá.
- **RTL** na ponorke bolo vždy odmietnuté; teraz prepne do režimu Surface. **Loiter Unl** na roveri bolo vždy odmietnuté; teraz prepne do režimu Loiter.
- HDOP a VDOP sa zobrazovali 100-krát väčšie (napríklad 121,00 namiesto 1,21) a karta mapy označovala HDOP v metroch.
- Výška a stúpavá rýchlosť na zemi mohli zobraziť „-0.0“.
- Na lietadlách bol box rýchlosti vzduchu na HUD mimo stredovej osi a „GS“ bolo nakreslené cez pásik.
- Kontrola pripojenia riadiacej jednotky letu zobrazovala názov portu dvakrát, napríklad „Hardware UART (ttyS0) (ttyS0)“.
- Odkaz **podporované zariadenia** na stránke Modem nefungoval a polia PPP boli stlačené.

## v6.6.3 (17. decembra 2026)

**Vylepšené**

- **Dvojitý stream pokračuje, keď jedna kamera vypadne**: pri dvoch USB kamerách sa po odpojení jednej (alebo pri uvoľnenom konektore, ktorý sa chveje za letu) zastavili obe a prvá kamera sa vrátila, až keď ste druhú odstránili ručne. Teraz zastane len stratená kamera. Druhá kamera ďalej streamuje každej pozemnej stanici a do svojho náhľadu a zvuk sa nepozastaví. Stratená kamera sa vráti sama, keď sa znova pripojí, aj keď sa objaví ako iné zariadenie `/dev/video`. Kamera, ktorá chýba alebo sa pri štarte nedá otvoriť, už nebráni spusteniu tej druhej.
- **Zoznam kamier je stále aktuálny**: zoznam kamier na stránke Kamera sa obnoví pri otvorení ponuky kamery a každých 15 sekúnd, takže kamera pripojená neskôr sa zobrazí v **Pridať kameru**.
- **Preklopenie pre USB kamery**: **Horizontálne prevrátenie** a **Vertikálne prevrátenie** sú teraz na stránke Kamera (a v nastaveniach dvojitého streamu) aj pre USB kamery, nielen pre kamery Raspberry Pi. Ak je obraz zrkadlový a text je čítaný spätne, zapnite **Horizontálne prevrátenie**.
- **Jasnejšie otáčanie**: tlačidlá **Otočenie** teraz hovoria, ako je kamera namontovaná, pri pohľade zozadu: **Vzpriamene**, **Otočené doprava**, **Hore nohami** alebo **Otočené doľava**, s malým obrázkom. Video sa otočí späť do správnej polohy.

**Opravené**

- Pri spracovaní videa hardvérom (GPU) sa otočenie stratilo, keď bolo zapnuté aj preklopenie, takže 180° s **Horizontálne prevrátenie** dalo iba preklopenie. Otočenie aj preklopenie sa teraz uplatnia obe, rovnako ako pri softvérovom spracovaní.

## v6.6.2 (14. decembra 2026)

**Opravené**

- **Živý náhľad na Raspberry Pi**: náhľad na stránke Kamera na Raspberry Pi a iných doskách arm64 hlásil „could not load reader.js“ a nič neprehrával. Teraz funguje a náhľad sa sám znova pokúsi, ak prehrávač nedokáže načítať hneď, aj v okne, ktoré si uložilo starú chybu.
- **Plynulé video z USB kamier so snímkovou frekvenciou na Auto**: Auto mohlo vybrať surový režim, pri ktorom kamera beží iba 5 fps (časté pri 1080p cez USB 2.0), takže video trhalo a po každom stratenom pakete zamrzlo na niekoľko sekúnd. Auto teraz použije MJPEG pri rovnakej veľkosti, s najlepšou frekvenciou až 30 fps, a každú sekundu pošle kľúčový snímok, aby sa obraz rýchlo spamätal.
- **Živá diagnostika** na stránke Kamera ukazuje skutočnú bitovú rýchlosť a stav odosielania pre každú pozemnú stanicu. Predtým mohli stanice ukazovať okolo 1 kbit/s a **Neodosiela sa**, hoci video išlo von.

## v6.6.1 (13. decembra 2026)

**Nové**

- **Podpísané aktualizácie**: každú aktualizáciu UAVcast-Pro teraz podpisuje UAVmatrix a dron overí podpis skôr, ako čokoľvek odstráni alebo rozbalí. Aktualizácia, ktorá neprejde kontrolou, alebo bola urobená pre iný kanál, typ dosky alebo verziu, sa odmietne a dron ďalej beží na svojej verzii. Inštalačný príkaz overuje podpis tiež.

**Vylepšené**

- Keď aktualizácia zlyhá, stránka Aplikácia teraz vysvetlí dôvod: sťahovanie zlyhalo, balík neprešiel kontrolou podpisu, alebo inštalácia sa zastavila v polovici.

## v6.6.0 (11. decembra 2026)

**Nové**

- **Priame spojenie**: lietajte s MavCraft cez 4G/5G odkiaľkoľvek, bez nastavovania VPN. Zapnite ho v **Pozemné stanice → Priame spojenie**, vložte **Connect ID** dronu do MavCraft a potom schváľte pozemnú stanicu tak, že opíšete šesťmiestny kód, ktorý zobrazí. Spojenie je šifrované od konca ku koncu (s postkvantovou výmenou kľúčov) a ide priamo medzi zariadeniami; server UAVmatrix iba predstaví oba konce a premávku prepošle, keď je priama cesta blokovaná. Zapnutie vyžaduje účet správcu a spojenie zostane vypnuté na dróne bez tohto účtu.
- **Pozemné stanice** prepracované: IP ciele v jednej tabuľke s prepínačom zapnúť/vypnúť na každom riadku a bočný panel na pridanie alebo úpravu jedného cieľa s predvoľbami pre Mission Planner, QGroundControl a MavCraft. **Ktoré potrebujem?** otvorí animovanú schému, ktorá vysvetľuje IP ciele a priame spojenie.
- **Dashboard** prepracovaný ako živá cesta spojenia: riadiaca jednotka letu a kamera, toto zariadenie, každá sieť (mobilná, Ethernet, Wi-Fi, VPN), potom pozemné stanice a RTK, so stavom každého a tým, čo medzi nimi prúdi. Pod ním je sieťová prevádzka podľa rozhrania, pamäť a úložisko.
- **Rozhrania pre streamovanie** na stránke Siete: vyberte poradie Ethernetu, Wi-Fi a mobilnej siete, vypnite rozhranie a použite **Automatické prepnutie pri zlyhaní**, aby sa preskočilo rozhranie bez internetu. Bez uloženého poradia sa Ethernet a modem teraz radia pred Wi-Fi, takže stream už neostáva na domácom Wi-Fi, keď je zapojený modem.
- **VPN** má vlastnú stránku v **Siete → VPN**, s nastavením v troch krokoch pre ZeroTier alebo Tailscale a VPN adresou dronu s tlačidlom kopírovania.
- Stránka **Kamera** prepracovaná: všetky nastavenia v jednom zozname, s živým náhľadom, stavom streamu a miestom, kam video ide, pripnutými vpravo.
- **Hardvérové kódovanie videa**: kamera kóduje H.264 na GPU alebo video kodéri dosky, ak nejaký má (Intel/AMD VA-API, NVIDIA, Jetson, Rockchip, USB kamery Raspberry Pi 4 a ďalšie kodéry V4L2), čo využíva oveľa menej CPU. UAVcast-Pro overí, že kodér stíha snímkovú frekvenciu, a inak prepne na softvér. Vyberte ho novým nastavením **Enkodér**; stránka Kamera ukazuje, ktorý sa používa a prečo.
- **Živá diagnostika** na stránke Kamera: CPU kamery, snímková frekvencia a bitová rýchlosť oproti nastaveniam, čo kamera posiela, zahodené snímky kamery, používaný kodér a stav odosielania každej pozemnej stanice.
- **Prehrávač živého náhľadu** s nižším oneskorením: ukazuje aktuálne oneskorenie a sám dobieha, keď zaostáva.
- **Názov dosky**: pomenujte každý dron v **Aplikácia → Názov dosky**. Názov sa zobrazí v hornom paneli a na karte prehliadača a posiela sa do Fleet Manager a MavCraft.
- Stránka **Aplikácia** prepracovaná, s jasnými správami o licencii: každý problém (neznámy kľúč, všetky drony obsadené, vypršaná licencia, bez internetu) vysvetlí, čo sa stalo, a uvedie tlačidlo, ktoré to opraví. **Zmeniť kľúč** začína od celého aktuálneho kľúča (iba správcovia).
- Nová **prihlasovacia stránka**: Tab prejde z mena priamo na heslo, **Alt+F8** zobrazí alebo skryje heslo a čerstvá inštalácia požiada o vytvorenie účtu správcu.
- **Letová mapa**: každé vozidlo má ikonu pre svoj rám (kvadrokoptéra, hexakoptéra, oktokoptéra, vrtuľník, lietadlo, VTOL, rover, loď, ponorka a ďalšie), a vozidlo, ktoré stratí spojenie, je zošedivené na poslednej polohe a označené **Bez spojenia**.

**Vylepšené**

- **Kamera sa spustí sama** po reštarte alebo aktualizácii. **Zastaviť** sa zapamätá, kým nestlačíte **Spustiť**, a zmeny nastavení kamery sa uplatnia bez ručného reštartu.
- Jedna pomalá pozemná stanica už nemôže zdržiavať video pre ostatné ani pre živý náhľad.
- **USB kamery**: režimy, ktoré kamera ponúka iba ako MJPEG, teraz fungujú a dajú sa vybrať 5, 10 a 15 fps.
- **Riadiace jednotky letu na USB-sériových káblach** (FTDI, CP210x, CH340, PL2303) fungujú spoľahlivejšie: inštalátor zastaví správcu modemu a ovládače braille, aby ich nezachytili, a nastaví nižšiu latenciu FTDI. Na počítačoch x86 **Sériový automat** skúša najprv USB-sériové káble a prázdne sériové porty sa už neponúkajú.
- UAVcast-Pro teraz beží na drone **úplne v Ruste** (bez Node.js, Redis alebo Pythonu) a stiahnutie je o približne 25 MB menšie.
- Nový vzhľad inštalátora v termináli: zoznam krokov s priebehom, súhrn s webovou adresou na konci a jasná chybová karta, keď niečo zlyhá.
- Návrat na staršiu verziu, zo stránky Aplikácia alebo inštalátorom, znova funguje.
- Tlačidlá **Kopírovať** fungujú, keď sa UAVcast-Pro otvorí cez obyčajné `http://`. Ak prehliadač kopírovanie stále blokuje, text sa označí za vás.
- Nastavenie **Jazyk** sa už po čerstvej inštalácii nenechá prázdne, keď jazyk prehliadača nie je medzi desiatimi podporovanými.
- Súbor diagnostiky v stiahnutých záznamoch obsahuje viac údajov o systéme, USB, video zariadeniach a SSH pre podporu.
- Prepracované stránky nesú v bočnom paneli odznak **Nové**, kým ich neotvoríte.
- Sprievodca prehliadkou bol odstránený.

## v6.5.3 (4. decembra 2026)

**Nové**

- Prepínač **Stream RTSP** na stránke Kamera s voliteľným menom a heslom. Ďalšie zariadenia môžu sťahovať video cez RTSP (port 8554) iba pri zapnutom prepínači a ak je nastavené meno, musia sa prihlásiť. Živý náhľad v prehliadači sa tým nemení. **RTSP je po aktualizácii vypnuté**: ak nahrávací počítač, video prehrávač alebo pozemná stanica sťahuje video cez RTSP, zapnite **Stream RTSP**.
- **Alarm failsafe vo Fleet Manager**: keď riadiaca jednotka letu spustí failsafe, dron to nahlási a Fleet Manager zobrazí **Failsafe aktívny** s dôvodom, napríklad *Failsafe rádia*. Alarm zmizne, keď riadiaca jednotka letu failsafe zruší.
- **Rýchlosť vzduchu pre lietadlá a VTOL**: pohľad z kokpitu a prehrávač rozboru letu zobrazujú najprv rýchlosť vzduchu, pod ňou rýchlosť nad zemou. Rýchlosť nad zemou je označená ako nespoľahlivá bez 3D určenia polohy GPS.

**Vylepšené**

- Pozemné stanice v režime **Iba na čítanie** už nemôžu na vozidle nič zmeniť: zápis parametrov, nahrávanie misií, príkazy a RC prepisovanie z nich sú blokované. Predtým režim Iba na čítanie neblokoval zápis parametrov.
- Inštalátor teraz funguje na **každej doske arm64** (Jetson, Orange Pi, Banana Pi a ďalšie), nie iba na Raspberry Pi. Balíky kamier Raspberry Pi a nastavenie sériového portu sa použijú iba na Pi.
- Vlastný **Port servera** na stránke Aplikácia sa pri aktualizácii zachová (staršie verzie ho resetovali na 80). Akceptujú sa iba celé čísla portov od 80 do 65535.
- **Odinštalovanie** funguje znova. Pýta sa na potvrdenie a ponechá nahrávky z letov, ak nepridáte `--delete-recordings`.
- **RTK**: veľké korekčné správy (napríklad MSM7 s veľkým počtom satelitov) sa teraz odovzdajú GPS namiesto toho, aby sa zahodili.
- Keď vaše prihlásenie vypršalo, UAVcast-Pro hovorí, že ste boli **odhlásení** a otvorí prihlasovaciu stránku, potom vás vráti na stránku, na ktorej ste boli. Predtým sa zobrazovali nesúvisiace chyby ako *Insufficient permissions*.
- Port videa kamery 2 nastavený ručne sa zachová, keď Fleet Manager aktualizuje ciele pozemnej stanice.
- Opravené odkazy na dokumentáciu.

## v6.5.2 (21. novembra 2026)

- Opravené: zapnutie kamery mohlo zobraziť **„Insufficient permissions“**.
- Opravené: kamera sa zastavila, keď sa vypol **živý náhľad** a nahrávanie bežalo. Video pre pozemnú stanicu teraz ďalej beží a náhľad aj nahrávanie sa vrátia samy, keď je video server znova dostupný.
- Opravené: služba kamery sa mohla po automatickom reštarte videa zaseknúť, kým sa služba ručne nereštartovala.

## v6.5.1 (16. novembra 2026)

**Nové**

- **Nahrávanie z kamery**: nahrávajte kameru 1 a kameru 2 jedným kliknutím na letovej mape, alebo automaticky, keď je dron armovaný. Nahrávanie využíva stream, ktorý je už zakódovaný, takže nezaťažuje CPU navyše a nikdy nepreruší živé video pre pozemnú stanicu.
- **Správa úložiska**: nahrávajte na interný disk alebo na USB disk či SSD, nechajte si rezervu voľného miesta a automaticky odstráňte najstaršie nahrávky, skôr ako sa disk zaplní (alebo nahrávanie zastavte).
- Stránka **Kamera → Nahrávky**: každý let s videom a telemetriou, miniatúrami, odznakom živého stavu počas nahrávania, sťahovaním MP4 a odstránením (iba video, alebo video a telemetria).
- **Prehrávač rozboru letu**: video letu spolu so stopou na mape, pohľadom z kokpitu a údajmi o lete na jednej časovej osi, s označením armovania a disarmovania a zmien režimu, rýchlosťou 0,5× až 4× a rozloženiami pre dve kamery.
- Nastavenie **Nahrávať telemetriu**: pri armovaní (predvolene), vždy pri pripojení alebo vypnuté.
- Tlačidlo **ARM / DISARM** na letovej mape, vždy až za potvrdením. Bezpečnostné kontroly riadiacej jednotky letu stále rozhodujú.
- Zoznam **Správy** na letovej mape: každá správa riadiacej jednotky letu, pričom aktuálne problémy pred armovaním sa zobrazujú zvlášť. Správy, ktoré prichádzajú v dávkach, sa už nestrácajú.
- **Automatický APN**: nechajte APN prázdne a UAVcast-Pro nájde správne pre vašu SIM kartu a zapamätá si ho.

**Vylepšené**

- **Vymazať misiu** teraz vymaže misiu z riadiacej jednotky letu a počká na jej potvrdenie; predtým ju iba skryl na mape.
- Výška **AGL** teraz ukazuje výšku nad miestom vzletu (predtým ukazovala výšku nad morom).
- **Pohľad z kokpitu** prepracovaný tak, aby sa žiadny text neprekrýval pri žiadnej veľkosti panela; bočný panel má viditeľnú rúčku na zmenu veľkosti.
- **Okno kamery** prepracované: zachováva vlastný tvar kamery (bez čiernych pruhov), s ovládaním, ktoré sa zobrazí pri prechode myšou.
- **Nižšie oneskorenie videa na Raspberry Pi 5**: asi polovica CPU, žiadne ukladanie snímok do vyrovnávacej pamäte a plná snímková frekvencia pri kamerách CSI.
- Živý náhľad sa sám zotaví, keď sa video server reštartuje.
- **Používatelia v režime iba na čítanie** môžu všetko sledovať, ale už nemôžu ovládať dron ani nahrávky.
- Automatické pripojenie modemu opravené na Ubuntu a ďalších systémoch s netplan; zapojený modem sa teraz predvolene pripojí sám.
- Spoľahlivejšie pripojenie modemu, vrátane modemov, ktoré sa pripojili bez získania internetovej adresy.
- Stránka modemu zobrazuje svoje informácie hneď po otvorení.
- Nainštalovaná verzia sa zobrazuje v bočnom paneli.

## v6.5.0 (9. novembra 2026)

- Nový **zvuk kamery**: zvuk z USB mikrofónu alebo vstavaného mikrofónu USB kamery, kódovaný ako Opus. Mikrofón kamery sa vyberie automaticky, ak nejaký má.
- Zvuk sa prenáša v **živom náhľade** (zrušte stlmenie prehrávača, aby ste ho počuli) a môže sa posielať každej pozemnej stanici ako samostatný stream RTP/Opus na **Port videa + 2** pre prijímače GStreamer alebo VLC.
- Nový **indikátor zvuku** na stránke Kamera: úroveň zvuku v reálnom čase, aktívne zariadenie a zrozumiteľný dôvod, ak zvuk nemohol začať. Chybný mikrofón nikdy nepreruší video.
- Výber kamery, ktorá nedokáže dodať nastavené rozlíšenie, už nezastaví video: stream prejde na najväčšiu podporovanú veľkosť a záznam povie, ktoré rozlíšenie zvoliť.
- Vážna chyba videa teraz automaticky reštartuje spracovanie.
- **Rýchlejšie obnovenie NTRIP/RTK**: po krátkom výpadku internetu sa korekcie obnovia počas niekoľkých sekúnd namiesto až približne 18 minút. Tichý spoj s casterom sa zistí do 15 s a znova sa pripojí.
- **Prepínač telemetrie teraz plne riadi prístup**: smerovač telemetrie už neprijíma TCP spojenia na porte 5760, takže pozemná stanica s vypnutou telemetriou nedostane žiadne dáta. Ak ste sa pripájali cez TCP 5760, pridajte svoj počítač ako pozemnú stanicu a pripojte sa cez UDP.
- Vypnutie **Zapnúť koncový bod** na pozemnej stanici teraz zastaví aj jej video a zvuk, nielen telemetriu.
- Vrstvy Light a Dark na letovej mape už nehlásia „API key required“.
- Názvy výšok premenované na letecké pojmy: **REL → AGL** a **MSL → AMSL**.
- Opravené akcie služby (prepínač živého náhľadu, spustenie a zastavenie kamery), ktoré zlyhávali vo vývojových inštaláciách.

## v6.4.3 (2. októbra 2026)

- **Pripojenie riadiacej jednotky letu prestavané pre spoľahlivosť**: spojenie sa po reštarte riadiacej jednotky letu, výpadku USB alebo neskorom zapnutí napájania znova pripojí samo.
- Nové **automatické nastavenie portu a prenosovej rýchlosti** (predvolené, aj po aktualizácii): UAVcast-Pro nájde riadiacu jednotku letu, zapamätá si, čo fungovalo, a ide za ňou, ak sa zmení názov zariadenia.
- Nové tlačidlo **Automatické zistenie** a živá **Kontrola pripojenia** na stránke Riadiaca jednotka letu, ktoré krok za krokom ukazujú, či sa zariadenie našlo, či prichádzajú dáta a či telemetria dorazí ku každej pozemnej stanici, s zrozumiteľnou opravou pre prvý nájdený problém.
- Telemetria a video sa **spustia po zapnutí bez čakania na internet** a začnú streamovať, keď je spojenie aktívne, bez ohľadu na to, ako dlho sa modem zapína.
- Prepracovaná **karta stavu na dashboarde** so súhrnom celkového zdravia, typom určenia GPS, batériou, signálom mobilnej siete, prevádzkou pozemných staníc a výstrahou napájania (podpätie).
- **Stiahnutie záznamov** teraz obsahuje snímku `diagnostics.txt` (nastavenia, sériové porty, udalosti napájania a USB).
- Výber typu riadiacej jednotky odstránený (iba ArduPilot); nastavenia pripojenia sa uplatnia okamžite bez reštartu.

## v6.4.2 (26. júla 2026)

- Spoľahlivejšie inštalácie na slabých doskách (Pi Zero 2 W), s realistickým odhadom času.
- Úplné, trvalé záznamy vo všetkých službách, zabalené do stiahnuteľného archívu záznamov, a jasnejšie záznamy pripojenia riadiacej jednotky letu.
- Opravené: chýbajúca alebo neplatná cieľová IP adresa mohla pokaziť pripojenie riadiacej jednotky letu. Takéto adresy sa teraz odmietnu v používateľskom rozhraní a smerovač telemetrie ich preskočí.

## v6.4.1 (9. júla 2026)

- Nový **dvojitý stream z kamier**: streamujte dve kamery naraz, každú s vlastným rozlíšením, FPS a bitovou rýchlosťou.
- Nový **indikátor zaťaženia CPU** na stránke Kamera, ktorý upozorní, keď sa softvérové kódovanie H.264 blíži k limitu.
- **Letová mapa** zobrazuje okno videa pre každý aktívny stream, ktoré môžete skryť ako karty v spodnej časti mapy.
- Inštalátor rieši premenovaný balík kamier (`rpicam-apps` → `rpicam-apps-core`) a doplnky GStreamer, čo opravuje inštalácie na novších verziách Raspberry Pi OS a Debian.
- Streamovanie CSI sa prepne na pipeline GStreamer x264, keď rpicam-apps nepodporuje H.264 (Raspberry Pi OS Lite / Debian trixie na Pi 5).
- Viacero kamier a dvojitý stream sa spúšťajú spoľahlivo na každom podporovanom systéme, s automatickým obnovením, keď sa stream zasekne.
- Nepodporované rozlíšenia už nebránia spusteniu kamery (vrátane **Zhodné rozlíšenie s kamerou 1**): zachytávanie sa prepne na iné a výstup sa upraví.

## v6.4.0 (20. mája 2026)

- Nová stránka **Dátové toky**: vlastné dashboardy telemetrie s grafmi, ukazovateľmi, sparkline a číselnými dlaždicami viazanými na ľubovoľnú hodnotu MAVLink alebo signál `NAMED_VALUE_FLOAT`. Viac dosiek, rozloženie s presúvaním a zmenou veľkosti, história sa zachová pri obnovení stránky.
- Nové **Injektory telemetrie** (Riadiaca jednotka letu → Injektory): posielajte dáta externých senzorov do streamu MAVLink cez HTTP, UDP alebo sériovo ako `NAMED_VALUE_FLOAT` / `NAMED_VALUE_INT`. Poslucháče sa spustia pri štarte bez otvoreného webového rozhrania.
- Nová karta **NTRIP / RTK**: pripojte sa k NTRIP casteru, prehliadajte jeho mountpointy a streamujte korekcie RTCM k riadiacej jednotke letu, vrátane castery s TLS.
- Ďakujeme Bobbymu Russellovi za návrh funkcie a spätnú väzbu z jeho letov balóna vo veľkej výške, ktoré inšpirovali Dátové toky a injektory.

## v6.3.2 (13. apríla 2026)

- Aktualizácie závislostí kvôli bezpečnosti a výkonu (Vite, Axios, knižnice backendu a frontendu, crates Rust).

## v6.3.1 (20. marca 2026)

- Opravený inštalátor na Raspberry Pi Compute Module.
- Viac možností prenosovej rýchlosti pre sériovú telemetriu.
- Lepšie spracovanie chýb a spätná väzba.
- Aktualizácie závislostí.

## v6.3.0 (19. februára 2026)

- Nová **Správa flotily**: pripojte zariadenia UAVcast-Pro k Fleet Manager a sledujte celú flotilu a spravujte ju na jednom mieste.
- Jednotný vzhľad naprieč UAVcast-Pro, Fleet Manager a obchodom.
- Živý náhľad pre vlastné pipeline s streamami RTSP na stránke Kamera.

## v6.2.3 (12. januára 2026)

- Viacero kamier CSI sa zobrazuje ako samostatné zariadenia (napríklad „Raspberry Pi Camera 0 - imx219“ a „Raspberry Pi Camera 1 - imx708“).
- Rozlíšenia a maximálna snímková frekvencia kamier CSI sa zisťujú z pripojeného senzora.

## v6.2.2 (5. januára 2026)

- Kategórie v bočnom paneli.
- Opravené obnovenie aplikácie zo zálohy databázy.
- Vylepšené ikony na letovej mape.
- Odkaz na zoznam zmien v karte aktualizácie.
- Opravené ukladanie nahrávok do zlého priečinka.
- Inštalátor pridá `rpicam-apps` na Ubuntu a Debian na Raspberry Pi pre kamery CSI a zvýši pamäť CMA (128 MB → 512 MB) v `config.txt` pre viacero kamier.
- Opravené ručné prepínanie kamier po vypnutí prepínania cez kanál RC.
- Opravené načítanie údajov MAVLink na záložkách Rádio a Inšpektor bez obnovenia stránky.

## v6.2.1 (29. decembra 2025)

- Čínština (tradičná) ako jazyk.
- Vylepšená kontrola licencií; niektorí používatelia nemohli zrušiť registráciu starých zariadení.

## v6.2.0 (20. decembra 2025)

- **Podpora arm64 a amd64**: UAVcast-Pro už nie je obmedzený na Raspberry Pi a beží na NVIDIA Jetson, počítačoch x86/x64 a ďalších zariadeniach arm64/amd64.

## v6.1.0 (7. decembra 2025)

- **Podpora dvoch kamier** s okamžitým prepínaním z používateľského rozhrania alebo kanála RC (kanály 1–18).

## v6.0.5

- Opravené ukladanie telemetrického portu, keď sa líšil od 14550.
- Opravené konflikty názvov koncových bodov pri viacerých cieľoch na tej istej IP adrese a iných portoch.

## v6.0.4

- Podpora všetkých typov vozidiel ArduPilot vrátane VTOL.
- Stabilnejšia správa spojenia MAVLink.

## v6.0.3

- Nová stránka **Analytika letu** s údajmi MAVLink v grafoch.
- Nahrávanie MAVLink do súboru na analýzu.
- Prísnejšie oprávnenia pre používateľov v režime iba na čítanie.

## v6.0.2

- ID systému MAVLink a verzia MAVLink sa zisťujú z riadiacej jednotky letu.

## v6.0.1

- Spoľahlivejší inštalátor na zariadeniach s nízkymi zdrojmi, ako je Raspberry Pi Zero 2 W.
- Vylepšené nastavenie UART na Pi Zero 2 W.

## v6.0.0

- Hlavné vydanie: backend bol prepísaný v Ruste kvôli výkonu a nižšej spotrebe zdrojov a balík je asi o 70 % menší.
- Nové stránky **Letová mapa**, **Plánovanie misie**, **Inšpektor MAVLink** a **Rádio**.
- Nové nastavenie **priority siete** na výber medzi Wi-Fi a modemom.
- Nová **Správa používateľov** s rolami.
- Nová správa kamier a živý náhľad založený na MediaMTX.
- v6 používa novú databázu: nastavenia z v4 a v5 sa nedajú importovať.

Source: https://docs.uavmatrix.com/sk/reference/changelog/
