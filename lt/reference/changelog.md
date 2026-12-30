# Pakeitimų žurnalas

> Kas pasikeitė kiekvienoje UAVcast-Pro v6 laidoje: nuo perrašymo Rust kalba v6.0.0 iki įrašymo, skrydžio peržiūros, garso, RTK per NTRIP ir Fleet Manager.

Visos UAVcast-Pro v6 laidos, naujausios pirmos. Atnaujinkite iš **Programa → Atnaujinti programą** arba dar kartą paleiskite diegimo programą.

## v6.6.7 (2026 m. gruodžio 30 d.)

**Naujovės**

- **Tinklo (IP) kameros**: IP kamera ar gimbalas, siunčiantis RTSP, prijungtas prie drono Ethernet prievado arba per komutatorių, dabar gali būti pridedamas kaip bet kuri kita kamera. Puslapyje **Kamera → Kameros nustatymai** abiejose kameros vietose siūloma **Tinklo kamera (RTSP)…**. Dialogas užpildo adresą SIYI, ViewPro, Hikvision, Dahua, Axis ir kitų kamerų, o **Patikrinti ryšį** parodo, ką kamera siunčia, arba kas negerai ir ką patikrinti. Tinklo kamera naudoja jūsų antžeminių stočių sąrašą, tiesioginį ryšį, tiesioginę peržiūrą, įrašymą, dvigubą srautą ir perjungimą tarp dviejų kamerų jungikliu RC pulte, ir veikia kartu su USB ar CSI kamera. H.264 ir H.265 vaizdas perduodamas nepakeistas, be kodavimo drone. Tada paslepiami nereikalingi vaizdo nustatymai, o **Koduoti iš naujo drone** juos grąžina. Dronas paleidimo metu laukia kameros ir pats vėl prisijungia. Puslapyje Kamera rodoma kiekvienos tinklo kameros būsena ir priežastis, kodėl ji nesiunčia. Kameros slaptažodis lieka drone ir daugiau neberodomas. Tinklo kameros garso kol kas neperduodame. Plačiau skaitykite: [Tinklo (IP) kameros](https://docs.uavmatrix.com/lt/uavcast-pro/camera/network-camera/).

**Patobulinimai**

- **Parko valdymo puslapis**: puslapis perdarytas aplink vieną darbą, prijungti droną prie programos Fleet Manager. Kodas išlieka perkrovus puslapį, parodo, kada jis nebegalioja, ir atidaro programą Fleet Manager su įrašytu kodu. **Prisijungta** dabar reiškia, kad programa Fleet Manager tikrai gauna drono signalą, o ne tik tai, kad dronas susietas. Žr. [Parko valdymo susiejimas](https://docs.uavmatrix.com/lt/uavcast-pro/fleet-pairing/).

**Ištaisyta**

- Po interneto nutraukimo dronas galėjo nebesiųsti duomenų programai Fleet Manager, kol nebuvo paleistas iš naujo. Dabar jis pats vėl pradeda siųsti, kai internetas grįžta.

## v6.6.6 (2026 m. gruodžio 25 d.)

**Naujovės**

- **36 kalbos**: UAVcast-Pro dabar galima naudoti 36 kalbomis vietoj 10. Naujos kalbos: arabų, bulgarų, čekų, danų, filipiniečių, graikų, hebrajų, hindi, indoneziečių, japonų, korėjiečių, kroatų, lietuvių, malajų, norvegų, prancūzų, rumunų, serbų, slovakų, suomių, švedų, tajų, ukrainiečių, vengrų, vietnamiečių ir vokiečių. Išversti ir tekstai, kurie kitomis kalbomis dar buvo angliški, pavyzdžiui, puslapyje Parko valdymas. Datos ir skaičiai rodomi pagal pasirinktą kalbą, o arabų ir hebrajų kalbos išdėstomos iš dešinės į kairę. Kai kurie paties drono siunčiami pranešimai, pavyzdžiui, kodėl nepavyko ryšys su skrydžio valdikliu, vis dar anglų kalba.
- **Naujas kalbų meniu**: prisijungimo puslapis, naudotojo meniu ir puslapis Programa dabar naudoja tą patį meniu su vėliava prie kiekvienos kalbos ir paieškos lauku. Jau pasirinkta kalba išlieka.

**Patobulinimai**

- Ilgi tekstai nebeišstumia mygtukų ir laukų iš matomos srities kameros, skrydžio valdiklio, NTRIP, parko valdymo, antžeminių stočių ir skrydžio žemėlapio puslapiuose. Telefone dabar pasiekiami skrydžio žemėlapio įrankiai, kurie buvo už ekrano ribų.
- Puslapis Programa siūlo naujinimą tik tada, kai jis naujesnis už jūsų versiją. Dronui su beta versija senesnė stabili versija nebesiūloma kaip naujinimas.

**Ištaisyta**

- **Dingęs mikrofonas nutildo tik savo kamerą**: dvigubame sraute atjungus vieną kamerą dingdavo abiejų garsas ir nutrūkdavo kitos kameros vaizdas, o garsas negrįždavo iki kito paleidimo iš naujo. Dabar kita kamera išlaiko vaizdą ir garsą, o dingęs mikrofonas grįžta pats, kai vėl prijungiamas. Puslapis Kamera rodo garso klaidą tik tai kamerai, kuri neteko mikrofono.
- Kai dronas negalėdavo pasiekti naujinimų serverio, puslapis Programa rašydavo, kad naudojate naujausią versiją. Dabar rodoma **Nepavyksta patikrinti naujinimų** ir mygtukas **Bandyti dar kartą**.

## v6.6.5 (2026 m. gruodžio 22 d.)

**Naujovės**

- **AAC garsas**: skiltyje Garsas puslapyje Kamera atsirado naujas nustatymas **Formatas**: **Opus** (numatytasis) arba **AAC**, kamerai 1 ir kamerai 2. Pasirinkite AAC, kai srautų serveris ar grotuvas nepalaiko Opus. Tada RTMP serveris gali priimti drono RTSP vaizdą ir garsą be pakartotinio koduotės. AAC naudojamas ir įrašuose, ir garse, siunčiamame antžeminėms stotims; jis prideda šiek tiek daugiau delsos nei Opus. Tiesioginė peržiūra turi garsą abiem formatais. Norint groti AAC, MavCraft turi būti atnaujintas. Žr. [Opus arba AAC pasirinkimas](https://docs.uavmatrix.com/lt/uavcast-pro/camera/audio/#aac).

## v6.6.4 (2026 m. gruodžio 18 d.)

**Naujovės**

- **Kameros garsas per tiesioginį ryšį**: kai kameros garsas įjungtas ir įjungtas **Tiesioginis ryšys**, MavCraft dabar gauna garsą net tada, kai **Siųsti garsą antžeminėms stotims** išjungta. MavCraft jį groja, kai įjungiate garsą tam vaizdui. Garsą gauna tik tos antžeminės stotys, kurioms leidote gauti vaizdą.
- **Garsas kamerai 2**: dvigubame sraute garso skiltyje dabar yra **Garsas su kamera 1** ir **Garsas su kamera 2**. Kamera 2 gali naudoti savo mikrofoną, bet kurį kitą įrašymo įrenginį, bandymo toną arba **Toks pat garsas kaip kameros 1**. Jos garsas groja kameros 2 peržiūroje ir kiekvienai antžeminei stočiai siunčiamas kameros 2 vaizdo prievade + 2 (pagal numatytuosius 5603). Kiekviena peržiūra rodo savo garso lygį.
- **Apvertimas ir pasukimas abiem kameroms** perjungimo režimu (dvi kameros, viena siunčiama vienu metu): puslapyje Kamera išvardytos abiejų kamerų nuostatos, o siunčiama kamera pažymėta žyma **LIVE**, todėl kamerą 2 galima apversti, neperjungiant į ją.
- **Kiekvienas puslapis jūsų kalba**: maždaug 530 tekstų kiekvienai kalbai dar buvo anglų kalba (kameros, valdymo skydelio, skrydžio valdiklio, antžeminių stočių, VPN, Programos ir prisijungimo puslapiai). Dabar jie išversti į visas dešimt kalbų, taip pat skrydžio režimų pavadinimai, aprašymai ir patvirtinimo dialogai skrydžio žemėlapyje. Atnaujinus naršyklė iš karto įkelia naujus vertimus.

**Patobulinimai**

- **Atnaujinimai nebeužšaldo puslapio**: atnaujinimo ekranas stabdėsi ties „Stopping UAVcast services...“ (14%), kol diegimas nebuvo baigtas, o nepavykęs diegimas išjungdavo tinklalapį ir skrydžio valdiklio ryšį. Dabar viskas veikia toliau, kol atnaujinimas diegiamas, o kiekviena paslauga baigiantis perkraunama vieną kartą su nauja versija, todėl telemetrija ir vaizdas sustoja tik keletui sekundžių. Eiga atsinaujina, jei puslapis kai ką praleido.
- **Nėra prijungtos kameros**: kamera dabar laukia kameros, o ne perkrauna save kas 10 sekundžių, todėl puslapis Kamera ir valdymo skydelis nebeperšoka tarp **LIVE** ir sustojusio režimo. Puslapyje rašoma **Laukiama kameros**, valdymo skydelyje rodoma **Kamera nerasta**, o srautas prasideda pats, kai prijungiama kamera.
- **Valdymo skydelis**: nebėra klaidingo **Ryšys sustabdytas** ir **1 problema** pirmosiomis sekundėmis po atidarymo su prijungtu skrydžio valdikliu. Veikimo laikas rodomas jūsų kalba ir rodo „1 val. 44 min.“ vietoj „0 days 1 hours 44 minutes“. Procesoriaus pavadinime nebesikartoja gamintojas („Intel Intel(R) …“).
- **Skrydžio režimai**: ArduPlane dabar rodo **Rankinis** ir **Mokymas**, ArduSub rodo **Rankinis**, o decakopteriai gauna režimų sąrašą.
- **Tinklai**: kai **Sąsajos srautams** tuščia, puslapis paaiškina kodėl: NetworkManager šioje plokštėje nevaldo jokios sąsajos, todėl vaizdas ir telemetrija naudoja sistemos numatytąjį maršrutą.
- Skrydžio valdiklio puslapio **Veiksmų žurnalai** nebepildomi misijos failų pranešimais kiekvieną kartą atidarius skrydžio žemėlapį.
- Diegimo programa nebesustoja pirmame žingsnyje sistemose, kuriose nėra komandos `ping`.

**Ištaisyta**

- ArduPilot kiekvieno prisijungimo metu rodė „No ap_message for mavlink id (252)“, o pranešimas buvo perduodamas kiekvienai antžeminei stočiai. UAVcast-Pro nebeprašo srautų, kurių ArduPilot neturi.
- **RTL** submarinui visada buvo atmetamas; dabar jis perjungia į Surface režimą. **Loiter Unl** roveriui visada buvo atmetamas; dabar perjungia į Loiter režimą.
- HDOP ir VDOP buvo rodomi 100 kartų per dideli (pavyzdžiui, 121,00 vietoj 1,21), o žemėlapio kortelė HDOP pažymėjo metrais.
- Aukštis ir kilimo greitis ant žemės galėjo rodyti „-0.0“.
- Lėktuvuose oro greičio langelis HUD ekrane buvo nukrypęs nuo centrinės linijos, o „GS“ buvo nupieštas ant skalės.
- Skrydžio valdiklio ryšio patikra rodė prievado pavadinimą du kartus, pavyzdžiui, „Hardware UART (ttyS0) (ttyS0)“.
- Nuoroda **Palaikomi įrenginiai** puslapyje Modemas neveikė, o PPP laukai buvo sugrūsti.

## v6.6.3 (2026 m. gruodžio 17 d.)

**Patobulinimai**

- **Dvigubas srautas tęsiasi, kai viena kamera išsijungia**: su dviem USB kameromis, ištraukus vieną (arba skrydžio metu atsilaisvinus jungtims), sustodavo abi, o pirmoji kamera vėl pradėdavo veikti tik tada, kai antroji būdavo išimta rankiniu būdu. Dabar sustoja tik prarasta kamera. Kita toliau siunčia srautą į kiekvieną antžeminę stotį ir į jos peržiūrą, o garsas nesustoja. Prarasta kamera grįžta pati, kai ji vėl prijungiama, taip pat kai ji grįžta kaip kitas `/dev/video` įrenginys. Kamera, kurios nėra arba kurios negalima atidaryti paleidžiant, nebeužkerta kelio kitos paleidimui.
- **Kamerų sąrašas atnaujinamas**: kameros sąrašas puslapyje Kamera atsinaujina, kai atidarote kameros meniu, ir kas 15 sekundžių, todėl vėliau prijungta kamera atsiranda **Pridėti kamerą**.
- **Apvertimas USB kameroms**: **Horizontalus apvertimas** ir **Vertikalus apvertimas** dabar yra puslapyje Kamera (ir dvigubo srauto nustatymuose) ir USB kameroms, ne tik Raspberry Pi kameroms. Jei vaizdas veidrodinis ir tekstas skaitomas atgal, įjunkite **Horizontalus apvertimas**.
- **Aiškesnis pasukimas**: mygtukai **Pasukimas** dabar rodo, kaip kamera sumontuota, žiūrint iš galinės pusės: **Įprastai**, **Pasukta į dešinę**, **Apversta** arba **Pasukta į kairę**, su paveikslėliu. Vaizdas grąžinamas į vertikalią padėtį.

**Ištaisyta**

- Su aparatine (GPU) vaizdo apdorojimu, kai buvo įjungtas apvertimas, pasukimas būdavo prarandamas, todėl 180° ir **Horizontalus apvertimas** davė tik apvertimą. Dabar pasukimas ir apvertimas taikomi abu, kaip ir programinio apdorojimo atveju.

## v6.6.2 (2026 m. gruodžio 14 d.)

**Ištaisyta**

- **Tiesioginė peržiūra Raspberry Pi**: puslapio Kamera peržiūra Raspberry Pi ir kitose arm64 plokštėse rodė „could not load reader.js“ ir nieko nerodė. Dabar ji veikia, o peržiūra pati bando iš naujo, jei grotuvas iš pradžių nepasikrauna, taip pat lange, kuris buvo išsaugojęs seną klaidą.
- **Sklandus vaizdas iš USB kamerų su kadrų dažniu Automatinis**: režimas Automatinis galėjo pasirinkti neapdorotą režimą, kurį kamera palaiko tik 5 kadrų per sekundę (dažnai 1080p per USB 2.0), todėl vaizdas buvo trūkinėjantis ir po bet kurio prarasto paketo sustodavo keletui sekundžių. Dabar Automatinis naudoja MJPEG tokio paties dydžio, parenka geriausią dažnį iki 30 kadrų per sekundę ir kas sekundę siunčia raktinį kadrą, todėl vaizdas greičiau atsigauna.
- **Tiesioginė diagnostika** puslapyje Kamera rodo tikrą bitų srautą ir siuntimo būseną kiekvienai antžeminei stočiai. Anksčiau stotys galėjo rodyti apie 1 kbit/s ir **Nesiunčiama**, kai vaizdas jau buvo siunčiamas.

## v6.6.1 (2026 m. gruodžio 13 d.)

**Naujovės**

- **Pasirašomi naujinimai**: kiekvieną UAVcast-Pro naujinimą dabar pasirašo UAVmatrix, o dronas prieš ką nors pašalindamas ar išskleisdamas patikrina parašą. Naujinimas, kuris nepraeina patikros, arba buvo sukurtas kitam kanalui, plokštės tipui ar versijai, atmetamas, o dronas toliau veikia su turima versija. Diegimo komanda taip pat tikrina parašą.

**Patobulinimai**

- Kai naujinimas nepavyksta, puslapyje Programa dabar nurodoma priežastis: nepavyko atsisiųsti, paketas nepraėjo parašo patikros arba diegimas sustojo pusiaukelėje.

## v6.6.0 (2026 m. gruodžio 11 d.)

**Naujovės**

- **Tiesioginis ryšys**: skraidykite su MavCraft per 4G/5G iš bet kur, be VPN nustatymų. Įjunkite jį skiltyje **Antžeminės stotys → Tiesioginis ryšys**, įklijuokite drono **Connect ID** į MavCraft, tada patvirtinkite antžeminę stotį įvesdami šešių skaitmenų kodą, kurį ji rodo. Ryšys šifruojamas nuo galo iki galo (su postkvantine raktų apykaita) ir veikia tiesiogiai tarp abiejų pusių; UAVmatrix serveris tik sujungia abu galus ir perduoda srautą, kai tiesioginis kelias užblokuotas. Jį įjungti reikia administratoriaus paskyros, o ryšys lieka išjungtas drone be tokios paskyros.
- **Antžeminės stotys** perdarytos: IP paskirties vietos vienoje lentelėje su įjungimo / išjungimo jungikliu kiekvienoje eilutėje, o šoninis skydelis pridėti ar redaguoti vieną su parengtomis nuostatomis Mission Planner, QGroundControl ir MavCraft. **Kurio jums reikia?** atveria animuotą schemą, kuri paaiškina IP paskirties vietas ir Tiesioginis ryšys.
- **Valdymo skydelis** perdarytas kaip gyvas ryšio kelias: skrydžio valdiklis ir kamera, šis įrenginys, kiekvienas tinklas (mobilusis ryšys, Ethernet, Wi-Fi, VPN), tada antžeminės stotys ir RTK, su kiekvieno būsena ir tuo, kas srautu keliauja tarp jų. Žemiau rodomas tinklo srautas pagal sąsają, atmintis ir saugykla.
- **Sąsajos srautams** puslapyje Tinklai: pasirinkite Ethernet, Wi-Fi ir mobiliojo ryšio tvarką, išjunkite sąsają ir naudokite **Automatinis perjungimas**, kad praleistumėte sąsają be interneto. Be išsaugotos tvarkos Ethernet ir modemas dabar eina prieš Wi-Fi, todėl srautas nebesilaiko namų Wi-Fi, kai prijungiamas modemas.
- **VPN** turi savo puslapį skiltyje **Tinklai → VPN**, su 1-2-3 sąranka ZeroTier ar Tailscale ir drono VPN adresu su kopijavimo mygtuku.
- Puslapis **Kamera** perdarytas: visi nustatymai viename sąraše, dešinėje prisegta tiesioginė peržiūra, srauto būsena ir vaizdo paskirties vieta.
- **Aparatinis vaizdo kodavimas**: kamera koduoja H.264 plokštės GPU arba vaizdo kodavimo įrenginyje, kai toks yra (Intel/AMD VA-API, NVIDIA, Jetson, Rockchip, Raspberry Pi 4 USB kameros ir kiti V4L2 kodavimo įrenginiai), o tai naudoja gerokai mažiau procesoriaus. UAVcast-Pro patikrina, ar kodavimo įrenginys spėja su kadrų dažniu, ir kitu atveju grįžta prie programinio kodavimo. Pasirinkite jį nauju nustatymu **Kodavimo įrenginys**; puslapyje Kamera nurodoma, kuris naudojamas ir kodėl.
- **Tiesioginė diagnostika** puslapyje Kamera: kameros CPU, kadrų dažnis ir bitų srautas palyginti su nustatymais, ką kamera siunčia, prarasti kameros kadrai, naudojamas kodavimo įrenginys ir kiekvienos antžeminės stoties siuntimo būsena.
- **Tiesioginės peržiūros** grotuvas su mažesne delsa: rodo dabartinę delsą ir pats pasivyja, kai atsilieka.
- **Plokštės pavadinimas**: kiekvieną droną pavadinkite skiltyje **Programa → Plokštės pavadinimas**. Pavadinimas rodomas viršutinėje juostoje ir naršyklės skirtuke bei siunčiamas į Fleet Manager ir MavCraft.
- Puslapis **Programa** perdarytas, su aiškiais licencijos pranešimais: kiekviena problema (nežinomas raktas, visi dronai jau panaudoti, pasibaigusi galiojimo data, nėra interneto) pasako, kas nutiko, ir nurodo mygtuką, kuris tai ištaiso. **Keisti raktą** pradeda nuo viso dabartinio rakto (tik administratoriams).
- Naujas **prisijungimo** puslapis: klavišas Tab perkelia iš naudotojo vardo tiesiai į slaptažodį, **Alt+F8** parodo arba paslepia slaptažodį, o naujai įdiegus programą prašoma sukurti administratoriaus paskyrą.
- **Skrydžio žemėlapis**: kiekvienas aparatas turi piktogramą pagal rėmą (keturkopteris, šešiakopteris, aštuonkopteris, sraigtasparnis, lėktuvas, VTOL, roveris, valtis, povandeninis aparatas ir kiti), o aparatas, praradęs ryšį, pilkai nurodomas paskutinėje padėtyje ir pažymimas **Nėra ryšio**.

**Patobulinimai**

- **Kamera paleidžiama pati** po perkrovimo ar atnaujinimo. **Stabdyti** prisimenamas, kol nepaspausite **Pradėti**, o kameros nustatymų pakeitimai taikomi be rankinio perkrovimo.
- Viena lėta antžeminė stotis nebegali sulaikyti vaizdo kitoms stotims ar tiesioginei peržiūrai.
- **USB kameros**: režimai, kuriuos kamera siūlo tik kaip MJPEG, dabar veikia, o galima pasirinkti 5, 10 ir 15 kadrų per sekundę.
- **Skrydžio valdikliai su USB–nuoseklaus keitiklio kabeliais** (FTDI, CP210x, CH340, PL2303) veikia patikimiau: diegimo programa sustabdo modemo tvarkyklę ir Braille tvarkykles, kad jos neperimtų prievado, ir nustato mažesnę FTDI delsą. x86 kompiuteriuose **Automatinis nuoseklusis** pirmiausia bando USB–nuoseklius kabelius, o tušti nuoseklūs prievadai nebesiūlomi.
- UAVcast-Pro dabar veikia **visiškai Rust kalba** drone (be Node.js, Redis ar Python), o atsisiunčiamas failas apie 25 MB mažesnis.
- Naujas diegimo programos vaizdas terminale: žingsnių sąrašas su progresu, santrauka su interneto adresu pabaigoje ir aiški klaidos kortelė, jei kas nors nepavyksta.
- Grįžimas prie senesnės versijos, iš puslapio Programa arba su diegimo programa, vėl veikia.
- **Kopijuoti** mygtukai veikia, kai UAVcast-Pro atidarytas per paprastą `http://`. Jei naršyklė vis tiek blokuoja kopijavimą, tekstas jums pažymimas.
- Nustatymas **Kalba** nebėra tuščias naujai įdiegus, kai naršyklės kalba nėra viena iš dešimties palaikomų.
- Diagnostikos failas žurnalų atsisiuntimuose apima daugiau sistemos, USB, vaizdo įrenginių ir SSH duomenų, kad būtų lengviau padėti.
- Perdaryti puslapiai šoninėje juostoje turi žymą **Naujas**, kol jų neatidarote.
- Apžvalginis turas pašalintas.

## v6.5.3 (2026 m. gruodžio 4 d.)

**Naujovės**

- **RTSP srautas** jungiklis puslapyje Kamera, su nebūtinu naudotojo vardu ir slaptažodžiu. Kiti įrenginiai gali traukti vaizdą per RTSP (prievadas 8554) tik kol jungiklis įjungtas, o jei nustatytas naudotojo vardas, jie turi prisijungti. Naršyklėje rodoma tiesioginė peržiūra nepaveikta. **RTSP išjungtas po atnaujinimo**: jei įrašų kompiuteris, vaizdo grotuvas ar antžeminė stotis gauna vaizdą per RTSP, įjunkite **RTSP srautas**.
- **Failsafe įspėjimas programoje Fleet Manager**: kai skrydžio valdiklis suaktyvina failsafe, dronas apie tai praneša, o Fleet Manager rodo **Failsafe aktyvus** su priežastimi, pavyzdžiui, *Radijo failsafe*. Įspėjimas išsijungia, kai skrydžio valdiklis failsafe panaikina.
- **Oro greitis lėktuvams ir VTOL**: kabinos vaizdas ir skrydžio peržiūros grotuvas pirmiausia rodo oro greitį, o žemiau – greitį žemės atžvilgiu. Greitis žemės atžvilgiu pažymimas kaip nepatikimas, kai nėra 3D GPS fiksacijos.

**Patobulinimai**

- **Tik skaitymui** antžeminės stotys nebegali nieko pakeisti aparate: parametrų rašymas, misijų įkėlimas, komandos ir RC perrašymas iš jų blokuojami. Anksčiau Tik skaitymui neblokuodavo parametrų rašymo.
- Diegimo programa dabar veikia **bet kurioje arm64 plokštėje** (Jetson, Orange Pi, Banana Pi ir kitose), o ne tik Raspberry Pi. Raspberry Pi kamerų paketai ir nuoseklaus prievado sąranka taikomi tik Pi plokštėse.
- Pasirinktinis **Serverio prievadas** puslapyje Programa išlieka atnaujinus (ankstesnės versijos jį nustatydavo į 80). Priimami tik sveikieji prievadų numeriai nuo 80 iki 65535.
- **Pašalinimas** vėl veikia. Jis prašo patvirtinimo ir išsaugo jūsų skrydžių įrašus, nebent pridedate `--delete-recordings`.
- **RTK**: dideli pataisų pranešimai (pavyzdžiui, MSM7 su daugybe palydovų) dabar perduodami GPS, o ne atmetami.
- Kai jūsų prisijungimas pasibaigia, UAVcast-Pro praneša **„you have been signed out“** ir atveria prisijungimo puslapį, tada grąžina jus į puslapį, kuriame buvote. Anksčiau tai rodė nesusijusias klaidas, pavyzdžiui, *Insufficient permissions*.
- Kameros 2 vaizdo prievadas, nustatytas rankiniu būdu, išsaugomas, kai Fleet Manager atnaujina antžeminių stočių paskirties vietas.
- Ištaisytos dokumentacijos nuorodos.

## v6.5.2 (2026 m. lapkričio 21 d.)

- Ištaisyta: įjungiant kamerą galėjo pasirodyti **„Insufficient permissions“**.
- Ištaisyta: kamera sustodavo, kai išjungta **tiesioginė peržiūra**, o įrašymas buvo įjungtas. Vaizdas į antžeminę stotį dabar tęsiasi, o peržiūra ir įrašymas grįžta pati, kai vaizdo serveris vėl pasiekiamas.
- Ištaisyta: kameros paslauga galėjo užstrigti po automatinio vaizdo paleidimo iš naujo, kol paslauga nebuvo paleista iš naujo.

## v6.5.1 (2026 m. lapkričio 16 d.)

**Naujovės**

- **Kameros įrašymas**: įrašykite kamerą 1 ir kamerą 2 vienu paspaudimu iš skrydžio žemėlapio arba automatiškai, kai aparatas armuojamas. Įrašymas naudoja jau užkoduotą srautą, todėl nereikia papildomo procesoriaus ir niekada nenutraukiamas tiesioginis vaizdas į antžeminę stotį.
- **Atminties valdymas**: įrašykite į vidinį diską arba USB diską ar SSD, palikite laisvos vietos rezervą ir automatiškai pašalinkite seniausius įrašus, kol diskas neužsipildė (arba vietoj to sustabdykite įrašymą).
- Puslapis **Kamera → Įrašai**: kiekvienas skrydis su vaizdu ir telemetrija, miniatiūros, gyvas ženklelis įrašymo metu, MP4 atsisiuntimai ir trynimas (tik vaizdas arba vaizdas ir telemetrija).
- **Skrydžio peržiūros grotuvas**: skrydžio vaizdas kartu su žemėlapio trajektorija, kabinos vaizdu ir skrydžio duomenimis vienoje laiko juostoje, su armavimo ir disarmavimo bei skrydžio režimų žymomis, 0,5×–4× greičiu ir dviejų kamerų išdėstymais.
- **Įrašyti telemetriją** nustatymas: kai armuota (numatytasis), visada, kol prisijungta, arba išjungta.
- Mygtukas **Armuoti / Disarmuoti** skrydžio žemėlapyje, visada su patvirtinimu. Skrydžio valdiklio saugos patikros vis tiek sprendžia, ar galima.
- **Pranešimai** sąrašas skrydžio žemėlapyje: visi skrydžio valdiklio pranešimai, o dabartinės problemos prieš armavimą rodomos atskirai. Pranešimai, ateinantys serijomis, nebepraranda.
- **Automatinis APN**: palikite lauką tuščią, o UAVcast-Pro suranda tinkamą APN jūsų SIM kortelei ir jį įsimena.

**Patobulinimai**

- **Išvalyti misiją** dabar ištrina misiją iš skrydžio valdiklio ir laukia jo patvirtinimo; anksčiau ji tik paslėpdavo žemėlapyje.
- **AGL** aukštis dabar rodo aukštį virš pakilimo taško (anksčiau rodė aukštį virš jūros lygio).
- **Kabinos vaizdas** perdarytas, kad joks tekstas nesusiliestų su jokio dydžio skydeliu; šoniniame skydelyje yra matoma rankenėlė jam keisti dydį.
- **Kameros langas** perdarytas: išlaiko kameros formą (be juodų juostų), o valdikliai rodomi užvedus pelę.
- **Mažesnė vaizdo delsa Raspberry Pi 5**: maždaug perpus mažiau procesoriaus, be kadrų buferizavimo ir visas kadrų dažnis CSI kameroms.
- Tiesioginė peržiūra pati atsigauna, jei vaizdo serveris paleidžiamas iš naujo.
- **Naudotojai tik skaitymui** gali stebėti viską, bet nebegali valdyti drono ar įrašų.
- Modemo automatinis prisijungimas pataisytas Ubuntu ir kitose netplan sistemose; prijungtas modemas dabar pagal numatytuosius nustatymus prisijungia automatiškai.
- Patikimesni modemo ryšiai, įskaitant modemus, kurie prisijungė, bet negavo interneto adreso.
- Modemo puslapis rodo savo informaciją iš karto po atidarymo.
- Įdiegta versija rodoma šoninėje juostoje.

## v6.5.0 (2026 m. lapkričio 9 d.)

- Nauja **kameros garso** funkcija: garsas iš USB mikrofono ar USB kameros įmontuoto mikrofono, koduojamas Opus formatu. Kameros mikrofonas pasirenkamas automatiškai, jei jis yra.
- Garsas perduodamas **tiesioginėje peržiūroje** (kad jį išgirstumėte, įjunkite grotuvo garsą) ir gali būti siunčiamas kiekvienai antžeminei stočiai kaip atskiras RTP/Opus srautas **vaizdo prievade + 2**, skirtas GStreamer ar VLC imtuvams.
- Nauja **garso indikatoriaus** funkcija puslapyje Kamera: tiesioginis garsumo matuoklis, aktyvus įrenginys ir paprasta kalba pateikta priežastis, jei garsas negalėjo pradėti veikti. Sugedęs mikrofonas niekada nenutraukia vaizdo.
- Pasirinkus kamerą, kuri negali pateikti sukonfigūruotos skiriamosios gebos, vaizdas nebesustoja: srautas pereina prie didžiausio palaikomo dydžio, o žurnale nurodoma, kokią skiriamąją gebą pasirinkti.
- Kritinė vaizdo klaida dabar automatiškai paleidžia vaizdo apdorojimo grandinę iš naujo.
- **Greitesnis NTRIP/RTK atsigavimas**: po trumpo interneto nutrūkimo pataisos atsinaujina per kelias sekundes, o ne iki maždaug 18 minučių. Tyli serverio jungtis aptinkama per 15 s ir prijungiama iš naujo.
- **Telemetrijos jungiklis dabar visiškai valdo prieigą**: telemetrijos maršrutizatorius nebepriima TCP ryšių 5760 prievade, todėl antžeminė stotis su išjungta telemetrija nieko negauna. Jei jungėtės per TCP 5760, pridėkite savo kompiuterį kaip antžeminę stotį ir jungkitės per UDP.
- Išjungus **Įjungti galinį tašką** antžeminėje stotyje, dabar sustoja ne tik telemetrija, bet ir jos vaizdas bei garsas.
- Skrydžio žemėlapio šviesūs ir tamsūs sluoksniai nebeberodo „API key required“.
- Aukščio žymos pervadintos į aviacijos terminus: **Santyk. → AGL** ir **MSL → AMSL**.
- Ištaisyta: paslaugų veiksmai (tiesioginės peržiūros įjungimas, kameros paleidimas ir sustabdymas) kūrimo diegimuose, kuriuose anksčiau neveikė.

## v6.4.3 (2026 m. spalio 2 d.)

- **Skrydžio valdiklio ryšys perdarytas patikimumui**: ryšys pats prisijungia iš naujo po skrydžio valdiklio perkrovimo, USB sutrikimo ar vėlyvo įjungimo.
- Nauja **automatinė prievado ir bitų spartos nustatymo** funkcija (numatytoji, taip pat atnaujinus): UAVcast-Pro suranda skrydžio valdiklį, prisimena, kas veikė, ir seka jį, jei pasikeičia įrenginio pavadinimas.
- Nauji **Automatinis aptikimas** mygtukas ir tiesioginė **Ryšio patikra** puslapyje Skrydžio valdiklis, rodanti žingsnis po žingsnio, ar įrenginys rastas, ar gaunami duomenys ir ar telemetrija pasiekia kiekvieną antžeminę stotį, su paprasta kalba pateiktu pirmos rastos problemos sprendimu.
- Telemetrija ir vaizdas **pradeda veikti įjungus maitinimą nelaukdami interneto** ir pradeda siųsti, kai tik ryšys įsijungia, nepriklausomai nuo to, kiek modemui užtrunka.
- Perdaryta **valdymo skydelio** būsenos kortelė su bendru sveikatos apibendrinimu, GPS fiksavimo tipu, akumuliatoriumi, mobiliojo ryšio signalu, antžeminių stočių srautu ir maitinimo šaltinio (įtampos trūkumo) įspėjimu.
- **Žurnalų atsisiuntimai** dabar apima `diagnostics.txt` momentinę kopiją (nustatymai, nuoseklūs prievadai, maitinimo ir USB įvykiai).
- Valdiklio tipo pasirinkimas pašalintas (tik ArduPilot); ryšio nustatymai taikomi iš karto, be paleidimo iš naujo.

## v6.4.2 (2026 m. liepos 26 d.)

- Patikimesni diegimai mažos galios plokštėse (Pi Zero 2 W), su realistiška laiko prognoze.
- Išsamus, nuolatinis įrašymas visose paslaugose, surinktas į atsisiunčiamą žurnalų archyvą, ir aiškesnis skrydžio valdiklio ryšio įrašymas.
- Ištaisyta: trūkstamas ar neteisingas paskirties IP adresas galėjo sugadinti skrydžio valdiklio ryšį. Tokie adresai dabar atmetami sąsajoje ir praleidžiami telemetrijos maršrutizatoriaus.

## v6.4.1 (2026 m. liepos 9 d.)

- Nauja **dviejų kamerų srauto** funkcija: transliuokite dvi kameras vienu metu, kiekvieną su savo skiriamąja geba, FPS ir bitų srautu.
- Nauja **procesoriaus apkrovos indikatorius** puslapyje Kamera, kuris perspėja, kai programinis H.264 kodavimas artėja prie ribos.
- **Skrydžio žemėlapis** rodo vaizdo langą kiekvienam aktyviam srautui, kuriuos galima paslėpti kaip skirtukus žemėlapio apačioje.
- Diegimo programa atpažįsta pervadintus kameros paketus (`rpicam-apps` → `rpicam-apps-core`) ir GStreamer įskiepius, todėl diegimai naujesnėse Raspberry Pi OS ir Debian sistemose veikia.
- CSI srautas grįžta prie GStreamer x264 grandinės, kai rpicam-apps neturi H.264 palaikymo (Raspberry Pi OS Lite / Debian trixie su Pi 5).
- Keli kameros ir dvigubo srauto paleidimai veikia patikimai visose palaikomose sistemose, su automatiniu atsigavimu, jei srautas sustoja.
- Nepalaikomos skiriamosios gebos nebestabdo kameros paleidimo (įskaitant **Suderinti su kameros 1 skiriamąja geba**): fiksavimas pereina prie alternatyvos, o išvestis keičiama mastu.

## v6.4.0 (2026 m. gegužės 20 d.)

- Nauja **Duomenų srautai** skiltis: pasirinktiniai telemetrijos valdymo skydeliai su diagramomis, matuokliais, sparkline ir skaitinėmis plytelėmis, susietomis su bet kuria MAVLink reikšme ar `NAMED_VALUE_FLOAT` signalu. Keli lentai, išdėstymas vilkimu ir keičiant dydį, istorija išlieka perkrovus puslapį.
- Nauji **telemetrijos injektoriai** (Skrydžio valdiklis → Injektoriai): perduoda išorinių jutiklių duomenis į MAVLink srautą per HTTP, UDP arba nuoseklųjį ryšį kaip `NAMED_VALUE_FLOAT` / `NAMED_VALUE_INT`. Klausytojai paleidžiami įjungiant, net jei žiniatinklio sąsaja neatidaryta.
- Nauja skirtukas **NTRIP / RTK**: prisijungia prie NTRIP serverio, naršo jo montavimo taškus ir siunčia RTCM pataisas į skrydžio valdiklį, įskaitant TLS serverius.
- Ačiū Bobby Russell už funkcijos užklausą ir atsiliepimus iš jo didelio aukščio balionų skrydžių, kurie įkvėpė Duomenų srautus ir injektorius.

## v6.3.2 (2026 m. balandžio 13 d.)

- Priklausomybių atnaujinimai saugumui ir našumui (Vite, Axios, backend ir frontend bibliotekos, Rust crates).

## v6.3.1 (2026 m. kovo 20 d.)

- Ištaisyta diegimo programa Raspberry Pi Compute Module.
- Daugiau bitų spartos parinkčių nuosekliajai telemetrijai.
- Geresnis klaidų valdymas ir atsiliepimai.
- Priklausomybių atnaujinimai.

## v6.3.0 (2026 m. vasario 19 d.)

- Nauja **Parko valdymas**: prijunkite UAVcast-Pro įrenginius prie Fleet Manager, kad stebėtumėte ir valdytumėte visą parką vienoje vietoje.
- Vienodas išvaizdos stilius UAVcast-Pro, Fleet Manager ir parduotuvėje.
- Tiesioginė peržiūra pasirinktinėms grandinėms su RTSP srautais puslapyje Kamera.

## v6.2.3 (2026 m. sausio 12 d.)

- Keletas CSI kamerų kiekviena rodoma kaip atskiras įrenginys (pavyzdžiui, „Raspberry Pi Camera 0 - imx219“ ir „Raspberry Pi Camera 1 - imx708“).
- CSI kamerų skiriamosios gebos ir didžiausias kadrų dažnis aptinkami pagal prijungtą jutiklį.

## v6.2.2 (2026 m. sausio 5 d.)

- Šoninės juostos kategorijos.
- Ištaisytas programos atkūrimas iš duomenų bazės atsarginės kopijos.
- Patobulintos skrydžio žemėlapio piktogramos.
- Nuoroda į pakeitimų žurnalą naujinimo kortelėje.
- Ištaisyta, kad įrašai buvo saugomi neteisingame aplanke.
- Diegimo programa prideda `rpicam-apps` Ubuntu ir Debian Raspberry Pi sistemose CSI kameroms ir padidina CMA atmintį (128 MB → 512 MB) `config.txt` daugiakameriams sąrankoms.
- Ištaisytas rankinis kamerų perjungimas po RC kanalo perjungimo išjungimo.
- Ištaisytas MAVLink duomenų neįkėlimas skirtukuose Radijas ir MAVLink inspektorius be puslapio perkrovimo.

## v6.2.1 (2025 m. gruodžio 29 d.)

- Kinų (tradicinė) kalba.
- Patobulintas licencijos tikrinimas; kai kurie naudotojai negalėjo išregistruoti senų įrenginių.

## v6.2.0 (2025 m. gruodžio 20 d.)

- **arm64 ir amd64 palaikymas**: UAVcast-Pro nebėra ribojamas Raspberry Pi ir veikia NVIDIA Jetson, x86/x64 kompiuteriuose bei kitose arm64/amd64 įrenginiuose.

## v6.1.0 (2025 m. gruodžio 7 d.)

- **Dviejų kamerų palaikymas** su momentiniu perjungimu iš naudotojo sąsajos ar RC kanalu (kanalai 1–18).

## v6.0.5

- Ištaisyta, kad telemetrijos prievadas neišsisaugodavo, kai jis skyrėsi nuo 14550.
- Ištaisyti galinio taško pavadinimų konfliktai su keliomis paskirties vietomis tame pačiame IP ir skirtinguose prievaduose.

## v6.0.4

- Palaikomi visi ArduPilot aparatų tipai, įskaitant VTOL.
- Stabilesnis MAVLink ryšio valdymas.

## v6.0.3

- Nauja **Skrydžio analizė** skiltis su MAVLink duomenimis grafikuose.
- MAVLink įrašymas į failą analizei.
- Griežtesni leidimai naudotojams tik skaitymui.

## v6.0.2

- MAVLink sistemos ID ir MAVLink versija aptinkami iš skrydžio valdiklio.

## v6.0.1

- Patikimesnė diegimo programa mažos galios įrenginiuose, pavyzdžiui, Raspberry Pi Zero 2 W.
- Patobulinta UART sąranka Pi Zero 2 W.

## v6.0.0

- Didelė laida: serverinė dalis perrašyta Rust kalba našumui ir mažesniam resursų naudojimui, o paketas apie 70% mažesnis.
- Naujos **Skrydžio žemėlapis**, **Misijų planavimas**, **MAVLink inspektorius** ir **Radijas** sritys.
- Naujas **tinklo prioriteto** nustatymas, leidžiantis pasirinkti tarp Wi-Fi ir modemo.
- Naujas **Naudotojų valdymas** su vaidmenimis.
- Nauja kamerų tvarkymas ir tiesioginė peržiūra, pagrįsta MediaMTX.
- v6 naudoja naują duomenų bazę: v4 ir v5 nustatymų importuoti negalima.

Source: https://docs.uavmatrix.com/lt/reference/changelog/
