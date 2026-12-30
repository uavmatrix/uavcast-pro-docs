# Endringslogg

> Hva som endret seg i hver UAVcast-Pro v6-utgivelse, fra Rust-omskrivingen i v6.0.0 til opptak, flygjennomgang, lyd, RTK over NTRIP og Fleet Manager.

Alle UAVcast-Pro v6-utgivelser, nyeste først. Oppdater fra **App → Oppdater applikasjon**, eller kjør installasjonsprogrammet på nytt.

## v6.6.7 (30. des. 2026)

**Nytt**

- **Nettverkskameraer (IP)**: et IP-kamera eller gimbal som sender RTSP, enten på dronens Ethernet-port eller bak en svitsj, kan nå legges til som alle andre kameraer. Under **Kamera → Kamerainnstillinger** kan begge kameraplassene velge **Nettverkskamera (RTSP)…**. Dialogen fyller inn adressen for SIYI, ViewPro, Hikvision, Dahua, Axis og andre kameraer, og **Test tilkoblingen** viser hva kameraet sender, eller hva som er galt og hva du bør sjekke. Et nettverkskamera bruker listen over bakkestasjoner, den direkte forbindelsen, forhåndsvisningen, opptak, dobbel strøm og RC-bytte (bytte mellom to kameraer med en bryter på radiosenderen), og det fungerer sammen med et USB- eller CSI-kamera. H.264- og H.265-video videresendes uendret, uten koding på dronen. Bildeinnstillingene som ikke gjelder, skjules, og **Kod på nytt på dronen** henter dem tilbake. Dronen venter på kameraet ved oppstart og kobler seg til igjen av seg selv, og Kamera-siden viser tilstanden til hvert nettverkskamera og hvorfor det ikke sender. Kameraets passord blir på dronen og vises aldri igjen. Lyd fra et nettverkskamera videresendes ikke ennå. Se [Nettverkskameraer (IP)](https://docs.uavmatrix.com/nb/uavcast-pro/camera/network-camera/).

**Forbedret**

- **Flåtestyring-siden**: siden er bygd om rundt én jobb, å koble dronen til Fleet Manager. Koden beholdes når siden lastes inn på nytt, sier fra når den er utløpt, og åpner Fleet Manager med koden fylt inn. **Tilkoblet** betyr nå at Fleet Manager faktisk hører dronen, ikke bare at dronen er paret. Se [Flåtestyring og paring](https://docs.uavmatrix.com/nb/uavcast-pro/fleet-pairing/).

**Rettet**

- Etter et internettavbrudd kunne dronen slutte å rapportere til Fleet Manager helt til den ble startet på nytt. Nå begynner den å rapportere igjen av seg selv når internett er tilbake.

## v6.6.6 (25. des. 2026)

**Nytt**

- **36 språk**: UAVcast-Pro finnes nå på 36 språk i stedet for 10. De nye er arabisk, bulgarsk, dansk, filippinsk, finsk, fransk, gresk, hebraisk, hindi, indonesisk, japansk, koreansk, kroatisk, litauisk, malayisk, norsk, rumensk, serbisk, slovakisk, svensk, thai, tsjekkisk, tysk, ukrainsk, ungarsk og vietnamesisk. Tekster som fortsatt var på engelsk i de andre språkene, for eksempel på Flåtestyring-siden, er også oversatt. Datoer og tall følger språket du velger, og arabisk og hebraisk vises fra høyre til venstre. Noen meldinger som dronen selv sender, for eksempel hvorfor koblingen til flykontrolleren mislyktes, er fortsatt på engelsk.
- **Ny språkmeny**: innloggingssiden, brukermenyen og Applikasjon-siden bruker nå samme meny, med et flagg ved hvert språk og et søkefelt. Språket du allerede har valgt, beholdes.

**Forbedret**

- Lange tekster skyver ikke lenger knapper og felt ut av syne på sidene for kamera, flykontroller, NTRIP, flåtestyring, bakkestasjoner og flykart. På telefon kan du nå bruke verktøyene på flykartet som lå utenfor skjermen.
- Applikasjon-siden tilbyr en oppdatering bare når den er nyere enn versjonen du har. En drone med en beta får ikke lenger tilbud om en eldre stabil versjon som oppdatering.

**Rettet**

- **En tapt mikrofon demper bare sitt eget kamera**: i dobbel strøm mistet begge kameraene lyden når du koblet fra det ene, bildet fra det andre ble avbrutt, og lyden var borte til neste omstart. Nå beholder det andre kameraet både bilde og lyd, og den tapte mikrofonen kommer tilbake av seg selv når den kobles til igjen. Kamera-siden viser lydfeilen bare for kameraet som mistet mikrofonen.
- Når dronen ikke nådde oppdateringsserveren, sa Applikasjon-siden at du hadde den nyeste versjonen. Nå står det **Kan ikke se etter oppdateringer**, med knappen **Prøv igjen**.

## v6.6.5 (22. des. 2026)

**Nytt**

- **AAC-lyd**: Lydseksjonen på Kamera-siden har en ny innstilling, **Format**, med **Opus** (standard) eller **AAC**, for kamera 1 og kamera 2. Velg AAC når en strømmetjener eller spiller ikke støtter Opus. En RTMP-server kan da ta imot dronens RTSP-bilde og lyd uten å kode dem på nytt. AAC brukes også i opptak og i lyden som sendes til bakkestasjoner, og gir litt mer forsinkelse enn Opus. Den direkte forhåndsvisningen har lyd i begge formatene. MavCraft må være oppdatert for å spille av AAC. Se [Velg Opus eller AAC](https://docs.uavmatrix.com/nb/uavcast-pro/camera/audio/#aac).

## v6.6.4 (18. des. 2026)

**Nytt**

- **Kameralyd over direkte forbindelse**: når et kameras lyd er på og **Direkte forbindelse** er på, får MavCraft nå lyden også, selv om **Send lyd til bakkestasjoner** er av. MavCraft spiller den av når du slår på lyd for den videoen. Bare bakkestasjoner du har godkjent for video, får lyden.
- **Lyd for kamera 2**: i dobbel strøm har lydseksjonen nå **Lyd med kamera 1** og **Lyd med kamera 2**. Kamera 2 kan bruke sin egen mikrofon, en annen opptaksenhet, testtonen eller **Samme lyd som kamera 1**. Lyden spilles av i forhåndsvisningen til kamera 2 og sendes til hver bakkestasjon på videoport + 2 for kamera 2 (5603 som standard). Hver forhåndsvisning viser sitt eget lydnivå.
- **Speiling og rotasjon for begge kameraene** i bytte-modus (to kameraer, ett sendt om gangen): Kamera-siden lister innstillingene for begge kameraene, med en **LIVE**-markering på det som sendes, slik at du kan speile kamera 2 uten å bytte til det først.
- **Alle sider på ditt språk**: omtrent 530 tekster per språk var fortsatt på engelsk (kamera, dashbord, flykontroller, bakkestasjoner, VPN og sidene for App og innlogging). De er nå oversatt til alle ti språkene, og det samme gjelder flymodusnavnene, beskrivelsene og bekreftelsesdialogene på flykartet. Etter en oppdatering laster nettleseren de nye oversettelsene med én gang.

**Forbedret**

- **Oppdateringer fryser ikke siden**: oppdateringsskjermen stoppet på "Stopping UAVcast services..." (14 %) til installasjonen var ferdig, og en mislykket installasjon tok ned nettsiden og forbindelsen til flykontrolleren. Nå kjører alt videre mens oppdateringen installeres, og hver tjeneste starter på nytt én gang på den nye versjonen til slutt, slik at telemetri og video bare pauser i noen sekunder. Fremdriften tar igjen det siden gikk glipp av.
- **Ingen kamera tilkoblet**: kameraet venter nå på et kamera i stedet for å starte på nytt hvert 10. sekund, så Kamera-siden og dashbordet ikke lenger veksler mellom **LIVE** og stoppet. Kamera-siden sier **Venter på et kamera**, dashbordet viser **Ingen kamera funnet**, og strømming starter av seg selv når et kamera kobles til.
- **Dashbord**: ingen falsk **Lenken er stoppet** og **1 problem** de første sekundene etter at dashbordet åpnes med flykontrolleren tilkoblet. Oppetid vises på ditt språk og står som "1 t 44 min" i stedet for "0 days 1 hours 44 minutes". CPU-navnet gjentar ikke produsenten lenger ("Intel Intel(R) …").
- **Flymoduser**: ArduPlane viser nå **Manuell** og **Trening**, ArduSub viser **Manuell**, og dekakoptere får en modusliste.
- **Nettverk**: når **Grensesnitt for strømming** er tomt, forklarer siden hvorfor: NetworkManager styrer ikke noe grensesnitt på dette kortet, så video og telemetri bruker systemets standardrute.
- **Handlingslogger** på Flykontroller-siden fylles ikke lenger med meldinger om oppdragsfiler hver gang flykartet åpnes.
- Installasjonsprogrammet stopper ikke lenger på første trinn på systemer uten kommandoen `ping`.

**Rettet**

- ArduPilot viste "No ap_message for mavlink id (252)" ved hver tilkobling, og meldingen ble sendt videre til hver bakkestasjon. UAVcast-Pro ber ikke lenger om strømmer ArduPilot ikke har.
- **RTL** på en ubåt ble alltid avvist; nå bytter den til Surface-modus. **Loiter ub.** på en rover ble alltid avvist; nå bytter den til Loiter-modus.
- HDOP og VDOP ble vist 100 ganger for store (for eksempel 121,00 i stedet for 1,21), og kortet på kartet merket HDOP i meter.
- Høyde og stigehastighet på bakken kunne vise «-0.0».
- På fly var lufthastighetsboksen på HUD-en utenfor midtlinjen, og «GS» var tegnet over skalaen.
- Kontrollen av forbindelsen til flykontrolleren viste portnavnet to ganger, for eksempel «Hardware UART (ttyS0) (ttyS0)».
- Lenken **Støttede enheter** på modemsiden gjorde ingenting, og PPP-feltene var for trange.

## v6.6.3 (17. des. 2026)

**Forbedret**

- **Dobbel strøm fortsetter når ett kamera faller ut**: med to USB-kameraer stoppet begge hvis du tok ut ett (eller en løs kontakt som rister under flyging), og det første kameraet kom bare tilbake etter at det andre var fjernet for hånd. Nå stopper bare det tapte kameraet. Det andre fortsetter å strømme til alle bakkestasjoner og til forhåndsvisningen sin, og lyden pauser ikke. Det tapte kameraet kommer tilbake av seg selv når det kobles til igjen, også når det dukker opp som en annen `/dev/video`-enhet. Et kamera som mangler eller ikke kan åpnes ved start, hindrer ikke lenger det andre i å starte.
- **Kameralisten holdes oppdatert**: kameralisten på Kamera-siden oppdateres når du åpner en kameramenyen og hvert 15. sekund, slik at et kamera som kobles til senere, vises under **Legg til kamera**.
- **Speiling for USB-kameraer**: **Horisontal speiling** og **Vertikal speiling** er nå på Kamera-siden (og i innstillingene for dobbel strøm) også for USB-kameraer, ikke bare for Raspberry Pi-kameraer. Hvis bildet er speilvendt og teksten leses baklengs, slår du på **Horisontal speiling**.
- **Tydeligere rotasjon**: knappene **Rotasjon** viser nå hvordan kameraet er montert, sett bakfra: **Rett opp**, **Vendt til høyre**, **Opp ned** eller **Vendt til venstre**, med et lite bilde. Videoen snus tilbake til rett.

**Rettet**

- Med maskinvarebasert (GPU) videobehandling forsvant rotasjonen når speiling også var på, så 180° pluss **Horisontal speiling** ga bare speilingen. Rotasjon og speiling brukes nå begge, det samme som med programvarebehandling.

## v6.6.2 (14. des. 2026)

**Rettet**

- **Direkte forhåndsvisning på Raspberry Pi**: forhåndsvisningen på Kamera-siden på Raspberry Pi og andre arm64-kort viste "could not load reader.js" og spilte ikke av noe. Den fungerer igjen, og forhåndsvisningen prøver nå på nytt av seg selv hvis spilleren ikke lastes ved første forsøk, også i et vindu som hadde lagret den gamle feilen i hurtigbufferen.
- **Jevn video fra USB-kameraer med Bildefrekvens satt til Auto**: Auto kunne velge en rå modus som kameraet bare kjører med 5 fps (vanlig i 1080p over USB 2.0), så videoen ble hakkete og frøs i flere sekunder etter at en pakke gikk tapt. Auto bruker nå MJPEG i samme størrelse i stedet, med best hastighet opp til 30 fps, og sender en nøkkelramme hvert sekund, slik at bildet gjenopprettes raskt.
- **Direkte diagnostikk** på Kamera-siden viser reell bitrate og sendestatus for hver bakkestasjon. Tidligere kunne stasjonene vise rundt 1 kbit/s og **Sender ikke** mens video ble sendt ut.

## v6.6.1 (13. des. 2026)

**Nytt**

- **Signerte oppdateringer**: hver UAVcast-Pro-oppdatering er nå signert av UAVmatrix, og dronen sjekker signaturen før den fjerner eller pakker ut noe. En oppdatering som ikke består kontrollen, eller som er laget for en annen kanal, kortype eller versjon, blir avvist, og dronen fortsetter å kjøre versjonen den har. Installasjonskommandoen sjekker signaturen også.

**Forbedret**

- Når en oppdatering mislykkes, sier App-siden nå hvorfor: nedlastingen feilet, pakken bestod ikke signaturkontrollen, eller installasjonen stoppet midtveis.

## v6.6.0 (11. des. 2026)

**Nytt**

- **Direkte forbindelse**: fly med MavCraft over 4G/5G hvor som helst, uten VPN å sette opp. Slå den på under **Bakkestasjoner → Direkte forbindelse**, lim dronens **Connect ID** inn i MavCraft, og godkjenn deretter bakkestasjonen ved å skrive inn den seks-sifrede koden den viser. Forbindelsen er kryptert ende-til-ende (med post-kvante nøkkelutveksling) og går peer-to-peer. UAVmatrix-serveren kobler bare sammen de to endene, og videresender trafikken når en direkte vei er blokkert. Å slå den på krever en administratorkonto, og forbindelsen forblir av på en drone uten en.
- **Bakkestasjoner** redesignet: IP-mål i én tabell med en på/av-bryter per rad, og et sidepanel for å legge til eller endre ett, med forhåndsinnstillinger for Mission Planner, QGroundControl og MavCraft. **Hvilken trenger jeg?** åpner et animert diagram som forklarer IP-mål og direkte forbindelse.
- **Dashbord** redesignet som en levende forbindelsesvei: flykontroller og kamera, denne enheten, hvert nettverk (mobilnett, Ethernet, Wi-Fi, VPN), deretter bakkestasjoner og RTK, med status for hver og hva som flyter mellom dem. Nettrafikk per grensesnitt, minne og lagring vises under.
- **Grensesnitt for strømming** på siden Nettverk: velg rekkefølgen på Ethernet, Wi-Fi og mobil, slå av et grensesnitt, og bruk **Automatisk reserveveksling** for å hoppe over et grensesnitt som ikke har internett. Uten lagret rekkefølge kommer Ethernet og modemet nå før Wi-Fi, slik at strømmen ikke lenger blir værende på hjemme-Wi-Fi når et modem kobles til.
- **VPN** har en egen side under **Nettverk → VPN**, med et oppsett i 1-2-3 for ZeroTier eller Tailscale og dronens VPN-adresse med en kopieringsknapp.
- **Kamera**-siden redesignet: alle innstillinger i én liste, med direkte forhåndsvisning, strømstatus og hvor videoen går festet til høyre.
- **Maskinvarekoding av video**: kameraet koder H.264 på kortets GPU eller videoenkoder når det har en (Intel/AMD VA-API, NVIDIA, Jetson, Rockchip, Raspberry Pi 4 USB-kameraer og andre V4L2-enkodere), noe som bruker langt mindre CPU. UAVcast-Pro sjekker at enkoderen henger med bildefrekvensen, og faller tilbake til programvare hvis ikke. Velg den med den nye innstillingen **Koder**. Kamera-siden viser hvilken som brukes, og hvorfor.
- **Direkte diagnostikk** på Kamera-siden: kameraets CPU, bildefrekvens og bitrate mot innstillingene, hva kameraet sender, tapte bilder fra kameraet, enkoderen i bruk og sendestatusen til hver bakkestasjon.
- **Direkte forhåndsvisning**-spiller med lavere forsinkelse: viser gjeldende forsinkelse og tar igjen av seg selv når den henger etter.
- **Kortnavn**: gi hver drone et navn under **App → Kortnavn**. Navnet vises i topplinjen og nettleserfanen, og sendes til Fleet Manager og MavCraft.
- **App**-siden redesignet, med tydelige lisensmeldinger: hvert problem (ukjent nøkkel, alle droner er brukt, utløpt, ingen internett) sier hva som skjedde og gir knappen som fikser det. **Endre nøkkel** starter fra hele den gjeldende nøkkelen (bare administratorer).
- Ny **innloggingsside**: Tab går rett fra brukernavn til passord, **Alt+F8** viser eller skjuler passordet, og en ny installasjon ber deg lage administratorkontoen.
- **Flykart**: hvert fartøy har et ikon for rammen (quad, hexa, octo, helikopter, fly, VTOL, rover, båt, ubåt med mer), og et fartøy som mister forbindelsen, blir gråtonet på siste posisjon og merket **Ingen lenke**.

**Forbedret**

- **Kameraet starter av seg selv** etter en omstart eller oppdatering. **Stopp** huskes til du trykker **Start**, og endringer i kamerainnstillinger tas i bruk uten manuell omstart.
- En treg bakkestasjon kan ikke lenger holde opp videoen for de andre eller for direkte forhåndsvisning.
- **USB-kameraer**: moduser som kameraet bare tilbyr som MJPEG, fungerer nå, og 5, 10 og 15 fps kan velges.
- **Flykontrollere på USB-til-seriell-kabler** (FTDI, CP210x, CH340, PL2303) fungerer mer pålitelig: installasjonsprogrammet stopper modemadministratoren og blindeskriftdriverne i å ta dem, og setter lavere FTDI-forsinkelse. På x86-datamaskiner prøver **Seriell auto** USB-serielle kabler først, og tomme seriellporter tilbys ikke lenger.
- UAVcast-Pro kjører nå **helt i Rust** på dronen (ingen Node.js, Redis eller Python), og nedlastingen er omtrent 25 MB mindre.
- Ny installasjonsvisning i terminalen: en trinnliste med fremdrift, et sammendrag med webadressen til slutt, og et tydelig feilkort hvis noe mislykkes.
- Å gå tilbake til en eldre versjon, fra App-siden eller med installasjonsprogrammet, fungerer igjen.
- **Kopier**-knappene fungerer når UAVcast-Pro åpnes over vanlig `http://`. Hvis nettleseren fortsatt blokkerer kopiering, blir teksten valgt for deg.
- **Språk**-innstillingen er ikke lenger tom på en ny installasjon når nettleserspråket ikke er et av de ti støttede.
- Diagnosefilen i loggnedlastinger inkluderer mer system-, USB-, videoenhets- og SSH-detaljer for support.
- Redesignede sider har en **Ny**-merkelapp i sidepanelet til du åpner dem.
- Den veiledede omvisningen er fjernet.

## v6.5.3 (4. des. 2026)

**Nytt**

- **RTSP-strøm**-bryteren på Kamera-siden, med valgfritt brukernavn og passord. Andre enheter kan hente videoen over RTSP (port 8554) bare når bryteren er på, og med et brukernavn satt må de logge inn. Den direkte forhåndsvisningen i nettleseren påvirkes ikke. **RTSP er av etter oppdatering**: hvis en opptaks-PC, videospiller eller bakkestasjon henter videoen over RTSP, slår du på **RTSP-strøm**.
- **Failsafe-alarm i Fleet Manager**: når flykontrolleren utløser en failsafe, rapporterer dronen det, og Fleet Manager viser **Failsafe aktiv** med årsaken, for eksempel *Radio-failsafe*. Alarmen forsvinner når flykontrolleren fjerner failsafe-tilstanden.
- **Lufthastighet for fly og VTOL**: cockpitvisningen og avspilleren for flygjennomgang viser lufthastighet først, med bakkehastighet under. Bakkehastighet merkes som upålitelig uten en 3D-GPS-fiks.

**Forbedret**

- **Bakkestasjoner med Kun lesing** kan ikke lenger endre noe på fartøyet: parameterskriving, oppdragsopplastinger, kommandoer og RC-overstyring fra dem blokkeres. Før blokkerte ikke Kun lesing parameterskriving.
- Installasjonsprogrammet fungerer nå på **ethvert arm64-kort** (Jetson, Orange Pi, Banana Pi og andre), ikke bare på en Raspberry Pi. Pakkene for Raspberry Pi-kameraer og oppsettet av seriell port brukes bare på en Pi.
- En egendefinert **Serverport** på App-siden beholdes når du oppdaterer (tidligere versjoner nullstilte den til 80). Bare hele portnumre fra 80 til 65535 godtas.
- **Avinstallering** fungerer igjen. Den ber om bekreftelse, og beholder flyopptakene dine med mindre du legger til `--delete-recordings`.
- **RTK**: store korreksjonsmeldinger (som MSM7 med mange satellitter) sendes nå videre til GPS-en i stedet for å bli droppet.
- Når innloggingen din har utløpt, sier UAVcast-Pro nå **du har blitt logget ut** og åpner innloggingssiden, og sender deg tilbake til siden du var på. Tidligere ga dette urelaterte feil som *Insufficient permissions*.
- En videoport for kamera 2 som er satt for hånd, beholdes når Fleet Manager oppdaterer målene til bakkestasjonen.
- Rettede lenker til dokumentasjonen.

## v6.5.2 (21. nov. 2026)

- Rettet: å aktivere kameraet kunne vise **«Insufficient permissions»**.
- Rettet: kameraet stoppet når **direkte forhåndsvisning** ble slått av mens opptak var på. Videoen til bakkestasjonen fortsetter nå å kjøre, og forhåndsvisning og opptak kommer tilbake av seg selv når videoserveren er tilgjengelig igjen.
- Rettet: kameratjenesten kunne henge etter en automatisk videoomstart, til tjenesten ble startet på nytt.

## v6.5.1 (16. nov. 2026)

**Nytt**

- **Kameraopptak**: ta opp kamera 1 og kamera 2 med ett klikk fra flykartet, eller automatisk mens dronen er armert. Opptaket bruker strømmen som allerede er kodet, så det koster ingen ekstra CPU og avbryter aldri den direkte videoen til bakkestasjonen.
- **Lagringshåndtering**: ta opp til intern disk eller en USB-stasjon eller SSD, hold en reserve av ledig plass, og fjern de eldste opptakene automatisk før disken blir full (eller stopp opptaket i stedet).
- **Kamera → Opptak**-siden: hver flyging med video og telemetri, miniatyrbilder, et **REC**-merke under opptak, MP4-nedlastinger, og sletting (bare video, eller video og telemetri).
- **Avspiller for flygjennomgang**: en flygings video sammen med kartsporet, cockpitvisningen og flydataene på én tidslinje, med merker for armering/avarmering og flymodus, 0,5×–4× hastighet og layouter for to kameraer.
- **Innstillingen Ta opp telemetri**: når armert (standard), alltid når tilkoblet, eller av.
- **ARM / DISARM**-knappen på flykartet, alltid bak en bekreftelse. Flykontrollerens egne sikkerhetssjekker avgjør fortsatt.
- **Meldinger**-listen på flykartet: hver melding fra flykontrolleren, med de gjeldende problemene før armering vist separat. Meldinger som kommer i støt, går ikke lenger tapt.
- **Automatisk APN**: la APN stå tom, og UAVcast-Pro finner riktig for SIM-kortet ditt og husker den.

**Forbedret**

- **Tøm oppdrag** sletter nå oppdraget fra flykontrolleren og venter på bekreftelsen. Før skjulte den det bare på kartet.
- **AGL**-høyden viser nå høyden over startpunktet (den viste høyden over havet).
- **Cockpitvisningen** redesignet, slik at ingen tekst overlapper i noen panelstørrelse. Sidepanelet har et synlig håndtak for å endre størrelse.
- **Kameravinduet** redesignet: beholder kameraets egen form (ingen svarte kanter), med kontroller som dukker opp når du holder musepekeren over.
- **Lavere videoforsinkelse på Raspberry Pi 5**: omtrent halvparten av CPU-bruken, ingen bufring av bilder, og full bildefrekvens på CSI-kameraer.
- Den direkte forhåndsvisningen gjenopprettes av seg selv hvis videoserveren starter på nytt.
- **Brukere med kun lesetilgang** kan se alt, men kan ikke lenger styre dronen eller opptakene.
- Automatisk modemtilkobling er rettet på Ubuntu og andre netplan-systemer. Et tilkoblet modem kobler seg nå automatisk som standard.
- Mer robuste modemtilkoblinger, også for modemer som koblet seg til uten å få en internettadresse.
- Modemsiden viser informasjonen sin så snart den åpnes.
- Den installerte versjonen vises i sidepanelet.

## v6.5.0 (9. nov. 2026)

- Ny **kameralyd**: lyd fra en USB-mikrofon eller et USB-kameras innebygde mikrofon, kodet som Opus. Kameraets egen mikrofon velges automatisk når den har en.
- Lyd sendes i **direkte forhåndsvisning** (slå på lyden i spilleren for å høre den), og kan sendes til hver bakkestasjon som en egen RTP/Opus-strøm på **Videoport + 2** for GStreamer- eller VLC-mottakere.
- Ny **lydindikator** på Kamera-siden: live lydnivåmåler, den aktive enheten, og en forklaring i klartekst hvis lyden ikke kunne starte. En mikrofon som feiler, avbryter aldri videoen.
- Å velge et kamera som ikke kan levere den innstilte oppløsningen, stopper ikke lenger videoen. Strømmen faller tilbake til den største støttede størrelsen, og loggen sier hvilken oppløsning du bør velge.
- En fatal videofeil starter nå pipelinen automatisk på nytt.
- **Raskere NTRIP/RTK-gjenoppretting**: etter et kort internettbrudd kommer korreksjonene tilbake i løpet av sekunder i stedet for opptil rundt 18 minutter. En stille casterforbindelse oppdages innen 15 s og kobles til igjen.
- **Telemetribryteren styrer nå tilgangen fullt ut**: telemetriruteren godtar ikke lenger TCP-forbindelser på port 5760, så en bakkestasjon med telemetri av får ingen data. Hvis du koblet til over TCP 5760, legger du til PC-en din som bakkestasjon og kobler til over UDP.
- Hvis du slår av **Aktiver endepunkt** på en bakkestasjon, stopper nå også video og lyd, ikke bare telemetri.
- Lys- og mørkkartlagene på flykartet viser ikke lenger "API key required".
- Høydeetikettene er endret til flyterminologi: **Rel → AGL** og **MSL → AMSL**.
- Rettet: tjenestehandlinger (bryteren for direkte forhåndsvisning, start og stopp av kamera) feilet i utviklingsinstallasjoner.

## v6.4.3 (2. okt. 2026)

- **Forbindelsen til flykontrolleren er bygget om for pålitelighet**: forbindelsen kobler seg til igjen av seg selv etter en omstart av flykontrolleren, en USB-feil eller en sen oppstart.
- Ny **automatisk port og baud-hastighet** (standard, også etter oppgradering): UAVcast-Pro finner flykontrolleren, husker hva som fungerte, og følger den hvis enhetsnavnet endres.
- Ny knapp **Finn automatisk** og live **Tilkoblingssjekk** på Flykontroller-siden. Den viser steg for steg om enheten finnes, om data kommer inn, og om telemetrien når hver bakkestasjon, med en forklaring i klartekst på det første problemet som finnes.
- Telemetri og video **starter ved oppstart uten å vente på internett**, og begynner å strømme så snart forbindelsen er oppe, uansett hvor lenge modemet bruker.
- Redesignet **statuskort på dashbordet** med en samlet helsevurdering, GPS-fiks-type, batteri, mobilsignal, trafikk til bakkestasjoner og et varsel om strømforsyning (for lav spenning).
- **Loggnedlastinger** inkluderer nå en `diagnostics.txt`-øyeblikksbilde (innstillinger, seriell porter, strøm- og USB-hendelser).
- Valg av kontrollertype er fjernet (bare ArduPilot), og forbindelsesinnstillinger tas i bruk med en gang uten omstart.

## v6.4.2 (26. jul. 2026)

- Mer pålitelige installasjoner på lavstrømskort (Pi Zero 2 W), med et realistisk tidsestimat.
- Fullstendig, vedvarende logging på tvers av alle tjenester, samlet i det nedlastbare loggarkivet, og tydeligere logging av forbindelsen til flykontrolleren.
- Rettet: en manglende eller ugyldig mål-IP-adresse kunne ødelegge forbindelsen til flykontrolleren. Slike adresser avvises nå i grensesnittet og hoppes over av telemetriruteren.

## v6.4.1 (9. jul. 2026)

- Ny **dobbel kamerastrøm**: strøm to kameraer samtidig, hver med egen oppløsning, FPS og bitrate.
- Ny **CPU-belastningsindikator** på Kamera-siden, som varsler når H.264-koding i programvare nærmer seg grensen.
- **Flykartet** viser et videovindu per aktiv strøm, som du kan skjule som faner nederst på kartet.
- Installasjonsprogrammet løser de omdøpte kamerapakkene (`rpicam-apps` → `rpicam-apps-core`) og GStreamer-utvidelsene, og retter installasjoner på nyere Raspberry Pi OS og Debian.
- CSI-strømming faller tilbake til en GStreamer x264-pipeline når rpicam-apps mangler H.264-støtte (Raspberry Pi OS Lite / Debian trixie på Pi 5).
- Flere kameraer og dobbel strøm starter pålitelig på alle støttede operativsystemer, med automatisk gjenoppretting hvis strømmen stopper.
- Ustøttede oppløsninger hindrer ikke lenger kameraet i å starte (inkludert **Samsvar med Kamera 1-oppløsning**). Opptaket faller tilbake, og utdataene skaleres.

## v6.4.0 (20. mai 2026)

- Ny **Datastrømmer**-side: egendefinerte telemetrimonitorer med diagrammer, målere, sparklines og tallfliser bundet til enhver MAVLink-verdi eller `NAMED_VALUE_FLOAT`-signal. Flere kort, layout som dras og endres i størrelse, og historikk beholdes mellom sideoppdateringer.
- Nye **Telemetriinjektorer** (Flykontroller → Injektorer): mater eksterne sensordata inn i MAVLink-strømmen over HTTP, UDP eller seriell som `NAMED_VALUE_FLOAT` / `NAMED_VALUE_INT`. Lyttere starter ved oppstart uten at webgrensesnittet er åpent.
- Ny **NTRIP / RTK**-fane: koble til en NTRIP-caster, bla gjennom mountpointene og strøm RTCM-korreksjoner til flykontrolleren, inkludert TLS-casterer.
- Takk til Bobby Russell for funksjonsforespørselen og tilbakemeldingene fra høydeballongflygingene hans, som inspirerte Datastrømmer og injektorer.

## v6.3.2 (13. apr. 2026)

- Oppdateringer av avhengigheter for sikkerhet og ytelse (Vite, Axios, backend- og frontend-biblioteker, Rust-crates).

## v6.3.1 (20. mars 2026)

- Rettet installasjonsprogrammet på Raspberry Pi Compute Module.
- Flere valg for baud-hastighet for seriell telemetri.
- Bedre feilhåndtering og tilbakemelding.
- Oppdateringer av avhengigheter.

## v6.3.0 (19. feb. 2026)

- Ny **Flåtestyring**: koble UAVcast-Pro-enheter til Fleet Manager for å overvåke og administrere hele flåten fra ett sted.
- Enhetlig utseende på tvers av UAVcast-Pro, Fleet Manager og butikken.
- Direkte forhåndsvisning for egendefinerte pipelines med RTSP-strømmer på Kamera-siden.

## v6.2.3 (12. jan. 2026)

- Flere CSI-kameraer vises hver som en egen enhet (for eksempel «Raspberry Pi Camera 0 - imx219» og «Raspberry Pi Camera 1 - imx708»).
- CSI-kameraoppløsninger og maks FPS oppdages fra den tilkoblede sensoren.

## v6.2.2 (5. jan. 2026)

- Kategorier i sidepanelet.
- Rettet gjenoppretting av applikasjonen fra en databasekopi.
- Forbedrede ikoner på flykartet.
- Lenke til endringsloggen i oppdateringskortet.
- Rettet at opptak ble lagret i feil mappe.
- Installasjonsprogrammet legger til `rpicam-apps` på Ubuntu og Debian på Raspberry Pi for CSI-kameraer, og øker CMA-minnet (128 MB → 512 MB) i `config.txt` for oppsett med flere kameraer.
- Rettet manuell kamerabytte etter at RC-kanalbytte ble slått av.
- Rettet at MAVLink-data ikke lastet på fanene Radio og MAVLink-inspektør uten sideoppdatering.

## v6.2.1 (29. des. 2025)

- Kinesisk (tradisjonell skrift).
- Forbedret validering av lisenser. Noen brukere kunne ikke avregistrere gamle enheter.

## v6.2.0 (20. des. 2025)

- **arm64- og amd64-støtte**: UAVcast-Pro er ikke lenger begrenset til Raspberry Pi, og kjører på NVIDIA Jetson, x86/x64-datamaskiner og andre arm64/amd64-enheter.

## v6.1.0 (7. des. 2025)

- **Støtte for to kameraer** med umiddelbar bytte fra brukergrensesnittet eller en RC-kanal (kanal 1–18).

## v6.0.5

- Rettet at telemetriporten ikke ble lagret når den var en annen enn 14550.
- Rettet konflikter i endepunktnavn med flere mål på samme IP og ulike porter.

## v6.0.4

- Støtte for alle ArduPilot-kjøretøytyper, inkludert VTOL.
- Mer stabil håndtering av MAVLink-forbindelsen.

## v6.0.3

- Ny **Flyanalyse**-side med MAVLink-data i grafer.
- MAVLink-opptak til fil for analyse.
- Strengere tillatelser for brukere med kun lesetilgang.

## v6.0.2

- MAVLink-system-ID og MAVLink-versjon oppdages fra flykontrolleren.

## v6.0.1

- Mer pålitelig installasjonsprogram på enheter med lite ressurser, som Raspberry Pi Zero 2 W.
- Forbedret UART-oppsett på Pi Zero 2 W.

## v6.0.0

- Hovedutgivelse: backend ble skrevet om i Rust for ytelse og lavere ressursbruk, og pakken er omtrent 70 % mindre.
- Nye **Flykart**-, **Mission Planner**-, **MAVLink-inspektør**- og **Radio**-sider.
- Ny **nettverksprioritet**-innstilling for å velge mellom Wi-Fi og modem.
- Ny **Brukeradministrasjon** med roller.
- Nye kamerahåndtering og direkte forhåndsvisning basert på MediaMTX.
- v6 bruker en ny database: innstillinger fra v4 og v5 kan ikke importeres.

Source: https://docs.uavmatrix.com/nb/reference/changelog/
