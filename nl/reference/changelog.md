# Wijzigingslogboek

> Wat er in elke UAVcast-Pro v6-release is veranderd, van de Rust-herschrijving in v6.0.0 tot opnames, vluchtterugblik, audio, RTK via NTRIP en Fleet Manager.

Alle UAVcast-Pro v6-releases, nieuwste eerst. Werk bij via **Applicatie → Applicatie Bijwerken**, of voer het installatieprogramma opnieuw uit.

## v6.6.7 (30 dec 2026)

**Nieuw**

- **Netwerkcamera's (IP)**: een IP-camera of gimbal die RTSP verstuurt, op de Ethernet-poort van de drone of achter een switch, kan nu worden toegevoegd zoals elke andere camera. Onder **Camera → Camera-instellingen** kunnen beide camerasloten **Netwerkcamera (RTSP)…** kiezen. Het dialoogvenster vult het adres in voor SIYI-, ViewPro-, Hikvision-, Dahua-, Axis- en andere camera's, en **Verbinding testen** laat zien wat de camera stuurt, of wat er misgaat en wat je moet controleren. Een netwerkcamera gebruikt je lijst met grondstations, de directe verbinding, het live voorbeeld, opnemen, de dubbele stream en RC-wisselen (wisselen tussen twee camera's met een schakelaar op de radiozender), en werkt naast een USB- of CSI-camera. H.264- en H.265-video wordt ongewijzigd doorgegeven, zonder codering op de drone. De beeldinstellingen die dan niet gelden, worden verborgen, en **Opnieuw coderen op de drone** zet ze terug. De drone wacht bij het opstarten op de camera en maakt zelf opnieuw verbinding, en de Camera-pagina toont de status van elke netwerkcamera en waarom die niet verzendt. Het wachtwoord van de camera blijft op de drone en wordt nooit meer getoond. Geluid van een netwerkcamera wordt nog niet doorgegeven. Zie [Netwerkcamera's (IP)](https://docs.uavmatrix.com/nl/uavcast-pro/camera/network-camera/).

**Verbeterd**

- **Vlootbeheer-pagina**: de pagina is opnieuw opgebouwd rond één taak, de drone koppelen aan Fleet Manager. De code blijft bewaard als je de pagina opnieuw laadt, laat zien wanneer hij verlopen is, en opent Fleet Manager met de code al ingevuld. **Verbonden** betekent nu dat Fleet Manager de drone echt hoort, en niet alleen dat de drone gekoppeld is. Zie [Koppelen met Fleet Management](https://docs.uavmatrix.com/nl/uavcast-pro/fleet-pairing/).

**Opgelost**

- Na een internetstoring kon de drone stoppen met rapporteren aan Fleet Manager totdat hij opnieuw werd opgestart. Hij begint nu zelf weer te rapporteren als het internet terug is.

## v6.6.6 (25 dec 2026)

**Nieuw**

- **36 talen**: UAVcast-Pro is nu beschikbaar in 36 talen in plaats van 10. Nieuw zijn Arabisch, Bulgaars, Deens, Duits, Filipijns, Fins, Frans, Grieks, Hebreeuws, Hindi, Hongaars, Indonesisch, Japans, Koreaans, Kroatisch, Litouws, Maleis, Noors, Oekraïens, Roemeens, Servisch, Slowaaks, Thai, Tsjechisch, Vietnamees en Zweeds. Teksten die in de andere talen nog in het Engels stonden, zoals op de pagina Vlootbeheer, zijn ook vertaald. Datums en getallen volgen de gekozen taal, en Arabisch en Hebreeuws lopen van rechts naar links. Sommige meldingen die de drone zelf stuurt, bijvoorbeeld waarom de verbinding met de vluchtcontroller mislukte, zijn nog in het Engels.
- **Nieuw taalmenu**: de inlogpagina, het gebruikersmenu en de Applicatie-pagina gebruiken nu hetzelfde menu, met een vlag naast elke taal en een zoekveld. De taal die je al had gekozen blijft behouden.

**Verbeterd**

- Lange teksten duwen geen knoppen en velden meer uit beeld op de pagina's voor camera, vluchtcontroller, NTRIP, vlootbeheer, grondstations en vluchtkaart. Op een telefoon zijn de hulpmiddelen van de vluchtkaart die buiten het scherm vielen nu bereikbaar.
- De Applicatie-pagina biedt alleen een update aan als die nieuwer is dan de versie die je hebt. Een drone met een bèta krijgt geen oudere stabiele versie meer aangeboden als update.

**Opgelost**

- **Een weggevallen microfoon dempt alleen zijn eigen camera**: in dual stream haalde het loskoppelen van één camera het geluid van beide weg en onderbrak het ook het beeld van de andere, en het geluid bleef uit tot de volgende herstart. Nu houdt de andere camera beeld en geluid, en komt de weggevallen microfoon vanzelf terug als hij weer wordt aangesloten. De Camera-pagina toont de audiofout alleen bij de camera die zijn microfoon kwijt is.
- Als de drone de updateserver niet kon bereiken, zei de Applicatie-pagina dat je de nieuwste versie had. Nu staat er **Kan niet op updates controleren**, met een knop **Probeer opnieuw**.

## v6.6.5 (22 dec 2026)

**Nieuw**

- **AAC-geluid**: het onderdeel Audio op de Camera-pagina heeft een nieuwe instelling **Formaat**, **Opus** (standaard) of **AAC**, voor camera 1 en camera 2. Kies AAC als een streamingserver of speler Opus niet ondersteunt. Een RTMP-server kan het RTSP-beeld en -geluid van de drone dan overnemen zonder opnieuw te coderen. AAC wordt ook gebruikt in opnames en in het geluid naar grondstations, en geeft iets meer vertraging dan Opus. De livepreview heeft geluid met beide formaten. MavCraft moet bijgewerkt zijn om AAC af te spelen. Zie [Opus of AAC kiezen](https://docs.uavmatrix.com/nl/uavcast-pro/camera/audio/#aac).

## v6.6.4 (18 dec 2026)

**Nieuw**

- **Camerageluid via de directe verbinding**: als de audio van een camera aan staat en **Direct link** ook, krijgt MavCraft nu ook het geluid, zelfs met **Send audio to ground stations** uit. MavCraft speelt het af als je het geluid van die video aanzet. Alleen grondstations die je voor video hebt goedgekeurd krijgen het geluid.
- **Audio voor camera 2**: in dual stream heeft het onderdeel Audio nu **Audio with camera 1** en **Audio with camera 2**. Camera 2 kan een eigen microfoon gebruiken, een ander opnameapparaat, de testtoon of **Same audio as camera 1**. Het geluid speelt in de preview van camera 2 en gaat naar elk grondstation op de videopoort van camera 2 + 2 (standaard 5603). Elke preview toont zijn eigen audioniveau.
- **Spiegelen en draaien voor beide camera's** in schakelmodus (twee camera's, er wordt er één tegelijk verzonden): de Camera-pagina toont de instellingen van beide camera's, met een **LIVE**-label bij de camera die wordt verzonden, zodat camera 2 gespiegeld kan worden zonder er eerst naar over te schakelen.
- **Elke pagina in jouw taal**: ongeveer 530 teksten per taal stonden nog in het Engels (camera, dashboard, vluchtcontroller, grondstations, VPN, Application-pagina en inloggen). Ze zijn nu vertaald in alle tien talen, net als de namen, beschrijvingen en bevestigingsvensters van de vliegmodi op de vluchtkaart. Na een update laadt de browser de nieuwe vertalingen meteen.

**Verbeterd**

- **Updates bevriezen de pagina niet meer**: het updatescherm bleef op "Stopping UAVcast services..." (14%) staan tot de installatie klaar was, en een mislukte installatie liet de webpagina en de verbinding met de vluchtcontroller plat. Nu blijft alles draaien terwijl de update wordt geïnstalleerd, en aan het eind herstart elke service één keer op de nieuwe versie, dus telemetrie en video pauzeren maar een paar seconden. De voortgang haalt in als de pagina een deel heeft gemist.
- **Geen camera aangesloten**: de cameraservice wacht nu op een camera in plaats van elke 10 seconden te herstarten, dus de Camera-pagina en het dashboard wisselen niet meer tussen **LIVE** en gestopt. De Camera-pagina meldt **Waiting for a camera**, het dashboard toont **No camera found**, en streamen begint vanzelf zodra er een camera wordt aangesloten.
- **Dashboard**: geen onterecht **Link stopped** en **1 problem** meer in de eerste seconden na het openen met een aangesloten vluchtcontroller. De uptime staat in jouw taal, als "1 h 44 min" in plaats van "0 days 1 hours 44 minutes". De CPU-naam herhaalt de fabrikant niet meer ("Intel Intel(R) …").
- **Vliegmodi**: ArduPlane toont nu **Manual** en **Training**, ArduSub toont **Manual**, en decacopters krijgen een lijst met modi.
- **Netwerken**: als **Interfaces for streaming** leeg is, legt de pagina uit waarom: NetworkManager beheert geen enkele interface op dit board, dus video en telemetrie gebruiken de standaardroute van het systeem.
- De **Action Logs** op de Flight Controller-pagina lopen niet meer vol met meldingen over het missiebestand telkens als de vluchtkaart opent.
- Het installatieprogramma stopt niet meer bij de eerste stap op systemen zonder het commando `ping`.

**Opgelost**

- ArduPilot toonde bij elke verbinding "No ap_message for mavlink id (252)", en die melding ging naar elk grondstation. UAVcast-Pro vraagt niet meer om streams die ArduPilot niet heeft.
- **RTL** op een onderwatervoertuig werd altijd geweigerd; het schakelt nu naar de Surface-modus. **Loiter Unl** op een rover werd altijd geweigerd; het schakelt nu naar de Loiter-modus.
- HDOP en VDOP werden 100 keer te groot getoond (bijvoorbeeld 121.00 in plaats van 1.21), en het infovak op de kaart gaf HDOP in meters.
- Hoogte en stijgsnelheid op de grond konden "-0.0" tonen.
- Bij vliegtuigen stond het snelheidsvak in de HUD niet op de middellijn en werd "GS" over de schaal getekend.
- De verbindingscheck van de vluchtcontroller toonde de poortnaam twee keer, bijvoorbeeld "Hardware UART (ttyS0) (ttyS0)".
- De link naar **ondersteunde apparaten** op de Modem-pagina deed niets, en de PPP-velden stonden te krap.

## v6.6.3 (17 dec 2026)

**Verbeterd**

- **Dual stream blijft werken als één camera wegvalt**: met twee USB-camera's stopte het loskoppelen van één camera (of een losse connector tijdens de vlucht) beide, en de eerste camera kwam pas terug als de tweede met de hand was verwijderd. Nu stopt alleen de weggevallen camera. De andere blijft streamen naar elk grondstation en naar zijn voorbeeld, en de audio valt niet weg. De weggevallen camera komt vanzelf terug als hij weer wordt aangesloten, ook als hij terugkomt als een ander `/dev/video`-apparaat. Een camera die bij het starten ontbreekt of niet te openen is, houdt de andere niet meer tegen.
- **Cameralijst blijft actueel**: de cameralijst op de pagina Camera ververst als je een cameramenu opent en elke 15 seconden, zodat een later aangesloten camera in **Add camera** verschijnt.
- **Spiegelen voor USB-camera's**: **Horizontal Flip** en **Vertical Flip** staan nu op de pagina Camera (en in de dual-stream-instellingen) ook voor USB-camera's, niet alleen voor Raspberry Pi-camera's. Is het beeld gespiegeld en lees je tekst achterstevoren, zet dan **Horizontal Flip** aan.
- **Duidelijkere rotatie**: de knoppen bij **Rotation** zeggen nu hoe de camera gemonteerd is, van achteren gezien: **Upright**, **Turned right**, **Upside down** of **Turned left**, met een klein plaatje. De video wordt weer rechtop gezet.

**Opgelost**

- Bij videoverwerking op de hardware (GPU) viel de rotatie weg als er ook gespiegeld werd, dus 180° plus **Horizontal Flip** gaf alleen de spiegeling. Nu worden rotatie en spiegeling allebei toegepast, net als bij verwerking in software.

## v6.6.2 (14 dec 2026)

**Opgelost**

- **Livevoorbeeld op Raspberry Pi**: het voorbeeld op de pagina Camera op Raspberry Pi en andere arm64-boards toonde "could not load reader.js" en speelde niets af. Het werkt weer, en het voorbeeld probeert het nu zelf opnieuw als de speler eerst niet laadt, ook in een venster dat de oude fout in de cache had.
- **Vloeiende video van USB-camera's met Frame rate op Auto**: Auto kon een ongecomprimeerde modus kiezen die de camera alleen op 5 fps levert (gebruikelijk bij 1080p over USB 2.0), waardoor de video schokte en na elk verloren pakket enkele seconden bevroor. Auto gebruikt nu MJPEG op dezelfde grootte, op de beste snelheid tot 30 fps, en stuurt elke seconde een keyframe zodat het beeld snel herstelt.
- **Live diagnostiek** op de pagina Camera toont de echte bitrate en verzendstatus per grondstation. Eerder konden stations ongeveer 1 kbit/s en **Not sending** tonen terwijl er wel video werd verzonden.

## v6.6.1 (13 dec 2026)

**Nieuw**

- **Ondertekende updates**: elke UAVcast-Pro-update is nu ondertekend door UAVmatrix, en de drone controleert de handtekening voordat er iets wordt verwijderd of uitgepakt. Een update die de controle niet doorstaat, of die voor een ander kanaal, boardtype of andere versie is gemaakt, wordt geweigerd en de drone blijft op de versie die hij heeft. Het installatiecommando controleert de handtekening ook.

**Verbeterd**

- Als een update mislukt, zegt de pagina Application nu waarom: de download mislukte, het pakket doorstond de handtekeningcontrole niet, of de installatie stopte halverwege.

## v6.6.0 (11 dec 2026)

**Nieuw**

- **Direct link**: vlieg met MavCraft via 4G/5G vanaf overal, zonder VPN om in te stellen. Zet het aan onder **Grondcontrolestations → Direct link**, plak het **Connect ID** van de drone in MavCraft en keur daarna het grondstation goed door de zescijferige code in te typen die het toont. De verbinding is end-to-end versleuteld (met post-quantum sleuteluitwisseling) en loopt peer-to-peer; de UAVmatrix-server brengt de twee uiteinden alleen met elkaar in contact en stuurt het verkeer door wanneer een directe route is geblokkeerd. Aanzetten vereist een beheerdersaccount, en de link blijft uit op een drone zonder beheerdersaccount.
- **Grondcontrolestations** opnieuw ontworpen: IP-bestemmingen in één tabel met een aan/uit-schakelaar per rij, en een zijpaneel om er een toe te voegen of te bewerken met presets voor Mission Planner, QGroundControl en MavCraft. **Welke heb ik nodig?** opent een geanimeerd diagram dat IP-bestemmingen en Direct link uitlegt.
- **Dashboard** opnieuw ontworpen als een live linkpad: vluchtcontroller en camera, dit apparaat, elk netwerk (mobiel, Ethernet, Wi-Fi, VPN), daarna grondstations en RTK, met de status van elk en wat er tussen hen stroomt. Netwerkverkeer per interface, geheugen en opslag staan eronder.
- **Interfaces voor streaming** op de pagina Netwerken: kies de volgorde van Ethernet, Wi-Fi en mobiel, schakel een interface uit en gebruik **Automatische failover** om een interface zonder internet over te slaan. Zonder opgeslagen volgorde komen Ethernet en de modem nu vóór Wi-Fi, zodat de stream niet meer op thuis-Wi-Fi blijft hangen wanneer er een modem is aangesloten.
- **VPN** heeft een eigen pagina onder **Netwerken → VPN**, met een installatie in 1-2-3 voor ZeroTier of Tailscale en het VPN-adres van de drone met een kopieerknop.
- Pagina **Camera** opnieuw ontworpen: alle instellingen in één lijst, met de live voorvertoning, streamstatus en videobestemming rechts vastgezet.
- **Hardwarematige videocodering**: de camera codeert H.264 op de GPU of videoencoder van het bord, als die er is (Intel/AMD VA-API, NVIDIA, Jetson, Rockchip, Raspberry Pi 4 USB-camera's en andere V4L2-encoders). Dat gebruikt veel minder CPU. UAVcast-Pro controleert of de encoder het frame rate bijhoudt en schakelt anders terug naar software. Kies deze met de nieuwe instelling **Encoder**; de pagina Camera laat zien welke in gebruik is en waarom.
- **Live diagnose** op de pagina Camera: CPU van de camera, frame rate en bitrate ten opzichte van de instellingen, wat de camera verstuurt, weggevallen cameraframes, de gebruikte encoder en de verzendstatus van elk grondstation.
- **Live voorvertoning**-speler met minder vertraging: die toont de huidige vertraging en haalt zichzelf in wanneer hij achterloopt.
- **Bordnaam**: geef elke drone een naam onder **Applicatie → Bordnaam**. De naam verschijnt in de bovenbalk en op het browsertabblad, en wordt naar Fleet Manager en MavCraft gestuurd.
- Pagina **Applicatie** opnieuw ontworpen, met duidelijke licentiemeldingen: elk probleem (onbekende sleutel, alle drones in gebruik, verlopen, geen internet) zegt wat er is gebeurd en geeft de knop die het oplost. **Sleutel wijzigen** begint bij de volledige huidige sleutel (alleen beheerders).
- Nieuwe **inlogpagina**: Tab springt van gebruikersnaam direct naar wachtwoord, **Alt+F8** toont of verbergt het wachtwoord, en een nieuwe installatie vraagt om het beheerdersaccount aan te maken.
- **Vluchtkaart**: elk voertuig heeft een pictogram voor zijn frame (quad, hexa, octo, heli, vliegtuig, VTOL, rover, boot, sub en meer), en een voertuig dat de verbinding verliest wordt grijs op zijn laatste positie getoond en gemarkeerd als **Geen link**.

**Verbeterd**

- De **camera start vanzelf** na een herstart of update. **Stop** blijft onthouden tot u op **Start** drukt, en wijzigingen in de camera-instellingen worden toegepast zonder handmatige herstart.
- Eén trage grondstation kan de video voor de andere of de live voorvertoning niet langer ophouden.
- **USB-camera's**: modi die de camera alleen als MJPEG aanbiedt werken nu, en 5, 10 en 15 fps kunnen worden gekozen.
- **Vluchtcontrollers op USB-naar-seriële kabels** (FTDI, CP210x, CH340, PL2303) werken betrouwbaarder: het installatieprogramma houdt de modemmanager en braille-stuurprogramma's ervan af en zet een lagere FTDI-latentie. Op x86-computers probeert **Serial Auto** eerst USB-naar-seriële kabels, en lege seriële poorten worden niet meer aangeboden.
- UAVcast-Pro draait nu **volledig in Rust** op de drone (geen Node.js, Redis of Python), en de download is ongeveer 25 MB kleiner.
- Nieuwe look van het installatieprogramma in de terminal: een stappenlijst met voortgang, een samenvatting met het webadres aan het eind en een duidelijke foutmelding als er iets misgaat.
- Teruggaan naar een oudere versie, vanaf de pagina Applicatie of met het installatieprogramma, werkt weer.
- **Kopiëren**-knoppen werken wanneer UAVcast-Pro via gewoon `http://` wordt geopend. Als de browser het kopiëren nog blokkeert, is de tekst voor u geselecteerd.
- De instelling **Taal** staat niet langer leeg op een nieuwe installatie wanneer de browsertaal niet een van de tien ondersteunde talen is.
- Het diagnosebestand in logdownloads bevat meer systeem-, USB-, videoapparaat- en SSH-gegevens voor support.
- Opnieuw ontworpen pagina's tonen een **Nieuw**-label in de zijbalk totdat u ze opent.
- De begeleide rondleiding is verwijderd.

## v6.5.3 (4 dec 2026)

**Nieuw**

- **RTSP-stream**-schakelaar op de pagina Camera, met een optionele gebruikersnaam en wachtwoord. Andere apparaten kunnen de video alleen via RTSP (poort 8554) ophalen zolang de schakelaar aan staat, en met een ingestelde gebruikersnaam moeten ze inloggen. De live voorvertoning in de browser verandert niet. **RTSP staat uit na het bijwerken**: als een opname-pc, videospeler of grondstation de video via RTSP ophaalt, zet dan **RTSP-stream** aan.
- **Failsafe-alarm in Fleet Manager**: wanneer de vluchtcontroller een failsafe activeert, meldt de drone dit en toont Fleet Manager **Failsafe active** met de reden, bijvoorbeeld *Radio Failsafe*. Het alarm verdwijnt wanneer de vluchtcontroller de failsafe opheft.
- **Luchtsnelheid voor vliegtuigen en VTOL's**: de cockpitweergave en de vluchtterugblikspeler tonen eerst de luchtsnelheid, met de grondsnelheid eronder. Zonder 3D GPS-fix wordt de grondsnelheid als onbetrouwbaar gemarkeerd.

**Verbeterd**

- **Read Only**-grondstations kunnen niets meer op het voertuig wijzigen: parameterschrijfacties, missie-uploads, commando's en RC-override vanaf die stations worden geblokkeerd. Voorheen blokkeerde Read Only geen parameterschrijfacties.
- Het installatieprogramma werkt nu op **elk arm64-bord** (Jetson, Orange Pi, Banana Pi en andere), niet alleen op een Raspberry Pi. Raspberry Pi-camerapakketten en de instelling van de seriële poort worden alleen op een Pi toegepast.
- Een aangepaste **Serverpoort** op de pagina Applicatie blijft behouden wanneer u bijwerkt (eerdere versies zetten hem terug op 80). Alleen hele poortnummers van 80 tot 65535 worden geaccepteerd.
- **Verwijderen** werkt weer. Het vraagt om bevestiging en bewaart uw vluchtopnames, tenzij u `--delete-recordings` toevoegt.
- **RTK**: grote correctieberichten (zoals MSM7 met veel satellieten) worden nu aan de GPS doorgegeven in plaats van weggegooid.
- Wanneer uw sessie is verlopen, meldt UAVcast-Pro nu dat **u bent afgemeld**, opent het de inlogpagina en brengt het u daarna terug naar de pagina waar u was. Voorheen verschenen er ongerelateerde fouten zoals *Onvoldoende rechten*.
- Een handmatig ingestelde videopoort voor camera 2 blijft behouden wanneer Fleet Manager de grondstationbestemmingen bijwerkt.
- Links naar de documentatie hersteld.

## v6.5.2 (21 nov 2026)

- Opgelost: het inschakelen van de camera kon **"Onvoldoende rechten"** tonen.
- Opgelost: de camera stopte wanneer de **live voorvertoning** werd uitgeschakeld terwijl opnemen aan stond. Video naar het grondstation blijft nu doorlopen, en voorvertoning en opname komen vanzelf terug wanneer de videoserver weer beschikbaar is.
- Opgelost: de cameraservice kon na een automatische videoherstart blijven hangen totdat de service opnieuw werd gestart.

## v6.5.1 (16 nov 2026)

**Nieuw**

- **Cameraopname**: neem camera 1 en camera 2 met één klik op vanaf de vliegkaart, of automatisch terwijl de drone is gearmd. Opnemen gebruikt de stream die al is gecodeerd, dus het kost geen extra CPU en onderbreekt de live video naar het grondstation nooit.
- **Opslagbeheer**: neem op naar het interne geheugen, een USB-schijf of een SSD, houd een reserve vrije ruimte aan, en verwijder de oudste opnames automatisch voordat de schijf vol raakt (of stop het opnemen in plaats daarvan).
- **Camera → Opnames**-pagina: elke vlucht met zijn video en telemetrie, miniaturen, een live-badge tijdens het opnemen, MP4-downloads en verwijderen (alleen de video, of video en telemetrie).
- **Speler voor vluchtterugblik**: de video van een vlucht samen met het kaartspoor, het cockpitbeeld en de vluchtdata op één tijdlijn, met markeringen voor arm/disarm en vluchtmodi, snelheden van 0,5× tot 4× en lay-outs met twee camera's.
- Instelling **Telemetrie opnemen**: tijdens armen (standaard), altijd tijdens verbinding, of uit.
- Knop **ARM / DISARM** op de vliegkaart, altijd met een bevestiging. De eigen veiligheidscontroles van de vluchtcontroller bepalen nog steeds mee.
- Lijst **Berichten** op de vliegkaart: elk bericht van de vluchtcontroller, met de huidige pre-arm-problemen apart getoond. Berichten die in reeksen binnenkomen, gaan niet meer verloren.
- **Automatische APN**: laat de APN leeg en UAVcast-Pro vindt de juiste voor uw SIM en onthoudt die.

**Verbeterd**

- **Missie wissen** verwijdert de missie nu van de vluchtcontroller en wacht op de bevestiging; voorheen werd de missie alleen van de kaart verborgen.
- **AGL**-hoogte toont nu de hoogte boven het startpunt (voorheen de hoogte boven zeeniveau).
- **Cockpitbeeld** opnieuw ontworpen, zodat geen tekst overlapt bij elke paneelgrootte; het zijpaneel heeft een zichtbaar handvat om het te vergroten of verkleinen.
- **Camera-venster** opnieuw ontworpen: behoudt de eigen vorm van de camera (geen zwarte balken), met bedieningselementen die verschijnen wanneer u eroverheen beweegt.
- **Lagere videolatentie op Raspberry Pi 5**: ongeveer de helft van de CPU, geen framebuffering en de volledige framesnelheid op CSI-camera's.
- De live voorvertoning herstelt zichzelf als de videoserver opnieuw start.
- **Alleen-lezen gebruikers** kunnen alles bekijken, maar kunnen de drone of opnames niet meer besturen.
- Automatisch verbinden van het modem hersteld op Ubuntu en andere netplan-systemen; een aangesloten modem verbindt nu standaard automatisch.
- Robuustere modemverbindingen, ook voor modems die verbonden waren zonder internetadres.
- De modempagina toont zijn informatie zodra hij opent.
- De geïnstalleerde versie wordt getoond in de zijbalk.

## v6.5.0 (9 nov 2026)

- Nieuwe **cameraaudio**: geluid van een USB-microfoon of van de ingebouwde microfoon van een USB-camera, gecodeerd als Opus. De microfoon van de camera wordt automatisch gekozen wanneer die er een heeft.
- Audio wordt meegestuurd in de **live voorvertoning** (zet de speler aan om te horen) en kan naar elk grondstation worden gestuurd als aparte RTP/Opus-stream op **Videopoort + 2** voor GStreamer- of VLC-ontvangers.
- Nieuwe **audio-indicator** op de Camerapagina: live niveaumeter, het actieve apparaat en een duidelijke reden als audio niet kon starten. Een storende microfoon onderbreekt nooit de video.
- Het selecteren van een camera die de ingestelde resolutie niet kan leveren, stopt de video niet meer: de stream valt terug op het grootste ondersteunde formaat en het logboek vermeldt welke resolutie u moet kiezen.
- Een fatale videofout start de pipeline nu automatisch opnieuw.
- **Snellere NTRIP/RTK-herstel**: na een korte internetonderbreking hervatten de correcties binnen seconden in plaats van tot ongeveer 18 minuten. Een stille casterverbinding wordt binnen 15 s gedetecteerd en opnieuw verbonden.
- **Telemetrieschakelaar beheert nu de toegang volledig**: de telemetrierouter accepteert geen TCP-verbindingen meer op poort 5760, dus een grondstation met uitgeschakelde telemetrie krijgt geen data. Als u via TCP 5760 was verbonden, voeg dan uw pc toe als grondstation en verbind via UDP.
- Het uitschakelen van **Eindpunt Inschakelen** bij een grondstation stopt nu ook de video en audio, niet alleen de telemetrie.
- De Light- en Dark-kaartlagen van de vliegkaart tonen niet langer "API key required".
- Hoogtelabels hernoemd naar luchtvaartbegrippen: **REL → AGL** en **MSL → AMSL**.
- Servicehandelingen (de live voorvertoning wisselen, camera starten/stoppen) die mislukten in ontwikkelinstallaties, zijn hersteld.

## v6.4.3 (2 okt 2026)

- **Verbinding met de vluchtcontroller opnieuw opgebouwd voor betrouwbaarheid**: de verbinding herstelt zichzelf na een herstart van de vluchtcontroller, een USB-storing of een late opstart.
- Nieuwe **automatische poort- en baudrate** (de standaard, ook na een upgrade): UAVcast-Pro vindt de vluchtcontroller, onthoudt wat werkte en volgt hem als de apparaatnaam verandert.
- Nieuwe knop **Auto-detect** en live **Verbindingscontrole** op de Vluchtcontrollerpagina. Die toont stap voor stap of het apparaat is gevonden, of er data binnenkomt en of de telemetrie elk grondstation bereikt, met een duidelijke oplossing voor het eerste gevonden probleem.
- Telemetrie en video **starten bij het inschakelen zonder op internet te wachten** en beginnen te streamen zodra de verbinding er is, hoe lang het modem ook doet.
- Opnieuw ontworpen **statuskaart op het Dashboard** met een totaaloverzicht van de gezondheid, het GPS-fixtype, de batterij, het mobiele signaal, het verkeer naar de grondstations en een waarschuwing voor de voeding (onderspanning).
- **Logboekdownloads** bevatten nu een `diagnostics.txt`-snapshot (instellingen, seriële poorten, stroom- en USB-gebeurtenissen).
- Selectie van het controllertype verwijderd (alleen ArduPilot); verbindingsinstellingen worden meteen toegepast zonder herstart.

## v6.4.2 (26 jul 2026)

- Betrouwbaardere installaties op zuinige apparaten (Pi Zero 2 W), met een realistische tijdschatting.
- Volledige, blijvende logregistratie voor alle services, gebundeld in het downloadbare logarchief, en duidelijker logging van de verbinding met de vluchtcontroller.
- Opgelost: een ontbrekend of ongeldig bestemmings-IP-adres kon de verbinding met de vluchtcontroller verstoren. Zulke adressen worden nu in de UI geweigerd en door de telemetrierouter overgeslagen.

## v6.4.1 (9 jul 2026)

- Nieuw: **dubbele camerastreaming**: stream twee camera's tegelijk, elk met een eigen resolutie, FPS en bitrate.
- Nieuwe **CPU-belastingindicator** op de Camerapagina, die waarschuwt wanneer software-H.264-codering de limiet nadert.
- De **vliegkaart** toont een videovenster per actieve stream, die u als tabbladen onderaan de kaart kunt verbergen.
- Het installatieprogramma lost de hernoemde cameropakketten (`rpicam-apps` → `rpicam-apps-core`) en GStreamer-plugins op, waardoor installaties op nieuwere Raspberry Pi OS- en Debian-versies weer werken.
- CSI-streaming valt terug op een GStreamer x264-pipeline wanneer rpicam-apps geen H.264-ondersteuning heeft (Raspberry Pi OS Lite / Debian trixie op Pi 5).
- Meerdere camera's en dubbele stream starten betrouwbaar op elk ondersteund besturingssysteem, met automatisch herstel wanneer de stream vastloopt.
- Niet-ondersteunde resoluties verhinderen het starten van de camera niet meer (ook niet bij **Resolutie van camera 1 overnemen**): de opname valt terug en de uitvoer wordt geschaald.

## v6.4.0 (20 mei 2026)

- Nieuwe pagina **Datastromen**: aangepaste telemetriedashboards met grafieken, meters, sparklines en numerieke tegels, gekoppeld aan elke MAVLink-waarde of elk `NAMED_VALUE_FLOAT`-signaal. Meerdere boards, een lay-out die u kunt slepen en van formaat wijzigen, en geschiedenis die bewaard blijft na het herladen van de pagina.
- Nieuwe **Telemetrie-injectors** (Vluchtcontroller → Injectors): voer externe sensordata via HTTP, UDP of serieel in de MAVLink-stream in als `NAMED_VALUE_FLOAT` / `NAMED_VALUE_INT`. Listeners starten bij het opstarten, ook zonder dat de webinterface open staat.
- Nieuw tabblad **NTRIP / RTK**: maak verbinding met een NTRIP-caster, blader door de mountpoints en stream RTCM-correcties naar de vluchtcontroller, inclusief TLS-casters.
- Dank aan Bobby Russell voor het functieverzoek en de feedback van zijn vluchten met hoogteballonnen, die Datastromen en injectors hebben geïnspireerd.

## v6.3.2 (13 apr 2026)

- Afhankelijkheidsupdates voor beveiliging en prestaties (Vite, Axios, backend- en frontendbibliotheken, Rust-crates).

## v6.3.1 (20 mrt 2026)

- Opgelost: het installatieprogramma op Raspberry Pi Compute Module.
- Meer baudrate-opties voor seriële telemetrie.
- Betere foutafhandeling en feedback.
- Afhankelijkheidsupdates.

## v6.3.0 (19 feb 2026)

- Nieuw **Fleet Management**: koppel UAVcast-Pro-apparaten aan Fleet Manager om de hele vloot vanaf één plek te monitoren en te beheren.
- Consistente uitstraling van UAVcast-Pro, Fleet Manager en de store.
- Live voorvertoning voor aangepaste pipelines met RTSP-streams op de Camerapagina.

## v6.2.3 (12 jan 2026)

- Meerdere CSI-camera's verschijnen elk als apart apparaat (bijvoorbeeld "Raspberry Pi Camera 0 - imx219" en "Raspberry Pi Camera 1 - imx708").
- CSI-cameraresoluties en maximale FPS worden gedetecteerd op basis van de aangesloten sensor.

## v6.2.2 (5 jan 2026)

- Categorieën in de zijbalk.
- Opgelost: herstellen van de applicatie uit een databaseback-up.
- Verbeterde iconen op de vliegkaart.
- Link naar het wijzigingslogboek in de updatekaart.
- Opgelost: opnames die in de verkeerde map werden opgeslagen.
- Het installatieprogramma voegt `rpicam-apps` toe op Ubuntu en Debian op Raspberry Pi voor CSI-camera's, en verhoogt het CMA-geheugen (128 MB → 512 MB) in `config.txt` voor opstellingen met meerdere camera's.
- Opgelost: handmatig wisselen van camera na het uitschakelen van RC-kanaalwisseling.
- Opgelost: MAVLink-data laadde niet op de tabbladen Radio en Inspecteur zonder een paginaverversing.

## v6.2.1 (29 dec 2025)

- Chinees (traditioneel) als taal.
- Verbeterde licentievalidatie; sommige gebruikers konden oude apparaten niet afmelden.

## v6.2.0 (20 dec 2025)

- **arm64- en amd64-ondersteuning**: UAVcast-Pro is niet langer beperkt tot Raspberry Pi en draait op NVIDIA Jetson, x86/x64-computers en andere arm64- en amd64-apparaten.

## v6.1.0 (7 dec 2025)

- **Ondersteuning voor twee camera's** met direct wisselen vanuit de UI of via een RC-kanaal (kanalen 1–18).

## v6.0.5

- Opgelost: de telemetriepoort werd niet opgeslagen wanneer die afweek van 14550.
- Opgelost: conflicten in endpointnamen bij meerdere bestemmingen op hetzelfde IP-adres met verschillende poorten.

## v6.0.4

- Ondersteuning voor alle ArduPilot-voertuigtypen, inclusief VTOL.
- Stabielere afhandeling van de MAVLink-verbinding.

## v6.0.3

- Nieuwe pagina **Vluchtanalyse** met MAVLink-data in grafieken.
- MAVLink-opname naar een bestand voor analyse.
- Strengere rechten voor alleen-lezen gebruikers.

## v6.0.2

- MAVLink-systeem-ID en MAVLink-versie worden gedetecteerd via de vluchtcontroller.

## v6.0.1

- Betrouwbaarder installatieprogramma op apparaten met weinig middelen, zoals Raspberry Pi Zero 2 W.
- Verbeterde UART-instelling op Pi Zero 2 W.

## v6.0.0

- Grote release: de backend is herschreven in Rust voor betere prestaties en minder resourcegebruik, en het pakket is ongeveer 70% kleiner.
- Nieuwe pagina's **Vliegkaart**, **Missieplanner**, **MAVLink Inspecteur** en **Radio**.
- Nieuwe instelling **netwerkprioriteit** om te kiezen tussen wifi en modem.
- Nieuw **User Management** met rollen.
- Nieuwe camera-afhandeling en live voorvertoning op basis van MediaMTX.
- v6 gebruikt een nieuwe database: instellingen uit v4 en v5 kunnen niet worden geïmporteerd.

Source: https://docs.uavmatrix.com/nl/reference/changelog/
