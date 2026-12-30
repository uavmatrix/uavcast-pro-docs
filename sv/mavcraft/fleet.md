# Flotta

> Använd panelen Flotta i vyn Flyg i MavCraft GCS för att välja, styra och flyga flera drönare, leda en formation och skicka en plan till en flotta.

MavCraft GCS är i alfa. Räkna med buggar, och testa noga alla nya arbetsflöden innan du litar på dem.

Panelen **Flotta** listar varje farkost du har parkopplat med MavCraft GCS. Välj en eller flera farkoster i den och skicka sedan kommandon till dem, flyg dem i formation eller ge dem samma plan.

## Panelen Flotta

![Panelen Flotta i vyn Flyg med fyra farkoster: Copter 1 är aktiv och armerad på 42 m med 76 procent batteri; Copter 2 är också armerad och vald; Copter 3 är avarmerad i Loiter med en batterivarning; Copter 4 är armerad med en inaktuell länk. Kommandofältet sitter längst ner i panelen](https://docs.uavmatrix.com/img/mavcraft/fleet-panel.webp)

Varje rad visar en farkost:

- Dess namn, med **Aktiv** och en krona på den aktiva farkosten.
- Dess flygläge, höjd över hem och avstånd till hem, eller en varning som *Batteri på 31%*.
- **ARMERAD** eller **Avarmerad**, dess batterinivå och en prick för länken: grön när datan är aktuell, gul när den är gammal, röd när länken är förlorad.

Panelhuvudet visar hur många farkoster som är valda, av det totala antalet.

## Välj och gör en farkost aktiv

- Klicka på en rad för att välja den farkosten. Skift-klicka eller Ctrl-klicka lägger till en farkost i urvalet.
- Dubbelklicka på en rad, eller tryck på Enter på den, för att göra farkosten **aktiv**. HUD:en, Inställning och Parametrar följer den aktiva farkosten, om du inte behåller HUD:en på en farkost med **Behåll HUD på den här farkosten**.
- **Markera alla** väljer varje farkost. **Rensa** tömmer urvalet.
- Med två eller fler farkoster valda ger **Spara som grupp** urvalet ett namn. Sparade grupper visas som brickor ovanför raderna: klicka på en bricka för att välja dess medlemmar, och använd dess knapp för att ta bort gruppen.
- Högerklicka på en rad för att öppna dess meny.

![Högerklicksmenyn för Copter 2 i panelen Flotta: Visa på kartan, Gör aktiv, Behåll HUD på den här farkosten, Följ mig, Led en formation, Inställning, Parametrar, Video, Namn och färg, Fordonsikon, Fordonsetiketter, Grupper, Läge, Återvänd till startplatsen, Landa, Stanna och håll, Koppla från och Avpara](https://docs.uavmatrix.com/img/mavcraft/fleet-menu.webp)

Menyn har dessa åtgärder för en farkost:

- **Visa på kartan** centrerar kartan på den och följer den.
- **Gör aktiv**, **Behåll HUD på den här farkosten**, **Inställning**, **Parametrar** och **Video**.
- **Följ mig…** och **Led en formation**.
- **Namn och färg**, **Fordonsikon**, **Fordonsetiketter** och **Grupper**.
- **Läge**, **Återvänd till startplatsen**, **Landa** och **Stanna och håll**, som bara gäller den här farkosten.
- **Koppla från** slutar lyssna på farkosten men håller den parkopplad. **Avpara** tar bort den ur flottan.

## Styr urvalet

Kommandofältet längst ner i panelen skickar kommandon till de valda farkosterna. Utan urval skickas de till hela flottan, och etiketten säger det (*Kommando, alla 4 farkoster*).

![Kommandofältet för flottan med två valda farkoster: knapparna Armera, Start, Uppdrag, Läge, RTL, Landa och Avarmera på en rad; under dem en knapp Formation och ett rött fält Håll för att stoppa alla](https://docs.uavmatrix.com/img/mavcraft/fleet-command-bar.webp)

Knapparna är **Armera**, **Start**, **Uppdrag**, **Läge**, **RTL**, **Landa** och **Avarmera**. **Läge** listar de flyglägen som alla mål delar, och sedan de som bara vissa har.

Varje kommando öppnar en förhandsvisning innan något skickas. Förhandsvisningen säger vad som händer med varje farkost, till exempel *Landar här från 40 m*, och listar eventuella farkoster som hoppas över och varför, till exempel *Redan avarmerad*. Du kan stega upp höjderna, så att varje farkost stiger ett steg högre än den föregående, och ange ett startintervall i sekunder, så att farkosterna startar en efter en. Skjut för att skicka.

**Håll för att stoppa alla** stoppar varje armerad farkost där den är. Tryck och håll i en sekund.

## Formationsflygning

En formation har en ledare och vingmän. Ledaren flyger som vanligt, och vingmännen håller sina platser runt den.

![Dialogrutan Flyg i formation med Copter 1 som ledare, V-formen vald, avstånd 15 m och höjdlager 5 m. Copter 2 är bockad som vingman på lager 1 och 5 m högre; Copter 3 är bockad men flyger inte; Copter 4 är inte bockad. Ett reglage längst ner visar Skjut för att starta med 1 vingman](https://docs.uavmatrix.com/img/mavcraft/fleet-formation.webp)

Så här startar du en formation:

1. Välj farkosterna, två eller fler, och välj **Formation** i kommandofältet. Eller högerklicka på en farkost och välj **Led en formation**.
2. Välj **Ledare**. Den aktiva farkosten väljs först.
3. Välj en form: V-form, Linje i sidled, Kolonn, Echelon höger, Echelon vänster, Diamant, Låda eller Cirkel.
4. Ställ in **Avstånd**, från 5 till 200 m mellan närliggande platser, och **Höjdlager**, från 0 till 20 m, så att inga två vingmän flyger på samma höjd.
5. Bocka i vingmännen. En vingman måste vara armerad och flygande, med en position, för att gå med. En farkost som inte är redo säger varför, till exempel *Flyger inte*.
6. Skjut för att starta.

Från och med då går vingmännen över till Guided och följer ledarens position och kurs. **Flyg till**, Uppdrag, Håll, höjd och hastighet som skickas till gruppen går till ledaren, och vingmännen följer efter. Återvänd, Landa och lägesändringar går till varje farkost. En vingman lämnar formationen när dess läge ändras eller när du skickar ett eget kommando till den. Flygplan flyger en punkt före sin plats och ökar eller minskar farten för att hålla den.

**Stoppa** i formationsfältet, i panelen Flotta, avslutar formationen, och vingmännen håller där de är tills du skickar dem ett kommando. Om ledaren tappas bort eller avarmeras håller varje vingman.

## Skicka en plan till en flotta

I vyn Planera skickar knappen **Till flottan** i verktygsfältet en plan till flera farkoster, var och en på sin egen rutt. Det krävs två eller fler farkoster i flottan.

![Verktygsfältet i vyn Planera med flikarna Uppdrag, Geofence och Samlingspunkter, knapparna Läs och Skriv, knappen Till flottan med en gruppikon och en delvis synlig knapp Flyg](https://docs.uavmatrix.com/img/mavcraft/fleet-to-fleet.webp)

Varje farkost får sin egen kopia av planen. Du väljer hur rutterna delas ut:

- **Sida vid sida** ger varje farkost hela planen, förskjuten i sidled från nästa, med ett mellanrum mellan rutterna.
- **Delade banor** delar ut vägpunkterna, så att varje farkost flyger sin egen del av karteringsbanorna.

Du kan också ställa in höjdsteget mellan farkosterna, startintervallet i sekunder och avståndet som rutterna måste hålla från varandra. Innan något skickas kontrollerar MavCraft rutterna mot varandra över tid och varnar om två farkoster kommer närmare än avståndet som ska hållas.

## Lägg till en drönare

![Rubriken i panelen Flotta: titeln Flotta, en räkning 2 av 4 valda, länkarna Rensa och Markera alla, en knapp + Lägg till och ikonerna för att minimera och öppna i eget fönster](https://docs.uavmatrix.com/img/mavcraft/fleet-add.webp)

Klicka på **+ Lägg till** i panelrubriken för att ansluta ytterligare en farkost bredvid de som redan är anslutna. Ange dess Connect ID, UDP-port, TCP-adress eller USB-port. Samma formulär öppnas av **Lägg till fordon** i sidopanelen Anslutningar.

Farkoster som MavCraft hör på en länk men som inte finns i flottan visas under **Ny farkost sedd**. Bara farkoster du har lagt till får kommandon. En farkost som delar system-ID med en annan farkost ber dig ge den ett nytt ID.

## Minimera och öppna i eget fönster

Panelrubriken för flottan har också två knappar:

- **Minimera** flyttar flottan till navigeringen.
- **Öppna flottan i ett eget fönster** visar panelen i ett separat fönster. Urval och följinställningar hålls synkade mellan huvudfönstret och fönstret Flotta.

För de flygkontroller som styr de valda farkosterna, se [Flygkontroller](https://docs.uavmatrix.com/sv/mavcraft/flight-controls/).

Source: https://docs.uavmatrix.com/sv/mavcraft/fleet/
