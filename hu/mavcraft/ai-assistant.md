# AI-asszisztens

> A nem kötelező MavCraft GCS AI-asszisztens működése: használati válaszok a megfelelő oldalra mutató hivatkozásokkal, élesítési problémák és lezuhanások diagnosztizálása repülési naplók alapján, paraméterek, repülési módok és misszióvázlatok, a saját API-kulcs, és az, hogy miért nem küld soha semmit a repülésvezérlőnek.

Az AI-asszisztens egyszerű nyelven válaszol a MavCraft GCS-sel és a járművével kapcsolatos kérdésekre. Kérdezhet így: „Hogyan állíthatok be egy joystick-gombot úgy, hogy az repülési módot váltson?”, „állítsa a serial0 baud-ot 57600-ra”, „miért nem élesedik?”, „miért zuhant le az előző repülésen?” vagy „mérje fel a területet a térképen 60 m magasan”. Utánanéz a válasznak, beolvassa a jármű állapotát és a repülési naplókat, gombbal a megfelelő oldalra mutat, javasol egy változtatást, vagy vázolja a missziót.

Az asszisztens **alapértelmezés szerint ki van kapcsolva**. Bekapcsolja, kiválasztja az AI-szolgáltatót, és megadja a saját API-kulcsát. Amíg ki van kapcsolva, semmi nem kerül szolgáltatóhoz.

> **Soha nem küld parancsot a repülésvezérlőnek**
>
> Az asszisztens csak olvasni és javasolni tud. Egy javasolt paraméterváltoztatás mentetlen szerkesztésként kerül a Param. oldalra, és csak akkor jut el a járműhöz, ha **Ön** ott megnyomja az **Írás** gombot, ugyanúgy, mint egy saját maga által beírt változtatás. Egy vázolt misszió mentetlen szerkesztésként kerül a Tervezés nézetbe, és csak akkor jut el a járműhöz, ha **Ön** ott megnyomja az **Írás** gombot. Az asszisztens nem tud élesíteni, módot váltani, paramétereket írni, missziót feltölteni, vagy bármilyen más parancsot küldeni.

