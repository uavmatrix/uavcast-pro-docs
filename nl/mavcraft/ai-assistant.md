# AI-assistent

> Hoe de optionele AI-assistent van MavCraft GCS werkt: antwoorden op praktische vragen met links naar de juiste pagina, problemen met scherpzetten en crashes diagnosticeren aan de hand van vluchtlogs, parameters, vluchtmodi en missieconcepten, uw eigen API-sleutel, en waarom hij nooit iets naar de vluchtcontroller stuurt.

De AI-assistent beantwoordt in gewone taal vragen over MavCraft GCS en uw voertuig. Vraag bijvoorbeeld "hoe maak ik dat een joystickknop de vluchtmodus wijzigt?", "zet serial0 baud op 57600", "waarom wil hij niet scherpzetten?", "waarom is hij bij de laatste vlucht neergestort?" of "maak een survey van het veld op de kaart op 60 m". Hij zoekt het antwoord op, controleert de staat van het voertuig en leest de vluchtlogs. Daarna verwijst hij u met een knop naar de juiste pagina, stelt hij de wijziging voor of maakt hij een concept van de missie.

De assistent staat **standaard uit**. U zet hem aan, kiest de AI-aanbieder en voert uw eigen API-sleutel in. Zolang hij uit staat, wordt er niets naar een aanbieder gestuurd.

> **Hij stuurt nooit commando's naar de vluchtcontroller**
>
> De assistent kan alleen lezen en voorstellen doen. Een voorgestelde parameterwijziging komt als niet-opgeslagen bewerking op de Params-pagina te staan. Die gaat pas naar het voertuig als u daar zelf op **Schrijven** drukt, net als een wijziging die u zelf hebt ingetypt. Een concept van een missie komt als niet-opgeslagen bewerkingen in de Plan-weergave te staan. Ook die gaat pas naar het voertuig als u daar op **Schrijven** drukt. De assistent kan niet scherpzetten, vluchtmodi wijzigen, parameters schrijven, missies uploaden of andere commando's sturen.

