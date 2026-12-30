# Plug-ins

> Wat een MavCraft GCS-plug-in is en hoe u er een gebruikt: installeren uit het register, de labels Officieel, Community, Beoordeeld en Niet geverifieerd, wat een plug-in toevoegt (thema's, HUD-indelingen, kaartlagen, checklists, Lua-scripts, commando's, vervangen weergaven en apparaatdrivers), voorstellen voor parameters en missies, het label Vliegt de drone en Vliegtoegang, plug-ins met volledige toegang, de veiligheidsstrook, ondertekening en veilig opstarten.

Plug-ins voegen gadgets, thema's, kaartdata, commando's, apparaatdrivers en andere functies toe aan MavCraft GCS, zonder de app zelf te veranderen. U installeert ze op de pagina **Plug-ins**. De plug-ins van UAVmatrix zelf, zoals de **Agent MCP** (zie [Agentbesturing (MCP)](https://docs.uavmatrix.com/nl/mavcraft/plugins/agent-control/)), staan onder **Van UAVmatrix**.

## Soorten plug-in

Op de pagina van de plug-in staat welk soort het is.

| Soort | Wat het is | Wat draait er |
| --- | --- | --- |
| **Alleen data** (pakket) | Kleurthema's, HUD-indelingen, kaartlagen, preflight-checklists en Lua-scripts voor de drone. | Niets. MavCraft gebruikt de data zelf. |
| **Gadgets en pagina's** (UI-plug-in) | Een kleine webpagina: gadgets, commando's, een pagina die op de achtergrond draait, of een pagina die een ingebouwde weergave vervangt. | De code draait in een sandbox. Hij bereikt MavCraft alleen via de SDK. Zie [De sandbox](https://docs.uavmatrix.com/nl/mavcraft/plugins/#the-sandbox). |
| **Apparaatdriver** | Leest een apparaat, zoals een sonar of een gassensor, op één poort die u kiest, en toont de waarden. | In een sandbox binnen MavCraft, met beperkte CPU en geheugen. Hij krijgt alleen die poort. Alleen op desktop. |
| **Programma met volledige toegang** | Een eigen programma op uw computer, voor dingen die een sandbox niet kan, zoals de camera- of radiosoftware van een leverancier. | Een apart programma met de volledige rechten van uw gebruikersaccount. Zie [Volledige toegang tot deze computer](https://docs.uavmatrix.com/nl/mavcraft/plugins/#full-access-to-this-computer). Alleen op desktop. |

## Een plug-in installeren

1. Open **Plug-ins** in het linkerpaneel. Gebruik de chips om alleen **Pakketten**, **Beoordeeld**, **Updates** of plug-ins te tonen die **Werkt met deze drone**.

2. Kies een plug-in. Het paneel toont wat hij mag doen, het riskantst bovenaan.

3. Klik op **Installeren**. Het dialoogvenster vraagt u akkoord te gaan met elk recht dat de plug-in noemt.

   - Community-plug-ins vragen u een risicovakje aan te vinken.
   - Een plug-in die de drone kan laten vliegen, vraagt om een eigen vinkje. Zie [Vliegt de drone](https://docs.uavmatrix.com/nl/mavcraft/plugins/#flies-the-drone).
   - Een plug-in met volledige toegang vraagt u **Ik begrijp dat dit programma alles kan wat mijn gebruikersaccount kan** aan te vinken, bij elke installatie en bij elke update.

4. Gebruik wat hij toevoegt vanaf zijn pagina. Zie [Wat hij toevoegt](https://docs.uavmatrix.com/nl/mavcraft/plugins/#what-it-adds).

Om geïnstalleerde plug-ins te beheren, open **App › Plug-ins**. Daar kunt u een plug-in aan of uit zetten, een update terugdraaien, hem verwijderen of **Alle plug-ins uit** in één keer kiezen.

Niets wordt vanzelf geïnstalleerd of bijgewerkt. Een update die een recht toevoegt, vraagt u opnieuw. Updates wachten tot elke drone ontwapend is.

## Wat hij toevoegt

Op de pagina van een plug-in staat een lijst **Wat hij toevoegt**. Elk item heeft een knop die het gebruikt, zodat u niet hoeft te zoeken in de app. De knoppen werken zolang de plug-in aan staat.

| Item | Knop | Wat er gebeurt |
| --- | --- | --- |
| Gadget | **Toevoegen aan Vliegen** of **Tonen** | Voegt de gadget toe aan de Vliegen-weergave, of toont de gadget die er al staat. |
| Kleurthema | **Gebruiken** | Zet de app op het thema. U kunt het ook kiezen onder **App › Weergave › Plug-inthema**. |
| HUD-indeling | **Gebruiken op HUD** | Vervangt uw HUD-indeling voor dat voertuigtype. **Resetten** in de HUD-indelingseditor zet de standaard terug. |
| Kaartlaag | **Tonen** of **Verbergen** | Toont de laag op elke kaart. Plug-inlagen vindt u ook onder **Kaart › Plug-inlagen**. |
| Preflight-checklist | **Toevoegen aan preflight** | Voegt de items toe aan uw preflight-checklist. Die worden van u, dus ze blijven staan als u de plug-in verwijdert. |
| Lua-script | **Installeren op drone** | Kopieert het script naar de vluchtcontroller (alleen ArduPilot). Alleen terwijl elke drone ontwapend is, en na een bevestiging. |
| Commando | **Uitvoeren** | Voert een Ctrl+K-commando uit. Zie [Commando's](https://docs.uavmatrix.com/nl/mavcraft/plugins/#commands). |
| Vervangt een weergave | **Gebruiken in plaats van Vliegen** (of een andere weergave) | Zie [Weergaven getoond door een plug-in](https://docs.uavmatrix.com/nl/mavcraft/plugins/#views-shown-by-a-plugin). |
| Waarde | (geen) | Een waarde van een apparaatdriver. Zie [Apparaatdrivers](https://docs.uavmatrix.com/nl/mavcraft/plugins/#device-drivers). |

### Thema's

Een plug-inthema verandert de kleuren. Het kan ook lettertypen, maten en vormen in de hele app veranderen. Het geldt alleen zolang de plug-in aan staat. In veilig opstarten, wanneer de plug-in uit staat, en na **Alle plug-ins uit** gaat de app terug naar zijn gewone uiterlijk.

Zolang een plug-inthema aan staat, verschijnt de [veiligheidsstrook](https://docs.uavmatrix.com/nl/mavcraft/plugins/#the-safety-strip) onderaan het venster.

### Commando's

Plug-ins kunnen commando's toevoegen op drie plaatsen:

- **Ctrl+K**, het commandopalet;
- het **rechtermuisknopmenu van elke kaart**, met de plek waar u klikte;
- het **menu van een voertuig**, met dat voertuig.

Elk commando toont de naam van de plug-in. Een commando kan niets doen wat de plug-in niet al mag. Elke aanroep wordt gecontroleerd op de rechten van de plug-in. Als een commando de gadget van de plug-in nodig heeft en die niet wordt getoond, zegt MavCraft dat u eerst de gadget moet tonen.

Sommige plug-ins draaien zolang ze aan staan een pagina zonder venster. Hun commando's werken dan zonder gadget. Dat is het recht **Op de achtergrond draaien**.

### Voorstellen

Een plug-in kan parameterwijzigingen of een missie voorstellen. Hij schrijft ze nooit zelf. U krijgt een kaart die zegt wat de plug-in voorstelt:

1. Druk op **Bekijken**. De wijzigingen komen dan op **Parameters** te staan, of de missie op **Plan**. Ze zijn niet-opgeslagen bewerkingen met de naam van de plug-in.
2. Bekijk ze. Wijzig of verwijder ze naar wens.
3. Alleen uw **Schrijven** stuurt iets naar de drone.

Druk op **Negeren** om het voorstel weg te gooien.

### Weergaven getoond door een plug-in

Een plug-in met het recht **Ingebouwde weergaven vervangen** kan zijn eigen pagina tonen in plaats van Vliegen, Plan, Setup, Params of Tools. Er verandert niets totdat u op de pagina van de plug-in op **Gebruiken in plaats van Vliegen** drukt (of op de weergave die de plug-in noemt).

De weergave toont dan een balk bovenaan, met **Getoond door** de plug-in en **Ingebouwde weergave gebruiken**. Eén klik brengt u terug, en MavCraft onthoudt uw keuze voor die weergave. De [veiligheidsstrook](https://docs.uavmatrix.com/nl/mavcraft/plugins/#the-safety-strip) blijft onderaan staan. In veilig opstarten, of terwijl de plug-in uit staat, wordt niets vervangen.

### Apparaatdrivers

Een driver leest een apparaat op een seriële poort van deze computer, een UDP-socket of een TCP-verbinding. Op de pagina van de plug-in, onder **Apparaatpoort**:

1. Kies de poort (en de snelheid, voor een seriële poort), of typ het adres van het apparaat.
2. Druk op **Starten**.

De pagina toont of de driver draait, hoeveel waarden per seconde hij leest, zijn waarden en zijn laatste fout. Getalwaarden verschijnen ook onder **Status** bij **Plug-inwaarden**. Ze staan ook in de waardekiezer van gadgets (Snelle waarden, meters, balken) en in waarschuwingsregels, met een naam zoals "Afstand (Lijnsensor)".

Een driver kan geen seriële poort overnemen die een verbinding met de drone gebruikt. Als hij faalt, probeert hij het drie keer opnieuw. Daarna blijft hij stilstaan tot u op **Starten** drukt. Drivers draaien alleen op desktopcomputers.

## Labels

Elke plug-in heeft een van deze labels.

| Label | Betekenis |
| --- | --- |
| **Officieel** | Gebouwd door UAVmatrix. |
| **Community** | Gemaakt door iemand anders en via een pull request in het register opgenomen. UAVmatrix heeft hem niet volledig getest. Het installatieprogramma vraagt u een risicovakje aan te vinken. Test hem eerst in de simulator. |
| **Beoordeeld** | Een community-plug-in waarvan een beheerder de huidige versie heeft gelezen. Dat betekent niet dat het veilig is om mee te vliegen. |
| **Niet geverifieerd** | Geladen uit een map op uw computer, niet uit het register. Zie [Niet-geverifieerde plug-ins](https://docs.uavmatrix.com/nl/mavcraft/plugins/#unverified-plugins). |

Twee rode labels waarschuwen u voor wat een plug-in kan doen:

- **Vliegt de drone**: hij kan vluchtcommando's sturen. Zie [Vliegt de drone](https://docs.uavmatrix.com/nl/mavcraft/plugins/#flies-the-drone).
- **Volledige toegang tot deze computer**: hij draait een eigen programma. Zie [Volledige toegang tot deze computer](https://docs.uavmatrix.com/nl/mavcraft/plugins/#full-access-to-this-computer).

## Rechten

Het installatiedialoogvenster toont elk recht voordat u akkoord gaat. Een update die er een toevoegt, vraagt opnieuw.

| Recht | In het dialoogvenster | Wat de plug-in mag doen | Risico |
| --- | --- | --- | --- |
| `telemetry.read` | Telemetrie lezen | Positie, hoogte, snelheid, accu en modus van uw drones lezen, en de waarden van draaiende apparaatdrivers. | Laag |
| `gadget` | Gadgets toevoegen | Gadgets toevoegen aan de Vliegen-weergave, en hun instellingen bewaren bij uw indeling. | Laag |
| `notify` | Berichten tonen | Korte pop-ups tonen met zijn naam, tot 6 per minuut. | Laag |
| `storage` | Eigen instellingen bewaren | Een kleine opslag op deze computer bewaren, tot 256 KB. | Laag |
| `net` | Internet bereiken | https-adressen ophalen, alleen op de hosts die hij noemt. Een pakket gebruikt dit voor kaarttegels. | Middel |
| `service` | Op de achtergrond draaien | Een pagina zonder venster laten draaien zolang de plug-in aan staat. | Middel |
| `params.propose` | Parameterwijzigingen voorstellen | De parameters van de drone lezen en nieuwe waarden voorstellen. Er wordt niets geschreven totdat u op Schrijven drukt. | Middel |
| `mission.propose` | Missies voorstellen | Het plan lezen en een missie voorstellen. Er wordt niets verstuurd totdat u op Schrijven drukt. | Middel |
| `ui.replace` | Ingebouwde weergaven vervangen | Zijn eigen pagina tonen in plaats van een ingebouwde weergave, alleen nadat u dat aanzet. | Middel |
| `local.server` | Luisteren op deze computer | Luisteren op 127.0.0.1, alleen voor programma's op deze computer. De Agent MCP gebruikt dit. | Middel |
| `device.port` | Een apparaatpoort gebruiken | Lezen en schrijven op de ene poort die u kiest op zijn pagina. Geen drones, bestanden of internet. Alleen drivers. | Hoog |
| `vehicle.scripts` | Lua-scripts op de drone zetten | Lua-scripts aanbieden die u op de vluchtcontroller kunt installeren, alleen wanneer u op Installeren drukt terwijl elke drone ontwapend is. | Hoog |
| `flight.command` | De drone laten vliegen | Vluchtcommando's sturen via de commandocontrole, alleen naar drones die u toestaat. Getoond met het rode label **Vliegt de drone**. | Hoog |
| `system.full` | Volledige toegang tot deze computer | Zijn eigen programma draaien met de rechten van uw gebruikersaccount. MavCraft kan niet beperken wat het doet. | Volledig (boven hoog) |

Er is geen recht voor ruwe MAVLink-berichten, voor scherpzetten buiten de commandocontrole, voor parameters schrijven zonder dat u het zegt, voor verbindingen of voor bestanden. De poort van een driver is er een die u kiest, nooit een verbinding met een drone.

## Vliegt de drone

Een plug-in met het recht `flight.command` draagt een rood label **Vliegt de drone** op zijn vermelding, in zijn installatiedialoogvenster en in de lijst met plug-ins. Zijn installatiedialoogvenster vraagt om een extra vinkje.

- **Alleen via de commandocontrole.** De plug-in stuurt getypte verzoeken, zoals opstijgen, naar een punt vliegen, cirkelen, terugkeren of landen. MavCraft controleert elk verzoek op het type drone, zijn staat en uw grenzen, en het toezicht volgt de taak. De plug-in stuurt nooit rechtstreeks commando's naar de drone.
- **Niets vliegt voordat u het toestaat.** Installeren geeft niets vrij. Kies op de pagina van de plug-in, onder **Vliegtoegang**, voor elke drone: **Nee (alleen zien)**, **Vraag bij elke taak** (elke taak wacht tot u hem goedkeurt in de bovenbalk) of **Zonder te vragen**. Kies daarbij **Deze sessie** of **Altijd**.
- **Stop het op elk moment.** **Intrekken** (per drone, of **Alles intrekken**) stopt de taken van de plug-in meteen. De drones houden hun positie. **Stoppen** in de bovenbalk of in de veiligheidsstrook doet hetzelfde. Ook het uitzetten, verwijderen en bijwerken van een plug-in, en **Alle plug-ins uit**, stoppen zijn taken.
- **U neemt altijd het over.** Als u de modus wijzigt, de stuurknuppels verplaatst of op Enter drukt, laat de taak die drone meteen los.
- **Alleen simulators.** In deze versie wordt elke echte drone geweigerd, wat u ook toestaat. Een niet-geverifieerde plug-in mag alleen simulators laten vliegen.

De grenzen waaraan een vliegende plug-in zich moet houden, zoals de hoogste hoogte en de grootste afstand, staan onder **App › Plug-ins › Grenzen voor vliegende plug-ins**. Ze gelden voor elke vliegende plug-in, ook voor de Agent MCP. Elk verzoek, elke weigering en elk commando wordt geschreven naar `plugin-flight-audit.jsonl` in de logmap.

Voor de Agent MCP, zie [Agentbesturing (MCP)](https://docs.uavmatrix.com/nl/mavcraft/plugins/agent-control/).

## Volledige toegang tot deze computer

Een plug-in met volledige toegang draait zijn eigen programma op uw computer, met de rechten van uw gebruikersaccount. Hij kan uw bestanden lezen, wijzigen en versturen. Hij kan het netwerk en apparaten gebruiken, en alles doen wat u zelf kunt. MavCraft kan hem niet afschermen. Daarom geldt het volgende:

- hij draagt het grootste rode label, **Volledige toegang tot deze computer**, op zijn kaart, op zijn pagina en in **App › Plug-ins**;
- het installatiedialoogvenster vraagt u **Ik begrijp dat dit programma alles kan wat mijn gebruikersaccount kan** aan te vinken, bij elke installatie en bij elke update;
- in het register moet hij **open source** zijn, zijn programma wordt **door het register uit de broncode gebouwd**, en **elke versie wordt beoordeeld** door een beheerder. MavCraft weigert er een te installeren die niet is beoordeeld;
- MavCraft controleert vóór elke start of het programma hetzelfde is als het programma dat het register heeft ondertekend. Is het gewijzigd, dan start het niet.

Zijn vluchtcommando's gaan nog steeds alleen via de commandocontrole, naar drones die u toestaat.

Op de pagina van de plug-in, onder **Programma**, ziet u of hij draait, hoe vaak hij na een crash opnieuw is gestart, en zijn log. **Stoppen** houdt hem tegen tot u op **Starten** drukt. Crasht hij drie keer achter elkaar, dan blijft hij stilstaan tot u op **Starten** drukt.

Hij draait nooit in veilig opstarten. **Alle plug-ins uit**, uitzetten, verwijderen, bijwerken of terugdraaien, een blokkade uit het register en het afsluiten van MavCraft stoppen hem en alles wat hij heeft gestart. Plug-ins met volledige toegang draaien alleen op desktopcomputers.

Installeer er alleen een als u de auteur vertrouwt en nodig hebt wat hij doet.

## De veiligheidsstrook

Zolang een plug-inthema aan staat, een weergave door een plug-in wordt getoond, of een plug-in vliegt, houdt MavCraft een dunne strook onderaan het venster vrij. Geen plug-in kan die bedekken of van stijl veranderen. De strook toont:

- hoeveel drones gescherpt zijn;
- het nieuwste kritieke alarm of de nieuwste failsafe;
- welke plug-in vliegt, met **Stoppen**;
- **Ingebouwde weergave gebruiken** wanneer een plug-in een weergave toont;
- **Alle plug-ins uit**, waarvoor de strook zelf om een bevestiging vraagt.

## Ondertekening en controles

Plug-ins uit het register worden gecontroleerd voordat ze worden geïnstalleerd.

- **Ondertekende lijst.** Het register publiceert zijn lijst met plug-ins (`index.json`) met een Ed25519-handtekening. MavCraft bevat de publieke sleutels van het register. Een lijst die geen van die sleutels kan verifiëren, wordt geweigerd, ook een gecachte kopie.
- **Pakketcontrole.** Een gedownload pakket moet de grootte en de SHA-256-hash hebben die de ondertekende lijst noemt. Klopt dat niet, dan pakt MavCraft het niet uit.
- **Bestandscontrole.** De ondertekende lijst bevat ook de SHA-256 van elk bestand in het pakket. Na het uitpakken mag er niets ontbreken, niets gewijzigd zijn en niets extra bij zijn. Een plug-in met volledige toegang kan niet worden geïnstalleerd zonder deze lijst.
- **Manifestcontrole.** Het `plugin.toml` van het pakket moet precies overeenkomen met de ondertekende vermelding, inclusief de rechten, de hosts die hij mag bereiken en zijn gadgets.
- **Veilig uitpakken.** Bestanden worden uitgepakt in een nieuwe map. Paden die buiten die map zouden terechtkomen, en koppelingen, worden geweigerd.
- **Blokkeerlijst.** Het register kan een plug-in blokkeren. MavCraft zet hem dan uit: een plug-in die kan vliegen wordt meteen gestopt, en andere bij de volgende ontwapening. Een geblokkeerde plug-in kan niet meer worden aangezet.

Plug-ins die uit een map worden geladen, worden niet door het register ondertekend. Ze zijn daarom altijd **Niet geverifieerd**.

## Niet-geverifieerde plug-ins

Een plug-in die uit een map op uw computer wordt geladen, draait alleen met een simulator, de demo of een logweergave. Om hem met echte drones te laten draaien, zet u **Niet-geverifieerde plug-ins op echte drones** aan in **App › Plug-ins**. Zet die schakelaar weer uit als u hem niet meer nodig hebt.

Twee dingen veranderen nooit met die schakelaar:

- Een niet-geverifieerde plug-in mag alleen simulators laten vliegen.
- Het programma van een niet-geverifieerde plug-in met volledige toegang start alleen als u **Niet-geverifieerde plug-ins met volledige toegang uitvoeren** aanzet in **App › Plug-ins**. Het start nooit terwijl een echte drone is verbonden. Die schakelaar is voor plug-inontwikkelaars.

## De sandbox

Plug-incode draait niet in het hoofdvenster van MavCraft.

- De pagina van een UI-plug-in wordt getoond in een afgeschermd frame. Het heeft geen cookies, geen lokale opslag, geen toegang tot de interne onderdelen van de app en geen toegang tot het MavCraft-venster.
- Hij kan alleen zijn eigen bestanden laden. Hij kan zelf geen netwerkverbindingen of frames openen.
- Elke aanroep naar MavCraft gaat via een makelaar. Die controleert hem op de rechten waarmee u hebt ingestemd. Een plug-in die uit staat, krijgt niets.
- Netwerktoegang gaat alleen via MavCraft, alleen naar de hosts die de plug-in noemt, en alleen via https.
- Een apparaatdriver draait in een interpreter binnen MavCraft, met grenzen aan CPU en geheugen. Hij krijgt alleen zijn poort.

## Veilig opstarten

Om MavCraft met elke plug-in uit te starten, start u het met de optie `--no-plugins`. U kunt ook tijdens het draaien van MavCraft **App › Plug-ins › Alle plug-ins uit** kiezen. Niets draait totdat u de plug-ins weer aanzet: geen gadgets, thema's, vervangen weergaven, drivers, programma's of vluchttaken. De pagina Plug-ins toont een melding als MavCraft in de veilige modus is gestart.

## Goede gewoonten

- Installeer alleen wat u nodig hebt, en lees de rechten voordat u akkoord gaat.
- Kies een pakket of een beoordeelde plug-in als u de keuze hebt.
- Test een community- of niet-geverifieerde plug-in eerst in de simulator of de demo.
- Laat **Niet-geverifieerde plug-ins op echte drones** en **Niet-geverifieerde plug-ins met volledige toegang uitvoeren** uit, tenzij u een reden hebt om ze aan te zetten.
- Meld een schadelijke plug-in bij het [plug-inregister](https://github.com/uavmatrix/mavcraft-plugins/issues/new?template=report_plugin.yml).

## Voorbeeldplug-ins

Het [plug-inregister](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples) heeft een voorbeeld van elk soort. Laad er een met **Plug-ins › Laden uit map…** om te zien wat hij doet.

| Voorbeeld | Toont |
| --- | --- |
| Rain watch | Een gadget met een regenverwachting en een waarschuwing. Zie [Rain watch](https://docs.uavmatrix.com/nl/mavcraft/plugins/rain-watch/). |
| Field pack | Een thema, een HUD-indeling, kaartlagen, een checklist en een Lua-script. |
| Quick commands | Commando's in Ctrl+K en in de kaart- en voertuigmenu's, met voorstellen voor parameters en missies. |
| Simple cockpit | Een cockpit met grote cijfers die u kunt gebruiken in plaats van de Vliegen-weergave. |
| Orbit here | Een vliegende plug-in: laat een simulator cirkelen rond de plek waar hij is. |
| Line sensor | Een apparaatdriver voor een seriële afstandssensor. |
| Hello (full access) | Een programma met volledige toegang dat een pop-up toont wanneer een drone boven 10 m klimt. |

## Pagina's in dit onderdeel

- [Agentbesturing (MCP)](https://docs.uavmatrix.com/nl/mavcraft/plugins/agent-control/): de Agent MCP-plug-in, waarmee AI-agents simulators kunnen laten vliegen.
- [Rain watch](https://docs.uavmatrix.com/nl/mavcraft/plugins/rain-watch/): de officiële voorbeeldplug-in.
- [Een plug-in bouwen](https://docs.uavmatrix.com/nl/mavcraft/plugins/developers/): hoe u een plug-in van elk soort schrijft, test en in het register zet.

Source: https://docs.uavmatrix.com/nl/mavcraft/plugins/