![Az AI-asszisztens panel egy új SERIAL0_BAUD értéket javasol a Repülés nézetben](https://docs.uavmatrix.com/hu/assets/images/ai-assistant-drawer-ff3f7c36daa9ba36780b28b68bcec4ac.webp)

## Bekapcsolás

1. Nyissa meg az **Asszisztens** panelt: a Repülés nézet jobb szélének alsó részén lévő csillag fület. Amíg nincs kulcs mentve, a **Beállítások** fülén nyílik meg. (Az **Alkalmazás** › **AI-asszisztens** alatt is van egy gomb, amely oda visz.)

2. Válasszon egy **Szolgáltatót**:

   - **Anthropic** a Claude-modellekhez. Kulcsot a [console.anthropic.com](https://console.anthropic.com/) oldalon hozhat létre.
   - **OpenAI** a GPT-modellekhez. Kulcsot a [platform.openai.com](https://platform.openai.com/api-keys) oldalon hozhat létre.
   - **Saját szerver** bármely OpenAI-kompatibilis szerverhez, például Ollamához, LM Studióhoz vagy vLLM-hez, a számítógépén vagy a hálózatán.

3. Ellenőrizze a **Modell** értékét. A MavCraft minden szolgáltatóhoz kitölt egy alapértelmezettet. A **Kapcsolat tesztelése** betölti a kulcsával használható modelleket, így másikat is választhat a listából.

4. Illessze be az **API-kulcsot**, és nyomja meg a **Kulcs mentése** gombot. A kulcs mentése bekapcsolja az **Asszisztenst**. Helyi szerverhez gyakran nem kell kulcs: állítsa kézzel az **Asszisztens** értékét **Be** állapotra.

5. A **Saját szerver** esetén adja meg a **Szerver URL-jét**, például az Ollamához `http://localhost:11434/v1` címet.

6. Nyomja meg a **Kapcsolat tesztelése** gombot, és ellenőrizze, hogy a kulcs és az URL működik-e.

Amint a kulcs mentésre került, a panel a **Csevegés** fülére vált, és elkezdheti a kérdezést. A **Csevegés** és a **Beállítások** között bármikor válthat a panel tetején. A **Ctrl+K** billentyűkombinációval (macOS-en a **Cmd+K**), majd az „asszisztens” vagy „API-kulcs” begépelésével bárhonnan megnyithatja.

![Az Asszisztens panel Beállítások fülén, tetején a biztonsági megjegyzéssel](https://docs.uavmatrix.com/hu/assets/images/ai-assistant-settings-2266a1433a4cf04d5695abb0d529c971.webp)

### Az API-kulcsa

A kulcs az Öné, a szolgáltató pedig a kérdései alapján számláz. A MavCraft a rendszer kulcstartójában tárolja: a Windows Hitelesítő-kezelőben, a macOS Kulcstartójában vagy a Linux Secret Service-ben. Ha nincs elérhető kulcstartó, a kulcs csak addig marad meg, amíg be nem zárja a MavCraftot, és ezt a beállítások jelzik. A **Kulcs eltávolítása** gombbal törölheti (a mellette lévő **×** gomb is).

A kulcs csak a kiválasztott szolgáltatónak küldődik el, és csak akkor, amikor kérdést tesz fel.

## Kérdés feltevése

Írjon a panel alján lévő mezőbe, és nyomja meg az **Enter** billentyűt. A **Shift+Enter** új sort kezd. Az üres beszélgetés alatti példák jó kiindulópontot adnak.

Munka közben az asszisztens utánanéz a MavCraftban: minden oldalt, panelt, gadgetet és Tervezés-eszközt, és hogy mire valók, a jármű saját repülési módjait, a paramétereket és azok dokumentációját, a soros portokat, a jármű legutóbbi üzeneteit, és hogy hol található minden beállítás. Minden válasz alatt a **Megnézte** felsorolja, mit ellenőrzött. A **Leállítás** gombbal megszakíthatja, az **Új beszélgetés** gombbal pedig újrakezdheti.

Az asszisztens azon a nyelven válaszol, amelyen írt. Ismeri az ArduPilot és PX4 paraméterneveket, beleértve azokat is, amelyeket az ArduPilot 4.7 átnevezett, és azokat a paramétereket, amelyeket a MavCraft az ACFLY repülésvezérlőkön ismer.

### Hogyan csináljam...?

Kérdezzen rá, hol van valami, vagy hogyan kell csinálni, és a válasz megadja az útvonalat és a lépéseket, például **Beállítás › Rádió › Joystick**, azzal, hogyan adhat egy gombnak **Mód** műveletet. A válasz alatti gomb, például a **Megnyitás: Beállítás › Rádió › Joystick**, oda visz.

### Repülési módok

A módok autopilótánként eltérnek: az ArduPilotnál van **Körözés**, és repülőgépeknél **Utazás**, míg a PX4-nél és az ACFLY-nál **Pozíció**. Az asszisztens a jármű saját módjainak listáját olvassa. Ha olyan módot kér, amely a járművén nincs meg, például multikopteren az Utazást, azt megmondja, és megnevezi a legközelebbi saját módját.

## Javasolt változtatások

Ha a válasz változtatás, az asszisztens kártyán mutatja, **Javasolt változtatás · nincs elküldve** jelöléssel:

- a paraméter, a jelenlegi értéke és a javasolt érték, valamint az, hogy mit jelent mindkettő
- a mértékegység, és az **Újraindítás szükséges** jelzés, ha a jármű csak újraindítás után használja az új értéket
- hogy miért javasolja a változtatást
- figyelmeztetések, ha számítanak: a jármű élesítve van, az érték kalibrációs eredmény, a port az USB-port, vagy a változtatás kikapcsolná a MAVLinket azon a porton, amelyen keresztül csatlakozik

A MavCraft minden javaslatot ellenőriz, mielőtt megmutatja a kártyát. A paraméternek léteznie kell a járművén, nem lehet csak olvasható, és az értéknek a tartományon belül kell lennie, és a megengedett lehetőségek egyikének kell lennie. Például az ArduPilotban nincs 57000 baud-sebesség, ezért az asszisztens 57600-at javasol (`57` értékként tárolva), és megmondja, miért.

### Átnézés és írás

Nyomja meg a kártyán az **Áttekintés a Paraméterekben** gombot. A MavCraft a Param. oldalt megnyitja, a paraméterre szűrve, a javasolt értékkel mentetlen szerkesztésként, amelyet **az asszisztenstől** jelöl.

![A Param. oldal a javasolt értékkel mentetlen szerkesztésként, az asszisztenstől jelölve, és az Írás gombbal](https://docs.uavmatrix.com/hu/assets/images/ai-assistant-params-c478de8f8dfcbf8df8f326aaf24f4c80.webp)

Ellenőrizze az értéket, majd nyomja meg az **Írás** gombot, hogy elküldje a járműnek. Ha inkább elvetné, nyomja meg az értékben lévő **×** gombot. Amíg nem nyomja meg az **Írás** gombot, semmi nem íródik fel. A kártyán lévő **Elvetés** figyelmen kívül hagyja a javaslatot.

### MavCraft-beállítások

Egyes kérések magára a MavCraftra vonatkoznak, nem a járműre: „mozgassa a riasztásokat az ablak tetejére”, „a magasságot lábban mutassa”, „műholdas térkép”, „nagyobbítsa a szöveget”. Az asszisztens ismeri a MavCraft saját beállításait, azok jelenlegi értékeit és minden választást az alkalmazásban látható néven, és ezeket a számítógépén az Ön helyett megváltoztatja:

- A mindennapi beállítások (a felugró ablak helye és a szöveg mérete, a mértékegységek, a téma, a nyelv, a felület mérete, a térkép, a videó, a tervezési alapértékek és így tovább) azonnal változnak. A kártya a **Módosítva** jelzést mutatja, a **Visszavonás** gombbal visszaállíthatja, a **Megjelenítés** gombbal pedig megnyitja a panelt az adott beállításnál.
- A beállítások, amelyek eldöntik, hogy lát vagy hall-e egy figyelmeztetést (hangos riasztások, figyelmeztető hangok, melyik felugró ablak jelenik meg, akkumulátor- és kapcsolat-figyelmeztetési szintek), megvárják Önt: a kártya az **Alkalmazás** gombot mutatja, és amíg meg nem nyomja, semmi nem változik. A **Visszavonás** ott is működik.

Azokhoz a beállításokhoz, amelyeket nem tud megváltoztatni, például térképkulcsok vagy kapcsolati címek, olyan gomb tartozik, amely megnyitja a panelt, ahol a beállítás van, és oda mutat. Ezek a beállítások egyike sem jut el a járműhöz.

## Problémák diagnosztizálása

Kérdezze meg az asszisztenst, mi romlott el, például:

- „Miért nem élesedik?”
- „Miért zuhant le az előző repülésen?”
- „Miért váltott RTL-be?”
- „Túl magas volt a rezgés az előző repülésemen?”
- „Körözésben körbe-körbe száll, mit kellene ellenőriznem?”

Bizonyítékok alapján válaszol, nem találgat. Megnevezi a talált időpontokat, értékeket és üzeneteket, megmondja, mit jelentenek, és a következő lépést egy gombbal javasolja, amely a megfelelő oldalra visz. Ha a bizonyíték nem elég, megmondja, és elmondja, mit ellenőrizzen.

### Mit néz meg

- **Jármű állapota:** ugyanazok az élesítési és szenzorellenőrzések, mint a Repülés előtti ellenőrzés listában és a felső sávban, valamint a legutóbbi PreArm-üzenetek minden csatlakoztatott járműre.
- **Repülési naplók:** a `.bin` és `.ulg` naplók a **Naplók** oldalon, és a **Naplóelemzés** alatt megnyitott napló. Először a repülés összefoglalóját olvassa be (módok, hibák, failsafe-ek, események, rezgés, akkumulátor, GPS, EKF, motorkimenetek, és hogyan ért véget a repülés), majd közelebbről megnézi a lényeges pillanatot, például a lezuhanás előtti másodperceket. Egy `.tlog` telemetrianapló csak azt tartalmazza, ami a kapcsolaton elküldésre került, ezért kevesebbet mondhat.
- **Az alkalmazásnapló:** a MavCraft saját legutóbbi naplója a kapcsolat, a videó és a csatlakozási problémákhoz.
- **Módosított paraméterek:** azok a paraméterek, amelyek eltérnek az alapértelmezettől, a kalibrációs értékeket külön tartva.
- **Egy hibaelhárítási útmutató** a gyakori problémákhoz (élesítés, iránytű, GPS, EKF, rezgés, lezuhanások, failsafe-ek, akkumulátor, tápellátás, motorok, hangolás, rádió, kapcsolat, videó, missziók), a javító paraméterekkel és oldalakkal.

Ahhoz, hogy elolvassa a járművön még meglévő repülés naplóját, előbb töltse le: nyissa meg a **Naplók** oldalt, majd az **A járművön** fület, és töltse le a repülést. Az asszisztens csak ezen a számítógépen lévő naplókat olvassa.

A napló pozícióit (szélesség és hosszúság) soha nem küldi el a szolgáltatónak. Eseményeket, hibákat és olyan méréseket kap, mint a magasság, sebesség, állásszög, rezgés és akkumulátor.

## Misszió vázlatolása

Kérjen útpontokat vagy felmérést, például:

- „Mérje fel a területet a térképen 60 m-en”
- „Adjon hozzá 6 útpontot 40 m sugarú körben a home körül”
- „Repüljön folyosót ezen az úton, 50 m széles sávban”

Az asszisztens nem látja a térképet. A missziót ott helyezi el, ahol a Tervezés térkép középen van (vagy a home körül, vagy a megadott koordinátáknál), és a felméréseket ugyanazzal a felmérési eszközzel építi, mint a Tervezés nézet. A **Vázolt misszió · nincs elküldve** jelölésű kártya megmutatja a sorok számát, a távolságot, a repülési időt, a magasságot és a fotókat, és figyelmeztet az útvonal által érintett légtérre vagy a közeli repülőterekre, ugyanazzal az ellenőrzéssel, mint a Tervezés eszköztár.

Nyomja meg a **Betétel a Tervezésbe** gombot. A sorok mentetlen szerkesztésként jelennek meg a Tervezés nézetben. A felmérés szerkeszthető marad: húzza a sarkait a valódi területre, és nyomja meg a **Frissítés** gombot a felmérési panelen. Ellenőrizze a missziót, majd nyomja meg az **Írás** gombot, hogy elküldje a járműnek.

## Mit olvashat

Az asszisztens **Beállítások** fülén, a **Mit olvashat** alatt döntheti el, mit oszthat meg a MavCraft a szolgáltatóval:

| Elem | Alapértelmezés | Mi kerül megosztásra |
| --- | --- | --- |
| Járműtípus, firmware és paraméterek | Be | Paranevek, értékek és ezek dokumentációja, soros portok |
| A MavCraft GCS beállításai | Be | A térkép, a videó, a mértékegységek, a felugró ablakok, a riasztások és más alkalmazásbeállítások a jelenlegi értékeikkel, és hogy melyik panelben vannak. A Ki állapot azt is megakadályozza, hogy megváltoztassa őket |
| Jármű üzenetei, PreArm-okok és állapot | Be | A legutóbbi állapotszövegek és az élesítési és szenzorellenőrzések, hogy meg tudja magyarázni a PreArm-hibát |
| Repülési naplók és az alkalmazásnapló | Be | A repülési naplókból származó események, hibák és mérések ezen a számítógépen (soha nem pozíciók), és a MavCraft legutóbbi alkalmazásnaplója |
| A szerkesztett misszió és a térképterület | Be | Útpontok, home és a térkép középpontja, hogy missziókat vázolhasson |
| Élő telemetria és pozíció | Ki | Mód, állás, sebességek, magasság, pozíció, GPS, akkumulátor és kapcsolatminőség |

Az asszisztens csak azt látja, ami be van jelölve. Akkor kap másolatot az értékekről, amikor kérdez, és nem élő kapcsolatot a járművel. A kérdései és a megosztott értékek a kiválasztott szolgáltatóhoz kerülnek, az adott szolgáltató adatvédelmi feltételei szerint. A **Saját szerver** esetén semmi nem hagyja el a hálózatát.

## Hogyan akadályozza meg a MavCraft, hogy az asszisztens repültesse a drónt

Az a szabály, hogy az asszisztens soha nem küld semmit a repülésvezérlőnek, a MavCraftba van beépítve, nem az AI-modellre van bízva:

- Az asszisztensnek kétféle eszköze van: olyan eszközök, amelyek a MavCraft állapotának másolatát **olvassák**, és olyan eszközök, amelyek változtatást **javasolnak** kártyán. Egyedül a MavCraft saját, ezen a számítógépen lévő beállításait tudja megváltoztatni, egyenként felsorolva, mindegyiket visszavonási lehetőséggel. Nincs olyan eszköze, amely paramétert írna, missziót töltene fel, vagy parancsot küldene.
- A MavCraft azon része, amely az AI-szolgáltatóval beszél, nem fér hozzá a járműkapcsolathoz.
- Egy javasolt paraméter csak akkor lesz mentetlen szerkesztés a Param. oldalon, amikor megnyomja az **Áttekintés a Paraméterekben** gombot. Az íráshoz továbbra is az **Írás** gombját kell megnyomnia, ugyanazokkal az ellenőrzésekkel, mint bármely más paraméterváltoztatásnál. A vázolt misszió ugyanígy működik a Tervezés nézetben.
- Automatizált tesztek ellenőrzik minden kiadásnál, hogy az asszisztens kódja egyáltalán nem érheti el azokat a MavCraft-részeket, amelyek járműnek küldenek.

Ettől függetlenül az AI-válaszok tévedhetnek. Minden javaslatot olvasson el, mielőtt felírja, különösen a failsafe-ek, a soros portok és a kalibrációs értékek esetén, és a változtatásokat földön teszteljen.

## Hibaelhárítás

- **Nincs mentett kulcs:** illessze be a kulcsát az asszisztens **Beállítások** fülén, és nyomja meg a **Kulcs mentése** gombot.
- **A kulcsot elutasították:** ellenőrizze, hogy a teljes kulcsot másolta-e ki, és hogy a kiválasztott szolgáltatóé-e.
- **A modell nem található:** nyomja meg a **Kapcsolat tesztelése** gombot, és válasszon egy modellt a listából.
- **Sebességkorlátozás vagy elfogyott keret:** várjon egy kicsit, vagy nézze meg a szolgáltatója számlázási oldalát.
- **Nem találja a naplómat:** töltse le a repülést a járműről a **Naplók** › **A járművön** alatt, vagy nyissa meg a **Naplóelemzés** alatt, majd kérdezzen újra.
- **A saját szerver nem válaszol:** ellenőrizze a Szerver URL-jét, a végén lévő `/v1`-gyel együtt, és hogy a szerver fut-e, és elérhető-e ezen a számítógépen.

Source: https://docs.uavmatrix.com/hu/mavcraft/ai-assistant/
