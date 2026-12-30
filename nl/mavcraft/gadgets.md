# Gadgets

> Voeg gadgets toe aan de weergave Vliegen van MavCraft GCS, gebruik Snelle waarden, wijzig het uiterlijk van een gadget en bouw een bedieningspaneel met uw eigen actieknoppen.

Gadgets zijn instrumenten die u in de weergave Vliegen plaatst: een meter, een getal, een balk, een grafiek, een set Snelle waarden, of een bedieningspaneel met uw eigen knoppen. U kunt elke gadget verplaatsen, het formaat wijzigen, vergrendelen en losmaken.

## Een gadget toevoegen

![Het menu Gadget: kant-en-klare panelen zoals Bedieningspaneel en Accu, Opgeslagen panelen en Cockpits, een lijst Voorgesteld met waarden en hun soort, en het formulier Aangepast met de soorten Meter, Getal, Balk en Grafiek](https://docs.uavmatrix.com/img/mavcraft/gadget-add.webp)

1. Klik rechtsboven in de weergave Vliegen op **Gadget**.

2. Kies uit het menu:

   - **Bedieningspaneel**, **Vluchtbediening**, **Payloadbediening**, **Nabijheid** en **Accu** zijn kant-en-klare panelen.
   - **Opgeslagen panelen** en **Cockpits** bevatten panelen en borden die u eerder hebt opgeslagen.
   - **Voorgesteld** toont veelgebruikte waarden, zoals Luchtsnelheid, Grondsnelheid, Hoogte, Klimsnelheid en Accuspanning. Kies er een om hem toe te voegen.
   - **Aangepast** voegt elke waarde toe. Zoek ernaar, zoals `servo3` of `ekf vel`, kies daarna de soort: **Meter**, **Getal**, **Balk** of **Grafiek**, en kies **Gadget toevoegen**.

Klik met de rechtermuisknop op een gadget om het menu te openen:

- **Bewerken…** wijzigt wat hij toont, zijn bereik en zijn waarschuwingsniveaus.
- **Stijl** en **Uiterlijk…** wijzigen hoe hij eruitziet (zie hieronder).
- **Dupliceren**, **Positie vergrendelen**, **Openen in een eigen venster** en **Verwijderen**.

Sleep een gadget om hem te verplaatsen. Een vergrendelde gadget kan niet worden verplaatst totdat u hem ontgrendelt.

## Snelle waarden

**Snelle waarden** is een kleine lijst met waarden, één per rij, die u zelf kiest. Gebruik hem om de paar getallen te volgen waar u het meest om geeft.

- Voeg een waarde toe met **Waarde toevoegen…**, of markeer er een in het paneel **Status** met een ster. Een waarde met ster in Status verschijnt hier.
- Verwijder een waarde met **Waarde verwijderen**, en verwijder de hele gadget met **Gadget verwijderen**.
- Een lege gadget zegt *Voeg een waarde toe, of markeer er een met een ster in het paneel Status*.

## Uiterlijk

Klik met de rechtermuisknop op een gadget en kies **Uiterlijk…** om het uiterlijk te wijzigen. Het paneel heeft deze instellingen:

![Het paneel Uiterlijk voor een meter-gadget, met de instellingen Achtergrond, Tekst, Kleur en Schaal, en de knoppen Herstellen en Op alle gadgets toepassen onderaan](https://docs.uavmatrix.com/img/mavcraft/gadget-appearance.webp)

- **Achtergrond:** dekking, vervaging, rand en schaduw.
- **Tekst:** toon de naam, tekstomlijning, helderheid van de naam, helderheid van de waarde en grootte van de waarde.
- **Kleur:** de accentkleur, uit de tien kleuren op het paneel (oranje is de themakleur).
- **Schaal:** schaalgetallen, helderheid en grootte van de astekst, en het spoor.

Klik op **Herstellen** om terug te gaan naar de standaardlook. Klik op **Op alle gadgets toepassen** om elke gadget, en nieuwe gadgets, deze look te geven.

## Bedieningspaneel

![De gadget bedieningspaneel met de standaardknoppen: Terugkeren, Landen, Vasthouden, Missie starten, Scherpzetten en Ontwapenen](https://docs.uavmatrix.com/img/mavcraft/gadget-control-panel.webp)

Een bedieningspaneel is een groep knoppen die commando's naar het voertuig sturen. Gebruik het voor de handelingen die u herhaalt: terugkeren, landen, vasthouden, een missie starten, scherpzetten, de modus wijzigen, of een uitgang instellen.

### Knoppen toevoegen en bewerken

Klik met de rechtermuisknop op het paneel en kies **Knop toevoegen**. Klik met de rechtermuisknop op een knop om hem te bewerken, te dupliceren, te verplaatsen of te verwijderen. Elke knop heeft:

- **Actie:** terugkeren, landen, vasthouden, missie starten, opstijgen, scherpzetten, ontwapenen, vluchtmodus, servo instellen, relais, hulpfunctie, foto maken of snelheid wijzigen.
- **Label, pictogram en kleur**, en een titel voor het paneel.
- **Bevestigen:** hoe de knop vraagt voordat hij verstuurt. Kies **Direct**, **2 klikken** (klik, en klik daarna opnieuw binnen 3 seconden), **Ingedrukt houden** (houd ingedrukt tot de knop vol is) of **Schuiven** (schuif om te versturen).

Sommige acties hebben altijd een bevestiging nodig. Terwijl het voertuig gescherpt is, kan een knop er meer vragen.

Elke knop toont waarom hij uit staat wanneer hij niet kan worden gebruikt, bijvoorbeeld *Geen voertuig verbonden*, *Het voertuig is niet gescherpt*, of *Dit voertuig kent dit commando niet*.

### Knoppen en wijzigingen van voertuig

Een knop is ingesteld voor het voertuig waarvoor hij is gemaakt. Kiest u een ander voertuigtype, dan toont de knop **Instellen voor ..., niet deze ...** en wacht hij. Klik erop om hem opnieuw toe te wijzen, controleer de instellingen, en druk daarna op **Klaar** om hem op dit voertuig te gebruiken.

Panelen die u maakt, worden bewaard onder **Opgeslagen panelen**, zodat u ze opnieuw kunt toevoegen nadat u ze hebt gesloten.

## Vluchtbediening

**Vluchtbediening** is een kant-en-klaar paneel met de gebruikelijke vluchtknoppen: Pauzeren, Hoogte, Snelheid, en uw eigen knoppen. Het is een goede plek om te beginnen voordat u uw eigen bedieningspaneel bouwt.

Source: https://docs.uavmatrix.com/nl/mavcraft/gadgets/
