# Változásnapló

> Mi változott az UAVcast-Pro v6 egyes kiadásaiban: a v6.0.0 Rust-átírástól a felvételen, a repüléselemzésen és a hangon át az NTRIP-es RTK-ig és a Fleet Managerig.

Az UAVcast-Pro összes v6-os kiadása, a legújabbtól a legrégebbi felé. Frissítsen a **Alkalmazás → Alkalmazás frissítése** menüpontból, vagy futtassa újra a telepítőt.

## v6.6.7 (2026. dec. 30.)

**Újdonságok**

- **Hálózati (IP) kamerák**: IP-kamera vagy gimbal, amely RTSP-t küld, a drón Ethernet portján vagy kapcsolón keresztül, mostantól ugyanúgy hozzáadható, mint bármelyik másik kamera. A **Kamera → Kamerabeállítások** menüben mindkét kameraváltó **Hálózati kamera (RTSP)…** lehetőséget kínál. A párbeszédablak kitölti a címet az SIYI, ViewPro, Hikvision, Dahua, Axis és más kamerákhoz, a **Kapcsolat tesztelése** pedig megmutatja, mit küld a kamera, vagy mi a hiba, és mit érdemes ellenőrizni. A hálózati kamera használja a földi állomások listáját, a közvetlen kapcsolatot, az élő előnézetet, a felvételt, a kettős adatfolyamot és az RC-váltást (két kamera közötti váltás a rádióvezérlő kapcsolójával), és USB- vagy CSI-kamera mellett is működik. A H.264 és H.265 videó változtatás nélkül megy tovább, a drónon nincs újrakódolás. Ilyenkor a nem alkalmazható képbeállítások el vannak rejtve, és a(z) **Újrakódolás a drónon** visszahozza őket. A drón indításkor megvárja a kamerát, és magától újra csatlakozik. A Kamera oldal minden hálózati kamera állapotát megmutatja, és azt is, miért nem küld. A kamera jelszava a drónon marad, és többé nem jelenik meg. A hálózati kamera hangja egyelőre nem megy tovább. Lásd: [Hálózati (IP) kamerák](https://docs.uavmatrix.com/hu/uavcast-pro/camera/network-camera/).

**Továbbfejlesztések**

- **Flottakezelés oldal**: az oldal egyetlen feladat köré épült újjá, a drón összekapcsolására a Fleet Managerrel. A kód túléli az oldal újratöltését, jelzi, ha lejárt, és a kóddal együtt nyitja meg a Fleet Managert. A **Csatlakozva** most azt jelenti, hogy a Fleet Manager valóban hallja a drónt, nem csak azt, hogy a drón párosítva van. Lásd: [Flottakezelés párosítása](https://docs.uavmatrix.com/hu/uavcast-pro/fleet-pairing/).

**Javítások**

- Internetkimaradás után a drón leállhatott a jelentéssel a Fleet Managernek, amíg újra nem indították. Most már magától újra jelent, amikor visszatér az internet.

## v6.6.6 (2026. dec. 25.)

**Újdonságok**

- **36 nyelv**: a UAVcast-Pro mostantól 10 helyett 36 nyelven érhető el. Az újak: arab, bolgár, cseh, dán, filippínó, finn, francia, görög, héber, hindi, horvát, indonéz, japán, koreai, litván, magyar, maláj, német, norvég, román, svéd, szerb, szlovák, thai, ukrán és vietnámi. A többi nyelvben még angolul maradt szövegeket is lefordítottuk, például a Flottakezelés oldalon. A dátumok és a számok a választott nyelvet követik, az arab és a héber pedig jobbról balra jelenik meg. A drón által küldött néhány üzenet, például hogy miért nem sikerült a kapcsolat a repülésvezérlővel, továbbra is angol nyelvű.
- **Új nyelvi menü**: a bejelentkezési oldal, a felhasználói menü és az Alkalmazás oldal mostantól ugyanazt a menüt használja, minden nyelv mellett zászlóval és keresőmezővel. A korábban kiválasztott nyelv megmarad.

**Továbbfejlesztések**

- A hosszú szövegek már nem tolják ki a látható területről a gombokat és mezőket a kamera, a repülésvezérlő, az NTRIP, a flottakezelés, a földi állomások és a repülési térkép oldalain. Telefonon most már elérhetők a repülési térkép azon eszközei, amelyek a képernyőn kívül voltak.
- Az Alkalmazás oldal csak akkor kínál frissítést, ha az újabb a meglévő verziónál. A béta verziót futtató drónnak már nem kínál fel frissítésként régebbi stabil verziót.

**Javítások**

- **Az elveszett mikrofon csak a saját kameráját némítja el**: kettős adatfolyamnál az egyik kamera kihúzása mindkettő hangját elvette, és megszakította a másik kamera képét, a hang pedig a következő újraindításig nem tért vissza. Most a másik kamera képe és hangja megmarad, az elveszett mikrofon pedig magától visszatér, amikor újra csatlakoztatják. A Kamera oldal csak annál a kameránál mutatja a hanghibát, amelyik elvesztette a mikrofonját.
- Ha a drón nem érte el a frissítési kiszolgálót, az Alkalmazás oldal azt írta, hogy a legújabb verzión van. Most ez áll ott: **Nem lehet frissítéseket keresni**, egy **Újra** gombbal.

## v6.6.5 (2026. dec. 22.)

**Újdonságok**

- **AAC hang**: a Kamera oldal Hang szakaszában új **Formátum** beállítás van, **Opus** (alapértelmezés) vagy **AAC**, az 1. és a 2. kamerához. Válassza az AAC-t, ha egy adatfolyam-kiszolgáló vagy lejátszó nem támogatja az Opust. Egy RTMP-kiszolgáló így újrakódolás nélkül át tudja venni a drón RTSP-képét és hangját. Az AAC-t a felvételeknél és a földi állomásoknak küldött hangnál is használjuk, és az Opusnál valamivel nagyobb késleltetést ad. Az élő előnézetben mindkét formátummal van hang. Az AAC lejátszásához a MavCraftnak frissnek kell lennie. Lásd: [Opus vagy AAC kiválasztása](https://docs.uavmatrix.com/hu/uavcast-pro/camera/audio/#aac).

## v6.6.4 (2026. dec. 18.)

**Újdonságok**

- **Kamerahang a közvetlen kapcsolaton**: ha egy kamera hangja be van kapcsolva, és a **Közvetlen kapcsolat** is be van kapcsolva, a MavCraft most már a hangot is megkapja, akkor is, ha a **Hang küldése a földi állomásoknak** ki van kapcsolva. A MavCraft akkor játssza le, ha az adott videónál bekapcsolja a hangot. A hangot csak azok a földi állomások kapják meg, amelyeket videóhoz jóváhagyott.
- **Hang a 2. kamerához**: kettős adatfolyamnál a Hang szakaszban most már ott van a **Hang az 1. kamerával** és a **Hang a 2. kamerával** beállítás. A 2. kamera használhatja a saját mikrofonját, bármely más rögzítőeszközt, a teszthangot vagy a **Ugyanaz a hang, mint az 1. kameránál** beállítást. Hangja a 2. kamera előnézetében szól, és minden földi állomásra a 2. kamera videóportja + 2 portján (alapértelmezésben 5603) megy. Minden előnézet a saját hangszintjét mutatja.
- **Tükrözés és forgatás mindkét kamerához** váltási módban (két kamera, egyszerre az egyik megy): a Kamera oldalon mindkét kamera beállításai látszanak, az éppen küldött kameránál **ÉLŐ** címkével, így a 2. kamera anélkül tükrözhető, hogy előbb átváltana rá.
- **Minden oldal a saját nyelvén**: nyelvenként mintegy 530 szöveg volt még angolul (a Kamera, a Műszerfal, a Repülésvezérlő, a földi állomások, a VPN, az Alkalmazás és a bejelentkezési oldalak). Most mind a tíz nyelvre le van fordítva, ahogy a repülési módok neve, leírása és a megerősítő párbeszédpanelek is a repülési térképen. Frissítés után a böngésző azonnal betölti az új fordításokat.

**Továbbfejlesztések**

- **A frissítések többé nem fagyasztják le az oldalt**: a frissítési képernyő „Stopping UAVcast services...” üzenetnél (14%) megállt a telepítés végéig, a sikertelen telepítés pedig megszakította a weboldalt és a repülésvezérlő-kapcsolatot. Most minden tovább fut a frissítés telepítése alatt, a végén pedig minden szolgáltatás egyszer újraindul az új verzióval, így a telemetria és a videó csak néhány másodpercre áll meg. A folyamatjelző utoléri, ha az oldal kihagyott egy részt.
- **Nincs csatlakoztatott kamera**: a kamera most már egy kamerára vár, ahelyett hogy tízmásodpercenként újraindulna, így a Kamera oldal és a műszerfal nem vált többé **ÉLŐ** és leállt állapot között. A Kamera oldalon a **Kamerára várakozás** felirat látszik, a műszerfalon a **Nem található kamera**, és a közvetítés magától elindul, amint kamera csatlakozik.
- **Műszerfal**: a repülésvezérlő csatlakoztatott állapotában való megnyitás után az első másodpercekben nincs hamis **A kapcsolat leállt** és **1 probléma** üzenet. Az üzemidő az „1 h 44 min” alakban jelenik meg, a korábbi „0 days 1 hours 44 minutes” helyett. A CPU neve már nem ismétli meg a gyártót („Intel Intel(R) …”).
- **Repülési módok**: az ArduPlane most a **Kézi** és a **Gyakorlás** módot listázza, az ArduSub a **Kézi** módot, a tízrotoros drónok pedig kapnak módlistát.
- **Hálózatok**: ha az **Interfészek az adatfolyamokhoz** lista üres, az oldal megmagyarázza az okát: a NetworkManager ezen a kártyán egyetlen interfészt sem vezérel, ezért a videó és a telemetria a rendszer alapértelmezett útvonalát használja.
- A Repülésvezérlő oldal **Műveleti naplók** részét már nem tölti meg misszió-fájl üzenetekkel minden alkalommal, amikor megnyílik a repülési térkép.
- A telepítő már nem áll le az első lépésnél azokon a rendszereken, amelyeken nincs `ping` parancs.

**Javítások**

- Az ArduPilot minden csatlakozáskor a „No ap_message for mavlink id (252)” üzenetet mutatta, és ezt minden földi állomásnak továbbította. Az UAVcast-Pro már nem kér olyan adatfolyamokat, amelyekkel az ArduPilot nem rendelkezik.
- Az **RTL** parancsot tengeralattjárón mindig elutasította; most a Surface módra vált. A **Korl. körözés** parancsot roveren mindig elutasította; most a Loiter módra vált.
- A HDOP és a VDOP értéke 100-szor nagyobbnak látszott (például 121.00 az 1.21 helyett), a térképkártya pedig HDOP-ot méterben jelölt.
- A magasság és az emelkedési sebesség a földön „-0.0” értéket mutathatott.
- Repülőgépeknél a HUD légsebesség-doboza nem a középvonalon állt, és a „GS” a skála fölé került.
- A repülésvezérlő kapcsolat-ellenőrzése kétszer mutatta a port nevét, például „Hardware UART (ttyS0) (ttyS0)”.
- A **Támogatott eszközök** hivatkozás a Modem oldalon nem működött, a PPP-mezők pedig zsúfoltak voltak.

## v6.6.3 (2026. dec. 17.)

**Továbbfejlesztések**

- **A kettős adatfolyam folytatódik, ha az egyik kamera kiesik**: két USB-kamera esetén az egyik kihúzása (vagy repülés közben lazán rázkódó csatlakozó) mindkettőt leállította, az első kamera pedig csak akkor tért vissza, ha a másodikat kézzel eltávolították. Most csak az elveszett kamera áll le. A másik továbbra is küldi az adatfolyamot minden földi állomásnak és az előnézetének, a hang pedig nem áll meg. Az elveszett kamera magától visszatér, amint újra csatlakoztatják, akkor is, ha másik `/dev/video` eszközként tér vissza. Az a kamera, amely hiányzik vagy indításkor nem nyitható meg, már nem akadályozza meg a másik indulását.
- **A kameralista naprakész marad**: a Kamera oldal kameralistája frissül, amikor kameramenüt nyit, és 15 másodpercenként, így a később csatlakoztatott kamera megjelenik a **Kamera hozzáadása** listában.
- **Tükrözés USB-kameráknál**: a **Vízszintes tükrözés** és a **Függőleges tükrözés** most már a Kamera oldalon (és a kettős adatfolyam beállításainál) is megvan USB-kamerákhoz, nem csak a Raspberry Pi kameráknál. Ha a kép tükrözött, és a szöveg visszafelé olvasható, kapcsolja be a **Vízszintes tükrözés** beállítást.
- **Érthetőbb forgatás**: a **Forgatás** gombok most azt mutatják, hogyan van felszerelve a kamera, a hátuljától nézve: **Egyenesen**, **Jobbra fordítva**, **Fejjel lefelé** vagy **Balra fordítva**, egy kis képpel. A videó egyenesre van visszaforgatva.

**Javítások**

- Hardveres (GPU-s) videófeldolgozásnál a forgatás elveszett, ha tükrözés is be volt kapcsolva, így 180° plusz a **Vízszintes tükrözés** csak a tükrözést adta. Most a forgatás és a tükrözés is érvényesül, ahogy a szoftveres feldolgozásnál is.

## v6.6.2 (2026. dec. 14.)

**Javítások**

- **Élő előnézet Raspberry Pi-n**: a Kamera oldal előnézete Raspberry Pi-n és más arm64-es kártyákon a „could not load reader.js” üzenetet mutatta, és nem játszott le semmit. Ez újra működik, az előnézet pedig magától újrapróbálkozik, ha a lejátszó először nem tölt be, akkor is, ha egy ablak a régi hibát tárolta a gyorsítótárában.
- **Akadozásmentes videó USB-kameráknál, automatikus képkockasebességgel**: az automatikus beállítás olyan nyers módot is választhatott, amelyen a kamera csak 5 fps-sel megy (gyakori 1080p-nél USB 2.0-n), így a videó akadozott, és bármely elveszett csomag után több másodpercre megfagyott. Az automatikus beállítás most ugyanakkora méretben MJPEG-et használ, legfeljebb 30 fps-es legjobb sebességgel, és másodpercenként küld egy kulcskockát, hogy a kép gyorsan helyreálljon.
- A Kamera oldal **Élő diagnosztika** része minden földi állomásnál a valódi bitrátát és küldési állapotot mutatja. Korábban az állomások mintegy 1 kbit/s-ot és **Nincs küldés** állapotot mutathattak, miközben a videó már ki is ment.

## v6.6.1 (2026. dec. 13.)

**Újdonságok**

- **Aláírt frissítések**: minden UAVcast-Pro-frissítést mostantól az UAVmatrix ír alá, és a drón az aláírást ellenőrzi, mielőtt bármit eltávolítana vagy kicsomagolna. Az a frissítés, amely nem megy át az ellenőrzésen, vagy más csatornára, kártyatípusra vagy verzióra készült, visszautasításra kerül, a drón pedig tovább futtatja a meglévő verziót. A telepítőparancs is ellenőrzi az aláírást.

**Továbbfejlesztések**

- Ha a frissítés nem sikerül, az Alkalmazás oldal most megmondja az okát: a letöltés nem sikerült, a csomag nem ment át az aláírás-ellenőrzésen, vagy a telepítés félúton leállt.

## v6.6.0 (2026. dec. 11.)

**Újdonságok**

- **Közvetlen kapcsolat**: repüljön a MavCraft-tal 4G/5G-n bárhonnan, VPN beállítása nélkül. Kapcsolja be a **Földi állomások → Közvetlen kapcsolat** menüben, illessze be a drón **Connect ID** azonosítóját a MavCraftba, majd hagyja jóvá a földi állomást úgy, hogy beírja a megjelenő hatjegyű kódot. A kapcsolat végpontok között titkosított (posztkvantum kulcscserével), és közvetlenül, peer-to-peer módon működik; az UAVmatrix szerver csak bemutatja a két végpontot, és továbbítja a forgalmat, ha a közvetlen útvonalat blokkolják. A bekapcsoláshoz admin fiók kell, és a kapcsolat egy admin fiók nélküli drónon kikapcsolva marad.
- **Földi állomások** átalakítva: az IP-célok egy táblázatban vannak, soronként be- és kikapcsoló kapcsolóval, és egy oldalsávban lehet egyet hozzáadni vagy szerkeszteni, a Mission Planner, a QGroundControl és a MavCraft előbeállításaival. A **Melyikre van szüksége?** egy animált ábrát nyit meg, amely az IP-célokat és a Közvetlen kapcsolatot magyarázza.
- A **Műszerfal** élő kapcsolati útvonalként lett átalakítva: repülésvezérlő és kamera, ez az eszköz, az egyes hálózatok (mobil, Ethernet, Wi-Fi, VPN), majd a földi állomások és az RTK, mindegyik állapotával és azzal, hogy mi közlekedik közöttük. Alatta található az interfészenkénti hálózati forgalom, a memória és a tárhely.
- **Interfészek az adatfolyamokhoz** a Hálózatok oldalon: válassza ki az Ethernet, a Wi-Fi és a mobil sorrendjét, kapcsoljon ki egy interfészt, és használja az **Automatikus átkapcsolás** beállítást, hogy kihagyja azt az interfészt, amelyen nincs internet. Mentett sorrend nélkül az Ethernet és a modem most a Wi-Fi elé kerül, így az adatfolyam nem marad otthoni Wi-Fin, amikor modem van csatlakoztatva.
- A **VPN**-nek saját oldala van a **Hálózatok → VPN** menüpont alatt, egy 1-2-3 lépéses beállítással a ZeroTierhez vagy a Tailscale-hez, valamint a drón VPN-címe másolás gombbal.
- A **Kamera** oldal átalakítva: minden beállítás egy listában van, a jobb oldalon rögzítve az élő előnézet, az adatfolyam állapota és az, hogy hová megy a videó.
- **Hardveres videókódolás**: ha a kártyának van GPU-ja vagy videókódolója, a kamera azon kódolja a H.264-et (Intel/AMD VA-API, NVIDIA, Jetson, Rockchip, Raspberry Pi 4 USB-kameráknál és más V4L2-kódolóknál), ami sokkal kevesebb CPU-t használ. Az UAVcast-Pro ellenőrzi, hogy a kódoló tartja-e a képkockasebességet, különben szoftveres kódolásra vált. Az új **Enkóder** beállítással választható ki; a Kamera oldal megmutatja, melyik van használatban és miért.
- **Élő diagnosztika** a Kamera oldalon: a kamera CPU-ja, a képkockasebesség és a bitráta a beállításokhoz mérve, mit küld a kamera, az eldobott kameraképkockák, a használt kódoló, és minden földi állomás küldési állapota.
- **Élő előnézet** lejátszó kisebb késleltetéssel: mutatja az aktuális késleltetést, és ha lemaradna, magától utoléri.
- **Vezérlő neve**: nevezze el minden drónt az **Alkalmazás → Vezérlő neve** menüpontban. A név a felső sávban és a böngészőlapon látszik, és elküldi a Fleet Managernek és a MavCraftnak.
- Az **Alkalmazás** oldal átalakítva, egyértelmű licencüzenetekkel: minden probléma (ismeretlen kulcs, az összes eszközhely foglalt, lejárt, nincs internet) megmondja, mi történt, és megadja a javító gombot. A **Kulcs módosítása** a jelenlegi teljes kulccsal indul (csak adminoknak).
- Új **bejelentkező oldal**: a Tab billentyűvel közvetlenül a felhasználónévről a jelszóra lehet lépni, az **Alt+F8** megjeleníti vagy elrejti a jelszót, és a friss telepítés az admin fiók létrehozását kéri.
- **Repülési térkép**: minden járműnek van ikonja a vázának típusához (quad, hexa, octo, heli, plane, VTOL, rover, boat, sub és más), a kapcsolatát vesztett jármű pedig az utolsó pozíciójánál elszürkül, és **Nincs kapcsolat** jelölést kap.

**Továbbfejlesztések**

- A **kamera magától elindul** újraindítás vagy frissítés után. A **Leállítás** állapot megmarad, amíg meg nem nyomja az **Indítás** gombot, a kamerabeállítások módosítása pedig kézi újraindítás nélkül érvényesül.
- Egy lassú földi állomás már nem tartja fel a többi állomás videóját vagy az élő előnézetet.
- **USB-kamerák**: a kamera csak MJPEG-ként kínált módjai most már működnek, és 5, 10 és 15 fps is választható.
- **Repülésvezérlők USB-soros kábeleken** (FTDI, CP210x, CH340, PL2303) megbízhatóbban működnek: a telepítő megakadályozza, hogy a modemkezelő és a braille-illesztőprogramok lefoglalják őket, és alacsonyabb FTDI-késleltetést állít be. x86-os számítógépeken a **Soros automatikus** először az USB-soros kábeleket próbálja, és az üres soros portokat már nem kínálja fel.
- Az UAVcast-Pro mostantól **teljesen Rustban** fut a dronon (sem Node.js, sem Redis, sem Python nem kell), a letöltés pedig körülbelül 25 MB-tal kisebb.
- Új telepítő a terminálban: lépéslista folyamatjelzővel, összefoglaló a webcímmel a végén, és egyértelmű hibakártya, ha valami nem sikerül.
- Régebbi verzióra való visszalépés az Alkalmazás oldalról vagy a telepítővel újra működik.
- A **Másolás** gombok működnek, ha az UAVcast-Pro sima `http://` kapcsolaton át van megnyitva. Ha a böngésző mégis blokkolja a másolást, a szöveg automatikusan ki lesz jelölve.
- A **Nyelv** beállítás friss telepítésnél már nem üres, ha a böngésző nyelve nem tartozik a tíz támogatott nyelv közé.
- A naplóletöltésekben lévő diagnosztikai fájl több rendszer-, USB-, videóeszköz- és SSH-adatot tartalmaz a támogatáshoz.
- Az átalakított oldalak az oldalsávban **Új** címkét kapnak, amíg meg nem nyitja őket.
- A vezetett körbevezetés megszűnt.

## v6.5.3 (2026. dec. 4.)

**Újdonságok**

- **RTSP-adatfolyam** kapcsoló a Kamera oldalon, opcionális felhasználónévvel és jelszóval. Más eszközök csak akkor kérhetik le a videót RTSP-n (8554-es port), amíg a kapcsoló be van kapcsolva, és ha van beállított felhasználónév, be kell jelentkezniük. A böngészőben látható élő előnézetet ez nem érinti. **Frissítés után az RTSP ki van kapcsolva**: ha egy felvevő számítógép, videólejátszó vagy földi állomás RTSP-n kéri le a videót, kapcsolja be az **RTSP-adatfolyam** beállítást.
- **Failsafe-riasztás a Fleet Managerben**: ha a repülésvezérlő failsafe-et aktivál, a drón jelenti azt, és a Fleet Manager megjeleníti a **Failsafe aktív** üzenetet az okkal együtt, például *Rádió failsafe*. A riasztás megszűnik, amikor a repülésvezérlő törli a failsafe-et.
- **Légsebesség repülőgépeknél és VTOL-oknál**: a pilótafülke-nézet és a repüléselemző lejátszó először a légsebességet, alatta a talajsebességet mutatja. 3D-s GPS-jel nélkül a talajsebesség megbízhatatlanként van jelölve.

**Továbbfejlesztések**

- A **Csak olvasható** földi állomások már semmit nem változtathatnak a járművön: a paraméterírások, a misszió-feltöltések, a parancsok és az RC-felülírás tőlük le van tiltva. Korábban a Csak olvasható nem tiltotta a paraméterírást.
- A telepítő mostantól **bármely arm64-es kártyán** működik (Jetson, Orange Pi, Banana Pi és mások), nem csak Raspberry Pi-on. A Raspberry Pi kamera-csomagok és a soros port beállítása csak Pi-n kerül alkalmazásra.
- Az Alkalmazás oldal egyéni **Szerver port** beállítása frissítéskor megmarad (a korábbi verziók 80-ra állították vissza). Csak 80 és 65535 közötti egész portszámok fogadhatók el.
- Az **Eltávolítás** újra működik. Megerősítést kér, és megtartja a repülési felvételeket, hacsak nem adja hozzá a `--delete-recordings` kapcsolót.
- **RTK**: a nagy korrekcióüzenetek (például sok műholddal rendelkező MSM7) most már átjutnak a GPS-hez, ahelyett hogy eldobnák őket.
- Ha a bejelentkezés lejárt, az UAVcast-Pro most azt írja ki: **Kijelentkeztették**, megnyitja a bejelentkező oldalt, majd visszairányítja arra az oldalra, ahol járt. Korábban ilyenkor nem kapcsolódó hibák jelentek meg, például **„Nincs elegendő jogosultság”**.
- A kézzel beállított 2. kamera videóportja megmarad, amikor a Fleet Manager frissíti a földi állomások céljait.
- A dokumentáció hivatkozásai javítva.

## v6.5.2 (2026. nov. 21.)

- Javítva: a kamera engedélyezésekor megjelenhetett a **„Nincs elegendő jogosultság”** üzenet.
- Javítva: a kamera leállt, amikor az **élő előnézet** ki lett kapcsolva, miközben a felvétel be volt kapcsolva. A földi állomásnak küldött videó most tovább fut, az előnézet és a felvétel pedig magától visszatér, amint a videószerver ismét elérhető.
- Javítva: a kameraszolgáltatás egy automatikus videó-újraindítás után beragadhatott, és csak a szolgáltatás kézi újraindításával állt helyre.

## v6.5.1 (2026. nov. 16.)

**Újdonságok**

- **Kamerafelvétel**: rögzítse az 1. és a 2. kamerát egy kattintással a repülési térképről, vagy automatikusan, amíg a drón élesítve van. A rögzítés a már kódolt adatfolyamot használja, így nem terheli extra CPU-val, és soha nem szakítja meg a földi állomásnak küldött élő videót.
- **Tárhelykezelés**: rögzítés a belső lemezre vagy USB-meghajtóra vagy SSD-re, szabad hely tartalék megtartása, és a legrégebbi felvételek automatikus törlése, mielőtt a lemez megtelne (vagy a rögzítés helyett leáll).
- **Kamera → Felvételek** oldal: minden repülés a videójával és telemetriájával, előnézeti képekkel, rögzítés közben élő jelvénnyel, MP4-letöltésekkel, valamint törléssel (csak videó, vagy videó és telemetria).
- **Repüléselemző lejátszó**: egy repülés videója a térképi útvonallal, a pilótafülke-nézettel és a repülési adatokkal egy idővonalon, élesítés/lefegyverezés és repülési mód jelölőkkel, 0.5×–4× sebességgel és két kamerás elrendezésekkel.
- **Telemetria rögzítése** beállítás: élesítve (alapértelmezés), mindig, amíg csatlakoztatva van, vagy ki.
- **ÉLESÍTÉS / LEFEGYVERZÉS** gomb a repülési térképen, mindig megerősítéssel. A repülésvezérlő saját biztonsági ellenőrzései továbbra is döntenek.
- **Üzenetek** lista a repülési térképen: minden repülésvezérlő-üzenet, a jelenlegi élesítés előtti hibák külön megjelenítve. A csomagokban érkező üzenetek már nem vesznek el.
- **Automatikus APN**: hagyja üresen az APN-mezőt, és az UAVcast-Pro megkeresi a SIM-kártyához megfelelőt, és megjegyzi.

**Továbbfejlesztések**

- A **Misszió törlése** most törli a missziót a repülésvezérlőről, és megvárja a megerősítést; korábban csak a térképen rejtette el.
- Az **AGL** magasság most a felszállási ponthoz képesti magasságot mutatja (korábban a tengerszint feletti magasságot mutatta).
- A **pilótafülke-nézet** átalakítva, hogy semmilyen panelméretnél ne fedjék egymást a szövegek; az oldalpanelen látható fogantyú van az átméretezéshez.
- A **kameraablak** átalakítva: megtartja a kamera saját formáját (fekete sávok nélkül), a vezérlők pedig az egérmutató fölé érve jelennek meg.
- **Alacsonyabb videókésleltetés Raspberry Pi 5-ön**: körülbelül fele CPU-használat, nincs képkocka-pufferelés, és teljes képkockasebesség CSI-kameráknál.
- Az élő előnézet magától helyreáll, ha a videószerver újraindul.
- A **Csak olvasható felhasználók** mindent megnézhetnek, de már nem irányíthatják a drónt vagy a felvételeket.
- A modem automatikus csatlakozása javítva Ubuntun és más netplan-rendszereken; a csatlakoztatott modem most alapértelmezés szerint magától csatlakozik.
- Stabilabb modemkapcsolatok, beleértve azokat a modemeket is, amelyek internetcím nélkül csatlakoztak.
- A modem oldal az adatait már megnyitáskor megjeleníti.
- A telepített verzió az oldalsávban látszik.

## v6.5.0 (2026. nov. 9.)

- Új **kamerahang**: hang USB-mikrofonról vagy USB-kamera beépített mikrofonjáról, Opus-formátumban kódolva. Ha a kamerának van saját mikrofonja, az automatikusan kiválasztódik.
- A hang az **élő előnézetben** is megjelenik (a lejátszó némításának feloldásával hallható), és minden földi állomásnak külön RTP/Opus-adatfolyamként küldhető a **Videóport + 2** porton, GStreamer- vagy VLC-fogadókhoz.
- Új **hangjelző** a Kamera oldalon: élő szintmérő, az aktív eszköz, és közérthető ok, ha a hang nem tudott elindulni. A hibás mikrofon soha nem szakítja meg a videót.
- Olyan kamera kiválasztása, amely nem tudja a beállított felbontást biztosítani, már nem állítja le a videót: az adatfolyam a legnagyobb támogatott méretre vált, a napló pedig megmondja, melyik felbontást kell választani.
- Végzetes videóhiba esetén a feldolgozási lánc most automatikusan újraindul.
- **Gyorsabb NTRIP/RTK-helyreállás**: rövid internetkiesés után a korrekciók másodperceken belül folytatódnak, nem pedig akár 18 percen belül. A néma szerverkapcsolatot 15 másodpercen belül észleli, és újracsatlakozik.
- **A telemetria-kapcsoló mostantól teljesen szabályozza a hozzáférést**: a telemetriaútválasztó már nem fogad TCP-kapcsolatokat az 5760-as porton, így a telemetria kikapcsolt földi állomás nem kap adatot. Ha TCP 5760-on csatlakozott, adja hozzá a számítógépét földi állomásként, és UDP-n csatlakozzon.
- A földi állomásnál a **Végpont engedélyezése** kikapcsolása mostantól a videót és a hangot is leállítja, nem csak a telemetriát.
- A repülési térkép világos és sötét rétegei már nem mutatják a „API key required” üzenetet.
- A magasságcímkék légiközlekedési kifejezésekre lettek átnevezve: **Rel → AGL** és **MSL → AMSL**.
- Javítva: a szolgáltatásműveletek (élő előnézet kapcsolója, kamera indítása és leállítása) hibáztak fejlesztői telepítéseken.

## v6.4.3 (2026. okt. 2.)

- **A repülésvezérlő-kapcsolat megbízhatóbbá lett átalakítva**: a kapcsolat magától újracsatlakozik a repülésvezérlő újraindítása, egy USB-hiba vagy a későbbi bekapcsolás után.
- Új **automatikus port és baud-ráta** (alapértelmezés, frissítés után is): az UAVcast-Pro megtalálja a repülésvezérlőt, megjegyzi, mi működött, és követi, ha az eszköz neve megváltozik.
- Új **Automatikus észlelés** gomb és élő **Kapcsolat-ellenőrzés** a Repülésvezérlő oldalon, amely lépésenként mutatja, megtalálható-e az eszköz, érkeznek-e az adatok, és eljut-e a telemetria minden földi állomásra, az első talált problémához közérthető javítással.
- A telemetria és a videó **bekapcsoláskor internetre várakozás nélkül indul**, és amint a kapcsolat létrejön, elkezdi az adatfolyamot, bármeddig tart is a modem.
- Átalakított **műszerfal-állapotkártya** az összesített állapotösszefoglalóval, a GPS-jel típusával, az akkumulátorral, a mobiljel-erősséggel, a földi állomások forgalmával és a tápellátási (alulfeszültség) figyelmeztetéssel.
- A **naplóletöltések** mostantól tartalmaznak egy `diagnostics.txt` pillanatképet (beállítások, soros portok, tápellátási és USB-események).
- A vezérlőtípus-választás megszűnt (csak ArduPilot); a kapcsolati beállítások újraindítás nélkül azonnal érvényesülnek.

## v6.4.2 (2026. júl. 26.)

- Megbízhatóbb telepítés alacsony fogyasztású kártyákon (Pi Zero 2 W), reális időbecsléssel.
- Teljes, tartós naplózás minden szolgáltatásban, a letölthető naplóarchívumba csomagolva, és érthetőbb repülésvezérlő-kapcsolati naplózás.
- Javítva: a hiányzó vagy érvénytelen célzott IP-cím megszakíthatta a repülésvezérlő-kapcsolatot. Az ilyen címek most a felületen elutasításra kerülnek, a telemetriaútválasztó pedig kihagyja őket.

## v6.4.1 (2026. júl. 9.)

- Új **kettős kamerás adatfolyam**: két kamera egyszerre továbbítható, mindegyiknek saját felbontással, FPS-sel és bitrátával.
- Új **CPU-terhelésjelző** a Kamera oldalon, amely figyelmeztet, ha a szoftveres H.264-kódolás a határához közelít.
- A **repülési térkép** minden aktív adatfolyamhoz egy videóablakot mutat, amelyeket a térkép alján fülekként el lehet rejteni.
- A telepítő feloldja az átnevezett kamera-csomagokat (`rpicam-apps` → `rpicam-apps-core`) és a GStreamer-bővítményeket, így javítva a telepítést az újabb Raspberry Pi OS-en és Debianon.
- A CSI-adatfolyam GStreamer x264 feldolgozási láncra vált, ha az rpicam-apps nem támogatja a H.264-et (Raspberry Pi OS Lite / Debian trixie Pi 5-ön).
- A több kamerás és a kettős adatfolyam megbízhatóan indul minden támogatott operációs rendszeren, automatikus helyreállítással, ha az adatfolyam megakad.
- A nem támogatott felbontások már nem akadályozzák meg a kamera indulását (az **Igazítás az 1. kamera felbontásához** beállítással együtt is): a rögzítés visszavált, a kimenet pedig átméretezésre kerül.

## v6.4.0 (2026. máj. 20.)

- Új **Adatfolyamok** oldal: egyéni telemetriai műszerfalak diagramokkal, mérőórákkal, miniatűr grafikonokkal és számkártyákkal, amelyek bármely MAVLink-értékhez vagy `NAMED_VALUE_FLOAT` jelhez köthetők. Több kártya, húzással és átméretezéssel állítható elrendezés, az előzmények az oldal újratöltése után is megmaradnak.
- Új **Telemetria-injektorok** (Repülésvezérlő → Injektorok): külső szenzoradatok betáplálása a MAVLink-adatfolyamba HTTP-n, UDP-n vagy soros porton, `NAMED_VALUE_FLOAT` / `NAMED_VALUE_INT` formában. A figyelők rendszerindításkor elindulnak a webes felület megnyitása nélkül.
- Új **NTRIP / RTK** fül: csatlakozás NTRIP-szerverhez, csatlakozási pontjainak böngészése, és RTCM-korrekciók küldése a repülésvezérlőnek, beleértve a TLS-szervereket.
- Köszönet Bobby Russellnek a funkcióötletért és a nagy magasságú léggömbrepüléseiről érkező visszajelzéseiért, amelyek az Adatfolyamok és az injektorok ötletét adták.

## v6.3.2 (2026. ápr. 13.)

- Függőségfrissítések biztonsági és teljesítménybeli okokból (Vite, Axios, backend- és frontend-könyvtárak, Rust-csomagok).

## v6.3.1 (2026. márc. 20.)

- Javítva: a telepítő a Raspberry Pi Compute Module-on.
- Több baud-ráta-lehetőség soros telemetriához.
- Jobb hibakezelés és visszajelzés.
- Függőségfrissítések.

## v6.3.0 (2026. febr. 19.)

- Új **Flottakezelés**: csatlakoztassa az UAVcast-Pro eszközöket a Fleet Managerhez, hogy a teljes flottát egy helyről figyelje és kezelje.
- Egységes megjelenés az UAVcast-Pro, a Fleet Manager és az áruház között.
- Élő előnézet egyéni pipeline-okhoz, RTSP-adatfolyamokkal a Kamera oldalon.

## v6.2.3 (2026. jan. 12.)

- Több CSI-kamera mindegyike külön eszközként jelenik meg (például „Raspberry Pi Camera 0 - imx219” és „Raspberry Pi Camera 1 - imx708”).
- A CSI-kamerák felbontását és maximális FPS-ét a csatlakoztatott szenzor alapján észleli a rendszer.

## v6.2.2 (2026. jan. 5.)

- Oldalsávi kategóriák.
- Javítva: az alkalmazás visszaállítása adatbázis-biztonsági mentésből.
- Javított repülési térkép ikonok.
- Hivatkozás a változásnaplóra a frissítési kártyán.
- Javítva: a felvételek rossz mappába mentődtek.
- A telepítő a `rpicam-apps` csomagot hozzáadja Ubuntun és Debianon Raspberry Pi-n a CSI-kamerákhoz, és a `config.txt`-ben a CMA-memóriát 128 MB-ról 512 MB-ra emeli több kamerás beállításokhoz.
- Javítva: a kézi kameraváltás az RC-csatornás váltás kikapcsolása után.
- Javítva: a MAVLink-adatok nem töltődtek be a Rádió és a MAVLink-vizsgáló fülön oldalújratöltés nélkül.

## v6.2.1 (2025. dec. 29.)

- Kínai (hagyományos) nyelv.
- Továbbfejlesztett licencellenőrzés; egyes felhasználók nem tudták megszüntetni a régi eszközök regisztrációját.

## v6.2.0 (2025. dec. 20.)

- **arm64 és amd64 támogatás**: az UAVcast-Pro már nem korlátozódik a Raspberry Pi-ra, fut NVIDIA Jetsonon, x86/x64-es számítógépeken és más arm64/amd64 eszközökön.

## v6.1.0 (2025. dec. 7.)

- **Kétkamerás támogatás** azonnali váltással a felületről vagy egy RC-csatornáról (1–18. csatornák).

## v6.0.5

- Javítva: a telemetriaport nem mentődött, ha a 14550-estől eltért.
- Javítva: a végpontnevek ütköztek, ha több cél azonos IP-címen, de eltérő portokon volt.

## v6.0.4

- Támogatás minden ArduPilot-járműtípushoz, a VTOL-t is beleértve.
- Stabilabb MAVLink-kapcsolatkezelés.

## v6.0.3

- Új **Repülésanalitika** oldal, MAVLink-adatokkal grafikonokon.
- MAVLink-rögzítés fájlba elemzéshez.
- Szigorúbb jogosultságok a csak olvasható felhasználóknak.

## v6.0.2

- A MAVLink-rendszerazonosítót és a MAVLink-verziót a repülésvezérlőtől észleli a rendszer.

## v6.0.1

- Megbízhatóbb telepítő alacsony erőforrású eszközökön, például Raspberry Pi Zero 2 W-n.
- Továbbfejlesztett UART-beállítás Pi Zero 2 W-n.

## v6.0.0

- Nagy kiadás: a háttérrendszer teljesítmény és alacsonyabb erőforrás-igény miatt Rustban íródott újra, a csomag pedig körülbelül 70%-kal kisebb.
- Új **Repülési térkép**, **Misszióstervezés**, **MAVLink-vizsgáló** és **Rádió** oldalak.
- Új **hálózati prioritás** beállítás a Wi-Fi és a modem közötti választáshoz.
- Új **Felhasználókezelés** szerepkörökkel.
- Új kamerakezelés és élő előnézet a MediaMTX alapján.
- A v6 új adatbázist használ: a v4-es és v5-ös beállítások nem importálhatók.

Source: https://docs.uavmatrix.com/hu/reference/changelog/
