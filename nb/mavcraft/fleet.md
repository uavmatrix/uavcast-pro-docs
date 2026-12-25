# Flåte

> Bruk Flåte-panelet i Fly-visningen i MavCraft GCS til å velge, styre og fly flere droner, lede en formasjon og sende én plan til en flåte.

MavCraft GCS er i alfa. Regn med feil, og test alle nye arbeidsflyter nøye før du stoler på dem.

Panelet **Flåte** viser alle fartøyene du har paret med MavCraft GCS. Velg ett eller flere fartøy i det, og send dem deretter kommandoer, fly dem i formasjon eller gi dem den samme planen.

## Flåte-panelet

![Flåte-panelet i Fly-visningen med fire fartøy: Copter 1 er aktiv og armert på 42 m med 76 prosent batteri; Copter 2 er også armert og valgt; Copter 3 er avarmert i Sveve med en batterivarsel; Copter 4 er armert med en utdatert forbindelse. Kommandolinjen ligger nederst i panelet](https://docs.uavmatrix.com/img/mavcraft/fleet-panel.webp)

Hver rad viser ett fartøy:

- Navnet, med **Aktiv** og en krone på det aktive fartøyet.
- Flymodusen, høyden over hjem og avstanden til hjem, eller en advarsel som *Batteri på 31 %*.
- **ARMERT** eller **Avarmert**, batterinivået, og en prikk for forbindelsen: grønn når dataene er oppdaterte, gul når de er utdaterte, rød når forbindelsen er tapt.

Panelhodet viser hvor mange fartøy som er valgt, av totalen.

## Velg og gjør et fartøy aktivt

- Klikk på en rad for å velge fartøyet. Shift-klikk eller Ctrl-klikk legger et fartøy til i valget.
- Dobbeltklikk på en rad, eller trykk Enter på den, for å gjøre fartøyet **aktivt**. HUD-en, Oppsett og Parametere følger det aktive fartøyet, med mindre du holder HUD-en på ett fartøy med **Behold HUD på dette fartøyet**.
- **Velg alle** velger alle fartøyene. **Tøm** tømmer valget.
- Når to eller flere fartøy er valgt, gir **Lagre som gruppe** valget et navn. Lagrede grupper vises som brikker over radene: klikk på en brikke for å velge medlemmene, og bruk slettknappen på den for å fjerne gruppen.
- Høyreklikk på en rad for å åpne menyen.

![Høyreklikkmenyen for Copter 2 i Flåte-panelet: Vis på kartet, Gjør aktiv, Behold HUD på dette fartøyet, Følg meg, Led en formasjon, Oppsett, Parametere, Video, Navn og farge, Fartøyikon, Fartøyetiketter, Grupper, Modus, Retur til startpunkt, Land, Stopp og hold, Koble fra og Fjern paring](https://docs.uavmatrix.com/img/mavcraft/fleet-menu.webp)

Menyen har disse handlingene for ett fartøy:

- **Vis på kartet** sentrerer kartet på fartøyet og følger det.
- **Gjør aktiv**, **Behold HUD på dette fartøyet**, **Oppsett**, **Parametere** og **Video**.
- **Følg meg…** og **Led en formasjon**.
- **Navn og farge**, **Fartøyikon**, **Fartøyetiketter** og **Grupper**.
- **Modus**, **Retur til startpunkt**, **Land** og **Stopp og hold**, som bare gjelder dette fartøyet.
- **Koble fra** slutter å lytte til fartøyet, men beholder paringen. **Fjern paring** fjerner det fra flåten.

## Gi kommandoer til valget

Kommandolinjen nederst i panelet sender kommandoer til de valgte fartøyene. Når ingenting er valgt, sendes de til hele flåten, og etiketten sier det (*Kommando, alle 4 fartøy*).

![Kommandolinjen i Flåte for to valgte fartøy: knappene Armér, Avgang, Oppdrag, Modus, RTL, Land og Avarmér på rad; under dem en knapp Formasjon og en rød stolpe Hold for å stoppe alle](https://docs.uavmatrix.com/img/mavcraft/fleet-command-bar.webp)

Knappene er **Armér**, **Avgang**, **Oppdrag**, **Modus**, **RTL**, **Land** og **Avarmér**. **Modus** lister flymodusene alle målene deler, og deretter dem bare noen av dem har.

Hver kommando åpner en forhåndsvisning før noe sendes. Forhåndsvisningen sier hva som skjer med hvert fartøy, for eksempel *Lander her fra 40 m*, og den lister opp fartøy som hoppes over og hvorfor, for eksempel *Allerede avarmert*. Du kan forskyve høydene, slik at hvert fartøy stiger ett steg høyere enn det foran, og sette et startintervall i sekunder, slik at fartøyene starter etter hverandre. Sveip for å sende.

**Hold for å stoppe alle** stopper alle armerte fartøy der de er. Trykk og hold i ett sekund.

## Formasjonsflyging

En formasjon har én leder og vingmenn. Lederen flyr som vanlig, og vingmennene holder sine plasser rundt den.

![Dialogen Fly i formasjon med Kopter 1 som leder, V-formen valgt, avstand 15 m og høydelag 5 m. Copter 2 er krysset av som vingmann på lag 1 og 5 m høyere; Copter 3 er krysset av, men flyr ikke; Copter 4 er ikke krysset av. En glidebryter nederst viser Sveip for å starte med 1 vingmann](https://docs.uavmatrix.com/img/mavcraft/fleet-formation.webp)

Slik starter du en formasjon:

1. Velg fartøyene, to eller flere, og velg **Formasjon** på kommandolinjen. Eller høyreklikk på et fartøy og velg **Led en formasjon**.
2. Velg **Leder**. Det aktive fartøyet velges først.
3. Velg en form: V, Linje side om side, Kolonne, Echelon høyre, Echelon venstre, Diamant, Boks eller Sirkel.
4. Sett **Avstand**, fra 5 til 200 m mellom nabopunktene, og **Høydelag**, fra 0 til 20 m, slik at ingen to vingmenn flyr i samme høyde.
5. Kryss av vingmennene. En vingmann må være armert og flygende, med en posisjon, for å bli med. Et fartøy som ikke er klart, sier hvorfor, for eksempel *Flyr ikke*.
6. Sveip for å starte.

Fra da av bytter vingmennene til Guided og følger lederens posisjon og kurs. Fly til, Oppdrag, Hold, høyde og fart som sendes til gruppen, går til lederen, og vingmennene følger den. Retur, Land og endringer av modus går til hvert fartøy. En vingmann forlater formasjonen når modusen endres, eller når du sender den en egen kommando. Fastvingede fly flyr i et punkt foran plassen sin og øker eller reduserer farten for å holde den.

**Stopp** på formasjonslinjen i Flåte-panelet avslutter formasjonen, og vingmennene holder posisjonen der de er til du sender dem en kommando. Hvis lederen mister forbindelsen eller avarmeres, holder alle vingmennene posisjonen.

## Send én plan til en flåte

I Plan-visningen sender knappen **Til flåten** i verktøylinjen én plan til flere fartøy, hver på sin egen rute. Den krever to eller flere fartøy i flåten.

![Verktøylinjen i Plan-visningen med fanene Oppdrag, Gjerde og Samlingspunkt, knappene Les og Skriv, knappen Til flåten med et gruppeikon, og en delvis synlig knapp Fly](https://docs.uavmatrix.com/img/mavcraft/fleet-to-fleet.webp)

Hvert fartøy får sin egen kopi av planen. Du velger hvordan rutene fordeles:

- **Side om side** gir hvert fartøy hele planen, forskjøvet sideveis fra det neste, med et mellomrom mellom rutene.
- **Delte baner** fordeler waypointene, slik at hvert fartøy flyr sin egen del av kartleggingsbanene.

Du kan også sette høydetrinnet mellom fartøyene, startintervallet i sekunder og avstanden rutene må holde fra hverandre. Før noe sendes, sjekker MavCraft rutene mot hverandre over tid, og advarer hvis to fartøy kommer nærmere hverandre enn avstanden som skal holdes.

## Legg til en drone

![Overskriften i Flåte-panelet: tittelen Flåte, en teller 2 av 4 valgt, lenkene Tøm og Velg alle, en knapp + Legg til, og ikonene for minimer og åpne i eget vindu](https://docs.uavmatrix.com/img/mavcraft/fleet-add.webp)

Klikk på **+ Legg til** i Flåte-panelets overskrift for å koble til ett fartøy til ved siden av dem som allerede er tilkoblet. Skriv inn dets Connect ID, UDP-port, TCP-adresse eller USB-port. Det samme skjemaet åpnes med **Legg til fartøy** i panelet **Forbindelser**.

Fartøy som MavCraft hører på en forbindelse, men som ikke er i flåten, vises under **Nytt fartøy sett**. Bare fartøy du legger til, får kommandoer. Et fartøy som deler system-ID med et annet fartøy, ber deg om å gi det en ny ID.

## Minimer og vis i eget vindu

Overskriften i Flåte-panelet har også to knapper:

- **Minimer** flytter flåten inn i navigasjonen.
- **Åpne flåten i eget vindu** viser panelet i et eget vindu. Valget og innstillingene for å følge holdes i takt mellom hovedvinduet og Flåte-vinduet.

For kontrollene under flyging som virker på de valgte fartøyene, se [Flykontroller](https://docs.uavmatrix.com/nb/mavcraft/flight-controls/).

Source: https://docs.uavmatrix.com/nb/mavcraft/fleet/
