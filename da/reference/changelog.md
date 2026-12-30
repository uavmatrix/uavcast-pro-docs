# Ændringslog

> Hvad der ændrede sig i hver UAVcast-Pro v6-udgivelse, fra Rust-omskrivningen i v6.0.0 til optagelse, flyvegennemgang, lyd, RTK over NTRIP og Fleet Manager.

Alle UAVcast-Pro v6-udgivelser, nyeste først. Opdater fra **Applikation → Opdater applikation**, eller kør installationsprogrammet igen.

## v6.6.7 (30. dec. 2026)

**Nyt**

- **Netværkskameraer (IP)**: Et IP-kamera eller en gimbal, der sender RTSP, enten på dronens Ethernet-port eller bag en switch, kan nu tilføjes som ethvert andet kamera. Under **Kamera → Kameraindstillinger** tilbyder begge kameraplaceringer **Netværkskamera (RTSP)…**. Dialogen udfylder adressen for SIYI, ViewPro, Hikvision, Dahua, Axis og andre kameraer, og **Test forbindelsen** viser, hvad kameraet sender, eller hvad der er galt, og hvad du skal tjekke. Et netværkskamera bruger din liste over jordstationer, den direkte forbindelse, live-forhåndsvisningen, optagelse, dobbelt stream og RC-skift mellem to kameraer med en kontakt på radiosenderen, og det virker sammen med et USB- eller CSI-kamera. H.264- og H.265-video videresendes uændret uden kodning på dronen. De billedindstillinger, der så ikke gælder, skjules, og **Kod igen på dronen** viser dem igen. Dronen venter på kameraet ved opstart og forbinder sig selv igen. Siden Kamera viser hvert netværkskameras status og hvorfor det ikke sender. Kameraets adgangskode bliver på dronen og vises aldrig igen. Lyd fra et netværkskamera videresendes endnu ikke. Se [Netværkskameraer (IP)](https://docs.uavmatrix.com/da/uavcast-pro/camera/network-camera/).

**Forbedret**

- **Flådestyring**: Siden er bygget om omkring én opgave: at forbinde dronen med Fleet Manager. Koden overlever en genindlæsning af siden, siger til, når den er udløbet, og åbner Fleet Manager med koden udfyldt. **Forbundet** betyder nu, at Fleet Manager faktisk hører dronen, og ikke kun at dronen er parret. Se [Parring med Fleet Management](https://docs.uavmatrix.com/da/uavcast-pro/fleet-pairing/).

**Rettet**

- Efter et internetnedbrud kunne dronen holde op med at melde til Fleet Manager, indtil den blev genstartet. Den begynder nu selv at melde igen, når internettet er tilbage.

## v6.6.6 (25. dec. 2026)

**Nyt**

- **36 sprog**: UAVcast-Pro findes nu på 36 sprog i stedet for 10. De nye er arabisk, bulgarsk, dansk, filippinsk, finsk, fransk, græsk, hebraisk, hindi, indonesisk, japansk, koreansk, kroatisk, litauisk, malajisk, norsk, rumænsk, serbisk, slovakisk, svensk, thai, tjekkisk, tysk, ukrainsk, ungarsk og vietnamesisk. Tekster, der stadig var på engelsk i de andre sprog, f.eks. på siden Flådestyring, er også oversat. Datoer og tal følger det valgte sprog, og arabisk og hebraisk vises fra højre mod venstre. Nogle beskeder, som dronen selv sender, f.eks. hvorfor forbindelsen til flycontrolleren mislykkedes, er stadig på engelsk.
- **Ny sprogmenu**: Loginsiden, brugermenuen og siden Applikation bruger nu samme menu med et flag ved hvert sprog og et søgefelt. Det sprog, du allerede har valgt, bevares.

**Forbedret**

- Lange tekster skubber ikke længere knapper og felter ud af syne på siderne for kamera, flycontroller, NTRIP, flådestyring, jordstationer og flykort. På en telefon kan man nu nå de værktøjer på flykortet, der lå uden for skærmen.
- Siden Applikation tilbyder kun en opdatering, når den er nyere end den version, du har. En drone med en beta får ikke længere tilbudt en ældre stabil version som opdatering.

**Rettet**

- **En tabt mikrofon gør kun sit eget kamera lydløst**: I dobbelt stream fjernede det lyden fra begge kameraer og afbrød det andet kameras billede, når det ene blev trukket ud, og lyden var væk indtil næste genstart. Nu beholder det andet kamera billede og lyd, og den tabte mikrofon kommer tilbage af sig selv, når den tilsluttes igen. Siden Kamera viser kun lydfejlen for det kamera, der mistede sin mikrofon.
- Når dronen ikke kunne nå opdateringsserveren, skrev siden Applikation, at du var på den seneste version. Nu står der **Kan ikke søge efter opdateringer** med knappen **Prøv igen**.

## v6.6.5 (22. dec. 2026)

**Nyt**

- **AAC-lyd**: Afsnittet Lyd på siden Kamera har en ny indstilling, **Format**, med **Opus** (standard) eller **AAC** for kamera 1 og kamera 2. Vælg AAC, når en streamingserver eller afspiller ikke understøtter Opus. En RTMP-server kan så tage dronens RTSP-billede og lyd uden at kode dem igen. AAC bruges også i optagelser og i lyden, der sendes til jordstationer, og giver lidt mere forsinkelse end Opus. Live-forhåndsvisningen har lyd med begge formater. MavCraft skal være opdateret for at afspille AAC. Se [Vælg Opus eller AAC](https://docs.uavmatrix.com/da/uavcast-pro/camera/audio/#aac).

## v6.6.4 (18. dec. 2026)

**Nyt**

- **Kameralyd over den direkte forbindelse**: Når et kameras lyd er slået til, og **Direkte forbindelse** er slået til, får MavCraft nu også lyden, selv med **Send lyd til jordstationer** slået fra. MavCraft afspiller den, når du slår lyd til for den video. Kun jordstationer, du har godkendt til video, får lyden.
- **Lyd til kamera 2**: I dobbelt stream har afsnittet Lyd nu **Lyd med kamera 1** og **Lyd med kamera 2**. Kamera 2 kan bruge sin egen mikrofon, en anden optageenhed, testtonen eller **Samme lyd som kamera 1**. Dens lyd afspilles i kamera 2’s forhåndsvisning og sendes til hver jordstation på kamera 2’s videoport + 2 (5603 som standard). Hver forhåndsvisning viser sit eget lydniveau.
- **Spejling og rotation for begge kameraer** i skiftertilstand (to kameraer, ét sendt ad gangen): Kamera-siden viser indstillingerne for begge kameraer, med et **LIVE**-mærke på det kamera, der sendes, så kamera 2 kan spejles uden først at skifte til det.
- **Alle sider på dit sprog**: Omkring 530 tekster pr. sprog var stadig på engelsk (kamera-, dashboard-, flycontroller-, jordstations-, VPN-, Applikation- og login-siderne). De er nu oversat til alle ti sprog, og det samme gælder flyvetilstandsnavnene, beskrivelserne og bekræftelsesdialogerne på flykortet. Efter en opdatering henter browseren de nye oversættelser med det samme.

**Forbedret**

- **Opdateringer fryser ikke længere siden**: Opdateringsskærmen stoppede ved "Stopping UAVcast services..." (14 %), indtil installationen var færdig, og en fejlet installation lod webgrænsefladen og forbindelsen til flycontrolleren ligge nede. Nu kører alt videre, mens opdateringen installeres, og hver tjeneste genstarter én gang på den nye version til sidst, så telemetri og video kun pauser i få sekunder. Forløbsindikatoren indhenter det, hvis siden har misset noget.
- **Intet kamera tilsluttet**: Kameraet venter nu på et kamera i stedet for at genstarte hvert 10. sekund, så Kamera-siden og dashboardet ikke længere skifter mellem **LIVE** og stoppet. Kamera-siden siger **Venter på et kamera**, dashboardet viser **Intet kamera fundet**, og streamingen starter af sig selv, når et kamera sættes i.
- **Dashboard**: Ingen falsk **Forbindelse stoppet** og **1 problem** i de første sekunder efter, at det åbnes, med flycontrolleren forbundet. Oppetid vises på dit sprog og står som “1 h 44 min” i stedet for “0 days 1 hours 44 minutes”. CPU-navnet gentager ikke længere producenten (“Intel Intel(R) …”).
- **Flyvetilstande**: ArduPlane viser nu **Manuel** og **Træning**, ArduSub viser **Manuel**, og decacoptere får en egen tilstandsliste.
- **Netværk**: Når **Interfaces til streaming** er tom, forklarer siden hvorfor: NetworkManager styrer ingen grænseflade på dette board, så video og telemetri bruger systemets standardrute.
- **Handlingslogfiler** på siden Flycontroller fyldes ikke længere med missionsfilbeskeder, hver gang flykortet åbnes.
- Installationsprogrammet stopper ikke længere ved første trin på systemer uden kommandoen `ping`.

**Rettet**

- ArduPilot viste “No ap_message for mavlink id (252)” ved hver forbindelse, og beskeden blev sendt videre til alle jordstationer. UAVcast-Pro beder ikke længere om streams, som ArduPilot ikke har.
- **RTL** på en ubåd blev altid afvist; nu skifter den til Surface-tilstand. **Loiter ubegr.** på en rover blev altid afvist; nu skifter den til Loiter-tilstand.
- HDOP og VDOP blev vist 100 gange for store (for eksempel 121,00 i stedet for 1,21), og kortkortet mærkede HDOP i meter.
- Højde og stigningshastighed på jorden kunne vise “-0,0”.
- På fly var lufthastighedsfeltet på HUD’et forskudt fra midterlinjen, og “GS” blev tegnet hen over båndet.
- Forbindelsestjekket for flycontrolleren viste portnavnet to gange, for eksempel “Hardware UART (ttyS0) (ttyS0)”.
- Linket **understøttede enheder** på siden Modem gjorde ingenting, og PPP-felterne var trange.

## v6.6.3 (17. dec. 2026)

**Forbedret**

- **Dobbelt stream fortsætter, når et kamera falder ud**: Med to USB-kameraer stoppede begge, når det ene blev trukket ud (eller en løs forbindelse rystede under flyvning), og det første kamera kom først tilbage, efter det andet var fjernet manuelt. Nu stopper kun det tabte kamera. Det andet fortsætter med at streame til hver jordstation og til sin forhåndsvisning, og lyden pauser ikke. Det tabte kamera kommer tilbage af sig selv, når det sættes i igen, også når det dukker op som en anden `/dev/video`-enhed. Et kamera, der mangler eller ikke kan åbnes ved start, forhindrer ikke længere det andet i at starte.
- **Kameralisten er altid opdateret**: Kameralisten på Kamera-siden opdateres, når du åbner en kameramenu, og hvert 15. sekund, så et kamera, der sættes i senere, dukker op under **Tilføj kamera**.
- **Spejling for USB-kameraer**: **Vandret spejling** og **Lodret spejling** findes nu på Kamera-siden (og i indstillingerne for dobbelt stream) også for USB-kameraer, ikke kun for Raspberry Pi-kameraer. Hvis billedet er spejlvendt, og tekst læses baglæns, slår du **Vandret spejling** til.
- **Tydeligere rotation**: Knapperne **Rotation** siger nu, hvordan kameraet er monteret, set bagfra: **Opret**, **Drejet til højre**, **På hovedet** eller **Drejet til venstre**, med et lille billede. Videoen drejes tilbage, så den står rigtigt.

**Rettet**

- Med hardwarebaseret (GPU) videobehandling forsvandt rotationen, når en spejling også var slået til, så 180° plus **Vandret spejling** gav kun spejlingen. Rotation og spejling gælder nu begge, ligesom ved softwarebehandling.

## v6.6.2 (14. dec. 2026)

**Rettet**

- **Live-forhåndsvisning på Raspberry Pi**: Forhåndsvisningen på Kamera-siden på Raspberry Pi og andre arm64-boards viste “could not load reader.js” og afspillede intet. Den virker igen, og forhåndsvisningen prøver nu selv igen, hvis afspilleren ikke kan indlæses første gang, også i et vindue, der havde den gamle fejl gemt i cachen.
- **Jævn video fra USB-kameraer med Billedhastighed på Auto**: Auto kunne vælge en råtilstand, som kameraet kun kørte med 5 fps (almindeligt i 1080p over USB 2.0), så videoen var hakkende og frøs i flere sekunder efter et tabt pakke. Auto bruger nu i stedet MJPEG i samme størrelse, med den bedste hastighed op til 30 fps, og sender et nøglebillede hvert sekund, så billedet hurtigt gendannes.
- **Live-diagnostik** på Kamera-siden viser den reelle bitrate og sendestatus for hver jordstation. Før kunne stationer vise cirka 1 kbit/s og **Sender ikke**, mens video gik ud.

## v6.6.1 (13. dec. 2026)

**Nyt**

- **Signerede opdateringer**: Hver UAVcast-Pro-opdatering er nu signeret af UAVmatrix, og dronen kontrollerer signaturen, før den fjerner eller pakker noget ud. En opdatering, der ikke består kontrollen, eller som er lavet til en anden kanal, boardtype eller version, afvises, og dronen kører videre på den version, den har. Installationskommandoen kontrollerer også signaturen.

**Forbedret**

- Når en opdatering fejler, siger siden Applikation nu hvorfor: hentningen mislykkedes, pakken bestod ikke signaturkontrollen, eller installationen stoppede halvvejs.

## v6.6.0 (11. dec. 2026)

**Nyt**

- **Direkte forbindelse**: Flyv med MavCraft over 4G/5G fra hvor som helst, uden et VPN at opsætte. Slå den til under **Jordstationer → Direkte forbindelse**, indsæt dronens **Connect ID** i MavCraft, og godkend derefter jordstationen ved at skrive den sekscifrede kode, den viser. Forbindelsen er krypteret ende til ende (med post-kvante-nøgleudveksling) og går peer-to-peer. UAVmatrix-serveren forbinder kun de to ender og videresender trafikken, når en direkte vej er blokeret. At slå den til kræver en administratorkonto, og forbindelsen forbliver slået fra på en drone uden en.
- **Jordstationer** redesignet: IP-destinationer i én tabel med en til/fra-kontakt pr. række, og et sidepanel til at tilføje eller redigere en med forudindstillinger til Mission Planner, QGroundControl og MavCraft. **Hvilken har jeg brug for?** åbner et animeret diagram, der forklarer IP-destinationer og direkte forbindelse.
- **Dashboard** redesignet som en live-forbindelsessti: flycontroller og kamera, denne enhed, hvert netværk (mobil, Ethernet, Wi-Fi, VPN), og derefter jordstationer og RTK, med status for hver og hvad der flyder mellem dem. Netværkstrafik pr. grænseflade, hukommelse og lager vises nedenunder.
- **Interfaces til streaming** på siden Netværk: vælg rækkefølgen for Ethernet, Wi-Fi og mobil, slå en grænseflade fra, og brug **Automatisk failover** til at springe over en grænseflade, der ikke har internet. Uden en gemt rækkefølge kommer Ethernet og modemmet nu før Wi-Fi, så streamen ikke længere bliver på hjemme-Wi-Fi, når et modem sættes i.
- **VPN** har sin egen side under **Netværk → VPN** med en opsætning i tre trin til ZeroTier eller Tailscale og dronens VPN-adresse med en kopiknap.
- Siden **Kamera** redesignet: alle indstillinger på én liste, med live-forhåndsvisningen, streamstatus og hvor videoen sendes, fastgjort til højre.
- **Hardware-videokodning**: Kameraet koder H.264 på boardets GPU eller videoencoder, når der er en (Intel/AMD VA-API, NVIDIA, Jetson, Rockchip, USB-kameraer på Raspberry Pi 4 og andre V4L2-encodere), hvilket bruger langt mindre CPU. UAVcast-Pro kontrollerer, at encoderen følger med billedhastigheden, og skifter ellers til software. Vælg den med den nye indstilling **Encoder**. Kamera-siden viser, hvilken der bruges, og hvorfor.
- **Live-diagnostik** på Kamera-siden: kameraets CPU, billedhastighed og bitrate i forhold til indstillingerne, hvad kameraet sender, tabte kamerabilleder, den encoder der bruges, og sendestatus for hver jordstation.
- Afspilleren til live-forhåndsvisning har lavere forsinkelse: den viser den aktuelle forsinkelse og indhenter selv, når den er bagud.
- **Controllernavn**: Navngiv hver drone under **Applikation → Controllernavn**. Navnet vises i topbaren og browserfanen og sendes til Fleet Manager og MavCraft.
- Siden **Applikation** redesignet med tydelige licensbeskeder: hvert problem (ukendt nøgle, alle droner er brugt, udløbet, intet internet) siger, hvad der skete, og giver knappen, der løser det. **Skift nøgle** starter fra hele den aktuelle nøgle (kun administratorer).
- Ny **login-side**: Tab går direkte fra brugernavn til adgangskode, **Alt+F8** viser eller skjuler adgangskoden, og en frisk installation beder dig oprette administratorkontoen.
- **Flykort**: hvert køretøj har et ikon for sin ramme (quad, hexa, octo, heli, fly, VTOL, rover, båd, ubåd og flere), og et køretøj, der mister sin forbindelse, nedtones på sin sidste position og markeres **Ingen forbindelse**.

**Forbedret**

- **Kameraet starter af sig selv** efter en genstart eller opdatering. **Stop** huskes, indtil du trykker på **Start**, og ændringer af kameraindstillinger træder i kraft uden manuel genstart.
- En langsom jordstation kan ikke længere holde videoen tilbage for de andre eller for live-forhåndsvisningen.
- **USB-kameraer**: tilstande, som kameraet kun tilbyder som MJPEG, virker nu, og 5, 10 og 15 fps kan vælges.
- **Flycontrollere på USB-til-seriel-kabler** (FTDI, CP210x, CH340, PL2303) virker mere pålideligt: installationsprogrammet stopper modem-manageren og braille-driverne i at tage fat i dem og sætter en lavere FTDI-latens. På x86-computere prøver **Serial Auto** USB-seriel-kabler først, og tomme serielle porte tilbydes ikke længere.
- UAVcast-Pro kører nu **helt i Rust** på dronen (ingen Node.js, Redis eller Python), og downloaden er cirka 25 MB mindre.
- Nyt installationsudseende i terminalen: en trinliste med fremskridt, et resumé med webadressen til sidst og et tydeligt fejlkort, hvis noget fejler.
- Tilbagegang til en ældre version, fra siden Applikation eller med installationsprogrammet, virker igen.
- **Kopiér**-knapperne virker, når UAVcast-Pro åbnes over almindelig `http://`. Hvis browseren stadig blokerer kopiering, bliver teksten markeret for dig.
- Indstillingen **Sprog** er ikke længere tom på en frisk installation, når browsersproget ikke er et af de ti understøttede.
- Diagnosefilen i logdownloads indeholder flere oplysninger om system, USB, videoenheder og SSH til support.
- Redesignede sider får et **Ny**-mærke i sidepanelet, indtil du åbner dem.
- Den guidede rundtur er fjernet.

## v6.5.3 (4. dec. 2026)

**Nyt**

- **RTSP-stream**-kontakt på Kamera-siden med et valgfrit brugernavn og en adgangskode. Andre enheder kan hente videoen over RTSP (port 8554) kun, mens kontakten er slået til, og med et brugernavn sat skal de logge ind. Live-forhåndsvisningen i browseren påvirkes ikke. **RTSP er slået fra efter opdatering**: Hvis en optagelses-pc, videoafspiller eller jordstation henter videoen over RTSP, skal du slå **RTSP-stream** til.
- **Failsafe-alarm i Fleet Manager**: Når flycontrolleren udløser en failsafe, rapporterer dronen det, og Fleet Manager viser **Failsafe aktiv** med årsagen, for eksempel *Radio-failsafe*. Alarmen forsvinder, når flycontrolleren fjerner failsafen.
- **Lufthastighed for fly og VTOL’er**: Cockpitvisningen og flyvegennemgangens afspiller viser lufthastighed først, med jordhastighed under. Jordhastighed markeres som upålidelig uden en 3D-GPS-fix.

**Forbedret**

- Jordstationer med **Kun visning** kan ikke længere ændre noget på køretøjet: skrivning af parametre, missionsoverførsler, kommandoer og RC-overstyring fra dem blokeres. Før blokerede Kun visning ikke skrivning af parametre.
- Installationsprogrammet virker nu på **ethvert arm64-board** (Jetson, Orange Pi, Banana Pi og andre), ikke kun på en Raspberry Pi. Raspberry Pi-kamerapakker og opsætning af serielle porte anvendes kun på en Pi.
- En brugerdefineret **Serverport** på siden Applikation bevares, når du opdaterer (tidligere blev den nulstillet til 80). Kun hele portnumre fra 80 til 65535 accepteres.
- **Afinstaller** virker igen. Den beder om bekræftelse og beholder dine flyveoptagelser, medmindre du tilføjer `--delete-recordings`.
- **RTK**: Store korrektionsbeskeder (for eksempel MSM7 med mange satellitter) sendes nu videre til GPS’en i stedet for at blive smidt væk.
- Når dit login er udløbet, siger UAVcast-Pro nu **Du er blevet logget ud** og åbner login-siden og sender dig tilbage til den side, du var på. Før viste dette ikke-relaterede fejl som *Utilstrækkelige rettigheder*.
- En videoport til kamera 2, der er sat manuelt, bevares, når Fleet Manager opdaterer jordstationernes destinationer.
- Rettede links til dokumentationen.

## v6.5.2 (21. nov. 2026)

- Rettet: Aktivering af kameraet kunne vise **“Utilstrækkelige rettigheder”**.
- Rettet: Kameraet stoppede, når **live-forhåndsvisningen** blev slået fra, mens optagelsen kørte. Video til jordstationen kører nu videre, og forhåndsvisning og optagelse vender tilbage af sig selv, når videoserveren igen er tilgængelig.
- Rettet: Kameratjenesten kunne hænge efter en automatisk videogenstart, indtil tjenesten blev genstartet.

## v6.5.1 (16. nov. 2026)

**Nyt**

- **Kameraoptagelse**: optag kamera 1 og kamera 2 med ét klik fra flykortet, eller automatisk mens dronen er armeret. Optagelsen bruger den stream, der allerede er kodet, så den koster ingen ekstra CPU og afbryder aldrig den live video til jordstationen.
- **Lagerstyring**: optag til den interne disk eller et USB-drev eller en SSD, behold en reserve med ledig plads, og fjern de ældste optagelser automatisk, før disken fyldes (eller stop optagelsen i stedet).
- Siden **Kamera → Optagelser**: hver flyvning med sin video og telemetri, miniaturebilleder, et live-mærke, mens der optages, MP4-downloads og sletning (kun video, eller video og telemetri).
- **Flyvegennemgangens afspiller**: en flyvnings video sammen med kortsporet, cockpitvisningen og flydataene på én tidslinje, med markeringer for armering og afarmering og for flyvetilstand, 0,5×–4× hastighed og layouts for to kameraer.
- Indstillingen **Optag telemetri**: mens armeret (standard), altid mens der er forbindelse, eller fra.
- Knappen **Armér / Afarm** på flykortet, altid bag en bekræftelse. Flycontrollerens egne sikkerhedstjek afgør stadig.
- Listen **Meddelelser** på flykortet: hver flycontrollermeddelelse, med de aktuelle pre-arm-problemer vist særskilt. Meddelelser, der kommer i store mængder på én gang, går ikke længere tabt.
- **Automatisk APN**: lad APN være tom, og UAVcast-Pro finder den rigtige for dit SIM-kort og husker den.

**Forbedret**

- **Ryd mission** sletter nu missionen fra flycontrolleren og venter på bekræftelse. Før skjulte den kun missionen på kortet.
- **AGL**-højden viser nu højden over startpunktet (den viste tidligere højden over havets overflade).
- **Kokpitvisningen** redesignet, så ingen tekst overlapper ved nogen panelstørrelse. Sidepanelet har et synligt håndtag til at ændre størrelsen.
- **Kameravinduet** redesignet: beholder kameraets egen form (ingen sorte kanter), med kontroller, der vises, når musen holdes over det.
- **Lavere videoforsinkelse på Raspberry Pi 5**: cirka halvt så meget CPU, ingen billedbuffering og fuld billedhastighed på CSI-kameraer.
- Live-forhåndsvisningen genopretter sig selv, hvis videoserveren genstarter.
- **Brugere med kun visning** kan se alt, men kan ikke længere styre dronen eller optagelserne.
- Automatisk modemforbindelse rettet på Ubuntu og andre netplan-systemer. Et tilsluttet modem forbinder nu automatisk som standard.
- Mere robuste modemforbindelser, også for modemmer, der forbandt uden at få en internetadresse.
- Modem-siden viser sine oplysninger, så snart den åbner.
- Den installerede version vises i sidepanelet.

## v6.5.0 (9. nov. 2026)

- Ny **kameralyd**: lyd fra en USB-mikrofon eller en USB-kameras indbyggede mikrofon, kodet som Opus. Kameraets egen mikrofon vælges automatisk, når det har en.
- Lyden medtages i **live-forhåndsvisningen** (slå lyden til på afspilleren for at høre den) og kan sendes til hver jordstation som en separat RTP/Opus-stream på **Videoport + 2** til GStreamer- eller VLC-modtagere.
- Ny **lydindikator** på Kamera-siden: live-niveaumåler, den aktive enhed og en forklaring i klartekst, hvis lyden ikke kunne starte. En mikrofon, der fejler, afbryder aldrig videoen.
- Valg af et kamera, der ikke kan levere den konfigurerede opløsning, stopper ikke længere videoen. Streamen falder tilbage til den største understøttede størrelse, og loggen siger, hvilken opløsning der skal vælges.
- En fatal videofejl genstarter nu pipelinen automatisk.
- **Hurtigere NTRIP/RTK-genopretning**: Efter et kort internetbrud genoptages korrektionerne i løbet af få sekunder i stedet for op til cirka 18 minutter. En tavs casterforbindelse opdages inden for 15 s og genforbindes.
- **Telemetrikontakten styrer nu adgangen fuldt ud**: telemetri-routeren accepterer ikke længere TCP-forbindelser på port 5760, så en jordstation med telemetri slået fra får ingen data. Hvis du forbandt over TCP 5760, skal du tilføje din pc som jordstation og forbinde over UDP.
- Når du slår **Aktivér endpoint** fra på en jordstation, stopper nu også dens video og lyd, ikke kun telemetrien.
- Flykortets lyse og mørke lag viser ikke længere “API-nøgle påkrævet”.
- Højdeetiketter omdøbt til luftfartstermer: **Rel → AGL** og **MSL → AMSL**.
- Rettede servicehandlinger (live-forhåndsvisningens til/fra, start og stop af kameraet), der fejlede i udviklingsinstallationer.

## v6.4.3 (2. okt. 2026)

- **Forbindelsen til flycontrolleren bygget om for pålidelighed**: Forbindelsen genopretter sig selv efter en genstart af flycontrolleren, et USB-glitch eller en sen opstart.
- Ny **automatisk port og baudrate** (standard, også efter opgradering): UAVcast-Pro finder flycontrolleren, husker hvad der virkede, og følger den, hvis enhedsnavnet ændrer sig.
- Ny **Find automatisk**-knap og live **Forbindelsestjek** på siden Flycontroller, der viser trin for trin, om enheden findes, data kommer ind, og telemetri når hver jordstation, med en forklaring i klartekst på det første fundne problem.
- Telemetri og video **starter ved strømtilslutning uden at vente på internet** og begynder at streame, så snart forbindelsen er oppe, uanset hvor lang tid modemmet tager.
- Redesignet **statuskort på dashboardet** med en samlet sundhedsoversigt, GPS-fixtype, batteri, mobilsignal, jordstationstrafik og en advarsel om strømforsyningen (underspænding).
- **Logdownloads** inkluderer nu et `diagnostics.txt`-øjebliksbillede (indstillinger, serielle porte, strøm- og USB-hændelser).
- Valg af controllertype er fjernet (kun ArduPilot). Forbindelsesindstillinger træder i kraft med det samme uden genstart.

## v6.4.2 (26. jul. 2026)

- Mere pålidelige installationer på lavstrømsboards (Pi Zero 2 W), med et realistisk tidsestimat.
- Fuld og vedvarende logning på tværs af alle tjenester, samlet i det downloadbare logarkiv, og tydeligere logning af forbindelsen til flycontrolleren.
- Rettet: En manglende eller ugyldig destinations-IP-adresse kunne bryde forbindelsen til flycontrolleren. Sådanne adresser afvises nu i brugerfladen og springes over af telemetri-routeren.

## v6.4.1 (9. jul. 2026)

- Ny **dobbelt kamerastreaming**: stream to kameraer samtidig, hver med sin egen opløsning, FPS og bitrate.
- Ny **CPU-belastningsindikator** på Kamera-siden, som advarer, når software-H.264-kodning nærmer sig grænsen.
- **Flykortet** viser et videovindue pr. aktiv stream, som du kan skjule som faner nederst på kortet.
- Installationsprogrammet finder de omdøbte kameraipakker (`rpicam-apps` → `rpicam-apps-core`) og GStreamer-plugins, så installationer på nyere Raspberry Pi OS og Debian virker.
- CSI-streaming falder tilbage til en GStreamer x264-pipeline, når rpicam-apps mangler H.264-understøttelse (Raspberry Pi OS Lite / Debian trixie på Pi 5).
- Flere kameraer og dobbelt stream starter pålideligt på alle understøttede systemer, med automatisk genopretning, hvis streamen går i stå.
- Ikke-understøttede opløsninger forhindrer ikke længere kameraet i at starte (heller ikke **Match Kamera 1's opløsning**). Optagelsen falder tilbage, og outputtet skaleres.

## v6.4.0 (20. maj 2026)

- Ny **Datastrømme**-side: brugerdefinerede telemetri-dashboards med diagrammer, målere, sparklines og talfelter knyttet til enhver MAVLink-værdi eller `NAMED_VALUE_FLOAT`-signal. Flere boards, layout med træk og ændring af størrelse, og historik bevares, når siden genindlæses.
- Nye **Telemetriinjektorer** (Flycontroller → Injektorer): Send eksterne sensordata ind i MAVLink-streamen over HTTP, UDP eller seriel som `NAMED_VALUE_FLOAT` / `NAMED_VALUE_INT`. Lyttere starter ved opstart, uden at webgrænsefladen er åben.
- Ny **NTRIP / RTK**-fane: forbind til en NTRIP-caster, gennemse dens mountpoints og stream RTCM-korrektioner til flycontrolleren, også med TLS-casters.
- Tak til Bobby Russell for funktionsønsket og feedbacken fra højdeballonflyvninger, som inspirerede Datastrømme og injektorer.

## v6.3.2 (13. apr. 2026)

- Afhængighedsopdateringer for sikkerhed og ydeevne (Vite, Axios, backend- og frontend-biblioteker, Rust-crates).

## v6.3.1 (20. mar. 2026)

- Rettet installationsprogrammet på Raspberry Pi Compute Module.
- Flere baudratemuligheder for seriel telemetri.
- Bedre fejlhåndtering og feedback.
- Afhængighedsopdateringer.

## v6.3.0 (19. feb. 2026)

- Ny **Flådestyring**: Tilslut UAVcast-Pro-enheder til Fleet Manager for at overvåge og styre hele flåden fra ét sted.
- Ensartet udseende på tværs af UAVcast-Pro, Fleet Manager og butikken.
- Live-forhåndsvisning for brugerdefinerede pipelines med RTSP-streams på Kamera-siden.

## v6.2.3 (12. jan. 2026)

- Flere CSI-kameraer vises hver som en separat enhed (for eksempel “Raspberry Pi Camera 0 - imx219” og “Raspberry Pi Camera 1 - imx708”).
- CSI-kameraopløsninger og maksimale FPS registreres fra den tilsluttede sensor.

## v6.2.2 (5. jan. 2026)

- Kategorier i sidepanelet.
- Rettet gendannelse af applikationen fra en databasebackup.
- Forbedrede ikoner på flykortet.
- Link til ændringsloggen i opdateringskortet.
- Rettet, at optagelser blev gemt i den forkerte mappe.
- Installationsprogrammet tilføjer `rpicam-apps` på Ubuntu og Debian på Raspberry Pi til CSI-kameraer og hæver CMA-hukommelsen (128 MB → 512 MB) i `config.txt` til opsætninger med flere kameraer.
- Rettet manuel kameraskift efter deaktivering af skift via RC-kanal.
- Rettet, at MAVLink-data ikke indlæstes på fanerne Radio og MAVLink-inspektør uden genindlæsning af siden.

## v6.2.1 (29. dec. 2025)

- Kinesisk (traditionelt) sprog.
- Forbedret licensvalidering. Nogle brugere kunne ikke afregistrere gamle enheder.

## v6.2.0 (20. dec. 2025)

- **arm64- og amd64-understøttelse**: UAVcast-Pro er ikke længere begrænset til Raspberry Pi og kører på NVIDIA Jetson, x86/x64-computere og andre arm64/amd64-enheder.

## v6.1.0 (7. dec. 2025)

- **Understøttelse af to kameraer** med øjeblikkelig skift fra brugerfladen eller en RC-kanal (kanal 1–18).

## v6.0.5

- Rettet, at telemetriporten ikke blev gemt, når den var forskellig fra 14550.
- Rettet navnekonflikter for endpoints med flere destinationer på samme IP og forskellige porte.

## v6.0.4

- Understøttelse af alle ArduPilot-køretøjstyper, inklusive VTOL.
- Mere stabil håndtering af MAVLink-forbindelsen.

## v6.0.3

- Ny **Flyanalyse**-side med MAVLink-data i grafer.
- MAVLink-optagelse til en fil til analyse.
- Strammere rettigheder for brugere med kun visning.

## v6.0.2

- MAVLink-system-ID og MAVLink-version registreres fra flycontrolleren.

## v6.0.1

- Mere pålideligt installationsprogram på enheder med lille ressourcebudget, såsom Raspberry Pi Zero 2 W.
- Forbedret UART-opsætning på Pi Zero 2 W.

## v6.0.0

- Større udgivelse: backenden blev omskrevet i Rust for ydeevne og lavere ressourceforbrug, og pakken er cirka 70 % mindre.
- Nye sider **Flykort**, **Mission Planner**, **MAVLink-inspektør** og **Radio**.
- Ny **netværksprioritering** til at vælge mellem Wi-Fi og modem.
- Ny **brugeradministration** med roller.
- Ny kamerahåndtering og live-forhåndsvisning baseret på MediaMTX.
- v6 bruger en ny database: indstillinger fra v4 og v5 kan ikke importeres.

Source: https://docs.uavmatrix.com/da/reference/changelog/
