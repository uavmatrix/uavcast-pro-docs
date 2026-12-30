# AI-assistent

> Sådan virker den valgfri AI-assistent i MavCraft GCS: svar med links til den rigtige side, fejlfinding ud fra flyvelogs, parametre, flyvetilstande og missionsudkast, din egen API-nøgle, og hvorfor den aldrig sender noget til flycontrolleren.

AI-assistenten svarer på spørgsmål om MavCraft GCS og dit køretøj med almindelige ord. Spørg fx “Hvordan får jeg en joystickknap til at skifte flyvetilstand?”, “sæt serial0-baudraten til 57600”, “hvorfor vil den ikke armere?”, “hvorfor styrtede den ved sidste flyvning?” eller “opmål marken på kortet i 60 m”. Den slår svaret op, læser køretøjets tilstand og flyvelogs, viser dig den rigtige side med en knap, foreslår ændringen eller laver et udkast til missionen.

Assistenten er **slået fra** som standard. Du slår den til, vælger AI-udbyder og indtaster din egen API-nøgle. Intet bliver sendt til en udbyder, mens den er slukket.

> **Den sender aldrig kommandoer til flycontrolleren**
>
> Assistenten kan kun læse og foreslå. En foreslået parameterændring lander på Params-siden som en ikke-gemt ændring, og den når først køretøjet, når **du** trykker på **Skriv** dér, ligesom en ændring du selv har skrevet. Et missionsudkast lægges i Plan-visningen som ikke-gemte ændringer, og det når først køretøjet, når **du** trykker på **Skriv** dér. Assistenten kan ikke armere, skifte tilstande, skrive parametre, uploade missioner eller sende andre kommandoer.

