# Wijzigingslogboek

> Wat er in elke UAVcast-Pro v6-release is veranderd, van de Rust-herschrijving in v6.0.0 tot opnames, vluchtterugblik, audio, RTK via NTRIP en Fleet Manager.

Alle UAVcast-Pro v6-releases, nieuwste eerst. Werk bij via **Applicatie → Applicatie Bijwerken**, of voer het installatieprogramma opnieuw uit.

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
