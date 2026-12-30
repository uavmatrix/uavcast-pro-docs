# Popis promjena

> Što se promijenilo u svakom izdanju UAVcast-Pro v6, od prepisivanja u Rustu u v6.0.0 do snimanja, pregleda leta, zvuka, RTK-a preko NTRIP-a i Fleet Managera.

Sva izdanja UAVcast-Pro v6, od najnovijeg prema najstarijem. Ažurirajte iz **Aplikacija → Ažuriraj aplikaciju** ili pokrenite instalacijski program ponovno.

## v6.6.7 (30. prosinca 2026.)

**Novo**

- **Mrežne kamere (IP)**: IP kamera ili gimbal koji šalje RTSP, na Ethernet priključku drona ili iza preklopnika, sada se može dodati kao i svaka druga kamera. Na **Kamera → Postavke kamere** obje kamere nude **Mrežna kamera (RTSP)…**. Dijaloški okvir sam upisuje adresu za kamere SIYI, ViewPro, Hikvision, Dahua, Axis i druge, a **Testiraj vezu** pokazuje što kamera šalje ili što nije u redu i što provjeriti. Mrežna kamera koristi vaš popis zemaljskih stanica, izravnu vezu, pregled uživo, snimanje, dvostruki tok i prebacivanje između kamera prekidačem na RC predajniku, te radi uz USB ili CSI kameru. Video H.264 i H.265 prosljeđuje se bez promjene, bez kodiranja na dronu. Postavke slike koje tada ne vrijede su skrivene, a **Ponovno kodiranje na dronu** ih vraća. Dron čeka kameru pri pokretanju i sam se ponovno spaja, a stranica Kamera pokazuje stanje svake mrežne kamere i razlog ako ne šalje. Lozinka kamere ostaje na dronu i više se ne prikazuje. Zvuk s mrežne kamere još se ne prosljeđuje. Pogledajte [Mrežne kamere (IP)](https://docs.uavmatrix.com/hr/uavcast-pro/camera/network-camera/).

**Poboljšano**

- **Stranica Upravljanje flotom**: stranica je preuređena oko jednog zadatka, povezivanja drona s aplikacijom Fleet Manager. Kod preživi ponovno učitavanje stranice, pokazuje kad je istekao i otvara aplikaciju Fleet Manager s upisanim kodom. **Povezano** sada znači da Fleet Manager stvarno čuje dron, a ne samo da je dron uparen. Pogledajte [Uparivanje za upravljanje flotom](https://docs.uavmatrix.com/hr/uavcast-pro/fleet-pairing/).

**Ispravljeno**

- Nakon prekida interneta dron je mogao prestati slati podatke u Fleet Manager dok se ne ponovno pokrene. Sada se sam ponovno počinje javljati kad se internet vrati.

## v6.6.6 (25. prosinca 2026.)

**Novo**

- **36 jezika**: UAVcast-Pro je sada dostupan na 36 jezika umjesto na 10. Novi su arapski, bugarski, češki, danski, filipinski, finski, francuski, grčki, hebrejski, hindski, hrvatski, indonezijski, japanski, korejski, litavski, mađarski, malajski, norveški, njemački, rumunjski, slovački, srpski, švedski, tajlandski, ukrajinski i vijetnamski. Prevedeni su i tekstovi koji su u ostalim jezicima još bili na engleskom, primjerice na stranici Upravljanje flotom. Datumi i brojevi prate odabrani jezik, a arapski i hebrejski prikazuju se zdesna nalijevo. Neke poruke koje šalje sam dron, primjerice zašto veza s kontrolerom leta nije uspjela, još su na engleskom.
- **Novi izbornik jezika**: stranica za prijavu, korisnički izbornik i stranica Aplikacija sada koriste isti izbornik, sa zastavom uz svaki jezik i poljem za pretraživanje. Jezik koji ste već odabrali ostaje sačuvan.

**Poboljšano**

- Dugi tekstovi više ne guraju gumbe i polja izvan vidljivog dijela na stranicama kamere, kontrolera leta, NTRIP-a, upravljanja flotom, zemaljskih stanica i karte leta. Na telefonu su sada dostupni alati karte leta koji su bili izvan zaslona.
- Stranica Aplikacija nudi ažuriranje samo kad je novije od verzije koju imate. Dronu s beta verzijom više se ne nudi starija stabilna verzija kao ažuriranje.

**Ispravljeno**

- **Izgubljeni mikrofon utišava samo svoju kameru**: u dvostrukom toku odspajanje jedne kamere oduzimalo je zvuk objema i prekidalo sliku druge, a zvuka nije bilo do sljedećeg ponovnog pokretanja. Sada druga kamera zadržava sliku i zvuk, a izgubljeni mikrofon vraća se sam kad se ponovno priključi. Stranica Kamera prikazuje pogrešku zvuka samo za kameru koja je izgubila mikrofon.
- Kad dron nije mogao dohvatiti poslužitelj za ažuriranja, stranica Aplikacija tvrdila je da imate najnoviju verziju. Sada piše **Nije moguće provjeriti ažuriranja**, uz gumb **Pokušaj ponovno**.

## v6.6.5 (22. prosinca 2026.)

**Novo**

- **AAC zvuk**: odjeljak Zvuk na stranici Kamera ima novu postavku **Format**, **Opus** (zadano) ili **AAC**, za kameru 1 i kameru 2. Odaberite AAC kad poslužitelj za streaming ili player ne podržava Opus. RTMP poslužitelj tada može preuzeti RTSP sliku i zvuk drona bez ponovnog kodiranja. AAC se koristi i u snimkama i u zvuku koji se šalje zemaljskim stanicama, a dodaje malo više kašnjenja od Opusa. Pregled uživo ima zvuk u oba formata. Za reprodukciju AAC-a MavCraft mora biti ažuran. Pogledajte [Odabir Opusa ili AAC-a](https://docs.uavmatrix.com/hr/uavcast-pro/camera/audio/#aac).

## v6.6.4 (18. prosinca 2026.)

**Novo**

- **Zvuk kamere preko izravne veze**: kad je zvuk kamere uključen i **Izravna veza** je uključena, MavCraft sada dobiva i zvuk, čak i kad je **Šalji zvuk zemaljskim stanicama** isključeno. MavCraft ga reproducira kad uključite zvuk za taj video. Samo zemaljske stanice koje ste odobrili za video dobivaju zvuk.
- **Zvuk za kameru 2**: u dvostrukom toku odjeljak Zvuk sada ima **Zvuk s kamerom 1** i **Zvuk s kamerom 2**. Kamera 2 može koristiti vlastiti mikrofon, bilo koji drugi uređaj za snimanje, probni ton ili **Isti zvuk kao kamera 1**. Njezin zvuk svira u pregledu kamere 2 i ide do svake zemaljske stanice na video portu kamere 2 + 2 (5603 zadano). Svaki pregled pokazuje vlastitu razinu zvuka.
- **Zrcaljenje i okretanje za obje kamere** u načinu prebacivanja (dvije kamere, jedna se šalje u isto vrijeme): stranica Kamera navodi postavke obiju kamera, s oznakom **UŽIVO** na onoj koja se šalje, pa se kamera 2 može zrcaliti bez prebacivanja na nju.
- **Svaka stranica na vašem jeziku**: oko 530 tekstova po jeziku još je bilo na engleskom (kamera, nadzorna ploča, kontroler leta, zemaljske stanice, VPN te stranice Aplikacija i prijave). Sada su prevedeni na svih deset jezika, kao i nazivi načina leta, opisi i potvrdni dijalozi na karti leta. Nakon ažuriranja preglednik odmah učitava nove prijevode.

**Poboljšano**

- **Ažuriranja više ne zamrzavaju stranicu**: ekran ažuriranja zaustavljao se na "Zaustavljanje UAVcast servisa..." (14%) dok instalacija nije bila gotova, a neuspjela instalacija ostavljala je web stranicu i vezu s kontrolerom leta prekinutima. Sada sve radi dok se ažuriranje instalira, a na kraju se svaki servis jednom ponovno pokreće na novoj verziji, pa se telemetrija i video zaustave samo na nekoliko sekundi. Napredak se nadoknadi ako je stranica propustila dio.
- **Nema priključene kamere**: kamera sada čeka kameru umjesto da se pokreće ponovno svakih 10 sekundi, pa stranica Kamera i nadzorna ploča više ne mijenjaju **UŽIVO** i zaustavljeno. Stranica Kamera kaže **Čeka se kamera**, nadzorna ploča prikazuje **Kamera nije pronađena**, a streaming kreće sam čim se kamera priključi.
- **Nadzorna ploča**: nema lažnog **Veza zaustavljena** i **1 problem** prvih nekoliko sekundi nakon otvaranja uz spojen kontroler leta. Vrijeme rada prikazuje se na vašem jeziku i glasi "1 h 44 min" umjesto "0 days 1 hours 44 minutes". Naziv procesora više ne ponavlja proizvođača ("Intel Intel(R) …").
- **Načini leta**: ArduPlane sada navodi **Ručno** i **Trening**, ArduSub navodi **Ručno**, a decakopteri dobivaju popis načina leta.
- **Mreže**: kad je **Sučelja za prijenos** prazno, stranica objašnjava zašto: NetworkManager ne upravlja nijednim sučeljem na ovoj ploči, pa video i telemetrija koriste zadanu rutu sustava.
- **Zapisi radnji** na stranici Kontroler leta više se ne pune porukama o datotekama misije svaki put kad se otvori karta leta.
- Instalacijski program više ne staje na prvom koraku na sustavima bez naredbe `ping`.

**Ispravljeno**

- ArduPilot je pri svakom spajanju prikazivao "No ap_message for mavlink id (252)", a poruka je išla do svake zemaljske stanice. UAVcast-Pro više ne traži tokove koje ArduPilot nema.
- **RTL** na podmornici uvijek je bio odbijen; sad prelazi u način Surface. **Loiter Unl** na roveru uvijek je bio odbijen; sad prelazi u način Loiter.
- HDOP i VDOP prikazivani su 100 puta prevelikima (na primjer 121.00 umjesto 1,21), a kartica na karti označavala je HDOP u metrima.
- Visina i brzina penjanja na tlu mogle su pokazati "-0.0".
- Na avionima okvir brzine zraka na HUD-u bio je izvan središnje linije, a "GS" je bio nacrtan preko trake.
- Provjera veze s kontrolerom leta prikazivala je naziv porta dvaput, na primjer "Hardware UART (ttyS0) (ttyS0)".
- Poveznica **podržani uređaji** na stranici Modem nije radila, a PPP polja bila su stisnuta.

## v6.6.3 (17. prosinca 2026.)

**Poboljšano**

- **Dvostruki tok ostaje aktivan kad jedna kamera ispadne**: s dvije USB kamere, izvlačenje jedne (ili labav konektor koji se trese u letu) zaustavljalo je obje, a prva kamera vraćala se tek kad se druga ručno izvadi. Sada zaustavlja samo izgubljenu kameru. Druga nastavlja slati svakoj zemaljskoj stanici i svom pregledu, a zvuk ne pauzira. Izgubljena kamera vraća se sama kad se ponovno priključi, i kad se vrati kao drugi uređaj `/dev/video`. Kamera koja nedostaje ili se ne može otvoriti pri pokretanju više ne sprječava pokretanje druge.
- **Popis kamera ostaje ažuran**: popis kamera na stranici Kamera osvježava se kad otvorite izbornik kamere i svakih 15 sekundi, pa kamera priključena kasnije pojavljuje se u **Dodaj kameru**.
- **Zrcaljenje za USB kamere**: **Vodoravno zrcaljenje** i **Okomito zrcaljenje** sada su na stranici Kamera (i u postavkama dvostrukog toka) i za USB kamere, a ne samo za Raspberry Pi kamere. Ako je slika zrcaljena i tekst se čita unatrag, uključite **Vodoravno zrcaljenje**.
- **Jasnije okretanje**: gumbi **Okretanje** sada pokazuju kako je kamera montirana, gledano sa stražnje strane: **Uspravno**, **Okrenuto desno**, **Naopako** ili **Okrenuto lijevo**, uz malu sliku. Video se ispravlja tako da bude uspravan.

**Ispravljeno**

- Uz hardversku (GPU) obradu videa okretanje se gubilo kad je bilo uključeno i zrcaljenje, pa su 180° plus **Vodoravno zrcaljenje** davali samo zrcaljenje. Sada se primjenjuju i okretanje i zrcaljenje, kao i uz softversku obradu.

## v6.6.2 (14. prosinca 2026.)

**Ispravljeno**

- **Pregled uživo na Raspberry Pi-ju**: pregled na stranici Kamera na Raspberry Pi-ju i drugim arm64 pločama prikazivao je "could not load reader.js" i nije ništa reproducirao. Ponovno radi, a pregled sam pokušava ponovno ako se player u početku ne učita, i u prozoru koji je spremio staru grešku.
- **Glatki video s USB kamera s Brzinom sličica na Auto**: Auto je mogao odabrati sirovi način koji kamera izvodi samo pri 5 fps (čest slučaj na 1080p preko USB 2.0), pa je video bio trzav i smrzavao se nekoliko sekundi nakon svakog izgubljenog paketa. Auto sada koristi MJPEG iste veličine, pri najboljoj brzini do 30 fps, i šalje ključni kadar svake sekunde, pa se slika brže oporavlja.
- **Dijagnostika uživo** na stranici Kamera prikazuje stvarni bitrate i stanje slanja za svaku zemaljsku stanicu. Prije su stanice mogle pokazivati oko 1 kbit/s i **Ne šalje se** dok je video stvarno išao.

## v6.6.1 (13. prosinca 2026.)

**Novo**

- **Potpisana ažuriranja**: svako ažuriranje UAVcast-Pro sada potpisuje UAVmatrix, a dron provjerava potpis prije nego što išta ukloni ili raspakira. Ažuriranje koje ne prođe provjeru, ili je napravljeno za drugi kanal, vrstu ploče ili verziju, bit će odbijeno, a dron nastavlja raditi verziju koju ima. I naredba za instalaciju provjerava potpis.

**Poboljšano**

- Kad ažuriranje ne uspije, stranica Aplikacija sada kaže zašto: preuzimanje nije uspjelo, paket nije prošao provjeru potpisa ili je instalacija stala na pola.

## v6.6.0 (11. prosinca 2026.)

**Novo**

- **Izravna veza**: letite s MavCraftom preko 4G/5G bilo gdje, bez postavljanja VPN-a. Uključite je pod **Zemaljske stanice → Izravna veza**, zalijepite **Connect ID** drona u MavCraft, zatim odobrite zemaljsku stanicu upisom šesteroznamenkastog koda koji ona prikazuje. Veza je šifrirana od kraja do kraja (uz post-kvantnu razmjenu ključeva) i ide izravno između dvaju krajeva; UAVmatrix poslužitelj samo ih međusobno upoznaje i prosljeđuje promet kad je izravan put blokiran. Uključivanje traži administratorski račun, a veza ostaje isključena na dronu bez njega.
- **Zemaljske stanice** preuređene: IP odredišta u jednoj tablici s prekidačem uključeno/isključeno u svakom retku, i bočna ploča za dodavanje ili uređivanje jednog odredišta s unaprijed postavljenim vrijednostima za Mission Planner, QGroundControl i MavCraft. **Koja vam je potrebna?** otvara animirani dijagram koji objašnjava IP odredišta i Izravnu vezu.
- **Nadzorna ploča** preuređena kao živa veza: kontroler leta i kamera, ovaj uređaj, svaka mreža (mobilna, Ethernet, Wi-Fi, VPN), zatim zemaljske stanice i RTK, sa stanjem svakog i tokom između njih. Ispod su mrežni promet po sučelju, memorija i pohrana.
- **Sučelja za prijenos** na stranici Mreže: odaberite redoslijed Etherneta, Wi-Fi-ja i mobilne mreže, isključite sučelje i koristite **Automatska zamjena** da preskočite sučelje koje nema internet. Bez spremljenog redoslijeda Ethernet i modem sada dolaze prije Wi-Fi-ja, pa se stream više ne zadržava na kućnom Wi-Fi-ju kad se modem priključi.
- **VPN** ima vlastitu stranicu pod **Mreže → VPN**, s postavkom u 1-2-3 koraka za ZeroTier ili Tailscale i VPN adresom drona s gumbom za kopiranje.
- Stranica **Kamera** preuređena: sve postavke u jednom popisu, s pregledom uživo, stanjem streama i odredištem videa prikvačenim s desne strane.
- **Hardversko kodiranje videa**: kamera kodira H.264 na GPU-u ili video kodiraču ploče ako ga ima (Intel/AMD VA-API, NVIDIA, Jetson, Rockchip, USB kamere Raspberry Pi 4 i drugi V4L2 kodiraći), što troši znatno manje procesora. UAVcast-Pro provjerava stiže li kodirač pratiti brzinu sličica i inače prelazi na softver. Odaberete ga novom postavkom **Kodirač**; stranica Kamera kaže koji se koristi i zašto.
- **Dijagnostika uživo** na stranici Kamera: procesor kamere, brzina sličica i bitrate u odnosu na postavke, što kamera šalje, izgubljeni kadrovi kamere, kodirač u upotrebi i stanje slanja svake zemaljske stanice.
- **Player pregleda uživo** s manjim kašnjenjem: prikazuje trenutno kašnjenje i sam se sustiže kad zaostane.
- **Naziv ploče**: imenujte svaki dron pod **Aplikacija → Naziv pločice**. Naziv se prikazuje u gornjoj traci i kartici preglednika, a šalje se u Fleet Manager i MavCraft.
- Stranica **Aplikacija** preuređena, s jasnim porukama o licenci: svaki problem (nepoznat ključ, svi dronovi iskorišteni, istekla licenca, nema interneta) kaže što se dogodilo i daje gumb koji to popravlja. **Promijeni ključ** kreće od cijelog trenutačnog ključa (samo administratori).
- Nova **stranica za prijavu**: Tab s korisničkog imena ide ravno na lozinku, **Alt+F8** prikazuje ili skriva lozinku, a nova instalacija traži da stvorite administratorski račun.
- **Karta leta**: svako vozilo ima ikonu za svoj okvir (quad, hexa, octo, helikopter, avion, VTOL, rover, brod, podmornica i još), a vozilo koje izgubi vezu sivo se prikazuje na zadnjoj poziciji i označava se **Nema veze**.

**Poboljšano**

- **Kamera se pokreće sama** nakon ponovnog pokretanja ili ažuriranja. **Zaustavi** se pamti dok ne pritisnete **Pokreni**, a promjene postavki kamere primjenjuju se bez ručnog ponovnog pokretanja.
- Jedna spora zemaljska stanica više ne može zadržavati video za ostale ni za pregled uživo.
- **USB kamere**: načini koje kamera nudi samo kao MJPEG sada rade, a 5, 10 i 15 fps mogu se odabrati.
- **Kontroleri leta na USB-u na serijski kabel** (FTDI, CP210x, CH340, PL2303) rade pouzdanije: instalacijski program zaustavlja upravljače modem managera i brajice da ih ne preuzmu, i postavlja nižu FTDI latenciju. Na x86 računalima **Serijski automatski** prvo proba USB-serijske kabele, a prazni serijski portovi više se ne nude.
- UAVcast-Pro sada radi **potpuno u Rustu** na dronu (bez Node.js-a, Redisa ili Pythona), a preuzimanje je oko 25 MB manje.
- Novi izgled instalacijskog programa u terminalu: popis koraka s napretkom, sažetak s web adresom na kraju i jasna kartica greške ako nešto ne uspije.
- Vraćanje na stariju verziju, s stranice Aplikacija ili instalacijskim programom, ponovno radi.
- Gumbi **Kopiraj** rade kad se UAVcast-Pro otvori preko običnog `http://`. Ako preglednik i dalje blokira kopiranje, tekst je za vas označen.
- Postavka **Jezik** više nije prazna na novoj instalaciji kad jezik preglednika nije jedan od deset podržanih.
- Datoteka dijagnostike u preuzimanju zapisa sadrži više podataka o sustavu, USB-u, video uređajima i SSH-u za podršku.
- Preuređene stranice nose oznaku **Novo** na bočnoj traci dok ih ne otvorite.
- Vodič kroz aplikaciju je uklonjen.

## v6.5.3 (4. prosinca 2026.)

**Novo**

- **Prekidač RTSP streama** na stranici Kamera, s neobaveznim korisničkim imenom i lozinkom. Ostali uređaji mogu povući video preko RTSP-a (port 8554) samo dok je prekidač uključen, a s postavljenim korisničkim imenom moraju se prijaviti. Pregled uživo u pregledniku nije pogođen. **RTSP je nakon ažuriranja isključen**: ako snimač, video player ili zemaljska stanica povlači video preko RTSP-a, uključite **RTSP stream**.
- **Alarm failsafea u Fleet Manageru**: kad kontroler leta aktivira failsafe, dron to javlja, a Fleet Manager prikazuje **Failsafe aktivan** s razlogom, na primjer *Failsafe radija*. Alarm se briše kad kontroler leta poništi failsafe.
- **Brzina zraka za avione i VTOL-ove**: pogled iz kokpita i player za pregled leta prvo prikazuju brzinu zraka, a ispod nje brzinu nad tlom. Brzina nad tlom označena je kao nepouzdana bez 3D GPS fiksa.

**Poboljšano**

- Zemaljske stanice u načinu **Samo čitanje** više ne mogu mijenjati ništa na letjelici: pisanje parametara, slanje misija, naredbe i RC nadjačavanje iz njih su blokirani. Prije Samo čitanje nije blokiralo pisanje parametara.
- Instalacijski program sada radi na **bilo kojoj arm64 ploči** (Jetson, Orange Pi, Banana Pi i druge), a ne samo na Raspberry Pi-ju. Paketi za kamere Raspberry Pi i postavljanje serijskog porta primjenjuju se samo na Pi-ju.
- Prilagođeni **Port poslužitelja** na stranici Aplikacija zadržava se pri ažuriranju (ranije se resetirao na 80). Prihvaćaju se samo cijeli brojevi portova od 80 do 65535.
- **Deinstalacija** ponovno radi. Traži potvrdu i zadržava snimke letova osim ako dodate `--delete-recordings`.
- **RTK**: velike poruke s korekcijama (poput MSM7 s mnogo satelita) sada se prosljeđuju GPS-u umjesto da se odbacuju.
- Kad vam istekne prijava, UAVcast-Pro sada kaže **odjavljeni ste** i otvara stranicu za prijavu, pa vas vraća na stranicu na kojoj ste bili. Prije su se prikazivale nepovezane greške poput *Nedovoljna dopuštenja*.
- Port videa kamere 2 postavljen ručno zadržava se kad Fleet Manager ažurira odredišta zemaljske stanice.
- Ispravljene poveznice na dokumentaciju.

## v6.5.2 (21. studenoga 2026.)

- Ispravljeno: uključivanje kamere moglo je prikazati **"Nedovoljna dopuštenja"**.
- Ispravljeno: kamera se zaustavljala kad se **pregled uživo** isključi dok je snimanje uključeno. Video prema zemaljskoj stanici sada nastavlja raditi, a pregled i snimanje vraćaju se sami kad je video poslužitelj ponovno dostupan.
- Ispravljeno: servis kamere mogao je zapeti nakon automatskog ponovnog pokretanja videa, dok se servis ručno ne pokrene.

## v6.5.1 (16. studenoga 2026.)

**Novo**

- **Snimanje kamere**: snimajte kameru 1 i kameru 2 jednim klikom s karte leta ili automatski dok je dron armiran. Snimanje koristi tok koji je već kodiran, pa ne troši dodatni procesor i nikad ne prekida video uživo prema zemaljskoj stanici.
- **Upravljanje pohranom**: snimajte na unutarnji disk ili USB disk ili SSD, zadržite rezervu slobodnog prostora i automatski uklanjajte najstarije snimke prije nego što se disk napuni (ili umjesto toga zaustavite snimanje).
- Stranica **Kamera → Snimke**: svaki let s videom i telemetrijom, sličice, oznaka uživo dok se snima, preuzimanja MP4 i brisanje (samo video ili video i telemetrija).
- **Player za pregled leta**: video leta zajedno s tragom na karti, pogledom iz kokpita i podacima o letu na jednoj vremenskoj traci, s oznakama armiranja i disarmiranja te promjena načina leta, brzinom od 0,5× do 4× i rasporedima za dvije kamere.
- Postavka **Snimaj telemetriju**: dok je armirano (zadano), uvijek dok je spojeno ili isključeno.
- Gumb **ARMIRAJ / DISARMIRAJ** na karti leta, uvijek uz potvrdu. Sigurnosne provjere kontrolera leta i dalje odlučuju.
- Popis **Poruke** na karti leta: svaka poruka kontrolera leta, a trenutni problemi prije armiranja prikazani su zasebno. Poruke koje stižu u naletima više se ne gube.
- **Automatski APN**: ostavite APN praznim i UAVcast-Pro pronalazi ispravan za vašu SIM karticu i pamti ga.

**Poboljšano**

- **Očisti misiju** sada briše misiju s kontrolera leta i čeka njegovu potvrdu; prije ju je samo sakrivao na karti.
- **AGL** visina sada prikazuje visinu iznad točke polijetanja (prije je prikazivala visinu iznad mora).
- **Pogled iz kokpita** preuređen tako da se tekst ne preklapa ni pri kojoj veličini panela; bočni panel ima vidljivu ručicu za promjenu veličine.
- **Prozor kamere** preuređen: zadržava vlastiti oblik kamere (bez crnih pruga), s upravljačkim gumbima koji se pojavljuju pri pomicanju miša.
- **Manja latencija videa na Raspberry Pi 5**: oko pola procesora, bez međuspremnika kadrova i puna brzina sličica na CSI kamerama.
- Pregled uživo sam se oporavlja kad se video poslužitelj ponovno pokrene.
- **Korisnici samo za čitanje** mogu gledati sve, ali više ne mogu upravljati dronom ni snimkama.
- Automatsko spajanje modema popravljeno na Ubuntu i drugim netplan sustavima; priključeni modem sada se po zadanom spaja automatski.
- Pouzdanije veze modema, uključujući modeme koji su se spojili, ali nisu dobili internetsku adresu.
- Stranica modema prikazuje svoje podatke čim se otvori.
- Instalirana verzija prikazana je na bočnoj traci.

## v6.5.0 (9. studenoga 2026.)

- Novi **zvuk kamere**: zvuk s USB mikrofona ili ugrađenog mikrofona USB kamere, kodiran kao Opus. Mikrofon kamere odabire se automatski ako ga ima.
- Zvuk se prenosi u **pregledu uživo** (uključite zvuk playera da ga čujete) i može se poslati svakoj zemaljskoj stanici kao zaseban RTP/Opus tok na **Video port + 2** za GStreamer ili VLC prijemnike.
- Novi **indikator zvuka** na stranici Kamera: mjerač razine uživo, aktivni uređaj i razumljiv razlog ako zvuk nije mogao početi. Pokvaren mikrofon nikad ne prekida video.
- Odabir kamere koja ne može isporučiti postavljenu razlučivost više ne zaustavlja video: tok prelazi na najveću podržanu veličinu, a dnevnik kaže koju razlučivost odabrati.
- Ozbiljna greška videa sada automatski ponovno pokreće cjevovod.
- **Brži oporavak NTRIP/RTK**: nakon kratkog pada interneta korekcije se nastavljaju unutar nekoliko sekundi, a ne do otprilike 18 minuta. Tiha veza s poslužiteljem otkriva se unutar 15 s i ponovno se spaja.
- **Prekidač telemetrije sada potpuno kontrolira pristup**: telemetrijski usmjerivač više ne prima TCP veze na portu 5760, pa zemaljska stanica s isključenom telemetrijom ne dobiva podatke. Ako ste se spajali preko TCP-a 5760, dodajte svoje računalo kao zemaljsku stanicu i spojite se preko UDP-a.
- Isključivanje **Omogući krajnju točku** na zemaljskoj stanici sada zaustavlja i njezin video i zvuk, a ne samo telemetriju.
- Slojevi Light i Dark na karti leta više ne prikazuju "API key required".
- Oznake visine preimenovane u zrakoplovne pojmove: **REL → AGL** i **MSL → AMSL**.
- Ispravljene radnje servisa (prekidač pregleda uživo, pokretanje i zaustavljanje kamere) koje su pucale u razvojnim instalacijama.

## v6.4.3 (2. listopada 2026.)

- **Veza s kontrolerom leta ponovno izgrađena radi pouzdanosti**: veza se sama ponovno spaja nakon ponovnog pokretanja kontrolera leta, USB smetnje ili kasnog uključivanja struje.
- Novi **automatski port i brzina prijenosa** (zadano, i nakon nadogradnje): UAVcast-Pro pronalazi kontroler leta, pamti što je radilo i prati ga ako se naziv uređaja promijeni.
- Novi gumb **Automatsko otkrivanje** i uživo **Provjera veze** na stranici Kontroler leta, koji korak po korak pokazuje je li uređaj pronađen, stižu li podaci i dolazi li telemetrija do svake zemaljske stanice, uz razumljiv popravak za prvi pronađeni problem.
- Telemetrija i video **kreću pri uključivanju bez čekanja na internet** i počinju se slati čim je veza uspostavljena, koliko god modem trajao.
- Preuređena **kartica statusa na nadzornoj ploči** s ukupnim sažetkom zdravlja, vrstom GPS fiksa, baterijom, signalom mobilne mreže, prometom zemaljskih stanica i upozorenjem o napajanju (podnapon).
- **Preuzimanja zapisa** sada uključuju snimku `diagnostics.txt` (postavke, serijski portovi, događaji napajanja i USB-a).
- Odabir vrste kontrolera uklonjen (samo ArduPilot); postavke veze primjenjuju se odmah bez ponovnog pokretanja.

## v6.4.2 (26. srpnja 2026.)

- Pouzdanija instalacija na slabijim pločama (Pi Zero 2 W), uz realnu procjenu vremena.
- Potpuno, trajno bilježenje u svim servisima, uključeno u preuzimajući arhiv zapisa, i jasnije bilježenje veze s kontrolerom leta.
- Ispravljeno: nedostajuća ili neispravna IP adresa odredišta mogla je srušiti vezu s kontrolerom leta. Takve adrese sada se odbijaju u sučelju i preskaču u telemetrijskom usmjerivaču.

## v6.4.1 (9. srpnja 2026.)

- Novi **streaming dvije kamere**: šaljite dvije kamere istodobno, svaku sa svojom razlučivošću, FPS-om i bitrateom.
- Novi **indikator opterećenja procesora** na stranici Kamera, koji upozorava kad softversko H.264 kodiranje dolazi do granice.
- **Karta leta** prikazuje prozor videa za svaki aktivni tok, koji možete sakriti kao kartice na dnu karte.
- Instalacijski program rješava preimenovane pakete kamera (`rpicam-apps` → `rpicam-apps-core`) i GStreamer dodatke, pa radi na novijem Raspberry Pi OS-u i Debianu.
- CSI streaming prelazi na GStreamer x264 cjevovod kad rpicam-apps nema podršku za H.264 (Raspberry Pi OS Lite / Debian trixie na Pi 5).
- Streaming više kamera i dvostruki tok pouzdano se pokreću na svakom podržanom sustavu, uz automatski oporavak kad se tok zaustavi.
- Nepodržane razlučivosti više ne zaustavljaju kameru pri pokretanju (uključujući **Prilagodi razlučivosti kamere 1**): snimanje prelazi na drugu veličinu, a izlaz se skalira.

## v6.4.0 (20. svibnja 2026.)

- Nova stranica **Tokovi podataka**: prilagođene nadzorne ploče telemetrije s grafikonima, mjeračima, sparkline prikazima i brojčanim pločicama vezanima uz bilo koju MAVLink vrijednost ili signal `NAMED_VALUE_FLOAT`. Više ploča, raspored s povlačenjem i promjenom veličine, a povijest se čuva i nakon ponovnog učitavanja stranice.
- Nove **telemetrijske injektore** (Kontroler leta → Injektori): dovodite vanjske podatke senzora u MAVLink tok preko HTTP-a, UDP-a ili serijski kao `NAMED_VALUE_FLOAT` / `NAMED_VALUE_INT`. Slušatelji se pokreću pri pokretanju bez otvorenog web sučelja.
- Nova kartica **NTRIP / RTK**: spajanje na NTRIP poslužitelj, pregled njegovih mountpointa i slanje RTCM korekcija kontroleru leta, uključujući TLS poslužitelje.
- Hvala Bobbyju Russellu na prijedlogu značajke i povratnim informacijama s letova njegovog balona na velikoj visini, koji su nadahnuli Tokove podataka i injektore.

## v6.3.2 (13. travnja 2026.)

- Ažuriranja ovisnosti radi sigurnosti i performansi (Vite, Axios, backend i frontend biblioteke, Rust crateovi).

## v6.3.1 (20. ožujka 2026.)

- Ispravljen instalacijski program na Raspberry Pi Compute Module.
- Više opcija brzine prijenosa za serijsku telemetriju.
- Bolje rukovanje greškama i povratne informacije.
- Ažuriranja ovisnosti.

## v6.3.0 (19. veljače 2026.)

- Nova **Upravljanje flotom**: povežite UAVcast-Pro uređaje s Fleet Managerom da pratite i upravljate cijelom flotom s jednog mjesta.
- Dosljedan izgled u UAVcast-Pro, Fleet Manageru i trgovini.
- Pregled uživo za prilagođene cjevovode s RTSP tokovima na stranici Kamera.

## v6.2.3 (12. siječnja 2026.)

- Više CSI kamera pojavljuje se kao zaseban uređaj (na primjer "Raspberry Pi Camera 0 - imx219" i "Raspberry Pi Camera 1 - imx708").
- Razlučivosti CSI kamera i najveći FPS detektiraju se s priključenog senzora.

## v6.2.2 (5. siječnja 2026.)

- Kategorije na bočnoj traci.
- Ispravljeno vraćanje aplikacije iz sigurnosne kopije baze.
- Poboljšane ikone na karti leta.
- Poveznica na popis promjena na kartici ažuriranja.
- Ispravljeno: snimke su se spremale u krivu mapu.
- Instalacijski program dodaje `rpicam-apps` na Ubuntu i Debian na Raspberry Pi-ju za CSI kamere i povećava CMA memoriju (128 MB → 512 MB) u `config.txt` za postavke s više kamera.
- Ispravljeno ručno prebacivanje kamera nakon isključivanja prebacivanja RC kanalom.
- Ispravljeno: MAVLink podaci nisu se učitavali na karticama Radio i Inspektor bez ponovnog učitavanja stranice.

## v6.2.1 (29. prosinca 2025.)

- Kineski (tradicionalni) jezik.
- Poboljšana provjera licence; neki korisnici nisu mogli odjaviti stare uređaje.

## v6.2.0 (20. prosinca 2025.)

- **Podrška za arm64 i amd64**: UAVcast-Pro više nije ograničen na Raspberry Pi i radi na NVIDIA Jetsonu, x86/x64 računalima i drugim arm64/amd64 uređajima.

## v6.1.0 (7. prosinca 2025.)

- **Podrška za dvije kamere** s trenutnim prebacivanjem iz sučelja ili RC kanalom (kanali 1 do 18).

## v6.0.5

- Ispravljeno: telemetrijski port nije se spremao kad se razlikovao od 14550.
- Ispravljeno: sukobi naziva krajnjih točaka kod više odredišta na istom IP-u i različitim portovima.

## v6.0.4

- Podrška za sve vrste ArduPilot vozila, uključujući VTOL.
- Stabilnije rukovanje MAVLink vezom.

## v6.0.3

- Nova stranica **Analiza leta** s MAVLink podacima u grafikonima.
- Bilježenje MAVLinka u datoteku za analizu.
- Strože dopuštenje za korisnike samo za čitanje.

## v6.0.2

- MAVLink ID sustava i MAVLink verzija detektiraju se s kontrolera leta.

## v6.0.1

- Pouzdaniji instalacijski program na uređajima ograničenih resursa poput Raspberry Pi Zero 2 W.
- Bolje postavljanje UART-a na Pi Zero 2 W.

## v6.0.0

- Velika verzija: backend je prepisan u Rustu radi performansi i manje potrošnje resursa, a paket je oko 70% manji.
- Nove stranice **Karta leta**, **Mission Planner**, **MAVLink Inspektor** i **Radio**.
- Nova postavka **prioritet mreže** za odabir između Wi-Fi-ja i modema.
- Novo **Upravljanje korisnicima** s ulogama.
- Novo rukovanje kamerama i pregled uživo na temelju MediaMTX-a.
- v6 koristi novu bazu podataka: postavke iz v4 i v5 se ne mogu uvesti.

Source: https://docs.uavmatrix.com/hr/reference/changelog/
