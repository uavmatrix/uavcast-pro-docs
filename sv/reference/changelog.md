# Ändringslogg

> Vad som ändrats i varje UAVcast-Pro v6-utgåva, från Rust-omskrivningen i v6.0.0 till inspelning, flyggranskning, ljud, RTK över NTRIP och Fleet Manager.

Alla UAVcast-Pro v6-utgåvor, nyast först. Uppdatera via **Applikation → Uppdatera applikation**, eller kör installationsprogrammet igen.

## v6.6.7 (30 dec. 2026)

**Nytt**

- **Nätverkskameror (IP)**: en IP-kamera eller gimbal som skickar RTSP, på dronens Ethernet-port eller bakom en switch, kan nu läggas till som vilken annan kamera som helst. Under **Kamera → Kamerainställningar** erbjuder båda kameraplatserna **Nätverkskamera (RTSP)…**. Dialogrutan fyller i adressen för SIYI, ViewPro, Hikvision, Dahua, Axis och andra kameror, och **Testa anslutningen** visar vad kameran skickar, eller vad som är fel och vad du ska kontrollera. En nätverkskamera använder din lista över markstationer, direktlänken, livevisningen, inspelning, dubbel ström och växling mellan kameror med en omkopplare på radiosändaren, och fungerar bredvid en USB- eller CSI-kamera. Video i H.264 och H.265 vidarebefordras oförändrad, utan kodning på dronen. Bildinställningar som inte gäller döljs då, och **Koda om på dronen** visar dem igen. Dronen väntar på kameran vid start och ansluter om sig själv, och sidan Kamera visar varje nätverkskameras status och varför den inte skickar bild. Kamerans lösenord stannar på dronen och visas aldrig igen. Ljud från en nätverkskamera vidarebefordras inte än. Se [Nätverkskameror (IP)](https://docs.uavmatrix.com/sv/uavcast-pro/camera/network-camera/).

**Förbättrat**

- **Flotthantering**: sidan är byggd om kring en enda uppgift, att koppla dronen till Fleet Manager. Koden finns kvar när sidan laddas om, visar när den har gått ut och öppnar Fleet Manager med koden redan ifylld. **Ansluten** betyder nu att Fleet Manager faktiskt tar emot signaler från dronen, inte bara att dronen är parkopplad. Se [Parkoppling i Flotthantering](https://docs.uavmatrix.com/sv/uavcast-pro/fleet-pairing/).

**Rättat**

- Efter ett internetavbrott kunde dronen sluta rapportera till Fleet Manager tills den startades om. Nu börjar den rapportera igen av sig själv när internet är tillbaka.

## v6.6.6 (25 dec. 2026)

**Nytt**

- **36 språk**: UAVcast-Pro finns nu på 36 språk i stället för 10. De nya är arabiska, bulgariska, danska, filippinska, finska, franska, grekiska, hebreiska, hindi, indonesiska, japanska, koreanska, kroatiska, litauiska, malajiska, norska, rumänska, serbiska, slovakiska, svenska, thailändska, tjeckiska, tyska, ukrainska, ungerska och vietnamesiska. Texter som fortfarande var på engelska i de andra språken, till exempel på sidan Flotthantering, är också översatta. Datum och tal följer det valda språket, och arabiska och hebreiska visas från höger till vänster. Vissa meddelanden som drönaren själv skickar, till exempel varför länken till flygkontrollern misslyckades, är fortfarande på engelska.
- **Ny språkmeny**: inloggningssidan, användarmenyn och sidan Applikation använder nu samma meny, med en flagga vid varje språk och ett sökfält. Språket du redan har valt behålls.

**Förbättrat**

- Långa texter trycker inte längre ut knappar och fält ur bild på sidorna för kamera, flygkontroller, NTRIP, flotthantering, markstationer och flygkarta. På en telefon går det nu att nå de verktyg på flygkartan som låg utanför skärmen.
- Sidan Applikation erbjuder en uppdatering bara när den är nyare än versionen du har. En drönare med en betaversion erbjuds inte längre en äldre stabil version som uppdatering.

**Rättat**

- **En förlorad mikrofon tystar bara sin egen kamera**: vid dubbel ström försvann ljudet från båda när en kamera drogs ur, den andra kamerans bild avbröts och ljudet var borta till nästa omstart. Nu behåller den andra kameran bild och ljud, och den förlorade mikrofonen kommer tillbaka av sig själv när den ansluts igen. Kamerasidan visar ljudfelet bara för kameran som förlorade sin mikrofon.
- När drönaren inte nådde uppdateringsservern sa sidan Applikation att du körde den senaste versionen. Nu står det **Det går inte att söka efter uppdateringar**, med knappen **Försök igen**.

## v6.6.5 (22 dec. 2026)

**Nytt**

- **AAC-ljud**: ljudavsnittet på kamerasidan har en ny inställning, **Format**, med **Opus** (standard) eller **AAC**, för kamera 1 och kamera 2. Välj AAC när en streamingserver eller spelare inte stöder Opus. En RTMP-server kan då ta emot drönarens RTSP-bild och ljud utan att koda om dem. AAC används också i inspelningar och i ljudet som skickas till markstationer, och ger lite mer fördröjning än Opus. Live-förhandsvisningen har ljud i båda formaten. MavCraft måste vara uppdaterad för att spela upp AAC. Se [Välj Opus eller AAC](https://docs.uavmatrix.com/sv/uavcast-pro/camera/audio/#aac).

## v6.6.4 (18 dec. 2026)

**Nytt**

- **Kameraljud över direktlänken**: när ljudet för en kamera är på och **Direktlänk** är på får MavCraft nu ljudet också, även med **Skicka ljud till markstationer** avstängt. MavCraft spelar upp det när du slår på ljudet för videon. Bara markstationer som du har godkänt för video får ljudet.
- **Ljud för kamera 2**: vid dubbel ström har ljudavsnittet nu **Ljud med kamera 1** och **Ljud med kamera 2**. Kamera 2 kan använda sin egen mikrofon, valfri annan inspelningsenhet, testtonen eller **Samma ljud som kamera 1**. Ljudet spelas upp i kamera 2:s förhandsvisning och skickas till varje markstation på kamera 2:s videoport + 2 (5603 som standard). Varje förhandsvisning visar sin egen ljudnivå.
- **Spegling och rotation för båda kamerorna** i växlingsläget (två kameror, en skickas åt gången): kamerasidan listar inställningarna för båda kamerorna, med en **LIVE**-märkning på den som skickas, så att kamera 2 kan speglas utan att du först byter till den.
- **Varje sida på ditt språk**: ungefär 530 texter per språk var fortfarande på engelska (kamera-, översikts-, flygkontroll-, markstations-, VPN-, applikations- och inloggningssidorna). De är nu översatta till alla tio språk, och det gäller även flyglägesnamnen, beskrivningarna och bekräftelsedialogerna på flygkartan. Efter en uppdatering laddar webbläsaren de nya översättningarna direkt.

**Förbättrat**

- **Uppdateringar fryser inte längre sidan**: uppdateringsskärmen stannade vid ”Stopping UAVcast services...” (14%) tills installationen var klar, och en misslyckad installation lämnade webbsidan och länken till flygkontrollen nere. Nu fortsätter allt att köra medan uppdateringen installeras, och varje tjänst startar om en gång på den nya versionen i slutet, så telemetri och video pausar bara i några sekunder. Förloppsindikatorn hämtar upp det som sidan missade.
- **Ingen kamera ansluten**: kameran väntar nu på en kamera i stället för att starta om var tionde sekund, så kamerasidan och översikten inte längre växlar mellan **LIVE** och stoppad. Kamerasidan visar **Väntar på en kamera**, översikten visar **Ingen kamera hittades** och strömningen startar av sig själv när en kamera ansluts.
- **Översikt**: inga falska **Länk stoppad** och **1 problem** under de första sekunderna efter att du öppnar den med flygkontrollen ansluten. Drifttiden visas på ditt språk och står som ”1 h 44 min” i stället för ”0 days 1 hours 44 minutes”. CPU-namnet upprepar inte längre tillverkaren (”Intel Intel(R) …”).
- **Flygmoder**: ArduPlane visar nu **Manuell** och **Träning**, ArduSub visar **Manuell**, och decakoptrar får en lista över lägen.
- **Nätverk**: när **Gränssnitt för strömning** är tomt förklarar sidan varför: NetworkManager styr inget gränssnitt på det här kortet, så video och telemetri använder systemets standardrutt.
- **Åtgärdsloggar** på sidan Flygkontroller fylls inte längre med meddelanden om uppdragsfiler varje gång flygkartan öppnas.
- Installationsprogrammet stoppar inte längre vid första steget på system utan kommandot `ping`.

**Rättat**

- ArduPilot visade ”No ap_message for mavlink id (252)” vid varje anslutning, och meddelandet skickades vidare till varje markstation. UAVcast-Pro begär inte längre dataströmmar som ArduPilot inte har.
- **RTL** på en ArduSub-farkost nekades alltid; nu växlar den till Surface-läget. **Loiter obegr.** på en rover nekades alltid; nu växlar den till Loiter-läget.
- HDOP och VDOP visades 100 gånger för stora (till exempel 121.00 i stället för 1.21), och kortet på kartan märkte HDOP i meter.
- Höjd och stigningshastighet på marken kunde visa ”-0.0”.
- På flygplan låg rutan för lufthastighet på HUD:en utanför mittlinjen, och ”GS” ritades över skalan.
- Anslutningskontrollen för flygkontrollen visade portnamnet två gånger, till exempel ”Hardware UART (ttyS0) (ttyS0)”.
- Länken **stödda enheter** på modemsidan gjorde ingenting, och PPP-fälten var trånga.

## v6.6.3 (17 dec. 2026)

**Förbättrat**

- **Dubbel ström fortsätter när en kamera tappas bort**: med två USB-kameror stoppade det båda om man drog ur en (eller om en lös kontakt skakade under flygningen), och den första kameran kom bara tillbaka när den andra togs bort för hand. Nu stoppas bara den bortkopplade kameran. Den andra fortsätter att strömma till varje markstation och till sin förhandsvisning, och ljudet pausar inte. Den bortkopplade kameran kommer tillbaka av sig själv när den ansluts igen, även när den återkommer som en annan `/dev/video`-enhet. En kamera som saknas eller inte går att öppna vid start stoppar inte längre den andra från att starta.
- **Kameralistan är alltid aktuell**: kameralistan på kamerasidan uppdateras när du öppnar en kameromeny och var 15:e sekund, så att en kamera som ansluts senare syns under **Lägg till kamera**.
- **Spegling för USB-kameror**: **Horisontell spegling** och **Vertikal spegling** finns nu på kamerasidan (och i inställningarna för dubbel ström) även för USB-kameror, inte bara för Raspberry Pi-kameror. Om bilden är spegelvänd och texten läses baklänges slår du på **Horisontell spegling**.
- **Tydligare rotation**: knapparna **Rotation** visar nu hur kameran är monterad, sett bakifrån: **Upprätt**, **Vriden åt höger**, **Uppochner** eller **Vriden åt vänster**, med en liten bild. Videon vrids tillbaka till upprätt.

**Rättat**

- Med hårdvarubearbetning av video (GPU) togs rotationen bort när en spegling också var på, så att 180° plus **Horisontell spegling** bara gav spegling. Rotation och spegling används nu båda, precis som med programvarubearbetning.

## v6.6.2 (14 dec. 2026)

**Rättat**

- **Live-förhandsvisning på Raspberry Pi**: förhandsvisningen på kamerasidan på Raspberry Pi och andra arm64-kort visade ”could not load reader.js” och spelade inget. Den fungerar igen, och förhandsvisningen försöker nu själv på nytt om spelaren inte kan laddas från början, även i ett fönster som har sparat det gamla felet i cacheminnet.
- **Jämn video från USB-kameror med Bildfrekvens på Auto**: Auto kunde välja ett rått läge som kameran bara kör med 5 fps (vanligt i 1080p över USB 2.0), så videon hackade och frös i flera sekunder efter varje tappat paket. Auto använder nu MJPEG i samma storlek i stället, med högsta möjliga takt upp till 30 fps, och skickar en nyckelbild varje sekund så att bilden återhämtar sig snabbt.
- **Diagnostik i realtid** på kamerasidan visar den verkliga bitraten och sändningsstatusen för varje markstation. Tidigare kunde stationer visa ungefär 1 kbit/s och **Skickar inte** medan video skickades ut.

## v6.6.1 (13 dec. 2026)

**Nytt**

- **Signerade uppdateringar**: varje UAVcast-Pro-uppdatering signeras nu av UAVmatrix, och drönaren kontrollerar signaturen innan den tar bort eller packar upp något. En uppdatering som inte klarar kontrollen, eller som gjorts för en annan kanal, kortyp eller version, nekas, och drönaren fortsätter köra den version den har. Installationskommandot kontrollerar signaturen också.

**Förbättrat**

- När en uppdatering misslyckas visar sidan Applikation nu varför: hämtningen misslyckades, paketet klarade inte signaturkontrollen, eller installationen stannade halvvägs.

## v6.6.0 (11 dec. 2026)

**Nytt**

- **Direktlänk**: flyg med MavCraft över 4G/5G var som helst, utan något VPN att ställa in. Slå på den under **Markstationer → Direktlänk**, klistra in drönarens **Connect ID** i MavCraft och godkänn sedan markstationen genom att skriva in den sexsiffriga koden som den visar. Länken är krypterad från ände till ände (med post-kvantumnyckelutbyte) och går punkt till punkt. UAVmatrix-servern för bara ihop de två ändarna, och skickar trafiken vidare när en direkt väg blockeras. Att slå på den kräver ett adminkonto, och länken förblir av på en drönare utan ett sådant.
- **Markstationer** har fått ny design: IP-mål i en tabell med en på/av-knapp per rad, och ett sidopanel för att lägga till eller redigera ett mål, med förinställningar för Mission Planner, QGroundControl och MavCraft. **Vilken behöver jag?** öppnar ett animerat diagram som förklarar IP-mål och Direktlänk.
- **Översikten** har fått ny design som en live-vy över anslutningarna: flygkontroll och kamera, den här enheten, varje nätverk (mobilt, Ethernet, Wi-Fi, VPN), sedan markstationer och RTK, med status för varje och vad som flödar mellan dem. Nätverkstrafik per gränssnitt, minne och lagring visas under den.
- **Gränssnitt för strömning** på sidan Nätverk: välj ordningen för Ethernet, Wi-Fi och mobilnät, stäng av ett gränssnitt, och använd **Automatisk växling vid fel** för att hoppa över ett gränssnitt som saknar internet. Utan en sparad ordning kommer Ethernet och modemet nu före Wi-Fi, så strömmen inte längre stannar kvar på hemmets Wi-Fi när ett modem ansluts.
- **VPN** har en egen sida under **Nätverk → VPN**, med en installation i tre steg för ZeroTier eller Tailscale och drönarens VPN-adress med en knapp för att kopiera.
- **Kamera**-sidan har fått ny design: alla inställningar i en lista, med live-förhandsvisningen, strömstatus och vart videon går fästa till höger.
- **Hårdvarukodning av video**: kameran kodar H.264 på kortets GPU eller videokodare när det finns en (Intel/AMD VA-API, NVIDIA, Jetson, Rockchip, USB-kameror på Raspberry Pi 4 och andra V4L2-kodare), vilket använder betydligt mindre processor. UAVcast-Pro kontrollerar att kodaren hänger med i bildfrekvensen och faller tillbaka på programvara annars. Välj den med den nya inställningen **Kodare**; kamerasidan visar vilken som används och varför.
- **Diagnostik i realtid** på kamerasidan: kamerans processorbelastning, bildfrekvens och bitrate jämfört med inställningarna, vad kameran skickar, tappade kamerabilder, kodaren som används och sändningsstatusen för varje markstation.
- **Live-förhandsvisning** med lägre fördröjning: den visar aktuell fördröjning och hämtar upp själv när den har hamnat efter.
- **Kortnamn**: ge varje drönare ett namn under **Applikation → Kortnamn**. Namnet visas i den övre raden och i webbläsarfliken, och skickas till Fleet Manager och MavCraft.
- **Applikation**-sidan har fått ny design, med tydliga licensmeddelanden: varje problem (okänd nyckel, alla platser använda, utgången, ingen internetanslutning) förklarar vad som hände och visar knappen som åtgärdar det. **Byt nyckel** utgår från hela den nuvarande nyckeln (endast administratörer).
- Ny **inloggningssida**: Tab går direkt från användarnamn till lösenord, **Alt+F8** visar eller döljer lösenordet, och en ny installation ber dig skapa adminkontot.
- **Flygkarta**: varje farkost har en ikon för sin ramtyp (quad, hexa, octo, heli, flygplan, VTOL, rover, båt, sub med mera), och en farkost som tappar sin länk visas nedtonad vid sin senaste position och markeras med **Ingen länk**.

**Förbättrat**

- **Kameran startar av sig själv** efter en omstart eller uppdatering. **Stoppa** kommer ihåg tills du trycker på **Start**, och ändringar av kamerainställningar tillämpas utan manuell omstart.
- En långsam markstation kan inte längre fördröja videon för de andra eller för live-förhandsvisningen.
- **USB-kameror**: lägen som kameran bara erbjuder som MJPEG fungerar nu, och 5, 10 och 15 fps kan väljas.
- **Flygkontroller på USB-till-seriekablar** (FTDI, CP210x, CH340, PL2303) fungerar mer tillförlitligt: installationsprogrammet hindrar modemhanteraren och punktskriftsdrivrutinerna från att ta dem, och sätter en lägre FTDI-latens. På x86-datorer provar **Seriell auto** först USB-seriekablar, och tomma seriella portar erbjuds inte längre.
- UAVcast-Pro körs nu **helt i Rust** på drönaren (ingen Node.js, Redis eller Python), och nedladdningen är ungefär 25 MB mindre.
- Nytt utseende på installationsprogrammet i terminalen: en stegslista med förlopp, en sammanfattning med webbadressen i slutet och ett tydligt felkort om något misslyckas.
- Att gå tillbaka till en äldre version, från sidan Applikation eller med installationsprogrammet, fungerar igen.
- Knapparna **Kopiera** fungerar när UAVcast-Pro öppnas över vanlig `http://`. Om webbläsaren fortfarande blockerar kopieringen markeras texten åt dig.
- Inställningen **Språk** är inte längre tom vid en ny installation när webbläsarens språk inte är ett av de tio som stöds.
- Diagnostikfilen i loggnedladdningarna innehåller mer information om system, USB, videoenheter och SSH för supporten.
- Sidor med ny design har en märkning **Ny** i sidofältet tills du öppnar dem.
- Den guidade rundturen är borttagen.

## v6.5.3 (4 dec. 2026)

**Nytt**

- Reglaget **RTSP-ström** på kamerasidan, med ett valfritt användarnamn och lösenord. Andra enheter kan hämta videon över RTSP (port 8554) bara medan reglaget är på, och om ett användarnamn är angivet måste de logga in. Live-förhandsvisningen i webbläsaren påverkas inte. **RTSP är av efter uppdateringen**: om en inspelningsdator, videospelare eller markstation hämtar videon över RTSP slår du på **RTSP-ström**.
- **Failsafe-larm i Fleet Manager**: när flygkontrollen utlöser en failsafe rapporterar drönaren det och Fleet Manager visar **Failsafe aktiv** med orsaken, till exempel *Radio-failsafe*. Larmet försvinner när flygkontrollen har rensat failsafen.
- **Lufthastighet för flygplan och VTOL**: cockpitvyn och uppspelaren för flyggranskning visar lufthastighet först, med markhastighet under den. Markhastighet markeras som opålitlig utan en 3D-GPS-fix.

**Förbättrat**

- Markstationer med **Endast läsning** kan inte längre ändra något på farkosten: parameterskrivningar, uppdragsuppladdningar, kommandon och RC-överstyrning från dem blockeras. Tidigare blockerade Endast läsning inte parameterskrivningar.
- Installationsprogrammet fungerar nu på **vilket arm64-kort som helst** (Jetson, Orange Pi, Banana Pi och andra), inte bara på en Raspberry Pi. Paketen för Raspberry Pi-kameror och inställningen av seriell port tillämpas bara på en Pi.
- En egen **Serverport** på sidan Applikation behålls när du uppdaterar (tidigare versioner nollställde den till 80). Endast hela portnummer från 80 till 65535 godtas.
- **Avinstallation** fungerar igen. Den ber om bekräftelse och behåller dina flyginspelningar om du inte lägger till `--delete-recordings`.
- **RTK**: stora korrigeringsmeddelanden (till exempel MSM7 med många satelliter) skickas nu vidare till GPS:en i stället för att kastas bort.
- När din inloggning har gått ut säger UAVcast-Pro nu **du har blivit utloggad** och öppnar inloggningssidan och skickar sedan tillbaka dig till sidan du var på. Tidigare visades orelaterade fel som *Otillräckliga behörigheter*.
- En videoport för kamera 2 som angetts för hand behålls när Fleet Manager uppdaterar målen för markstationerna.
- Rättade länkar till dokumentationen.

## v6.5.2 (21 nov. 2026)

- Rättat: att aktivera kameran kunde visa **”Otillräckliga behörigheter”**.
- Rättat: kameran stoppade när **live-förhandsvisningen** stängdes av medan inspelningen var på. Videon till markstationen fortsätter nu att gå, och förhandsvisningen och inspelningen återupptas av sig själva när videoservern är tillgänglig igen.
- Rättat: kameratjänsten kunde hänga sig efter en automatisk omstart av videon tills tjänsten startades om.

## v6.5.1 (16 nov. 2026)

**Nytt**

- **Kamerainspelning**: spela in kamera 1 och kamera 2 med ett klick från flygkartan, eller automatiskt medan drönaren är armerad. Inspelningen använder den ström som redan är kodad, så den kostar ingen extra processor och avbryter aldrig livevideon till markstationen.
- **Lagringshantering**: spela in till den interna disken eller till en USB-enhet eller SSD, behåll en reserv av ledigt utrymme och ta bort de äldsta inspelningarna automatiskt innan disken blir full (eller stoppa inspelningen i stället).
- Sidan **Kamera → Inspelningar**: varje flygning med sin video och telemetri, miniatyrer, en märkning för pågående inspelning, MP4-nedladdningar och borttagning (endast video, eller video och telemetri).
- **Uppspelare för flyggranskning**: en flygnings video tillsammans med kartspåret, cockpitvyn och flygdata på en gemensam tidslinje, med markeringar för armering/avarmering och flyglägen, hastighet 0.5×–4× och layouter för två kameror.
- Inställningen **Spela in telemetri**: medan armerad (standard), alltid när ansluten eller av.
- Knappen **ARMERA / AVARMERA** på flygkartan, som alltid kräver en bekräftelse. Flygkontrollens egna säkerhetskontroller avgör fortfarande.
- Listan **Meddelanden** på flygkartan: varje meddelande från flygkontrollen, med de aktuella problemen före armering visade för sig. Meddelanden som kommer i skurar går inte längre förlorade.
- **Automatisk APN**: lämna APN tomt så hittar UAVcast-Pro rätt för ditt SIM-kort och minns den.

**Förbättrat**

- **Rensa uppdrag** tar nu bort uppdraget från flygkontrollen och väntar på din bekräftelse. Tidigare döljde den det bara på kartan.
- **AGL**-höjden visar nu höjden över startpunkten (den visade höjden över havsnivån).
- **Cockpitvyn** har fått ny design så att ingen text överlappar i någon panelstorlek. Sidopanelen har ett synligt handtag för att ändra storlek på den.
- **Kamerafönstret** har fått ny design: det behåller kamerans egen form (inga svarta kanter), med reglage som visas när du håller muspekaren över det.
- **Lägre videolatens på Raspberry Pi 5**: ungefär hälften av processorbelastningen, ingen bildbuffring och full bildfrekvens på CSI-kameror.
- Live-förhandsvisningen återhämtar sig själv om videoservern startas om.
- **Användare med endast läsbehörighet** kan titta på allt men kan inte längre styra drönaren eller inspelningarna.
- Den automatiska modemanslutningen är rättad på Ubuntu och andra netplan-system; ett inkopplat modem ansluter nu automatiskt som standard.
- Stabilare modemanslutningar, även för modem som anslöt utan att få en internetadress.
- Modemsidan visar sin information så snart den öppnas.
- Den installerade versionen visas i sidofältet.

## v6.5.0 (9 nov. 2026)

- Ny **kameraljud**: ljud från en USB-mikrofon eller en USB-kameras inbyggda mikrofon, kodat som Opus. Kamerans egen mikrofon väljs automatiskt när den finns.
- Ljudet följer med i **live-förhandsvisningen** (slå på ljudet i spelaren för att höra det) och kan skickas till varje markstation som en separat RTP/Opus-ström på **Videoport + 2** för GStreamer- eller VLC-mottagare.
- Ny **ljudindikator** på kamerasidan: en live-nivåmätare, den aktiva enheten och en förklaring i klartext om ljudet inte kunde starta. En mikrofon som slutar fungera avbryter aldrig videon.
- Om du väljer en kamera som inte kan leverera den inställda upplösningen stoppar inte videon längre: strömmen går tillbaka till den största storlek som stöds, och loggen säger vilken upplösning du ska välja.
- Ett allvarligt videofel startar nu om pipelinen automatiskt.
- **Snabbare återhämtning för NTRIP/RTK**: efter ett kort internetavbrott återupptas korrigeringarna inom några sekunder i stället för upp till cirka 18 minuter. En tyst casteranslutning upptäcks inom 15 s och ansluts igen.
- **Telemetrireglaget styr nu åtkomsten helt**: telemetriroutern accepterar inte längre TCP-anslutningar på port 5760, så en markstation med telemetri avstängd får inga data. Om du anslöt över TCP 5760 lägger du till din dator som markstation och ansluter över UDP.
- Om du stänger av **Aktivera slutpunkt** för en markstation stoppas nu även dess video och ljud, inte bara telemetrin.
- Flygkartans ljusa och mörka lager visar inte längre ”API-nyckel krävs”.
- Höjdetiketterna har bytt namn till flygtermer: **Rel → AGL** och **MSL → AMSL**.
- Rättat: tjänsteåtgärder (reglaget för live-förhandsvisning, start och stopp av kamera) misslyckades i utvecklingsinstallationer.

## v6.4.3 (2 okt. 2026)

- **Anslutningen till flygkontrollen byggd om för tillförlitlighet**: länken ansluter om av sig själv efter en omstart av flygkontrollen, ett USB-fel eller en sen strömstart.
- Ny **automatisk port och baudhastighet** (standard, även efter uppgradering): UAVcast-Pro hittar flygkontrollen, minns vad som fungerade och följer den om enhetsnamnet ändras.
- Ny knapp **Identifiera automatiskt** och en live-**Anslutningskontroll** på sidan Flygkontroller, som visar steg för steg om enheten hittas, om data kommer in och om telemetrin når varje markstation, med en åtgärd i klartext för det första problemet som hittas.
- Telemetri och video **startar vid strömpåslag utan att vänta på internet** och börjar strömma så snart anslutningen är uppe, hur lång tid modemet än tar.
- Ny design på **statuskortet i översikten** med en sammanfattning av hälsan, typ av GPS-fix, batteri, mobil signalstyrka, trafik till markstationer och en varning för strömförsörjningen (för låg spänning).
- **Loggnedladdningar** innehåller nu en ögonblicksbild `diagnostics.txt` (inställningar, seriella portar, ström- och USB-händelser).
- Val av styrenhetstyp borttaget (endast ArduPilot); anslutningsinställningar tillämpas direkt utan omstart.

## v6.4.2 (26 jul. 2026)

- Mer tillförlitliga installationer på kort med låg effekt (Pi Zero 2 W), med en realistisk tidsuppskattning.
- Fullständig och beständig loggning i alla tjänster, samlad i det nedladdningsbara loggarkivet, och tydligare loggning av anslutningen till flygkontrollen.
- Rättat: en saknad eller ogiltig mål-IP-adress kunde bryta anslutningen till flygkontrollen. Sådana adresser avvisas nu i gränssnittet och hoppas över av telemetriroutern.

## v6.4.1 (9 jul. 2026)

- Ny **dubbel ström**: strömma två kameror samtidigt, var och en med egen upplösning, FPS och bitrate.
- Ny **indikator för processorbelastning** på kamerasidan som varnar när H.264-kodningen i programvara närmar sig gränsen.
- **Flygkartan** visar ett videofönster per aktiv ström, som du kan dölja som flikar längst ner på kartan.
- Installationsprogrammet hittar de omdöpta kamerapaketen (`rpicam-apps` → `rpicam-apps-core`) och GStreamer-insticksmodulerna, vilket rättar installationer på nyare Raspberry Pi OS och Debian.
- CSI-strömning går tillbaka till en GStreamer x264-pipeline när rpicam-apps saknar stöd för H.264 (Raspberry Pi OS Lite / Debian trixie på Pi 5).
- Flera kameror och dubbel ström startar tillförlitligt på alla operativsystem som stöds, med automatisk återhämtning om strömmen stannar.
- Upplösningar som inte stöds stoppar inte längre kameran från att starta (även med **Matcha kamera 1:s upplösning**): bildfångsten går tillbaka och utdata skalas.

## v6.4.0 (20 maj 2026)

- Ny sida **Dataströmmar**: egna telemetriöversikter med diagram, mätare, sparklines och sifferrutor kopplade till valfritt MAVLink-värde eller en `NAMED_VALUE_FLOAT`-signal. Flera paneler, layout som du drar och ändrar storlek på, och historik som finns kvar vid omladdning av sidan.
- Nya **Telemetriinjektorer** (Flygkontroller → Injektorer): mata in externa sensordata i MAVLink-strömmen över HTTP, UDP eller seriellt som `NAMED_VALUE_FLOAT` / `NAMED_VALUE_INT`. Lyssnarna startar vid uppstart utan att webbgränssnittet är öppet.
- Ny flik **NTRIP / RTK**: anslut till en NTRIP-caster, bläddra bland dess mountpoints och strömma RTCM-korrigeringar till flygkontrollen, även för casters med TLS.
- Tack till Bobby Russell för funktionsförfrågan och återkopplingen från höghöjdsballongflygningar, som inspirerade Dataströmmar och injektorer.

## v6.3.2 (13 apr. 2026)

- Uppdateringar av beroenden för säkerhet och prestanda (Vite, Axios, bibliotek för backend och frontend, Rust-crates).

## v6.3.1 (20 mars 2026)

- Rättat installationsprogrammet på Raspberry Pi Compute Module.
- Fler alternativ för baudhastighet för seriell telemetri.
- Bättre felhantering och återkoppling.
- Uppdateringar av beroenden.

## v6.3.0 (19 feb. 2026)

- Ny **Flotthantering**: anslut UAVcast-Pro-enheter till Fleet Manager för att övervaka och hantera hela flottan från ett ställe.
- Enhetligt utseende i UAVcast-Pro, Fleet Manager och butiken.
- Live-förhandsvisning för anpassade pipelines med RTSP-strömmar på kamerasidan.

## v6.2.3 (12 jan. 2026)

- Flera CSI-kameror visas var och en som en egen enhet (till exempel ”Raspberry Pi Camera 0 - imx219” och ”Raspberry Pi Camera 1 - imx708”).
- CSI-kamerornas upplösningar och högsta FPS identifieras från den anslutna sensorn.

## v6.2.2 (5 jan. 2026)

- Kategorier i sidofältet.
- Rättat återställningen av applikationen från en databassäkerhetskopia.
- Förbättrade ikoner på flygkartan.
- Länk till ändringsloggen på uppdateringskortet.
- Rättat att inspelningar sparades i fel mapp.
- Installationsprogrammet lägger till `rpicam-apps` på Ubuntu och Debian på Raspberry Pi för CSI-kameror, och höjer CMA-minnet (128 MB → 512 MB) i `config.txt` för installationer med flera kameror.
- Rättat manuellt kamerabyte efter att kamerabyte via RC-kanal stängts av.
- Rättat att MAVLink-data inte laddades på flikarna Radio och MAVLink-inspektör utan att sidan laddades om.

## v6.2.1 (29 dec. 2025)

- Kinesiska (traditionella tecken).
- Förbättrad licenskontroll. Vissa användare kunde inte avregistrera gamla enheter.

## v6.2.0 (20 dec. 2025)

- **Stöd för arm64 och amd64**: UAVcast-Pro är inte längre begränsat till Raspberry Pi och körs på NVIDIA Jetson, x86/x64-datorer och andra arm64/amd64-enheter.

## v6.1.0 (7 dec. 2025)

- **Stöd för två kameror** med omedelbar växling från gränssnittet eller en RC-kanal (kanal 1–18).

## v6.0.5

- Rättat att telemetriporten inte sparades när den avvek från 14550.
- Rättat namnkonflikter för slutpunkter med flera mål på samma IP och olika portar.

## v6.0.4

- Stöd för alla ArduPilot-farkostyper, inklusive VTOL.
- Stabilare hantering av MAVLink-anslutningen.

## v6.0.3

- Ny sida **Flyganalys** med MAVLink-data i diagram.
- Inspelning av MAVLink till en fil för analys.
- Strängare behörigheter för användare med endast läsbehörighet.

## v6.0.2

- MAVLink-system-ID och MAVLink-version identifieras från flygkontrollen.

## v6.0.1

- Mer tillförlitligt installationsprogram på enheter med låga resurser, som Raspberry Pi Zero 2 W.
- Förbättrad UART-inställning på Pi Zero 2 W.

## v6.0.0

- Större version: backend skrevs om i Rust för prestanda och lägre resursanvändning, och paketet är ungefär 70% mindre.
- Nya sidor: **Flygkarta**, **Uppdragsplanering**, **MAVLink-inspektör** och **Radio**.
- Ny inställning för **nätverksprioritet** för att välja mellan Wi-Fi och modem.
- Ny **Användarhantering** med roller.
- Ny kamerahantering och live-förhandsvisning baserad på MediaMTX.
- v6 använder en ny databas: inställningar från v4 och v5 kan inte importeras.

Source: https://docs.uavmatrix.com/sv/reference/changelog/
