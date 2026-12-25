# Gadgets

> Lägg till gadgets i vyn Flyg i MavCraft GCS, använd snabbvärden, ändra utseendet på en gadget och bygg en kontrollpanel med egna åtgärdsknappar.

Gadgets är instrument du placerar i vyn Flyg: ett vred, en siffra, en stapel, en graf, en uppsättning snabbvärden eller en kontrollpanel med egna knappar. Du kan flytta, ändra storlek på, låsa och öppna i eget fönster vilken gadget som helst.

## Lägg till en gadget

![Menyn Gadget: färdiga paneler som Kontrollpanel och Batteri, Sparade paneler och Cockpits, en lista över föreslagna värden med deras typer och formuläret Anpassad med typerna Vred, Siffra, Stapel och Graf](https://docs.uavmatrix.com/img/mavcraft/gadget-add.webp)

1. Klicka på **Gadget** uppe till höger i vyn Flyg.

2. Välj i menyn:

   - **Kontrollpanel**, **Flygkontroller**, **Nyttolastkontroll**, **Närhet** och **Batteri** är färdiga paneler.
   - **Sparade paneler** och **Cockpits** innehåller paneler och kort du sparat tidigare.
   - **Föreslagna** listar vanliga värden, till exempel Lufthastighet, Markhastighet, Höjd, Stigningshastighet och Batterispänning. Välj ett för att lägga till det.
   - **Anpassad** lägger till vilket värde som helst. Sök efter det, till exempel `servo3` eller `ekf vel`, välj sedan typ: **Vred**, **Siffra**, **Stapel** eller **Graf**, och välj **Lägg till gadget**.

Högerklicka på en gadget för att öppna dess meny:

- **Redigera…** ändrar vad den visar, dess intervall och dess varningsnivåer.
- **Stil** och **Utseende…** ändrar hur den ser ut (se nedan).
- **Duplicera**, **Lås position**, **Öppna i ett eget fönster** och **Ta bort**.

Dra en gadget för att flytta den. En låst gadget kan inte flyttas förrän du låser upp den.

## Snabbvärden

**Snabbvärden** är en liten lista med värden, ett per rad, som du väljer själv. Använd den för att följa de få siffror du bryr dig mest om.

- Lägg till ett värde med **Lägg till värde…**, eller stjärnmarkera ett i sidopanelen **Status**. Stjärnmarkerar du ett värde i Status visas det här.
- Ta bort ett värde med **Ta bort värde**, och ta bort hela gadgeten med **Ta bort gadget**.
- En tom gadget säger *Lägg till ett värde, eller stjärnmarkera ett i statuslådan*.

## Utseende

Högerklicka på en gadget och välj **Utseende…** för att ändra dess utseende. Panelen har dessa inställningar:

![Panelen Utseende för en vredgadget, med inställningarna Bakgrund, Text, Färg och Skala samt knapparna Återställ och Använd på alla reglage längst ner](https://docs.uavmatrix.com/img/mavcraft/gadget-appearance.webp)

- **Bakgrund:** opacitet, oskärpa, kant och skugga.
- **Text:** visa namnet, textkontur, ljusstyrka för namnet, ljusstyrka för värdet och storlek på värdet.
- **Färg:** accentfärgen, från de tio färgerna på panelen (orange är temafärgen).
- **Skala:** visa skalsiffror, ljusstyrka och storlek för axeltexten, och spåret.

Klicka på **Återställ** för att gå tillbaka till standardutseendet. Klicka på **Använd på alla reglage** för att ge varje gadget, och nya, det här utseendet.

## Kontrollpanel

![Kontrollpanelgadgeten med sina standardknappar: Återvänd, Landa, Håll, Starta uppdrag, Armera och Avarmera](https://docs.uavmatrix.com/img/mavcraft/gadget-control-panel.webp)

En kontrollpanel är en grupp knappar som skickar kommandon till farkosten. Använd den för de åtgärder du upprepar: återvänd, landa, håll, starta ett uppdrag, armera, byt läge eller ställ in en utgång.

### Lägg till och redigera knappar

Högerklicka på panelen och välj **Lägg till knapp**. Högerklicka på en knapp för att redigera, duplicera, flytta eller ta bort den. Varje knapp har:

- **Åtgärd:** återvänd, landa, håll, starta uppdrag, starta, armera, avarmera, flygläge, ställ in servo, relä, extrafunktion, ta bild eller ändra hastighet.
- **Etikett, ikon och färg**, och en titel för panelen.
- **Bekräftelse:** hur knappen frågar innan den skickar. Välj **Direkt**, **2 klick** (klicka, och klicka sedan igen inom 3 sekunder), **Håll** (tryck och håll tills knappen fylls) eller **Skjut** (skjut över för att skicka).

Vissa åtgärder kräver alltid en bekräftelse. Medan farkosten är armerad kan en knapp fråga efter mer.

Varje knapp visar varför den är avstängd när den inte kan användas, till exempel *Ingen farkost ansluten*, *Farkosten är inte armerad*, eller *Den här farkosten har inget sådant kommando*.

### Knappar och byte av farkost

En knapp är inställd för den farkost den gjordes för. Om du väljer en annan farkosttyp visar knappen **Inställd för ..., inte för den här ...** och väntar. Klicka på den för att koppla om den, kontrollera inställningarna och tryck sedan på **Klar** för att använda den på den här farkosten.

Paneler du gör sparas under **Sparade paneler**, så att du kan lägga till dem igen efter att du stängt dem.

## Flygkontroller

**Flygkontroller** är en färdig panel med de vanliga flygknapparna: Pausa, Höjd, Hastighet och egna knappar. Den är ett bra ställe att börja på innan du bygger din egen kontrollpanel.

Source: https://docs.uavmatrix.com/sv/mavcraft/gadgets/
