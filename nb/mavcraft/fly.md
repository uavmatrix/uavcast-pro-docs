# Fly-visningen

> Bruk Fly-visningen i MavCraft GCS: HUD-en og dens valg, redigeringen av HUD-oppsettet, høyreklikkmenyene på kartet, HUD og fartøy, og kartets retningslinjer, etiketter og luftrom.

I Fly-visningen følger du med på og styrer et fartøy. Kartet fyller skjermen. HUD-en ligger i et panel øverst til venstre, og meldingslinjen går langs bunnen. Toppfeltet viser fartøyets navn, fastvare, armeringstilstand, flymodus, GPS-fiks, batteri og forbindelsen.

![Fly-visningen med en multikopter tilkoblet: HUD øverst til venstre, kart, telemetrilinjen nederst til venstre og fanene for panelene på høyre kant](https://docs.uavmatrix.com/img/mavcraft/fly-main.webp)

- **Venstre sidefelt:** bytt mellom Fly, Plan, Oppsett, Params og Verktøy. Logger, App og Hjelp ligger nederst.
- **Høyre sidefelt:** åpner innstillingspanelene for fartøyet. Se [Innstillingspanelene](https://docs.uavmatrix.com/nb/mavcraft/settings/).
- **Telemetrilinjen:** høyde, bakkehastighet, stigning, kurs, avstand til hjem, waypoint, gass og strøm. Slå den av under **Kart › Telemetrilinje** hvis du vil ha et tydeligere kart.
- **Flykontroller** og **Gadget** (øverst til høyre) legger til egne instrumenter. Se [Gadgeter](https://docs.uavmatrix.com/nb/mavcraft/gadgets/).
- **Kart eller video i hovedvisningen:** dobbeltklikk på HUD-panelet eller videopanelet for å bytte det med hovedvisningen.

## HUD

HUD-en er cockpitskjermen: kunstig horisont, stampstige, kurstape, fart- og høydetape, og statuselementene. Dra den for å flytte den, og dra et hjørne for å endre størrelsen. Høyreklikk den for å åpne menyen.

Fest HUD-en til ett fartøy med **Behold HUD på dette fartøyet** (i fartøyets høyreklikkmeny), slik at valg av et annet fartøy ikke flytter den.

### HUD-valg

Høyreklikk på HUD-en (eller videoen) for å åpne menyen:

| Valg | Hva det gjør |
| --- | --- |
| **HUD-overlegg: Full, Minimal, Av** | Hvor mye av HUD-en som tegnes over video. |
| **Hovedvisning: Kart eller Video** | Hvilken visning som fyller skjermen. |
| **Rediger HUD-oppsett…** | Flytt, endre størrelse på, skjul eller endre utseendet til hvert element. Se under. |
| **Brukerelementer** | Legg til ekstra telemetriverdier i HUD-en. |
| **Himmel- og bakkefarge** | Endre de to fargene på horisonten, eller tilbakestill dem. |
| **Battericellespenning** | Vis volt per celle: av, automatisk ut fra spenningen, eller et fast antall celler. |
| **Syntetisk syn** | Vis terrenget bak HUD-en, med kartet lagt over. |
| **Vis ikoner** | Vis eller skjul forbindelsesstolpene og markørene for hjem og waypoint. |
| **Fart- og høydeskalaer** | Fart fra bakken eller lufthastighet, og høyde over hjem eller over havet. |
| **HUD-elementer** | Vis eller skjul hvert element: kurs, fart, høyde, tilkobling, avvik fra kurslinjen, rull og stamp, GPS, batteri, batteri 2, EKF, vibrasjon, prearm-status, angrepsvinkel, vind, klokke og autopilotmeldinger. |
| **Bytt kart og video** | Bytt visningene (trykk **V**). |
| **Fullskjerm** | Fyll vinduet med HUD-en eller videoen. |

Menyen har også **Video** (velg en strøm, ta den opp, eller åpne den i et eget vindu), **Strømstatistikk** og **Trykk for å sikte gimbal**. Dette dekkes på fanen Video i [Innstillingspanelene](https://docs.uavmatrix.com/nb/mavcraft/settings/#video).

### HUD-oppsettredigeringen

Velg **Rediger HUD-oppsett…** for å endre HUD-en. Hver fartøytype har sitt eget oppsett: multikopter, helikopter, fly, VTOL-fly, rover, båt, ubåt og annet. Din første endring gir den typen sitt eget oppsett. Uten tilkoblet fartøy viser redigeringen eksempelverdier.

- **Flytt** et element ved å dra det. **Endre størrelse** ved å dra i et hjørne. Hold **Alt** for å plassere det uten å feste det til rutenettet.
- **Skjul** et element med **Del** eller øyeikonet i listen **Elementer**.
- **Angre** og **Gjør om** med **Ctrl+Z** og **Ctrl+Shift+Z**.
- For hvert element kan du sette farge, dekkevne, bakgrunn, størrelse, linjetykkelse, kontur og tekststørrelse og skriftvekt. Stigestigen har innstillinger for avstand, område, rullbue og streker.
- **Kopier til…** gir andre fartøytyper dette oppsettet. **Eksporter** lagrer oppsettet til en fil, og **Importer** laster inn et.
- **Tilbakestill til standard** setter alle elementene tilbake for den fartøytypen.
- **Legg til verdi** setter en hvilken som helst telemetriverdi på HUD-en.

Trykk **Ferdig** for å gå ut av redigeringen.

![HUD-oppsettredigeringen for en multikopter, med listen Elementer til høyre](https://docs.uavmatrix.com/nb/assets/images/hud-editor-59a3ebfb04838abf185f135ee482b21d.webp)

![HUD-ens høyreklikkmeny](https://docs.uavmatrix.com/nb/assets/images/hud-menu-3b5f5cbbaaa982d950c8984bd23869b6.webp)

## Høyreklikk på kartet

Høyreklikk hvor som helst på kartet. Øverst i menyen vises koordinatene, og høyden og peilingen fra fartøyet. Valgene som krever et flygende fartøy, er gråtonet til et er tilkoblet.

| Valg | Hva det gjør |
| --- | --- |
| **Fly hit** | Sender fartøyet til dette punktet og beholder høyden. Forhåndsvisning først. |
| **Fly hit i høyde…** | Det samme, i en høyde du velger. |
| **Fly til koordinater…** | Skriv inn en posisjon å fly til. |
| **Sirkle her…** | Sirkle dette punktet: radius, retning, fart og høyde. Dra håndtaket på kartet for å endre radiusen. |
| **Ta av…** | Ta av og velg høyden. Forhåndsvisning først. |
| **Pek kameraet hit** | Sikt fartøyet og gimbalen mot dette punktet. **Pek kameraet mot koordinater…** gjør det samme for en posisjon du skriver inn. |
| **Ta bilde nå** og **Gimbal** | Utløs kameraet, eller se rett ned eller fremover. **Stopp peking** fjerner målet. |
| **Kameraets dekningsområde** | Tegn det kameraet ser, og ett dekningsområde per bilde for å sjekke overlapp. |
| **Sett hjem** | Sett hjem her, eller sett EKF-origo for å fly uten GPS. |
| **Hopp til oppdragspunkt** | Fortsett oppdraget fra ett av punktene i det. |
| **Interessepunkter** | Legg til et punkt her, slett punkter, eller lagre og last dem inn som en fil. |
| **Mål avstand herfra** | Klikk for å sette sluttpunktet. Klikk igjen eller trykk **Esc** for å fjerne det. |
| **Kopier koordinater** | Kopier posisjonen som desimalgrader eller grader, minutter og sekunder. |
| **Gjerdeavstand** | Tegn en ring ved geogjerdets radius rundt hjem. |
| **Simuler her** | Start en ArduPilot-simulator med hjem på dette stedet. |

![Høyreklikkmenyen på kartet uten tilkoblet fartøy](https://docs.uavmatrix.com/nb/assets/images/map-menu-46186684e4bb565df32594d26fe7e636.webp)

## Høyreklikk på et fartøy

Høyreklikk på et fartøy i flåtelisten for å åpne menyen. Valgene omfatter **Vis på kartet**, **Gjør aktiv**, **Fest HUD**, **Oppsett**, **Parametere**, **Video**, **Navn og farge**, ikonstil og -størrelse, **Fartøyetiketter** og gruppering.

## Kartoverlegg

Fanen **Kart** på høyre kant styrer hva som tegnes på kartet. Se [Innstillingspanelene › Kart](https://docs.uavmatrix.com/nb/mavcraft/settings/#map) for hele listen. De mest brukte overleggene er:

- **Retningslinjer:** hver linje har sin egen farge og vises bare når den er nyttig.

  - **Kurs** (rød): dit nesen peker.
  - **Navigasjon** (grønn, mens armert): kursen autopiloten ønsker.
  - **Waypoint** (oransje, mens armert): peilingen til gjeldende waypoint.
  - **Kurs over bakken** (svart, over 1 m/s): retningen fartøyet faktisk beveger seg i.
  - **Sving** (turkis): buen fartøyet flyr i med gjeldende fart og krengning.

- **Forklaring:** en liten nøkkel som navngir hver linjefarge. Skjul den uten å skjule linjene.

- **Vindpil:** vindretningen og -farten ved siden av fartøyet, fra dets eget vindestimat.

- **Andre fartøy:** tegn linjer også på andre flåtefartøy: av, valgte eller alle.

- **Fartøyetiketter:** vis en etikett over hvert fartøy med navn, modus, høyde, fart, batteri eller forbindelse. Velg **Av**, **Flåte** eller **Alltid**.

- **Luftrom og flyplasser:** vis flyplasser og deres ringer, og sjekk oppdrag mot dem. Luftromsdata krever en openAIP-nøkkel, og flyplasslisten lastes ned ved første bruk.

- **Grunnkart:** velg leverandør, gate- eller satellittype, og en mørk stil der leverandøren har en.

> **Kartfliser**
>
> Grunnkartet laster fliser fra leverandøren du velger. Har du ingen internettforbindelse, last ned et frakoblet område under **Kart › Frakoblede kart** før du drar ut, eller bruk en flisserver du selv eier.

Source: https://docs.uavmatrix.com/nb/mavcraft/fly/
