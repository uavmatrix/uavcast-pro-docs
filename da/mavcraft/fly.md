# Flyv-visning

> Brug MavCraft GCS' Flyv-visning: HUD'et og dets indstillinger, HUD-layouteditoren, højreklikmenuer på kortet, på HUD'et og på køretøjer, samt kortets retningslinjer, etiketter og luftrum.

Flyv-visningen er der, hvor du følger og styrer et køretøj. Kortet fylder skærmen. HUD'et sidder i et panel øverst til venstre, og beskedstrimlen løber langs bunden. Topbjælken viser køretøjets navn, firmware, armeringstilstand, flyvetilstand, GPS-fix, batteri og forbindelsen.

![Flyv-visningen med en kopter forbundet: HUD øverst til venstre, kortet, telemetristrimlen nederst til venstre og fanerne til panelerne på højre kant](https://docs.uavmatrix.com/img/mavcraft/fly-main.webp)

- **Venstre kant:** skift mellem Flyv, Plan, Opsætning, Params og Værktøjer. Logs, App og Hjælp står nederst.
- **Højre kant:** åbner køretøjets indstillingspaneler. Se [Indstillingspaneler](https://docs.uavmatrix.com/da/mavcraft/settings/).
- **Telemetristrimlen:** højde, jordhastighed, stigning, kurs, afstand til hjem, vejpunkt, gas og strøm. Slå den fra under **Kort › Telemetristrimmel**, hvis du vil have et klarere kort.
- **Flyvekontroller** og **Gadget** (øverst til højre) tilføjer dine egne instrumenter. Se [Gadgets](https://docs.uavmatrix.com/da/mavcraft/gadgets/).
- **Kort eller video i hovedvisningen:** dobbeltklik på HUD- eller videopanelet for at bytte det med hovedvisningen.

## HUD

HUD'et er cockpitskærmen: kunstig horisont, pitch-skala, kurstape, hastigheds- og højdebånd og statuspunkterne. Træk det for at flytte det, og træk et hjørne for at ændre størrelsen. Højreklik på det for dets menu.

Fastgør HUD'et til ét køretøj med **Behold HUD på dette køretøj** (i køretøjets højreklikmenu), så det ikke flytter sig, når du vælger et andet køretøj.

### HUD-indstillinger

Højreklik på HUD'et (eller videoen) for at åbne dets menu:

| Valg | Hvad det gør |
| --- | --- |
| **HUD-overlejring: Fuld, Minimal, Fra** | Hvor meget af HUD'et der tegnes over video. |
| **Hovedvisning: Kort eller Video** | Hvilken visning der fylder skærmen. |
| **Redigér HUD-layout…** | Flyt, ændr størrelse på, skjul eller stil hvert element. Se nedenfor. |
| **Brugerpunkter** | Tilføj ekstra telemetriværdier til HUD'et. |
| **Himmel- og jordfarve** | Skift de to farver på horisonten, eller nulstil dem. |
| **Battericellespænding** | Vis volt pr. celle: fra, automatisk ud fra spændingen, eller et fast antal celler. |
| **Syntetisk billede** | Vis terrænet bag HUD'et, med kortet lagt over. |
| **Vis ikoner** | Vis eller skjul link-bjælkerne og markørerne for hjem og vejpunkt. |
| **Hastigheds- og højdebånd** | Hastighed fra jord eller lufthastighed, og højde over hjem eller over havet. |
| **HUD-punkter** | Vis eller skjul hvert punkt: kurs, hastighed, højde, forbindelse, sidefejl, roll og pitch, GPS, batteri, batteri 2, EKF, vibration, PreArm-status, angrebsvinkel, vind, ur og autopilotbeskeder. |
| **Byt kort og video** | Byt visningerne (tryk på **V**). |
| **Fuld skærm** | Fyld vinduet med HUD'et eller videoen. |

Menuen har også **Video** (vælg en stream, optag den, eller åbn den i sit eget vindue), **Streamstatistik** og **Tryk for at sigte gimbal**. Disse er beskrevet på fanen Video i [Indstillingspaneler](https://docs.uavmatrix.com/da/mavcraft/settings/#video).

### HUD-layouteditoren

Vælg **Redigér HUD-layout…** for at ændre HUD'et. Hver køretøjstype har sit eget layout: multikopter, helikopter, fly, VTOL-fly, rover, båd, ubåd og andet. Din første ændring giver den type sit eget layout. Uden et forbundet køretøj viser editoren eksempelværdier.

- **Flyt** et element ved at trække det. **Ændr størrelse** fra et hjørne. Hold **Alt** nede for at placere det uden at det fanger til gitteret.
- **Skjul** et element med **Slet** eller øjeikonet i listen **Elementer**.
- **Fortryd** og **Gentag** med **Ctrl+Z** og **Ctrl+Shift+Z**.
- For hvert element kan du sætte dets farve, uigennemsigtighed, baggrund, størrelse, linjetykkelse, kontur og tekststørrelse og -fedtning. Pitch-skalaen har indstillinger for afstand, område, rullebue og markeringer.
- **Kopiér til…** giver de andre køretøjstyper dette layout. **Eksportér** gemmer layoutet i en fil, og **Importer** indlæser en.
- **Nulstil til standard** sætter alle elementer tilbage for den køretøjstype.
- **Tilføj værdi** lægger en hvilken som helst telemetriværdi på HUD'et.

Tryk på **Færdig** for at forlade editoren.

![HUD-layouteditoren for en multikopter, med listen Elementer til højre](https://docs.uavmatrix.com/da/assets/images/hud-editor-59a3ebfb04838abf185f135ee482b21d.webp)

![HUD-højreklikmenuen](https://docs.uavmatrix.com/da/assets/images/hud-menu-3b5f5cbbaaa982d950c8984bd23869b6.webp)

## Højreklik på kortet

Højreklik et sted på kortet. Øverst i menuen vises koordinaterne og højden og pejlingen fra køretøjet. Punkter, der kræver et flyvende køretøj, er nedtonede, indtil et er forbundet.

| Valg | Hvad det gør |
| --- | --- |
| **Flyv hertil** | Sender køretøjet til dette punkt og beholder dets højde. Forhåndsvisning først. |
| **Flyv hertil i højde…** | Det samme, i en højde du vælger. |
| **Flyv til koordinater…** | Skriv en position at flyve til. |
| **Kredsflyv her…** | Kredsflyv dette punkt: radius, retning, hastighed og højde. Træk håndtaget på kortet for at ændre radius. |
| **Start…** | Start, og vælg højden. Forhåndsvisning først. |
| **Peg kameraet her** | Ret køretøjet og gimbalen mod dette punkt. **Peg kameraet på koordinater…** gør det samme for en skrevet position. |
| **Tag billede nu** og **Gimbal** | Udløs kameraet, eller kig lige ned eller frem. **Stop med at pege** rydder målet. |
| **Kameraets dækningsområde** | Tegn det, kameraet ser, og ét område pr. billede for at tjekke overlap. |
| **Sæt hjem** | Sæt hjem her, eller sæt EKF-origo til flyvning uden GPS. |
| **Hop til missionspunkt** | Fortsæt missionen fra et af dens punkter. |
| **Interessepunkter** | Tilføj et punkt her, slet punkter, eller gem og indlæs dem som en fil. |
| **Mål afstand herfra** | Klik for at sætte slutpunktet. Klik igen, eller tryk på **ESC**, for at rydde. |
| **Kopiér koordinater** | Kopiér positionen som decimalgrader eller som grader, minutter og sekunder. |
| **Geofence-afstand** | Tegn en ring med geofence-radius omkring hjem. |
| **Simulér her** | Start en ArduPilot-simulator med hjem på dette sted. |

![Højreklikmenuen på kortet uden et forbundet køretøj](https://docs.uavmatrix.com/da/assets/images/map-menu-46186684e4bb565df32594d26fe7e636.webp)

## Højreklik på et køretøj

Højreklik på et køretøj i flådelisten for at åbne dets menu. Den indeholder **Vis på kortet**, **Gør aktiv**, **Fastgør HUD**, **Opsætning**, **Parametre**, **Video**, **Navn og farve**, ikonstil og -størrelse, **Køretøjsetiketter** og gruppering.

## Kortoverlejringer

Fanen **Kort** på højre kant styrer, hvad der tegnes på kortet. Se [Indstillingspaneler › Kort](https://docs.uavmatrix.com/da/mavcraft/settings/#map) for hele listen. De mest brugte overlejringer er:

- **Retningslinjer:** hver linje har sin egen farve og vises kun, når den er nyttig.

  - **Kurs** (rød): hvor næsen peger.
  - **Nav** (grøn, mens armeret): den kurs, autopiloten vil have.
  - **Waypoint** (orange, mens armeret): pejlingen til det aktuelle vejpunkt.
  - **Bane** (sort, over 1 m/s): den retning, køretøjet faktisk bevæger sig i.
  - **Sving** (cyan): buen køretøjet flyver ved sin aktuelle hastighed og krængning.

- **Forklaring:** en lille nøgle, der navngiver hver linjes farve. Skjul den uden at skjule linjerne.

- **Vindpil:** vindretningen og -hastigheden ved siden af køretøjet, ud fra dets egen vindestimering.

- **Andre køretøjer:** tegn linjer på andre flådekøretøjer også: fra, valgte eller alle.

- **Køretøjsetiketter:** vis en etiket over hvert køretøj med dets navn, tilstand, højde, hastighed, batteri eller forbindelse. Vælg **Fra**, **Flåde** eller **Altid**.

- **Luftrum og lufthavne:** vis lufthavne og deres ringe, og tjek missioner mod dem. Luftrumsdata kræver en openAIP-nøgle, og lufthavnslisten hentes ved første brug.

- **Basiskort:** vælg udbyder, gade- eller satellittype og en mørk stil, hvor udbyderen har en.

> **Kortfliser**
>
> Basiskortet henter fliser fra den udbyder, du vælger. Har du ingen internetforbindelse, så hent et offline-område under **Kort › Offline-kort**, før du tager af sted, eller brug en flisserver, du selv ejer.

Source: https://docs.uavmatrix.com/da/mavcraft/fly/