![Het zijpaneel van de assistent met een voorstel voor een nieuwe SERIAL0_BAUD-waarde op de Vliegen-weergave](https://docs.uavmatrix.com/nl/assets/images/ai-assistant-drawer-ff3f7c36daa9ba36780b28b68bcec4ac.webp)

## De assistent aanzetten

1. Open het zijpaneel **Assistent**: het tabblad met het sprankelpictogram aan de onderkant van de rechterrand van de Vliegen-weergave. Tot er een sleutel is opgeslagen, opent het op het tabblad **Instellingen**. (**App** › **AI-assistent** heeft ook een knop die u er naartoe brengt.)

2. Kies een **Aanbieder**:

   - **Anthropic** voor Claude-modellen. Maak een sleutel aan op [console.anthropic.com](https://console.anthropic.com/).
   - **OpenAI** voor GPT-modellen. Maak een sleutel aan op [platform.openai.com](https://platform.openai.com/api-keys).
   - **Eigen server** voor elke OpenAI-compatibele server, zoals Ollama, LM Studio of vLLM, op uw computer of in uw netwerk.

3. Controleer het **Model**. MavCraft vult per aanbieder een standaardmodel in. **Verbinding testen** laadt de modellen waarvoor uw sleutel geldig is, zodat u een ander model uit de lijst kunt kiezen.

4. Plak uw **API-sleutel** en druk op **Sleutel opslaan**. Als u een sleutel opslaat, gaat **Assistent** aan. Een lokale server heeft vaak geen sleutel nodig: zet **Assistent** dan zelf op **Aan**.

5. Voor **Eigen server** vult u de **Server-URL** in, bijvoorbeeld `http://localhost:11434/v1` voor Ollama.

6. Druk op **Verbinding testen** om te controleren of de sleutel en de URL werken.

Zodra de sleutel is opgeslagen, springt het zijpaneel naar het tabblad **Chat** en kunt u beginnen met vragen. Wissel op elk moment tussen **Chat** en **Instellingen** bovenaan het zijpaneel. Druk op **Ctrl+K** (**Cmd+K** op macOS) en typ "assistent" of "API-sleutel" om het vanaf elk scherm te openen.

![Het tabblad Instellingen van het zijpaneel Assistent, met de veiligheidsnotitie bovenaan](https://docs.uavmatrix.com/nl/assets/images/ai-assistant-settings-2266a1433a4cf04d5695abb0d529c971.webp)

### Uw API-sleutel

De sleutel is van u, en de aanbieder rekent u voor wat u vraagt. MavCraft bewaart de sleutel in de sleutelhouder van uw systeem: Windows Credential Manager, de macOS-sleutelhanger of de Linux Secret Service. Als er geen sleutelhouder beschikbaar is, blijft de sleutel alleen bewaard tot u MavCraft afsluit, en de instellingen zeggen dat. Druk op **Sleutel verwijderen** (de **×** ernaast) om hem te wissen.

De sleutel wordt alleen naar de aanbieder gestuurd die u hebt gekozen, en alleen wanneer u een vraag stelt.

## Een vraag stellen

Typ in het vak onderaan het zijpaneel en druk op **Enter**. Met **Shift+Enter** voegt u een nieuwe regel toe. De voorbeelden onder een lege chat zijn een goed begin.

Terwijl hij werkt, zoekt de assistent in MavCraft: elke pagina, elk zijpaneel, elke gadget en elk hulpmiddel van de Plan-weergave, en hoe elk wordt gebruikt. Hij zoekt ook de vluchtmodi van uw eigen voertuig, parameternamen en hun documentatie, seriële poorten, recente berichten van het voertuig en waar elke instelling staat. Onder elk antwoord laat **Gekeken naar** zien wat hij heeft gecontroleerd. Druk op **Stoppen** om te annuleren, en op **Nieuw gesprek** om opnieuw te beginnen.

De assistent antwoordt in de taal waarin u schrijft. Hij kent de parameternamen van ArduPilot en PX4, ook de namen die ArduPilot 4.7 heeft gewijzigd, en de parameters die MavCraft kent op ACFLY-vluchtcontrollers.

### Hoe doe ik...?

Vraag waar iets staat of hoe u iets doet, dan geeft het antwoord het pad en de stappen. Een voorbeeld is **Setup › Radio › Joystick** met de uitleg hoe u een knop de actie **Modus** geeft. Een knop onder het antwoord, zoals **Open Setup › Radio › Joystick**, brengt u er direct naartoe.

### Vluchtmodi

Modi verschillen per autopilot. ArduPilot heeft **Zweven** en, op vliegtuigen, **Cruise**. PX4 en ACFLY hebben **Positie**. De assistent leest de eigen lijst met modi van uw voertuig. Als u om een modus vraagt die uw voertuig niet heeft, zoals Cruise op een multicopter, zegt hij dat en noemt hij de dichtstbijzijnde van zijn eigen modi.

## Voorgestelde wijzigingen

Als het antwoord een wijziging is, toont de assistent die als kaart met **Voorgestelde wijziging · niet verzonden**:

- de parameter, de huidige waarde en de voorgestelde waarde, met wat elke waarde betekent
- de eenheid, en **Herstart vereist** wanneer het voertuig de nieuwe waarde pas na een herstart gebruikt
- waarom hij de wijziging voorstelt
- waarschuwingen als die ertoe doen: het voertuig is gescherpt, de waarde is een kalibratieresultaat, de poort is de USB-poort, of de wijziging zet MAVLink uit op de poort waarlangs u bent verbonden

MavCraft controleert elk voorstel voordat hij de kaart toont. De parameter moet op uw voertuig bestaan en mag niet alleen-lezen zijn. De waarde moet binnen het bereik liggen en een van de toegestane opties zijn. ArduPilot heeft bijvoorbeeld geen baudrate van 57000. De assistent stelt daarom 57600 voor (opgeslagen als `57`) en legt uit waarom.

### Controleren en schrijven

Druk op de kaart op **Bekijken in Params**. MavCraft opent dan de Params-pagina, gefilterd op de parameter, met de voorgestelde waarde als niet-opgeslagen bewerking. Die is gemarkeerd met **van assistent**.

![De Params-pagina met de voorgestelde waarde als niet-opgeslagen bewerking, gemarkeerd met van assistent, en de knop Schrijven](https://docs.uavmatrix.com/nl/assets/images/ai-assistant-params-c478de8f8dfcbf8df8f326aaf24f4c80.webp)

Controleer de waarde en druk daarna op **Schrijven** om hem naar het voertuig te sturen. Druk op de **×** in de waarde om hem weg te gooien. Er wordt niets geschreven totdat u op **Schrijven** drukt. **Negeren** op de kaart negeert het voorstel.

### MavCraft-instellingen

Sommige verzoeken gaan over MavCraft zelf, niet over het voertuig: "zet de waarschuwingen bovenaan het venster", "toon de hoogte in voet", "satellietkaart" of "maak de tekst groter". De assistent kent de instellingen van MavCraft, hun huidige waarden en elke keuze onder de naam die de app toont. Hij past ze voor u aan op deze computer:

- Dagelijkse instellingen veranderen meteen. Dat zijn de positie en tekstgrootte van pop-ups, eenheden, thema, taal, interfacegrootte, kaart, video, planningsstandaarden en zo verder. De kaart toont **Gewijzigd**, met **Ongedaan maken** om het terug te zetten en **Tonen** om het zijpaneel bij die instelling te openen.
- Instellingen die bepalen of u een waarschuwing ziet of hoort, wachten op u. Dat zijn gesproken waarschuwingen, waarschuwingstonen, welke pop-ups verschijnen, en de waarschuwingsniveaus voor accu en verbinding. De kaart toont **Toepassen**, en er verandert niets totdat u daarop drukt. **Ongedaan maken** werkt ook daar.

Instellingen die de assistent niet kan wijzigen, zoals kaartsleutels of verbindingsadressen, krijgen een knop. Die opent het zijpaneel waar de instelling staat en wijst ernaar. Geen van deze instellingen bereikt het voertuig.

## Problemen diagnosticeren

Vraag de assistent wat er misging, bijvoorbeeld:

- "Waarom wil hij niet scherpzetten?"
- "Waarom is hij bij de laatste vlucht neergestort?"
- "Waarom is hij naar RTL gegaan?"
- "Is de trilling op mijn laatste vlucht te hoog?"
- "Hij maakt rondjes in Zweven, wat moet ik controleren?"

Hij antwoordt op basis van bewijs, niet op gissingen. Hij noemt de tijdstippen, waarden en berichten die hij heeft gevonden, legt uit wat ze betekenen en stelt de volgende stap voor, met een knop naar de juiste pagina. Als het bewijs niet genoeg is, zegt hij dat en vertelt hij wat u moet controleren.

### Wat hij bekijkt

- **Staat van het voertuig:** dezelfde scherpzet- en sensorcontroles als de Preflight-lijst en de bovenbalk, plus de laatste PreArm-berichten, voor elk verbonden voertuig.
- **Vluchtlogs:** de `.bin`- en `.ulg`-logs op de pagina **Logboeken**, en het log dat open staat in **Logboek analyseren**. Hij leest eerst een samenvatting van de vlucht: modi, fouten, failsafes, gebeurtenissen, trillingen, accu, GPS, EKF, motoruitgangen en hoe de vlucht eindigde. Daarna kijkt hij nauwer naar het moment dat ertoe doet, bijvoorbeeld de seconden voor een crash. Een `.tlog`-telemetrielog bevat alleen wat over de verbinding is verstuurd, dus het kan minder zeggen.
- **Het app-log:** het recente log van MavCraft zelf, voor problemen met de verbinding, de video en de koppeling.
- **Gewijzigde parameters:** de parameters die afwijken van hun standaardwaarden. Kalibratiewaarden blijven apart.
- **Een probleemoplossingsgids** voor veelvoorkomende problemen: scherpzetten, kompas, GPS, EKF, trillingen, crashes, failsafes, accu, voeding, motoren, afstellen, radio, verbinding, video en missies. Erbij staan de parameters en pagina's die ze oplossen.

Om de assistent het log te laten lezen van een vlucht die nog op het voertuig staat, downloadt u die vlucht eerst. Open **Logboeken**, dan **Op het voertuig**, en download de vlucht. De assistent leest logs alleen op deze computer.

Positiegegevens uit logs (breedte- en lengtegraad) worden nooit naar de aanbieder gestuurd. Hij krijgt gebeurtenissen, fouten en waarden zoals hoogte, snelheid, oriëntatie, trillingen en accu.

## Een missie opstellen

Vraag om routepunten of een survey, bijvoorbeeld:

- "Maak een survey van het veld op de kaart op 60 m"
- "Voeg 6 routepunten toe in een cirkel van 40 m rond de start"
- "Vlieg een corridor langs deze weg, 50 m breed"

De assistent kan de kaart niet zien. Hij plaatst de missie waar het midden van de Plan-kaart staat, of rond de start, of op de coördinaten die u opgeeft. Surveys bouwt hij met hetzelfde survey-hulpmiddel als de Plan-weergave. De kaart met **Opgestelde missie · niet verzonden** toont het aantal rijen, de afstand, de vliegtijd, de hoogte en het aantal foto's. Ook waarschuwt hij voor luchtruim dat de route binnengaat, of voor luchthavens in de buurt. Dat gebeurt met dezelfde controle als op de werkbalk van Plan.

Druk op **In Plan zetten**. De rijen verschijnen in de Plan-weergave als niet-opgeslagen bewerkingen. Een survey blijft bewerkbaar: sleep de hoeken naar het echte veld en druk op **Bijwerken** in het surveypaneel. Controleer de missie en druk daarna op **Schrijven** om hem naar het voertuig te sturen.

## Wat hij mag lezen

Onder **Wat hij mag lezen** op het tabblad **Instellingen** van de assistent kiest u wat MavCraft met de aanbieder mag delen:

| Onderdeel | Standaard | Wat wordt gedeeld |
| --- | --- | --- |
| Voertuigtype, firmware en parameters | Aan | Parameternamen, waarden en hun documentatie, seriële poorten |
| Instellingen van MavCraft GCS | Aan | Kaart, video, eenheden, pop-ups, waarschuwingen en andere app-instellingen met hun huidige waarden, en het zijpaneel waarin elke instelling staat. Uit betekent ook dat hij ze niet kan wijzigen |
| Berichten van het voertuig, PreArm-redenen en staat | Aan | Recente statusteksten en de scherpzet- en sensorcontroles, zodat hij een PreArm-fout kan uitleggen |
| Vluchtlogs en het app-log | Aan | Gebeurtenissen, fouten en waarden uit vluchtlogs op deze computer (nooit posities), en het recente app-log van MavCraft |
| De missie die wordt bewerkt en het kaartgebied | Aan | Routepunten, start en het midden van de kaart, zodat hij missies kan opstellen |
| Live telemetrie en positie | Uit | Modus, oriëntatie, snelheden, hoogte, positie, GPS, accu en kwaliteit van de verbinding |

De assistent ziet alleen wat is aangevinkt. Hij krijgt een kopie van de waarden wanneer u een vraag stelt, en geen live verbinding met het voertuig. Uw vragen en de gedeelde waarden gaan naar de aanbieder die u hebt gekozen, onder de privacyvoorwaarden van die aanbieder. Bij **Eigen server** verlaat niets uw netwerk.

## Hoe MavCraft voorkomt dat hij uw drone laat vliegen

De regel dat de assistent nooit iets naar de vluchtcontroller stuurt, zit ingebouwd in MavCraft. Het is niet aan het AI-model overgelaten:

- De assistent heeft twee soorten hulpmiddelen. De ene soort **leest** een kopie van de staat van MavCraft. De andere soort **stelt** een wijziging voor als kaart. Het enige dat hij zelf kan wijzigen, zijn de instellingen van MavCraft op deze computer, één voor één, elk met Ongedaan maken. Er is geen hulpmiddel dat een parameter schrijft, een missie uploadt of een commando stuurt.
- Het deel van MavCraft dat met de AI-aanbieder praat, heeft geen toegang tot de verbinding met het voertuig.
- Een voorgestelde parameter wordt pas een niet-opgeslagen bewerking op de Params-pagina als u op **Bekijken in Params** drukt. Schrijven vraagt nog steeds om uw druk op **Schrijven**, met dezelfde controles als elke andere parameterwijziging. Een concept van een missie werkt op dezelfde manier in de Plan-weergave.
- Geautomatiseerde tests controleren bij elke release dat geen enkele code van de assistent de onderdelen van MavCraft kan bereiken die naar een voertuig sturen.

Toch kunnen AI-antwoorden fout zijn. Lees elk voorstel voordat u het schrijft, zeker voor failsafes, seriële poorten en kalibratiewaarden. Test wijzigingen op de grond.

## Problemen oplossen

- **Geen sleutel opgeslagen:** plak uw sleutel op het tabblad **Instellingen** van de assistent en druk op **Sleutel opslaan**.
- **De sleutel is geweigerd:** controleer of u de hele sleutel hebt gekopieerd en of hij bij de aanbieder hoort die u hebt gekozen.
- **Model niet gevonden:** druk op **Verbinding testen** en kies een model uit de lijst.
- **Te veel verzoeken of geen tegoed meer:** wacht even, of controleer de factuurpagina van uw aanbieder.
- **Hij kan mijn log niet vinden:** download de vlucht van het voertuig op **Logboeken** › **Op het voertuig**, of open hem in **Logboek analyseren**, en vraag daarna opnieuw.
- **Eigen server reageert niet:** controleer de Server-URL, inclusief de `/v1` aan het eind. Controleer ook of de server draait en vanaf deze computer bereikbaar is.

Source: https://docs.uavmatrix.com/nl/mavcraft/ai-assistant/
