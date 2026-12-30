# Udvidelser

> Hvad en MavCraft GCS-udvidelse er, og hvordan du bruger den: installation fra registret, mærkaterne Officiel, Fællesskab, Gennemgået og Ikke verificeret, hvad en udvidelse tilføjer (temaer, HUD-layouts, kortlag, tjeklister, Lua-scripts, kommandoer, erstattede visninger, enhedsdrivere), parameter- og missionsforslag, mærket Flyver dronen og Flyveadgang, udvidelser med fuld adgang, sikkerhedslinjen, signering og sikker start.

Udvidelser tilføjer gadgets, temaer, kortdata, kommandoer, enhedsdrivere og andre funktioner til MavCraft GCS uden at ændre appen. Du installerer dem fra siden **Udvidelser**. UAVmatrix' egne udvidelser, fx **Agent MCP** (se [Agentstyring (MCP)](https://docs.uavmatrix.com/da/mavcraft/plugins/agent-control/)), står under **Af UAVmatrix**.

## Slags udvidelser

Udvidelsens side fortæller, hvilken slags den er.

| Slags | Hvad det er | Hvad der kører |
| --- | --- | --- |
| **Kun data** (pakke) | Farvetemaer, HUD-layouts, kortlag, preflight-tjeklister og Lua-scripts til dronen. | Intet. MavCraft bruger selve dataene. |
| **Gadgets og sider** (UI-udvidelse) | En lille webside: gadgets, kommandoer, en side der kører i baggrunden, eller en side der erstatter en indbygget visning. | Dens kode kører i en sandkasse. Den når kun MavCraft via SDK'en. Se [Sandkassen](https://docs.uavmatrix.com/da/mavcraft/plugins/#the-sandbox). |
| **Enhedsdriver** | Læser en enhed, fx en sonar eller en gassensor, på én port, du vælger, og viser dens værdier. | I en sandkasse inde i MavCraft, med begrænset CPU og hukommelse. Den får kun sin port. Kun desktop. |
| **Program med fuld adgang** | Sit eget program på din computer, til ting en sandkasse ikke kan, fx en leverandørs kamera- eller radiosoftware. | Et separat program med din brugerkontos fulde rettigheder. Se [Fuld adgang til denne computer](https://docs.uavmatrix.com/da/mavcraft/plugins/#full-access-to-this-computer). Kun desktop. |

## Installer en udvidelse

1. Åbn **Udvidelser** fra venstre kant. Brug knapperne til kun at vise **Pakker**, **Gennemgåede** udvidelser, **Opdateringer** eller udvidelser, der **Virker med denne drone**.

2. Vælg en udvidelse. Panelet lister, hvad den må, det farligste først.

3. Klik på **Installer**. Dialogen beder dig acceptere hver tilladelse, udvidelsen lister.

   - Fællesskabsudvidelser beder dig sætte kryds i en risikoboks.
   - En udvidelse, der kan flyve dronen, beder om sit eget kryds. Se [Flyver dronen](https://docs.uavmatrix.com/da/mavcraft/plugins/#flies-the-drone).
   - En udvidelse med fuld adgang beder dig sætte kryds i **Jeg forstår, at dette program kan gøre alt, hvad min brugerkonto kan**, ved hver installation og hver opdatering.

4. Brug det, den tilføjer, fra dens side. Se [Hvad den tilføjer](https://docs.uavmatrix.com/da/mavcraft/plugins/#what-it-adds).

Til at administrere installerede udvidelser åbner du **App › Udvidelser**. Der kan du slå en udvidelse til eller fra, rulle en opdatering tilbage, fjerne den eller slå **Alle udvidelser fra** på én gang.

Intet installeres eller opdateres af sig selv. En opdatering, der tilføjer en tilladelse, spørger dig igen. Opdateringer venter, til alle droner er afarmerede.

## Hvad den tilføjer

En udvidelses side har en liste kaldet **Hvad den tilføjer**. Hvert punkt har en knap, der bruger det, så du ikke skal lede i appen. Knapperne virker, mens udvidelsen er slået til.

| Punkt | Knap | Hvad der sker |
| --- | --- | --- |
| Gadget | **Tilføj til Fly** eller **Vis** | Tilføjer gadgetten til Fly-visningen, eller viser den der allerede er der. |
| Farvetema | **Brug** | Skifter appen til temaet. Du kan også vælge det under **App › Udseende › Plugin-tema**. |
| HUD-layout | **Brug på HUD** | Erstatter dit HUD-layout for den køretøjstype. **Nulstil** i HUD-layouteditoren henter standarden tilbage. |
| Kortlag | **Vis** eller **Skjul** | Viser laget på alle kort. Du finder også udvidelseslag under **Kort › Plugin-lag**. |
| Preflight-tjekliste | **Tilføj til preflight** | Tilføjer punkterne til din preflight-tjekliste. De bliver dine, så de bliver, hvis du fjerner udvidelsen. |
| Lua-script | **Installer på drone** | Kopierer scriptet til flycontrolleren (kun ArduPilot). Kun når alle droner er afarmerede, efter en bekræftelse. |
| Kommando | **Kør** | Kører en Ctrl+K-kommando. Se [Kommandoer](https://docs.uavmatrix.com/da/mavcraft/plugins/#commands). |
| Erstatter en visning | **Brug i stedet for Fly** (eller en anden visning) | Se [Visninger vist af en udvidelse](https://docs.uavmatrix.com/da/mavcraft/plugins/#views-shown-by-a-plugin). |
| Værdi | (ingen) | En værdi fra en enhedsdriver. Se [Enhedsdrivere](https://docs.uavmatrix.com/da/mavcraft/plugins/#device-drivers). |

### Temaer

Et udvidelsestema ændrer farverne, og det kan også ændre skrifttyper, størrelser og former i hele appen. Det gælder kun, mens dens udvidelse er slået til. I sikker start, når udvidelsen er slået fra, og efter **Alle udvidelser fra**, vender appen tilbage til sit almindelige look.

Mens et udvidelsestema er slået til, vises [sikkerhedslinjen](https://docs.uavmatrix.com/da/mavcraft/plugins/#the-safety-strip) nederst i vinduet.

### Kommandoer

Udvidelser kan tilføje kommandoer på tre steder:

- **Ctrl+K**, kommandopaletten;
- **højreklikmenuen på hvert kort**, med det sted, du klikkede på;
- **et køretøjs menu**, med det køretøj.

Hver kommando vises med udvidelsens navn. En kommando kan ikke gøre andet, end udvidelsen allerede kan: hvert kald den laver, kontrolleres mod dens tilladelser. Hvis en kommando har brug for udvidelsens gadget, og ingen vises, beder MavCraft dig om først at vise gadgetten.

Nogle udvidelser kører en side uden vindue, mens de er slået til, så deres kommandoer virker uden en gadget. Det er tilladelsen **Kør i baggrunden**.

### Forslag

En udvidelse kan foreslå parameterændringer eller en mission. Den skriver dem aldrig. Du får et kort, der siger, hvad udvidelsen foreslår:

1. Tryk på **Gennemgå**. Ændringerne lægges under **Parametre**, eller missionen under **Plan**, som ikke-gemte rettelser markeret med udvidelsens navn.
2. Se på dem. Ændr eller fjern dem, som du vil.
3. Kun din **Skriv** sender noget til dronen.

Tryk på **Afvis** for at smide forslaget væk.

### Visninger vist af en udvidelse

En udvidelse med tilladelsen **Erstat indbyggede visninger** kan vise sin egen side i stedet for Fly, Plan, Opsætning, Parametre eller Værktøjer. Intet ændres, før du trykker på **Brug i stedet for Fly** (eller den visning, den nævner) på udvidelsens side.

Visningen viser så en bjælke øverst: **Vist af** udvidelsen og **Brug indbygget visning**. Ét klik fører dig tilbage, og MavCraft husker dit valg for den visning. [Sikkerhedslinjen](https://docs.uavmatrix.com/da/mavcraft/plugins/#the-safety-strip) bliver nederst. Intet erstattes i sikker start eller mens udvidelsen er slået fra.

### Enhedsdrivere

En driver læser en enhed på en seriel port på denne computer, en UDP-socket eller en TCP-forbindelse. På udvidelsens side, under **Enhedsport**:

1. Vælg porten (og hastigheden for en seriel port), eller skriv enhedens adresse.
2. Tryk på **Start**.

Siden viser, om den kører, hvor mange værdier den læser i sekundet, sine værdier og sin sidste fejl. Talværdier vises også under **Status** under **Plugin-værdier**, i værdivælgeren for gadgets (Hurtige værdier, skiver, søjler) og i advarselsregler, med navne som "Distance (Line sensor)".

En driver kan ikke tage en seriel port, som en dronelink bruger. Hvis den fejler, prøver den igen tre gange og står derefter stille, til du trykker på **Start**. Drivere kører kun på desktopcomputere.

## Mærkater

Hver udvidelse har en af disse mærkater.

| Mærkat | Betydning |
| --- | --- |
| **Officiel** | Bygget af UAVmatrix. |
| **Fællesskab** | Lavet af andre og listet i registret via en pull request. UAVmatrix har ikke testet den fuldt. Dens installationsprogram beder dig sætte kryds i en risikoboks. Test den i simulatoren først. |
| **Gennemgået** | En fællesskabsudvidelse, hvis aktuelle version en vedligeholder har læst. Det er ikke et løfte om, at den er sikker at flyve med. |
| **Ikke verificeret** | Indlæst fra en mappe på din computer, ikke fra registret. Se [Ikke-verificerede udvidelser](https://docs.uavmatrix.com/da/mavcraft/plugins/#unverified-plugins). |

To røde mærkater advarer dig om, hvad en udvidelse kan:

- **Flyver dronen**: den kan sende flykommandoer. Se [Flyver dronen](https://docs.uavmatrix.com/da/mavcraft/plugins/#flies-the-drone).
- **Fuld adgang til denne computer**: den kører sit eget program. Se [Fuld adgang](https://docs.uavmatrix.com/da/mavcraft/plugins/#full-access-to-this-computer).

## Tilladelser

Installationsdialogen lister hver tilladelse, før du accepterer. En opdatering, der tilføjer en, spørger igen.

| Tilladelse | I dialogen | Hvad den lader udvidelsen gøre | Risiko |
| --- | --- | --- | --- |
| `telemetry.read` | Læs telemetri | Læse position, højde, hastighed, batteri og tilstand for dine droner samt værdierne fra kørende enhedsdrivere. | Lav |
| `gadget` | Tilføj gadgets | Tilføje gadgets til Fly-visningen og gemme deres indstillinger sammen med dit layout. | Lav |
| `notify` | Vis beskeder | Vise korte pop-ups med sit navn, op til 6 i minuttet. | Lav |
| `storage` | Gem sine egne indstillinger | Gemme et lille lager på denne computer, op til 256 KB. | Lav |
| `net` | Nå internettet | Hente https-adresser, kun på de værter den lister. En pakke bruger den til kortfliser. | Middel |
| `service` | Kør i baggrunden | Køre en side uden vindue, mens udvidelsen er slået til. | Middel |
| `params.propose` | Foreslå parameterændringer | Læse dronens parametre og foreslå nye værdier. Intet skrives, før du trykker på Skriv. | Middel |
| `mission.propose` | Foreslå missioner | Læse planen og foreslå en mission. Intet sendes, før du trykker på Skriv. | Middel |
| `ui.replace` | Erstat indbyggede visninger | Vise sin egen side i stedet for en indbygget visning, kun efter at du har slået det til. | Middel |
| `local.server` | Lyt på denne computer | Lytte på 127.0.0.1, kun for programmer på denne computer. Agent MCP bruger den. | Middel |
| `device.port` | Brug en enhedsport | Læse og skrive den ene port, du vælger på dens side. Ingen droner, filer eller internet. Kun drivere. | Høj |
| `vehicle.scripts` | Læg Lua-scripts på dronen | Tilbyde Lua-scripts, du kan installere på flycontrolleren, kun når du trykker på Installer med alle droner afarmerede. | Høj |
| `flight.command` | Flyv dronen | Sende flykommandoer gennem kommandoporten, kun til droner du tillader. Vises med det røde mærke **Flyver dronen**. | Høj |
| `system.full` | Fuld adgang til denne computer | Køre sit eget program med din brugerkontos rettigheder. MavCraft kan ikke begrænse, hvad det gør. | Fuld (over høj) |

Der findes ingen tilladelse til rå MAVLink-beskeder, til at arme uden for kommandoporten, til at skrive parametre uden dig, til forbindelser eller til filer. En drivers port er en, du vælger, aldrig en dronelink.

## Flyver dronen

En udvidelse med tilladelsen `flight.command` bærer det røde mærke **Flyver dronen** på sin liste, i sin installationsdialog og på udvidelseslisten. Dens installationsdialog beder om et ekstra kryds.

- **Kun gennem kommandoporten.** Udvidelsen sender typede anmodninger, fx lette, flyv til, kredsflyvning, retur eller landing. MavCraft kontrollerer hver af dem mod drone-typen, dens tilstand og dine grænser, og jobbets supervisor overvåger det. Udvidelsen sender aldrig kommandoer direkte til dronen.
- **Intet flyver, før du tillader det.** Installation giver ingen tilladelser. På udvidelsens side, under **Flyveadgang**, vælger du for hver drone: **Nej (kun se)**, **Spørg ved hvert job** (hvert job venter på, at du godkender det i topbjælken) eller **Uden at spørge**. Vælg **Denne session** eller **Altid**.
- **Stop den når som helst.** **Tilbagekald** (pr. drone eller **Tilbagekald alle**) stopper udvidelsens job med det samme; dronerne holder position. **Stop** i topbjælken eller i sikkerhedslinjen gør det samme. Slår du udvidelsen fra, fjerner den, opdaterer den eller trykker på **Alle udvidelser fra**, stopper også dens job.
- **Du overtager altid.** Hvis du ændrer tilstand, flytter styrepinde eller trykker på Return, slipper jobbet den drone med det samme.
- **Kun simulatorer.** I denne version afvises hver rigtig drone, uanset hvad du tillader. En ikke-verificeret udvidelse må kun nogensinde flyve simulatorer.

Grænserne en udvidelse skal holde sig inden for, fx største højde og længste afstand, er dem under **App › Udvidelser › Grænser for flyvende udvidelser**. De gælder for enhver flyvende udvidelse, også Agent MCP. Hver anmodning, afvisning og kommando skrives til `plugin-flight-audit.jsonl` i logmappen.

Om Agent MCP, se [Agentstyring (MCP)](https://docs.uavmatrix.com/da/mavcraft/plugins/agent-control/).

## Fuld adgang til denne computer

En udvidelse med fuld adgang kører sit eget program på din computer med din brugerkontos rettigheder. Den kan læse, ændre og sende dine filer, bruge netværket og enheder og gøre alt, du selv kan. MavCraft kan ikke placere den i en sandkasse. Derfor:

- den bærer det største røde mærke, **Fuld adgang til denne computer**, på sit kort, sin side og i **App › Udvidelser**;
- installationsdialogen beder dig sætte kryds i **Jeg forstår, at dette program kan gøre alt, hvad min brugerkonto kan**, ved hver installation og hver opdatering;
- i registret skal den være **open source**, dens program er **bygget fra kildekode af registret**, og **hver version gennemgås** af en vedligeholder. MavCraft nægter at installere en, der ikke er gennemgået;
- MavCraft kontrollerer, at programmet er det, registret har signeret, før hver start. Er det blevet ændret, starter det ikke.

Dens flykommandoer går stadig kun gennem kommandoporten, til droner du tillader.

På udvidelsens side, under **Program**, ser du, om det kører, hvor tit det er genstartet efter et nedbrud, og dets log. **Stop** holder det, til du trykker på **Start**. Hvis det går ned tre gange i træk, står det stille, til du trykker på **Start**.

Den kører aldrig i sikker start. Den stopper, og alt, den har startet, stopper også, når du trykker på **Alle udvidelser fra**, slår den fra, fjerner, opdaterer eller ruller den tilbage, når registret blokerer den, eller når du lukker MavCraft. Udvidelser med fuld adgang kører kun på desktopcomputere.

Installér kun en, når du stoler på dens forfatter, og har brug for det, den gør.

## Sikkerhedslinjen

Når et udvidelsestema er slået til, når en udvidelse viser en visning, eller når en udvidelse flyver, holder MavCraft en tynd linje nederst i vinduet. Ingen udvidelse kan dække den eller ændre dens udseende. Den viser:

- hvor mange droner der er armeret;
- den nyeste kritiske alarm eller failsafe;
- hvilken udvidelse der flyver, med **Stop**;
- **Brug indbygget visning**, når en udvidelse viser en visning;
- **Alle udvidelser fra**, der beder dig bekræfte i selve linjen.

## Signering og kontrol

Udvidelser fra registret kontrolleres, før de installeres.

- **Signeret liste.** Registret udgiver sin liste over udvidelser (`index.json`) med en Ed25519-signatur. MavCraft har registrets offentlige nøgler. En liste, som ingen af nøglerne kan verificere, afvises, også en cachet kopi.
- **Pakkekontrol.** En hentet pakke skal matche størrelsen og SHA-256-hashen, som den signerede liste angiver. Hvis ikke, pakker MavCraft den ikke ud.
- **Filkontrol.** Den signerede liste indeholder også SHA-256 for hver fil i pakken. Efter udpakning må intet mangle, være ændret eller være ekstra. En udvidelse med fuld adgang kan ikke installeres uden denne liste.
- **Manifestkontrol.** Pakkens `plugin.toml` skal matche den signerede post præcist, herunder dens tilladelser, de værter den må nå, og dens gadgets.
- **Sikker udpakning.** Filer pakkes ud i en ny mappe. Stier, der ville havne uden for den mappe, og links, afvises.
- **Blokeringsliste.** Registret kan blokere en udvidelse. MavCraft slår den så fra: en udvidelse, der kan flyve, stoppes med det samme, og andre ved næste afarmering. En blokeret udvidelse kan ikke slås til igen.

Udvidelser indlæst fra en mappe er ikke signeret af registret, så de er altid **Ikke verificeret**.

## Ikke-verificerede udvidelser

En udvidelse, der er indlæst fra en mappe på din computer, kører kun med en simulator, demoen eller en logafspilning. For at lade den køre med rigtige droner slår du **Ikke-verificerede udvidelser på rigtige droner** til under **App › Udvidelser**. Slå den fra igen, når du ikke længere har brug for den.

Der er to ting, som aldrig ændres med den kontakt:

- En ikke-verificeret udvidelse må kun nogensinde flyve simulatorer.
- En ikke-verificeret udvidelses program med fuld adgang starter kun, når du slår **Kør ikke-verificerede udvidelser med fuld adgang** til under **App › Udvidelser**, og aldrig mens en rigtig drone er forbundet. Den kontakt er til udviklere af udvidelser.

## Sandkassen

Udvidelseskode kører ikke i MavCraft's hovedvindue.

- En UI-udvidelses side vises i en ramme i en sandkasse. Den har ingen cookies, ingen lokal lagring, ingen adgang til appens interne dele og ingen adgang til MavCraft-vinduet.
- Den kan kun indlæse sine egne filer. Den kan ikke åbne netværksforbindelser eller rammer på egen hånd.
- Hvert kald til MavCraft går gennem en mægler, der kontrollerer det mod de tilladelser, du har accepteret. En udvidelse, der er slået fra, får intet.
- Netværksadgang går kun gennem MavCraft, kun til de værter udvidelsen lister, over https.
- En enhedsdriver kører i en fortolker inde i MavCraft med grænser for CPU og hukommelse. Den får kun sin port.

## Sikker start

For at køre MavCraft med alle udvidelser slået fra, start den med tilvalget `--no-plugins`. Du kan også trykke på **App › Udvidelser › Alle udvidelser fra**, mens MavCraft kører. Intet kører, før du slår udvidelser til igen: ingen gadgets, temaer, erstattede visninger, drivere, programmer eller flyvejobs. Udvidelsessiden viser en besked, når MavCraft er startet i sikker tilstand.

## Gode vaner

- Installér kun det, du har brug for, og læs tilladelserne, før du accepterer.
- Vælg en pakke eller en gennemgået udvidelse, når der er et valg.
- Test en fællesskabs- eller ikke-verificeret udvidelse i simulatoren eller demoen først.
- Hold **Ikke-verificerede udvidelser på rigtige droner** og **Kør ikke-verificerede udvidelser med fuld adgang** slået fra, medmindre du har en grund til at slå dem til.
- Rapportér en skadelig udvidelse til [plugin-registret](https://github.com/uavmatrix/mavcraft-plugins/issues/new?template=report_plugin.yml).

## Eksempeludvidelser

[Plugin-registret](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples) har et eksempel på hver slags. Indlæs et med **Udvidelser › Indlæs fra mappe…** for at se, hvad det gør.

| Eksempel | Viser |
| --- | --- |
| Rain watch | En gadget med en regnprognose og en advarsel. Se [Rain watch](https://docs.uavmatrix.com/da/mavcraft/plugins/rain-watch/). |
| Field pack | Et tema, et HUD-layout, kortlag, en tjekliste og et Lua-script. |
| Quick commands | Kommandoer i Ctrl+K og i kort- og køretøjsmenuerne, med parameter- og missionsforslag. |
| Simple cockpit | Et cockpit med store tal, som du kan bruge i stedet for Fly-visningen. |
| Orbit here | En flyvende udvidelse: kredsflyver en simulator om det sted, den er. |
| Line sensor | En enhedsdriver til en seriel afstandssensor. |
| Hello (full access) | Et program med fuld adgang, der viser en pop-up, når en drone stiger over 10 m. |

## Sider i denne sektion

- [Agentstyring (MCP)](https://docs.uavmatrix.com/da/mavcraft/plugins/agent-control/): Agent MCP-udvidelsen, som lader AI-agenter flyve simulatorer.
- [Rain watch](https://docs.uavmatrix.com/da/mavcraft/plugins/rain-watch/): den officielle eksempeludvidelse.
- [Byg en udvidelse](https://docs.uavmatrix.com/da/mavcraft/plugins/developers/): hvordan du skriver en udvidelse af hver slags, tester den og lister den i registret.

Source: https://docs.uavmatrix.com/da/mavcraft/plugins/
