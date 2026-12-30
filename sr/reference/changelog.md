# Istorija izmena

> Šta se menjalo u svakom izdanju UAVcast-Pro v6, od prepisivanja na Rust u v6.0.0 do snimanja, pregleda leta, zvuka, RTK-a preko NTRIP-a i Fleet Manager-a.

Sva izdanja UAVcast-Pro v6, od najnovijeg ka starijem. Ažurirajte iz **Aplikacija → Ažuriraj aplikaciju** ili ponovo pokrenite instalater.

## v6.6.7 (30. decembar 2026.)

**Novo**

- **Mrežne kamere (IP)**: IP kamera ili gimbal koji šalje RTSP, povezan na Ethernet port drona ili preko mrežnog switch-a, sada se može dodati kao i svaka druga kamera. U meniju **Kamera → Podešavanja kamere** obe kamere nude **Mrežna kamera (RTSP)…**. Dijalog sam popunjava adresu za kamere SIYI, ViewPro, Hikvision, Dahua, Axis i druge, a **Proveri vezu** pokazuje šta kamera šalje, ili šta nije u redu i šta treba proveriti. Mrežna kamera koristi vaš spisak zemaljskih stanica, direktnu vezu, pregled uživo, snimanje, dvostruki prenos i prebacivanje kamera RC prekidačem, i radi uz USB ili CSI kameru. Video u formatu H.264 i H.265 prosleđuje se bez promene, bez kodiranja na dronu. Podešavanja slike koja tada nisu potrebna su sakrivena, a **Ponovno kodiranje na dronu** ih vraća. Dron pri pokretanju čeka kameru i sam se ponovo povezuje, a stranica Kamera prikazuje stanje svake mrežne kamere i razlog ako ne šalje video. Lozinka kamere ostaje na dronu i više se ne prikazuje. Zvuk sa mrežne kamere za sada se ne prosleđuje. Pogledajte [Mrežne kamere (IP)](https://docs.uavmatrix.com/sr/uavcast-pro/camera/network-camera/).

**Poboljšano**

- **Upravljanje flotom**: stranica je prepravljena oko jednog zadatka, povezivanja drona na Fleet Manager. Kod ostaje sačuvan posle ponovnog učitavanja stranice, pokazuje kada je istekao i otvara Fleet Manager sa već unetim kodom. **Povezano** sada znači da Fleet Manager zaista prima signal od drona, a ne samo da je dron uparen. Pogledajte [Uparivanje za upravljanje flotom](https://docs.uavmatrix.com/sr/uavcast-pro/fleet-pairing/).

**Ispravljeno**

- Posle prekida interneta dron je mogao prestati da javlja podatke na Fleet Manager dok se ne restartuje. Sada se ponovo javlja sam kada se internet vrati.

## v6.6.6 (25. decembar 2026.)

**Novo**

- **36 jezika**: UAVcast-Pro je sada dostupan na 36 jezika umesto na 10. Novi su arapski, bugarski, češki, danski, filipinski, finski, francuski, grčki, hebrejski, hindi, hrvatski, indonežanski, japanski, korejski, litvanski, mađarski, malajski, nemački, norveški, rumunski, slovački, srpski, švedski, tajlandski, ukrajinski i vijetnamski. Prevedeni su i tekstovi koji su u ostalim jezicima još bili na engleskom, na primer na stranici Upravljanje flotom. Datumi i brojevi prate izabrani jezik, a arapski i hebrejski se prikazuju zdesna nalevo. Neke poruke koje šalje sam dron, na primer zašto veza sa kontrolerom leta nije uspela, još su na engleskom.
- **Novi meni jezika**: stranica za prijavu, korisnički meni i stranica Aplikacija sada koriste isti meni, sa zastavom pored svakog jezika i poljem za pretragu. Jezik koji ste već izabrali ostaje sačuvan.

**Poboljšano**

- Dugi tekstovi više ne guraju dugmad i polja van vidljivog dela na stranicama kamere, kontrolera leta, NTRIP-a, upravljanja flotom, zemaljskih stanica i mape leta. Na telefonu su sada dostupni alati mape leta koji su bili van ekrana.
- Stranica Aplikacija nudi ažuriranje samo kad je novije od verzije koju imate. Dronu sa beta verzijom više se ne nudi starija stabilna verzija kao ažuriranje.

**Ispravljeno**

- **Izgubljeni mikrofon utišava samo svoju kameru**: u dvostrukom prenosu isključivanje jedne kamere oduzimalo je zvuk obema i prekidalo sliku druge, a zvuka nije bilo do sledećeg ponovnog pokretanja. Sada druga kamera zadržava sliku i zvuk, a izgubljeni mikrofon se vraća sam kad se ponovo priključi. Stranica Kamera prikazuje grešku zvuka samo za kameru koja je izgubila mikrofon.
- Kad dron nije mogao da dođe do servera za ažuriranja, stranica Aplikacija je tvrdila da koristite najnoviju verziju. Sada piše **Nije moguće proveriti ažuriranja**, uz dugme **Pokušaj ponovo**.

## v6.6.5 (22. decembar 2026.)

**Novo**

- **AAC zvuk**: odeljak Audio na stranici Kamera ima novo podešavanje **Format**, **Opus** (podrazumevano) ili **AAC**, za kameru 1 i kameru 2. Izaberite AAC kad server za strim ili plejer ne podržava Opus. RTMP server tada može da preuzme RTSP sliku i zvuk drona bez ponovnog enkodiranja. AAC se koristi i u snimcima i u zvuku koji se šalje zemaljskim stanicama, i dodaje malo više kašnjenja nego Opus. Pregled uživo ima zvuk u oba formata. MavCraft mora biti ažuran da bi pustio AAC. Pogledajte [Izbor između Opus-a i AAC-a](https://docs.uavmatrix.com/sr/uavcast-pro/camera/audio/#aac).

## v6.6.4 (18. decembar 2026.)

**Novo**

- **Zvuk kamere preko direktne veze**: kad je zvuk kamere uključen i **Direktna veza** je uključena, MavCraft sada dobija i zvuk, čak i kad je **Pošalji zvuk zemaljskim stanicama** isključeno. MavCraft ga pušta kad uključite zvuk za taj video. Zvuk dobijaju samo zemaljske stanice koje ste odobrili za video.
- **Zvuk za kameru 2**: u dvostrukom prenosu, odeljak Audio sada ima **Zvuk uz kameru 1** i **Zvuk uz kameru 2**. Kamera 2 može da koristi svoj mikrofon, neki drugi uređaj za snimanje, probni ton ili **Isti zvuk kao kamera 1**. Njen zvuk se pušta u pregledu kamere 2 i ide na svaku zemaljsku stanicu na video port + 2 kamere 2 (podrazumevano 5603). Svaki pregled prikazuje sopstveni nivo zvuka.
- **Preslikavanje i rotacija za obe kamere** u režimu prebacivanja (dve kamere, jedna se šalje u jednom trenutku): stranica Kamera prikazuje podešavanja obe kamere, sa oznakom **UŽIVO** na onoj koja se šalje, pa se kamera 2 može preslikati bez prebacivanja na nju.
- **Svaka stranica na vašem jeziku**: oko 530 tekstova po jeziku bilo je još na engleskom (kamera, kontrolna tabla, kontroler leta, zemaljske stanice, VPN, stranice Aplikacija i prijave). Sada su prevedeni na svih deset jezika, kao i nazivi režima leta, opisi i dijalozi za potvrdu na mapi leta. Posle ažuriranja pregledač odmah učitava nove prevode.

**Poboljšano**

- **Ažuriranja više ne zamrzavaju stranicu**: ekran za ažuriranje zaustavljao se na "Stopping UAVcast services..." (14%) dok se instalacija ne završi, a neuspela instalacija ostavljala je veb-stranicu i vezu sa kontrolerom leta prekinute. Sada sve nastavlja da radi dok se ažuriranje instalira, a svaki servis se na kraju jednom ponovo pokreće na novoj verziji, pa se telemetrija i video pauziraju samo na nekoliko sekundi. Napredak se nadoknadi ako je stranica nešto propustila.
- **Nema priključene kamere**: kamera sada čeka kameru umesto da se pokreće ponovo na svakih 10 sekundi, pa se stranica Kamera i kontrolna tabla više ne menjaju između **UŽIVO** i zaustavljenog stanja. Stranica Kamera prikazuje **Čeka se kamera**, kontrolna tabla prikazuje **Kamera nije pronađena**, a strim počinje sam kad se kamera priključi.
- **Kontrolna tabla**: nema lažnog **Veza zaustavljena** i **1 problem** prvih nekoliko sekundi posle otvaranja sa povezanim kontrolerom leta. Vreme rada prikazuje se na vašem jeziku i glasi "1 h 44 min" umesto "0 days 1 hours 44 minutes". Naziv procesora više ne ponavlja proizvođača ("Intel Intel(R) …").
- **Režimi leta**: ArduPlane sada navodi **Ručno** i **Trening**, ArduSub navodi **Ručno**, a dekakopteri dobijaju listu režima.
- **Mreže**: kad je **Interfejsi za prenos** prazno, stranica objašnjava zašto: NetworkManager ne kontroliše nijedan interfejs na ovoj ploči, pa video i telemetrija koriste podrazumevanu rutu sistema.
- **Zapisi akcija** na stranici Kontroler leta više se ne pune porukama o fajlu misije svaki put kad se otvori mapa leta.
- Instalater više ne staje na prvom koraku na sistemima bez komande `ping`.

**Ispravljeno**

- ArduPilot je pri svakom povezivanju prikazivao "No ap_message for mavlink id (252)", a poruka je prosleđivana svakoj zemaljskoj stanici. UAVcast-Pro više ne traži tokove koje ArduPilot nema.
- **RTL** na podmornici uvek je bio odbijen; sada prelazi u režim Surface. **Kruženje bez ogr.** na roveru uvek je bio odbijen; sada prelazi u režim Loiter.
- HDOP i VDOP bili su prikazani 100 puta preveliki (na primer 121.00 umesto 1.21), a kartica na mapi je HDOP označavala u metrima.
- Visina i brzina penjanja na zemlji mogle su da prikažu "-0.0".
- Na avionima je kutija za brzinu kroz vazduh na HUD-u bila van središnje linije, a "GS" je bio iscrtan preko trake.
- Provera veze sa kontrolerom leta prikazivala je naziv porta dvaput, na primer "Hardware UART (ttyS0) (ttyS0)".
- Veza **podržani uređaji** na stranici Modem nije radila, a PPP polja bila su sabijena.

## v6.6.3 (17. decembar 2026.)

**Poboljšano**

- **Dvostruki prenos nastavlja kad jedna kamera ispadne**: sa dve USB kamere, kad se jedna iskopča (ili se labav konektor trese u letu), obe su se zaustavljale, a prva kamera se vraćala tek kad bi druga bila ručno uklonjena. Sada se zaustavlja samo izgubljena kamera. Druga nastavlja da šalje na svaku zemaljsku stanicu i u svoj pregled, a zvuk se ne pauzira. Izgubljena kamera se vraća sama kad se ponovo priključi, i kad se vrati kao drugi uređaj `/dev/video`. Kamera koja nedostaje ili se ne može otvoriti na početku više ne sprečava drugu da krene.
- **Lista kamera ostaje ažurna**: lista kamera na stranici Kamera osvežava se kad otvorite meni kamere i svakih 15 sekundi, pa se kamera priključena kasnije pojavljuje u **Dodaj kameru**.
- **Preslikavanje za USB kamere**: **Horizontalno preslikavanje** i **Vertikalno preslikavanje** sada su na stranici Kamera (i u podešavanjima dvostrukog prenosa) i za USB kamere, a ne samo za Raspberry Pi kamere. Ako je slika ogledalski preslikana i tekst se čita unazad, uključite **Horizontalno preslikavanje**.
- **Jasnija rotacija**: dugmad **Rotacija** sada pokazuju kako je kamera postavljena, gledano sa njene pozadine: **Uspravno**, **Okrenuto udesno**, **Naopako** ili **Okrenuto ulevo**, uz malu sliku. Video se vraća u uspravan položaj.

**Ispravljeno**

- Uz obradu videa hardverom (GPU), rotacija je bila izgubljena kad je bilo uključeno i preslikavanje, pa su 180° plus **Horizontalno preslikavanje** dali samo preslikavanje. Sada se primenjuju i rotacija i preslikavanje, isto kao kod softverske obrade.

## v6.6.2 (14. decembar 2026.)

**Ispravljeno**

- **Pregled uživo na Raspberry Pi**: pregled na stranici Kamera na Raspberry Pi i drugim arm64 pločama prikazivao je "could not load reader.js" i ništa nije puštao. Sada radi, a pregled se sam ponovo pokušava ako se plejer u početku ne učita, i u prozoru koji je keširao staru grešku.
- **Glatki video sa USB kamera uz brzinu kadrova na Auto**: Auto je mogao da izabere sirovi režim koji kamera radi samo na 5 fps (čest slučaj na 1080p preko USB 2.0), pa je video bio trzav i zamrzavao se nekoliko sekundi posle svakog izgubljenog paketa. Auto sada koristi MJPEG iste veličine, na najboljoj brzini do 30 fps, i šalje ključni kadar svake sekunde, pa se slika brzo oporavi.
- **Dijagnostika uživo** na stranici Kamera prikazuje stvarni protok i stanje slanja za svaku zemaljsku stanicu. Ranije su stanice mogle da prikazuju oko 1 kbit/s i **Ne šalje se** dok je video išao napolje.

## v6.6.1 (13. decembar 2026.)

**Novo**

- **Potpisana ažuriranja**: svako ažuriranje UAVcast-Pro sada potpisuje UAVmatrix, a dron proverava potpis pre nego što išta obriše ili raspakuje. Ažuriranje koje ne prođe proveru, ili je pravljeno za drugi kanal, tip ploče ili verziju, se odbija, a dron nastavlja da radi verziju koju ima. Komanda za instalaciju takođe proverava potpis.

**Poboljšano**

- Kad ažuriranje ne uspe, stranica Aplikacija sada kaže zašto: preuzimanje nije uspelo, paket nije prošao proveru potpisa ili se instalacija zaustavila na pola puta.

## v6.6.0 (11. decembar 2026.)

**Novo**

- **Direktna veza**: letite sa MavCraft-om preko 4G/5G sa bilo kog mesta, bez podešavanja VPN-a. Uključite je pod **Zemaljske stanice → Direktna veza**, nalepite **Connect ID** drona u MavCraft, zatim odobrite zemaljsku stanicu tako što ukucate šestocifreni kod koji ona prikazuje. Veza je šifrovana od kraja do kraja (sa postkvantnom razmenom ključeva) i ide direktno od uređaja do uređaja; UAVmatrix server samo upoznaje dva kraja i prosleđuje saobraćaj kad je direktan put blokiran. Uključivanje zahteva administratorski nalog, a veza ostaje isključena na dronu bez njega.
- **Zemaljske stanice preuređene**: IP odredišta su u jednoj tabeli sa prekidačem uključeno/isključeno u svakom redu, i bočni panel za dodavanje ili izmenu jednog, sa gotovim podešavanjima za Mission Planner, QGroundControl i MavCraft. **Koja vam je potrebna?** otvara animirani dijagram koji objašnjava IP odredišta i Direktnu vezu.
- **Kontrolna tabla preuređena** kao uživo pregled putanje veze: kontroler leta i kamera, ovaj uređaj, svaka mreža (mobilna, Ethernet, Wi-Fi, VPN), zatim zemaljske stanice i RTK, sa stanjem svake i tokom između njih. Ispod su saobraćaj po interfejsu, memorija i skladište.
- **Interfejsi za prenos** na stranici Mreže: izaberite redosled za Ethernet, Wi-Fi i mobilnu mrežu, isključite interfejs, i koristite **Automatsko preključivanje** da preskočite interfejs koji nema internet. Bez sačuvanog redosleda, Ethernet i modem sada dolaze pre Wi-Fi-ja, pa prenos više ne ostaje na kućnom Wi-Fi-ju kad se priključi modem.
- **VPN** ima sopstvenu stranicu pod **Mreže → VPN**, sa podešavanjem u tri koraka za ZeroTier ili Tailscale i VPN adresom drona sa dugmetom za kopiranje.
- **Stranica Kamera preuređena**: sva podešavanja su u jednoj listi, sa pregledom uživo, stanjem strima i mestom gde video ide zakačenim desno.
- **Hardversko enkodiranje videa**: kamera enkodira H.264 na GPU-u ili video enkoderu ploče kad ga ima (Intel/AMD VA-API, NVIDIA, Jetson, Rockchip, USB kamere na Raspberry Pi 4 i drugi V4L2 enkoderi), što troši mnogo manje procesora. UAVcast-Pro proverava da enkoder prati brzinu kadrova i inače prelazi na softver. Izaberite ga novim podešavanjem **Enkoder**; stranica Kamera kaže koji je u upotrebi i zašto.
- **Dijagnostika uživo** na stranici Kamera: procesor kamere, brzina kadrova i protok u odnosu na podešavanja, šta kamera šalje, izgubljeni kadrovi kamere, enkoder u upotrebi i stanje slanja za svaku zemaljsku stanicu.
- **Pregled uživo** plejer sa manjim kašnjenjem: prikazuje trenutno kašnjenje i sam se sustiže kad zaostane.
- **Naziv ploče**: imenujte svaki dron pod **Aplikacija → Naziv ploče**. Naziv se prikazuje u gornjoj traci i na kartici pregledača, i šalje se Fleet Manager-u i MavCraft-u.
- **Stranica Aplikacija preuređena**, sa jasnim porukama o licenci: svaki problem (nepoznat ključ, svi dronovi iskorišćeni, istekla licenca, nema interneta) kaže šta se desilo i nudi dugme koje to popravlja. **Promeni ključ** kreće od celog trenutnog ključa (samo za administratore).
- **Nova stranica za prijavu**: Tab prelazi sa korisničkog imena direktno na lozinku, **Alt+F8** prikazuje ili sakriva lozinku, a sveža instalacija traži da napravite administratorski nalog.
- **Mapa leta**: svako vozilo ima ikonicu za svoj tip letelice (kvadrokopter, heksakopter, oktokopter, helikopter, avion, VTOL, rover, brod, podmornica i ostali), a vozilo koje izgubi vezu prikazuje se sivo na poslednjoj poziciji i označeno je sa **Nema veze**.

**Poboljšano**

- **Kamera se pokreće sama** posle ponovnog pokretanja ili ažuriranja. **Zaustavi** se pamti dok ne pritisnete **Pokreni**, a promene podešavanja kamere primenjuju se bez ručnog ponovnog pokretanja.
- Jedna spora zemaljska stanica više ne može da zadrži video za ostale ili za pregled uživo.
- **USB kamere**: režimi koje kamera nudi samo kao MJPEG sada rade, a mogu se birati 5, 10 i 15 fps.
- **Kontroleri leta na USB-u-serijski kablovima** (FTDI, CP210x, CH340, PL2303) rade pouzdanije: instalater zaustavlja menadžer modema i braille drajvere da ih ne preuzmu, i postavlja manje kašnjenje za FTDI. Na x86 računarima, **Serijski auto** prvo proba USB-serijske kablove, a prazni serijski portovi se više ne nude.
- UAVcast-Pro sada radi **u potpunosti u Rust-u** na dronu (bez Node.js-a, Redis-a ili Python-a), a preuzimanje je oko 25 MB manje.
- Novi izgled instalatera u terminalu: lista koraka sa napretkom, rezime sa veb-adresom na kraju i jasna kartica greške ako nešto ne uspe.
- Povratak na stariju verziju, sa stranice Aplikacija ili sa instalaterom, ponovo radi.
- Dugmad **Kopiraj** rade kad se UAVcast-Pro otvori preko običnog `http://`. Ako pregledač i dalje blokira kopiranje, tekst se sam označi.
- Podešavanje **Jezik** više nije prazno na svežoj instalaciji kad jezik pregledača nije među deset podržanih.
- Fajl dijagnostike u preuzimanju zapisa sadrži više detalja o sistemu, USB-u, video uređajima i SSH-u za podršku.
- Preuređene stranice nose oznaku **Novo** na bočnoj traci dok ih ne otvorite.
- Vođena tura je uklonjena.

## v6.5.3 (4. decembar 2026.)

**Novo**

- **Prekidač za RTSP prenos** na stranici Kamera, sa opcionim korisničkim imenom i lozinkom. Drugi uređaji mogu da preuzmu video preko RTSP-a (port 8554) samo dok je prekidač uključen, a ako je postavljeno korisničko ime, moraju da se prijave. Pregled uživo u pregledaču nije pogođen. **RTSP je isključen posle ažuriranja**: ako računar za snimanje, plejer za video ili zemaljska stanica preuzima video preko RTSP-a, uključite **RTSP prenos**.
- **Alarm za failsafe u Fleet Manager-u**: kad kontroler leta pokrene failsafe, dron to javlja, a Fleet Manager prikazuje **Failsafe je aktivan** sa razlogom, na primer *Failsafe radija*. Alarm nestaje kad kontroler leta ukine failsafe.
- **Brzina kroz vazduh za avione i VTOL-ove**: pogled iz kokpita i plejer za pregled leta prvo prikazuju brzinu kroz vazduh, a ispod nje brzinu nad tlom. Brzina nad tlom je označena kao nepouzdana bez 3D GPS fiksa.

**Poboljšano**

- Zemaljske stanice sa **Samo čitanje** više ne mogu ništa da promene na letelici: upisivanje parametara, otpremanje misije, komande i RC preuzimanje kontrole sa njih su blokirani. Ranije Samo čitanje nije blokiralo upisivanje parametara.
- Instalater sada radi na **bilo kojoj arm64 ploči** (Jetson, Orange Pi, Banana Pi i druge), a ne samo na Raspberry Pi-ju. Paketi za Raspberry Pi kamere i podešavanje serijskog porta primenjuju se samo na Pi-ju.
- **Prilagođeni port servera** na stranici Aplikacija čuva se pri ažuriranju (ranije se vraćao na 80). Prihvataju se samo celi brojevi portova od 80 do 65535.
- **Deinstalacija** ponovo radi. Traži potvrdu i zadržava vaše snimke letova, osim ako dodate `--delete-recordings`.
- **RTK**: velike korekcione poruke (kao MSM7 sa mnogo satelita) sada se prosleđuju GPS-u umesto da budu odbačene.
- Kad vam istekne prijava, UAVcast-Pro sada kaže **Odjavljeni ste** i otvara stranicu za prijavu, pa vas vraća na stranicu na kojoj ste bili. Ranije su se prikazivale nepovezane greške kao *Insufficient permissions*.
- Ručno podešen video port kamere 2 čuva se kad Fleet Manager ažurira odredišta zemaljskih stanica.
- Ispravljeni linkovi ka dokumentaciji.

## v6.5.2 (21. novembar 2026.)

- Ispravljeno: uključivanje kamere moglo je da prikaže **„Insufficient permissions“**.
- Ispravljeno: kamera se zaustavljala kad je **pregled uživo** bio isključen dok je snimanje bilo uključeno. Video ka zemaljskoj stanici sada nastavlja da radi, a pregled i snimanje se sami vraćaju kad je video server ponovo dostupan.
- Ispravljeno: servis kamere je mogao da zaglavi posle automatskog ponovnog pokretanja videa, dok se servis ne pokrene ponovo.

## v6.5.1 (16. novembar 2026.)

**Novo**

- **Snimanje kamere**: snimajte kameru 1 i kameru 2 jednim klikom sa mape leta, ili automatski dok je dron armovan. Snimanje koristi tok koji je već enkodiran, pa ne troši dodatni procesor i nikad ne prekida video uživo ka zemaljskoj stanici.
- **Upravljanje skladištem**: snimajte na interni disk ili USB disk ili SSD, čuvajte rezervu slobodnog prostora i automatski brišite najstarije snimke pre nego što se disk napuni (ili zaustavite snimanje).
- Stranica **Kamera → Snimci**: svaki let sa videom i telemetrijom, sličicama, oznakom uživo dok se snima, preuzimanjem u MP4 formatu i brisanjem (samo video, ili video i telemetrija).
- **Plejer za pregled leta**: video leta zajedno sa putanjom na mapi, pogledom iz kokpita i podacima o letu na jednoj vremenskoj liniji, sa oznakama armovanja i disarmovanja i promena režima leta, brzinom od 0,5× do 4× i rasporedima za dve kamere.
- Podešavanje **Snimaj telemetriju**: dok je armovano (podrazumevano), uvek dok je povezano, ili isključeno.
- Dugme **ARM / DISARM** na mapi leta, uvek uz potvrdu. Sigurnosne provere samog kontrolera leta i dalje odlučuju.
- Lista **Poruke** na mapi leta: svaka poruka kontrolera leta, a trenutni problemi pre armovanja prikazani su posebno. Poruke koje stižu u naletima više se ne gube.
- **Automatski APN**: ostavite APN prazan i UAVcast-Pro pronalazi pravi za vašu SIM karticu i pamti ga.

**Poboljšano**

- **Obriši misiju** sada briše misiju sa kontrolera leta i čeka njegovu potvrdu; ranije je samo sakrivala misiju na mapi.
- Visina **AGL** sada prikazuje visinu iznad tačke poletanja (ranije je prikazivala visinu iznad nivoa mora).
- **Pogled iz kokpita** preuređen tako da se tekst ne preklapa ni pri jednoj veličini panela; bočni panel ima vidljiv hvatač za promenu veličine.
- **Prozor kamere** preuređen: zadržava sopstveni oblik kamere (bez crnih traka), sa kontrolama koje se pojavljuju pri prelasku mišem.
- **Manje kašnjenje videa na Raspberry Pi 5**: oko polovina procesora, bez baferovanja kadrova i puna brzina kadrova na CSI kamerama.
- Pregled uživo se sam oporavlja kad se video server ponovo pokrene.
- **Korisnici sa pravom samo čitanja** mogu da gledaju sve, ali više ne mogu da upravljaju dronom ili snimcima.
- Automatsko povezivanje modema ispravljeno na Ubuntu i drugim netplan sistemima; priključen modem se sada automatski povezuje podrazumevano.
- Robusnije veze modema, uključujući modeme koji su se povezali bez dobijanja internet adrese.
- Stranica modema prikazuje svoje podatke čim se otvori.
- Instalirana verzija prikazuje se na bočnoj traci.

## v6.5.0 (9. novembar 2026.)

- Novi **zvuk kamere**: zvuk sa USB mikrofona ili ugrađenog mikrofona USB kamere, enkodiran kao Opus. Mikrofon kamere bira se automatski kad ga ima.
- Zvuk se prenosi u **pregledu uživo** (uključite zvuk plejera da biste ga čuli) i može se slati svakoj zemaljskoj stanici kao zaseban RTP/Opus tok na **Video port + 2** za GStreamer ili VLC prijemnike.
- Novi **indikator zvuka** na stranici Kamera: merač nivoa uživo, aktivni uređaj i objašnjenje običnim jezikom ako zvuk nije mogao da krene. Mikrofon koji ne radi nikad ne prekida video.
- Kad izaberete kameru koja ne može da isporuči podešenu rezoluciju, video više ne staje: strim prelazi na najveću podržanu veličinu, a zapis kaže koju rezoluciju treba izabrati.
- Ozbiljna greška videa sada automatski ponovo pokreće tok obrade.
- **Brži oporavak NTRIP/RTK**: posle kratkog prekida interneta korekcije se nastavljaju za nekoliko sekundi umesto za do oko 18 minuta. Tiha veza sa kasterom otkriva se za 15 s i ponovo se povezuje.
- **Prekidač telemetrije sada potpuno kontroliše pristup**: telemetrijski ruter više ne prihvata TCP veze na portu 5760, pa zemaljska stanica sa isključenom telemetrijom ne dobija podatke. Ako ste se povezali preko TCP 5760, dodajte svoj računar kao zemaljsku stanicu i povežite se preko UDP-a.
- Isključivanje **Uključi krajnju tačku** na zemaljskoj stanici sada zaustavlja i njen video i zvuk, a ne samo telemetriju.
- Svetli i tamni slojevi mape leta više ne prikazuju "API key required".
- Nazivi visine preimenovani u avionske termine: **REL → AGL** i **MSL → AMSL**.
- Ispravljene radnje servisa (uključivanje i isključivanje pregleda uživo, pokretanje i zaustavljanje kamere) koje su u razvojnim instalacijama padale.

## v6.4.3 (2. oktobar 2026.)

- **Veza sa kontrolerom leta ponovo napravljena radi pouzdanosti**: veza se sama ponovo uspostavlja posle ponovnog pokretanja kontrolera leta, USB smetnje ili kasnog uključivanja struje.
- Novo **automatsko podešavanje porta i brzine prenosa** (podrazumevano, i posle nadogradnje): UAVcast-Pro pronalazi kontroler leta, pamti šta je radilo i prati ga ako se naziv uređaja promeni.
- Novo dugme **Automatsko otkrivanje** i uživo **Provera veze** na stranici Kontroler leta, koje korak po korak prikazuje da li je uređaj pronađen, da li stižu podaci i da li telemetrija stiže do svake zemaljske stanice, uz objašnjenje običnim jezikom za prvi pronađeni problem.
- Telemetrija i video **počinju pri uključivanju, bez čekanja na internet**, i odmah šalju čim je veza spremna, koliko god modem trajao.
- Preuređena **kartica statusa na kontrolnoj tabli** sa sažetkom ukupnog zdravlja, tipom GPS fiksa, baterijom, jačinom signala mobilne mreže, saobraćajem zemaljskih stanica i upozorenjem o napajanju (nizak napon).
- **Preuzimanja zapisa** sada uključuju snimak `diagnostics.txt` (podešavanja, serijski portovi, događaji napajanja i USB-a).
- Izbor tipa kontrolera uklonjen (samo ArduPilot), a podešavanja veze primenjuju se odmah bez ponovnog pokretanja.

## v6.4.2 (26. jul 2026.)

- Pouzdanije instalacije na pločama male snage (Pi Zero 2 W), sa realnijom procenom vremena.
- Potpuno i trajno beleženje u svim servisima, spakovano u arhivu zapisa za preuzimanje, i jasnije beleženje veze sa kontrolerom leta.
- Ispravljeno: nedostajuća ili neispravna odredišna IP adresa mogla je da pokvari vezu sa kontrolerom leta. Takve adrese se sada odbijaju u korisničkom interfejsu i preskaču u telemetrijskom ruteru.

## v6.4.1 (9. jul 2026.)

- Novo **dvostruko strimovanje kamera**: šaljite dve kamere istovremeno, svaku sa sopstvenom rezolucijom, FPS-om i protokom.
- Novi **indikator opterećenja procesora** na stranici Kamera, koji upozorava kad se softversko H.264 enkodiranje približava granici.
- **Mapa leta** prikazuje prozor videa za svaki aktivni tok, koji možete sakriti kao kartice na dnu mape.
- Instalater rešava preimenovane pakete kamera (`rpicam-apps` → `rpicam-apps-core`) i GStreamer dodatke, što ispravlja instalacije na novijem Raspberry Pi OS-u i Debian-u.
- Strimovanje CSI kamera prelazi na GStreamer x264 tok obrade kad rpicam-apps nema podršku za H.264 (Raspberry Pi OS Lite / Debian trixie na Pi 5).
- Više kamera i dvostruki prenos pouzdano kreću na svakom podržanom OS-u, uz automatski oporavak kad se tok zaustavi.
- Nepodržane rezolucije više ne sprečavaju kameru da krene (uključujući **Usaglasi sa rezolucijom kamere 1**): hvatanje prelazi na drugu rezoluciju, a izlaz se skalira.

## v6.4.0 (20. maj 2026.)

- Nova stranica **Tokovi podataka**: prilagođene kontrolne table telemetrije sa grafikonima, meračima, sparkline grafikonima i numeričkim pločicama vezanim za bilo koju MAVLink vrednost ili signal `NAMED_VALUE_FLOAT`. Više tabli, raspored koji se prevlači i menja veličinu, a istorija se čuva i posle ponovnog učitavanja stranice.
- Nove **Injektori telemetrije** (Kontroler leta → Injektori): šaljite podatke spoljnih senzora u MAVLink tok preko HTTP-a, UDP-a ili serijskog porta kao `NAMED_VALUE_FLOAT` / `NAMED_VALUE_INT`. Slušaoci se pokreću pri pokretanju, bez otvorenog veb-interfejsa.
- Nova kartica **NTRIP / RTK**: povežite se na NTRIP kaster, pregledajte njegove tačke montiranja i šaljite RTCM korekcije kontroleru leta, uključujući kastere sa TLS-om.
- Hvala Bobby Russell-u na predlogu funkcije i povratnim informacijama sa njegovih letova balonom na velikoj visini, koji su inspirisali Tokove podataka i injektore.

## v6.3.2 (13. april 2026.)

- Ažuriranja zavisnosti zbog bezbednosti i performansi (Vite, Axios, biblioteke pozadine i prednjeg dela, Rust crate-ovi).

## v6.3.1 (20. mart 2026.)

- Ispravljen instalater na Raspberry Pi Compute Module.
- Više opcija brzine prenosa za serijsku telemetriju.
- Bolja obrada grešaka i povratne informacije.
- Ažuriranja zavisnosti.

## v6.3.0 (19. februar 2026.)

- Novo **Upravljanje flotom**: povežite UAVcast-Pro uređaje sa Fleet Manager-om da pratite i upravljate celom flotom s jednog mesta.
- Jednoobrazan izgled za UAVcast-Pro, Fleet Manager i prodavnicu.
- Pregled uživo za prilagođene tokove obrade sa RTSP tokovima na stranici Kamera.

## v6.2.3 (12. januar 2026.)

- Više CSI kamera se pojavljuje kao zaseban uređaj (na primer "Raspberry Pi Camera 0 - imx219" i "Raspberry Pi Camera 1 - imx708").
- Rezolucije CSI kamera i najveći FPS otkrivaju se sa priključenog senzora.

## v6.2.2 (5. januar 2026.)

- Kategorije na bočnoj traci.
- Ispravljeno vraćanje aplikacije iz rezervne kopije baze.
- Poboljšane ikonice na mapi leta.
- Link ka istoriji izmena na kartici za ažuriranje.
- Ispravljeno: snimci su se čuvali u pogrešnoj fascikli.
- Instalater dodaje `rpicam-apps` na Ubuntu i Debian na Raspberry Pi za CSI kamere, i podiže CMA memoriju (128 MB → 512 MB) u `config.txt` za podešavanja sa više kamera.
- Ispravljeno ručno prebacivanje kamera posle isključivanja prebacivanja preko RC kanala.
- Ispravljeno: MAVLink podaci se nisu učitavali na karticama Radio i MAVLink inspektor bez ponovnog učitavanja stranice.

## v6.2.1 (29. decembar 2025.)

- Kineski (tradicionalni) jezik.
- Poboljšana provera licence; neki korisnici nisu mogli da ponište registraciju starih uređaja.

## v6.2.0 (20. decembar 2025.)

- **Podrška za arm64 i amd64**: UAVcast-Pro više nije ograničen na Raspberry Pi i radi na NVIDIA Jetson-u, x86/x64 računarima i drugim arm64/amd64 uređajima.

## v6.1.0 (7. decembar 2025.)

- **Podrška za dve kamere** sa trenutnim prebacivanjem iz korisničkog interfejsa ili RC kanala (kanali 1–18).

## v6.0.5

- Ispravljeno: port telemetrije nije se čuvao kad se razlikovao od 14550.
- Ispravljeno: sukobi naziva krajnjih tačaka sa više odredišta na istoj IP adresi i različitim portovima.

## v6.0.4

- Podrška za sve tipove ArduPilot vozila, uključujući VTOL.
- Stabilnija obrada MAVLink veze.

## v6.0.3

- Nova stranica **Analitika leta** sa MAVLink podacima u grafikonima.
- Snimanje MAVLink-a u fajl za analizu.
- Strože dozvole za korisnike sa pravom samo čitanja.

## v6.0.2

- ID MAVLink sistema i verzija MAVLink-a otkrivaju se sa kontrolera leta.

## v6.0.1

- Pouzdaniji instalater na uređajima male snage kao što je Raspberry Pi Zero 2 W.
- Poboljšano podešavanje UART-a na Pi Zero 2 W.

## v6.0.0

- Veliko izdanje: pozadina je prepisana u Rust-u radi performansi i manje potrošnje resursa, a paket je oko 70% manji.
- Nove stranice **Mapa leta**, **Mission Planner**, **MAVLink inspektor** i **Radio**.
- Novo podešavanje **Prioritet mreže** za izbor između Wi-Fi-ja i modema.
- Novo **Upravljanje korisnicima** sa ulogama.
- Nova obrada kamera i pregled uživo zasnovan na MediaMTX-u.
- v6 koristi novu bazu podataka: podešavanja iz v4 i v5 ne mogu da se uvezu.

Source: https://docs.uavmatrix.com/sr/reference/changelog/