![Assistent-panelet, der foreslår en ny SERIAL0_BAUD-værdi i Flyv-visningen](https://docs.uavmatrix.com/da/assets/images/ai-assistant-drawer-ff3f7c36daa9ba36780b28b68bcec4ac.webp)

## Slå den til

1. Åbn **Assistent**-panelet: fanen med stjernen nederst på højre kant af Flyv-visningen. Indtil en nøgle er gemt, åbner det på fanen **Indstillinger**. (**App** › **AI-assistent** har også en knap, der fører dig derhen.)

2. Vælg en **Udbyder**:

   - **Anthropic** til Claude-modeller. Opret en nøgle på [console.anthropic.com](https://console.anthropic.com/).
   - **OpenAI** til GPT-modeller. Opret en nøgle på [platform.openai.com](https://platform.openai.com/api-keys).
   - **Egen server** til enhver OpenAI-kompatibel server, fx Ollama, LM Studio eller vLLM, på din computer eller dit netværk.

3. Tjek **Model**. MavCraft udfylder en standard for hver udbyder. **Test forbindelsen** henter de modeller, din nøgle kan bruge, så du kan vælge en anden fra listen.

4. Indsæt din **API-nøgle**, og tryk på **Gem nøgle**. Når du gemmer en nøgle, slås **Assistent** til. En lokal server kræver ofte ingen nøgle: sæt selv **Assistent** til **Til**.

5. Ved **Egen server** indtaster du **Server-URL**, fx `http://localhost:11434/v1` til Ollama.

6. Tryk på **Test forbindelsen** for at tjekke, at nøglen og URL'en virker.

Når nøglen er gemt, skifter panelet til fanen **Chat**, og du kan begynde at spørge. Skift mellem **Chat** og **Indstillinger** øverst i panelet når som helst. Tryk på **Ctrl+K** (**Cmd+K** på macOS), og skriv “assistent” eller “API-nøgle” for at åbne det fra hvor som helst.

![Fanen Indstillinger i Assistent-panelet, med sikkerhedsnoten øverst](https://docs.uavmatrix.com/da/assets/images/ai-assistant-settings-2266a1433a4cf04d5695abb0d529c971.webp)

### Din API-nøgle

Nøglen er din, og udbyderen opkræver dig for det, du spørger om. MavCraft gemmer den i dit systems nøglering: Windows Credential Manager, macOS-nøglering eller Linux Secret Service. Findes der ingen nøglering, gemmes nøglen kun, indtil du lukker MavCraft, og indstillingerne siger det. Tryk på **Fjern nøgle** (**×** ved siden af) for at slette den.

Nøglen sendes kun til den udbyder, du valgte, og kun når du stiller et spørgsmål.

## Stil et spørgsmål

Skriv i feltet nederst i panelet, og tryk på **Enter**. **Shift+Enter** laver en ny linje. Eksemplerne under en tom samtale er et godt sted at starte.

Mens den arbejder, slår assistenten op i MavCraft: hver side, hvert panel, hver gadget og hvert Plan-værktøj og hvordan hver bruges, dit køretøjs egne flyvetilstande, parameternavne og deres dokumentation, serielle porte, nyere beskeder fra køretøjet og hvor hver indstilling findes. Under hvert svar viser **Kiggede på**, hvad den har tjekket. Tryk på **Stop** for at afbryde, og på **Ny samtale** for at starte forfra.

Assistenten svarer på det sprog, du skriver på. Den kender ArduPilot- og PX4-parameternavne, herunder dem ArduPilot 4.7 omdøbte, og de parametre MavCraft kender på ACFLY-flycontrollere.

### Hvordan gør jeg...?

Spørg, hvor noget er, eller hvordan du gør det, og svaret giver stien og trinene, fx **Opsætning › Radio › Joystick** med hvordan du giver en knap handlingen **Tilstand**. En knap under svaret, fx **Åbn Opsætning › Radio › Joystick**, fører dig derhen.

### Flyvetilstande

Tilstandene er forskellige mellem autopiloter: ArduPilot har **Loiter** og på fly **Cruise**, mens PX4 og ACFLY har **Position**. Assistenten læser dit køretøjs egen liste over tilstande. Hvis du spørger efter en tilstand, dit køretøj ikke har, fx Cruise på en multikopter, siger den det og nævner den nærmeste af sine egne tilstande.

## Foreslåede ændringer

Når svaret er en ændring, viser assistenten den som et kort med mærket **Foreslået ændring · ikke sendt**:

- parameteren, dens nuværende værdi og den foreslåede værdi, med hvad hver værdi betyder
- enheden, og **Genstart kræves**, når køretøjet først bruger den nye værdi efter en genstart
- hvorfor den foreslår ændringen
- advarsler, når de betyder noget: køretøjet er armeret, værdien er et kalibreringsresultat, porten er USB-porten, eller ændringen ville slukke for MAVLink på den port, du er forbundet via

MavCraft tjekker hvert forslag, før kortet vises. Parameteren skal findes på dit køretøj og må ikke være skrivebeskyttet, og værdien skal ligge inden for området og være en af de tilladte muligheder. ArduPilot har fx ingen baudrate på 57000, så assistenten foreslår 57600 (gemt som `57`) og forklarer hvorfor.

### Gennemgå og skriv

Tryk på **Gennemgå i Params** på kortet. MavCraft åbner Params-siden filtreret til parameteren, med den foreslåede værdi som en ikke-gemt ændring markeret **fra assistenten**.

![Params-siden med den foreslåede værdi lagt som en ikke-gemt ændring, markeret fra assistenten, og knappen Skriv](https://docs.uavmatrix.com/da/assets/images/ai-assistant-params-c478de8f8dfcbf8df8f326aaf24f4c80.webp)

Kontrollér værdien, og tryk derefter på **Skriv** for at sende den til køretøjet. Tryk på **×** i værdien for at fjerne den i stedet. Intet skrives, før du trykker på **Skriv**. **Afvis** på kortet ignorerer forslaget.

### MavCraft-indstillinger

Nogle forespørgsler handler om MavCraft selv, ikke om køretøjet: “flyt alarmer til toppen af vinduet”, “vis højden i fod”, “satellitkort”, “gør teksten større”. Assistenten kender MavCraft-indstillingerne, deres aktuelle værdier og alle valgmuligheder under det navn, appen viser, og ændrer dem for dig på denne computer:

- Almindelige indstillinger (placering af pop-ups og tekststørrelse, enheder, tema, sprog, grænsefladestørrelse, kort, video, planlægningsstandarder og så videre) ændres med det samme. Kortet viser **Ændret**, med **Fortryd** for at sætte den tilbage og **Vis** for at åbne panelet ved den indstilling.
- Indstillinger, der afgør, om du ser eller hører en advarsel (oplæste alarmer, advarselslyde, hvilke pop-ups der vises, og niveauer for batteri- og linkadvarsler), venter på dig. Kortet viser **Anvend**, og intet ændres, før du trykker på det. **Fortryd** virker også der.

Indstillinger, den ikke kan ændre, fx kortnøgler eller forbindelsesadresser, får en knap, der åbner panelet, hvor indstillingen findes, og peger på den. Ingen af disse indstillinger når køretøjet.

## Diagnosticer problemer

Spørg assistenten, hvad der gik galt, fx:

- “Hvorfor vil den ikke armere?”
- “Hvorfor styrtede den ved sidste flyvning?”
- “Hvorfor gik den i RTL?”
- “Er vibrationen for høj på min sidste flyvning?”
- “Den flyver i cirkler i Loiter. Hvad skal jeg tjekke?”

Den svarer ud fra beviser, ikke gæt. Den nævner tidspunkter, værdier og beskeder, den har fundet, forklarer hvad de betyder, og foreslår næste skridt med en knap til den rigtige side. Når beviserne ikke er nok, siger den det og fortæller, hvad du skal tjekke.

### Hvad den kigger på

- **Køretøjets tilstand:** de samme arming- og sensortjek som på Preflight-listen og i topbjælken, plus de seneste PreArm-beskeder, for hvert forbundne køretøj.
- **Flyvelogs:** `.bin`- og `.ulg`-logs på **Logs**-siden og loggen, der er åben i **Loggennemgang**. Den læser først et resumé af flyvningen (tilstande, fejl, failsafes, hændelser, vibration, batteri, GPS, EKF, motorudgange og hvordan flyvningen endte), og ser derefter nærmere på det, der betyder noget, fx de sekunder før et styrt. En `.tlog`-telemetrilog har kun det, der blev sendt over forbindelsen, så den kan sige mindre.
- **App-loggen:** MavCraft's egen seneste log, til problemer med forbindelse, video og tilslutning.
- **Ændrede parametre:** de parametre, der afviger fra deres standard, med kalibreringsværdier holdt for sig.
- **En fejlfindingsguide** til almindelige problemer (arming, kompas, GPS, EKF, vibration, styrt, failsafes, batteri, strøm, motorer, tuning, radio, forbindelse, video, missioner), med de parametre og sider, der retter dem.

For at lade den læse loggen fra en flyvning, der stadig er på køretøjet, skal du hente den først: Åbn **Logs**, vælg **På køretøjet**, og hent flyvningen. Assistenten læser kun logs på denne computer.

Positioner i loggen (breddegrad og længdegrad) sendes aldrig til udbyderen. Den får hændelser, fejl og målinger som højde, hastighed, attitude, vibration og batteri.

## Lav et missionsudkast

Bed om vejpunkter eller en opmåling, fx:

- “Opmål marken på kortet i 60 m”
- “Tilføj 6 vejpunkter i en 40 m cirkel omkring hjem”
- “Flyv en korridor langs denne vej, 50 m bred”

Assistenten kan ikke se kortet. Den placerer missionen, hvor Plan-kortet er centreret (eller omkring hjem, eller ved koordinater du angiver), og laver opmålinger med det samme opmålingsværktøj som i Plan-visningen. Kortet med **Udkast til mission · ikke sendt** viser antal rækker, afstand, flyvetid, højde og fotos, og advarer om luftrum, ruten krydser, eller lufthavne i nærheden, fra samme tjek som i Plan-værktøjslinjen.

Tryk på **Put i Plan**. Rækkerne vises i Plan-visningen som ikke-gemte ændringer. En opmåling kan stadig redigeres: træk dens hjørner over den rigtige mark, og tryk på **Opdater** i opmålingspanelet. Kontrollér missionen, og tryk derefter på **Skriv** for at sende den til køretøjet.

## Hvad den må læse

Under **Hvad den må læse** på fanen **Indstillinger** vælger du, hvad MavCraft må dele med udbyderen:

| Element | Standard | Hvad der deles |
| --- | --- | --- |
| Køretøjstype, firmware og parametre | Til | Parameternavne, værdier og deres dokumentation, serielle porte |
| MavCraft GCS-indstillinger | Til | Kort, video, enheder, pop-ups, alarmer og andre appindstillinger med deres aktuelle værdier, og hvilket panel hver af dem findes i. Fra stopper også, at den ændrer dem |
| Beskeder fra køretøjet, PreArm-årsager og tilstand | Til | Seneste statustekster og arming- og sensortjek, så den kan forklare en PreArm-fejl |
| Flyvelogs og app-loggen | Til | Hændelser, fejl og målinger fra flyvelogs på denne computer (aldrig positioner), og MavCraft's seneste app-log |
| Missionen der redigeres, og kortområdet | Til | Vejpunkter, hjem og kortets centrum, så den kan lave missionsudkast |
| Live-telemetri og position | Fra | Tilstand, attitude, hastigheder, højde, position, GPS, batteri og linkkvalitet |

Assistenten ser kun det, der er afkrydset. Den får en kopi af værdierne, når du spørger, ikke en live-forbindelse til køretøjet. Dine spørgsmål og de delte værdier går til den udbyder, du valgte, under udbyderens privatlivsvilkår. Med **Egen server** forlader intet dit netværk.

## Sådan forhindrer MavCraft, at den flyver din drone

Reglen om, at assistenten aldrig sender noget til flycontrolleren, er indbygget i MavCraft og ikke overladt til AI-modellen:

- Assistenten har to slags værktøjer: værktøjer der **læser** en kopi af MavCraft's tilstand, og værktøjer der **foreslår** en ændring som et kort. Det eneste den selv kan ændre, er MavCraft's egne indstillinger på denne computer, opført én for én, hver med Fortryd. Der findes intet værktøj, der skriver en parameter, uploader en mission eller sender en kommando.
- Den del af MavCraft, der taler med AI-udbyderen, har ingen adgang til forbindelsen til køretøjet.
- Et foreslået parameter bliver kun til en ikke-gemt ændring på Params-siden, når du trykker på **Gennemgå i Params**. At skrive den kræver stadig, at du trykker på **Skriv**, med de samme tjek som ved enhver anden parameterændring. Et missionsudkast fungerer på samme måde i Plan-visningen.
- Automatiske tests kontrollerer ved hver udgivelse, at ingen af assistentens kode kan nå de dele af MavCraft, der sender til et køretøj.

AI-svar kan dog være forkerte. Læs hvert forslag, før du skriver det, især ved failsafes, serielle porte og kalibreringsværdier, og test ændringer på jorden.

## Fejlfinding

- **Ingen nøgle gemt:** Indsæt din nøgle på assistentens fane **Indstillinger**, og tryk på **Gem nøgle**.
- **Nøglen blev afvist:** Tjek, at du har kopieret hele nøglen, og at den hører til den udbyder, du valgte.
- **Model ikke fundet:** Tryk på **Test forbindelsen**, og vælg en model fra listen.
- **For mange forespørgsler eller ingen kredit tilbage:** Vent et øjeblik, eller tjek faktureringssiden hos din udbyder.
- **Den kan ikke finde min log:** Hent flyvningen fra køretøjet under **Logs** › **På køretøjet**, eller åbn den i **Loggennemgang**, og spørg igen.
- **Egen server svarer ikke:** Tjek Server-URL'en, inklusive `/v1` til sidst, og at serveren kører og kan nås fra denne computer.

Source: https://docs.uavmatrix.com/da/mavcraft/ai-assistant/
