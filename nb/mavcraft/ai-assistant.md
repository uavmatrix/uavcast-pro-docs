# KI-assistent

> Hvordan den valgfrie KI-assistenten i MavCraft GCS fungerer: svar på hvordan du gjør ting, med lenker til riktig side, diagnose av armeringsproblemer og krasj fra flylogger, parametere, flymodi og oppdragsutkast, din egen API-nøkkel, og hvorfor den aldri sender noe til flykontrolleren.

KI-assistenten svarer på spørsmål om MavCraft GCS og fartøyet ditt med enkle ord. Spør «hvordan får jeg en joystickknapp til å bytte flymodus?», «sett serial0-baud til 57600», «hvorfor vil den ikke armere?», «hvorfor krasjet den under forrige flyging?» eller «kartlegg feltet på kartet i 60 m». Da slår den opp svaret, leser fartøyets helsetilstand og flylogger, peker deg til riktig side med en knapp, foreslår endringen eller utarbeider oppdraget.

KI-assistenten er **av** som standard. Du slår den på, velger KI-leverandør og skriver inn din egen API-nøkkel. Ingenting sendes til en leverandør mens den er av.

> **Den sender aldri kommandoer til flykontrolleren**
>
> Assistenten kan bare lese og foreslå. En foreslått parameterendring legges i Params-siden som en ikke-lagret endring, og den når fartøyet først når **du** trykker **Skriv** der, på samme måte som en endring du skrev selv. Et utarbeidet oppdrag legges i Plan-visningen som ikke-lagrede endringer, og det når fartøyet først når **du** trykker **Skriv** der. Assistenten kan ikke armere, bytte modus, skrive parametere, laste opp oppdrag eller sende noen annen kommando.

![Panelet Assistent som foreslår en ny SERIAL0_BAUD-verdi i Fly-visningen](https://docs.uavmatrix.com/nb/assets/images/ai-assistant-drawer-ff3f7c36daa9ba36780b28b68bcec4ac.webp)

## Slå den på

1. Åpne panelet **Assistent**: stjernefanen nederst på høyre kant i Fly-visningen. Før en nøkkel er lagret, åpnes den på fanen **Innstillinger**. (**App** › **KI-assistent** har også en knapp som tar deg dit.)

2. Velg en **Leverandør**:

   - **Anthropic** for Claude-modeller. Lag en nøkkel på [console.anthropic.com](https://console.anthropic.com/).
   - **OpenAI** for GPT-modeller. Lag en nøkkel på [platform.openai.com](https://platform.openai.com/api-keys).
   - **Egen server** for en hvilken som helst OpenAI-kompatibel server, for eksempel Ollama, LM Studio eller vLLM, på datamaskinen din eller på nettverket ditt.

3. Sjekk **Modell**. MavCraft fyller inn en standard for hver leverandør. **Test tilkobling** laster inn modellene nøkkelen din kan bruke, slik at du kan velge en annen fra listen.

4. Lim inn **API-nøkkelen** din og trykk **Lagre nøkkel**. Når du lagrer en nøkkel, slås **Assistent** på. En lokal server trenger ofte ingen nøkkel: sett **Assistent** til **På** selv.

5. For **Egen server** skriver du inn **Server-URL**, for eksempel `http://localhost:11434/v1` for Ollama.

6. Trykk **Test tilkobling** for å sjekke at nøkkelen og URL-en fungerer.

Når nøkkelen er lagret, bytter panelet til fanen **Chat**, og du kan begynne å spørre. Bytt mellom **Chat** og **Innstillinger** øverst i panelet når som helst. Trykk **Ctrl+K** (**Cmd+K** på macOS) og skriv «assistent» eller «API-nøkkel» for å åpne det hvor som helst.

![Fanen Innstillinger i Assistent-panelet, med sikkerhetsmerknaden øverst](https://docs.uavmatrix.com/nb/assets/images/ai-assistant-settings-2266a1433a4cf04d5695abb0d529c971.webp)

### Din API-nøkkel

Nøkkelen er din, og leverandøren fakturerer deg for det du spør om. MavCraft lagrer den i systemets nøkkelring: Windows Credential Manager, macOS Keychain eller Linux Secret Service. Hvis ingen nøkkelring er tilgjengelig, beholdes nøkkelen bare til du lukker MavCraft, og innstillingene sier det. Trykk **Fjern nøkkel** (**×**-en ved siden av) for å slette den.

Nøkkelen sendes bare til leverandøren du valgte, og bare når du stiller et spørsmål.

## Still et spørsmål

Skriv i boksen nederst i panelet og trykk **Enter**. **Shift+Enter** legger til en ny linje. Eksemplene under en tom samtale er et godt utgangspunkt.

Mens den arbeider, slår assistenten opp i MavCraft: alle sider, paneler, gadgeter og Plan-verktøy og hvordan hver brukes, fartøyets egne flymodi, parameternavn og dokumentasjonen for dem, seriellporter, nylige meldinger fra fartøyet og hvor hver innstilling ligger. Under hvert svar lister **Så på** det den sjekket. Trykk **Stopp** for å avbryte, og **Ny samtale** for å begynne på nytt.

Assistenten svarer på språket du skriver på. Den kjenner parameternavnene til ArduPilot og PX4, også dem ArduPilot 4.7 har gitt nytt navn, og parameterne MavCraft kjenner på ACFLY-flykontrollere.

### Hvordan gjør jeg...?

Spør hvor noe ligger eller hvordan du gjør det, så gir svaret stien og trinnene, for eksempel **Oppsett › Radio › Joystick** med hvordan du gir en knapp handlingen **Modus**. En knapp under svaret, for eksempel **Åpne Oppsett › Radio › Joystick**, tar deg dit.

### Flymodi

Modusene er ulike mellom autopilotene: ArduPilot har **Sveve** og, på fly, **Cruise**, mens PX4 og ACFLY har **Posisjon**. Assistenten leser fartøyets egen liste over flymodi. Hvis du spør etter en modus fartøyet ikke har, for eksempel Cruise på en multikopter, sier den fra om det og nevner den nærmeste av sine egne flymodi.

## Foreslåtte endringer

Når svaret er en endring, viser assistenten den som et kort merket **Foreslått endring · ikke sendt**:

- parameteren, dens nåværende verdi og den foreslåtte, med hva hver verdi betyr
- enheten, og **Omstart kreves** når fartøyet bare tar i bruk den nye verdien etter en omstart
- hvorfor den foreslår endringen
- advarsler når de betyr noe: fartøyet er armert, verdien er et kalibreringsresultat, porten er USB-porten, eller endringen ville slått av MAVLink på porten du er koblet til gjennom

MavCraft sjekker hvert forslag før kortet vises. Parameteren må finnes på fartøyet ditt, den må ikke være skrivebeskyttet, og verdien må være innenfor området og være et av de tillatte valgene. For eksempel har ArduPilot ingen baudrate på 57000, så assistenten foreslår 57600 (lagret som `57`) og forklarer hvorfor.

### Gjennomgå og skriv

Trykk **Gjennomgå i Params** på kortet. MavCraft åpner Params-siden filtrert på parameteren, med den foreslåtte verdien som en ikke-lagret endring merket **fra assistenten**.

![Params-siden med den foreslåtte verdien satt inn som en ikke-lagret endring, merket fra assistenten, og knappen Skriv](https://docs.uavmatrix.com/nb/assets/images/ai-assistant-params-c478de8f8dfcbf8df8f326aaf24f4c80.webp)

Sjekk verdien, og trykk deretter **Skriv** for å sende den til fartøyet. Trykk **×** i verdien for å forkaste den i stedet. Ingenting skrives før du trykker **Skriv**. **Avvis** på kortet ignorerer forslaget.

### MavCraft-innstillinger

Noen forespørsler gjelder MavCraft selv, ikke fartøyet: «flytt varsler til toppen av vinduet», «vis høyde i fot», «satellittkart», «gjør teksten større». Assistenten kjenner MavCraft-innstillingene, deres nåværende verdier og hvert valg under navnet appen viser, og endrer dem for deg på denne datamaskinen:

- Vanlige innstillinger (plassering og tekststørrelse for oppsprettvinduer, enheter, tema, språk, størrelse på grensesnittet, kart, video, standardverdier for planlegging med mer) endres med én gang. Kortet viser **Endret**, med **Angre** for å sette den tilbake og **Vis** for å åpne panelet på den innstillingen.
- Innstillinger som avgjør om du ser eller hører en advarsel (talte varsler, advarselstoner, hvilke oppsprettvinduer som vises, og nivåene for advarsler om batteri og forbindelse) venter på deg: kortet viser **Bruk**, og ingenting endres før du trykker på den. **Angre** fungerer der også.

Innstillinger den ikke kan endre, for eksempel nøkler for kart eller tilkoblingsadresser, får en knapp som åpner panelet der innstillingen ligger, og peker på den. Ingen av disse innstillingene når fartøyet.

## Finn problemene

Spør assistenten hva som gikk galt, for eksempel:

- «Hvorfor vil den ikke armere?»
- «Hvorfor krasjet den under forrige flyging?»
- «Hvorfor gikk den inn i RTL?»
- «Er vibrasjonen for høy på forrige flyging?»
- «Den går i sirkler i Sveve, hva bør jeg sjekke?»

Den svarer ut fra fakta, ikke gjetninger. Den nevner tidspunktene, verdiene og meldingene den fant, forklarer hva de betyr, og foreslår neste steg med en knapp til riktig side. Når fakta ikke er nok, sier den fra om det og forteller deg hva du bør sjekke.

### Hva den ser på

- **Fartøyets helse:** de samme armerings- og sensorsjekkene som i Preflight-listen og i toppfeltet, pluss de siste PreArm-meldingene, for hvert tilkoblede fartøy.
- **Flylogger:** `.bin`- og `.ulg`-loggene på siden **Logger**, og loggen som er åpen i **Logggjennomgang**. Den leser først et sammendrag av flygingen (moduser, feil, failsafe, hendelser, vibrasjon, batteri, GPS, EKF, motorutganger, hvordan flygingen endte), og ser deretter nærmere på øyeblikket som betyr noe, for eksempel sekundene før et krasj. En `.tlog`-telemetrilogg har bare det som ble sendt over forbindelsen, så den kan si mindre.
- **Applogg:** MavCraft sin egen nylige logg, for problemer med forbindelse, video og tilkobling.
- **Endrede parametere:** parameterne som avviker fra standardverdiene, med kalibreringsverdier holdt for seg.
- **En feilsøkingsguide** for vanlige problemer (armering, kompass, GPS, EKF, vibrasjon, krasj, failsafe, batteri, strøm, motorer, finjustering, radio, forbindelse, video, oppdrag), med parameterne og sidene som løser dem.

For at den skal kunne lese loggen fra en flyging som fortsatt ligger på fartøyet, last den ned først: åpne **Logger**, deretter **På fartøyet**, og last ned flygingen. Assistenten leser bare logger på denne datamaskinen.

Posisjoner i loggene (breddegrad og lengdegrad) sendes aldri til leverandøren. Den får hendelser, feil og målinger, for eksempel høyde, fart, stilling, vibrasjon og batteri.

## Utarbeid et oppdrag

Spør om waypoints eller en kartlegging, for eksempel:

- «Kartlegg feltet på kartet i 60 m»
- «Legg til 6 waypoints i en sirkel på 40 m rundt hjem»
- «Fly en korridor langs denne veien, 50 m bred»

Assistenten kan ikke se kartet. Den plasserer oppdraget der Plan-kartet er sentrert (eller rundt hjem, eller på koordinatene du oppgir), og lager kartlegginger med samme kartleggingsverktøy som i Plan-visningen. Kortet merket **Utarbeidet oppdrag · ikke sendt** viser antall rader, avstand, flytid, høyde og bilder, og advarer om luftrom ruten går inn i eller flyplasser i nærheten, fra den samme sjekken som i verktøylinjen i Plan.

Trykk **Legg i Plan**. Radene vises i Plan-visningen som ikke-lagrede endringer. En kartlegging kan fortsatt redigeres: dra hjørnene sine til det ekte feltet, og trykk **Oppdater** i kartleggingspanelet. Sjekk oppdraget, og trykk deretter **Skriv** for å sende det til fartøyet.

## Hva den kan lese

Under **Hva den kan lese** på fanen **Innstillinger** for assistenten velger du hva MavCraft får dele med leverandøren:

| Element | Standard | Hva som deles |
| --- | --- | --- |
| Fartøytype, fastvare og parametere | På | Parameternavn, verdier og dokumentasjonen for dem, seriellporter |
| MavCraft GCS-innstillinger | På | Kart, video, enheter, oppsprettvinduer, varsler og andre appinnstillinger med nåværende verdier, og hvilket panel hver ligger i. Av stopper også at den endrer dem |
| Fartøymeldinger, PreArm-årsaker og helse | På | Nylige statustekster og armerings- og sensorsjekkene, slik at den kan forklare en PreArm-feil |
| Flylogger og applogg | På | Hendelser, feil og målinger fra flylogger på denne datamaskinen (aldri posisjoner), og MavCraft sin nylige applogg |
| Oppdraget som redigeres, og kartområdet | På | Waypoints, hjem og kartets senter, slik at den kan utarbeide oppdrag |
| Live telemetri og posisjon | Av | Modus, stilling, hastigheter, høyde, posisjon, GPS, batteri og kvalitet på forbindelsen |

Assistenten ser bare det som er merket av. Den får en kopi av verdiene når du spør, ikke en direkte forbindelse til fartøyet. Spørsmålene dine og de delte verdiene går til leverandøren du valgte, under leverandørens personvernvilkår. Med **Egen server** forlater ingenting nettverket ditt.

## Hvordan MavCraft hindrer at den flyr dronen din

Regelen om at assistenten aldri sender noe til flykontrolleren er bygget inn i MavCraft, og er ikke overlatt til KI-modellen:

- Assistenten har to slags verktøy: verktøy som **leser** en kopi av MavCraft sin tilstand, og verktøy som **foreslår** en endring som et kort. Det eneste den selv kan endre, er MavCraft sine egne innstillinger på denne datamaskinen, listet én for én, hver med Angre. Det finnes ikke noe verktøy som skriver en parameter, laster opp et oppdrag eller sender en kommando.
- Den delen av MavCraft som snakker med KI-leverandøren, har ingen tilgang til forbindelsen til fartøyet.
- Et foreslått parameter blir bare en ikke-lagret endring på Params-siden når du trykker **Gjennomgå i Params**. Å skrive den krever fortsatt at du trykker **Skriv**, med de samme sjekkene som for enhver annen parameterendring. Et utarbeidet oppdrag fungerer på samme måte i Plan-visningen.
- Automatiske tester sjekker hver utgivelse at ingen av assistentens kode kan nå delene av MavCraft som sender til et fartøy.

Likevel kan KI-svar være feil. Les hvert forslag før du skriver det, spesielt for failsafe, seriellporter og kalibreringsverdier, og test endringer på bakken.

## Feilsøking

- **Ingen nøkkel lagret:** lim inn nøkkelen din på fanen **Innstillinger** for assistenten, og trykk **Lagre nøkkel**.
- **Nøkkelen ble avvist:** kontroller at du kopierte hele nøkkelen, og at den tilhører leverandøren du valgte.
- **Fant ikke modellen:** trykk **Test tilkobling** og velg en modell fra listen.
- **For mange forespørsler eller tom for kreditt:** vent litt, eller sjekk faktureringssiden til leverandøren din.
- **Den finner ikke loggen min:** last ned flygingen fra fartøyet under **Logger** › **På fartøyet**, eller åpne den i **Logggjennomgang**, og spør igjen.
- **Egen server svarer ikke:** sjekk Server-URL-en, inkludert `/v1` på slutten, og at serveren kjører og kan nås fra denne datamaskinen.

Source: https://docs.uavmatrix.com/nb/mavcraft/ai-assistant/
