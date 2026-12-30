# Vloot

> Gebruik het paneel Vloot in de weergave Vliegen van MavCraft GCS om meerdere drones te selecteren, aan te sturen en te laten vliegen, een formatie te leiden en één plan naar een vloot te sturen.

MavCraft GCS is in alpha. Reken op fouten, en test elke nieuwe werkwijze zorgvuldig voordat u erop vertrouwt.

Het paneel **Vloot** toont elk voertuig dat u met MavCraft GCS hebt gekoppeld. Kies er één of meerdere uit en stuur ze daarna commando's, laat ze in formatie vliegen of geef ze hetzelfde plan.

## Het paneel Vloot

![Het paneel Vloot in de weergave Vliegen met vier voertuigen: Copter 1 is actief en gescherpt op 42 m met 76 procent accu; Copter 2 is ook gescherpt en geselecteerd; Copter 3 is ontwapend in Loiter met een accuwaarschuwing; Copter 4 is gescherpt met een verouderde link. De opdrachtbalk staat onderaan het paneel](https://docs.uavmatrix.com/img/mavcraft/fleet-panel.webp)

Elke rij toont één voertuig:

- De naam, met **Actief** en een kroon bij het actieve voertuig.
- De vluchtmodus, hoogte boven start en afstand tot start, of een waarschuwing zoals *Accu op 31%*.
- **Gescherpt** of **Ontwapend**, het accuniveau, en een stip voor de link: groen wanneer de data actueel is, oranje wanneer die verouderd is, rood wanneer de link is verloren.

De kop van het paneel toont hoeveel voertuigen er zijn geselecteerd, van het totaal.

## Een voertuig selecteren en actief maken

- Klik op een rij om dat voertuig te selecteren. Shift-klik of Ctrl-klik voegt een voertuig aan de selectie toe.
- Dubbelklik op een rij, of druk op Enter, om dat voertuig **actief** te maken. De HUD, Setup en Parameters volgen het actieve voertuig, tenzij u de HUD aan één voertuig houdt met **HUD op dit voertuig houden**.
- **Alles selecteren** kiest elk voertuig. **Wissen** leegt de selectie.
- Met twee of meer geselecteerde voertuigen geeft **Opslaan als groep** de selectie een naam. Opgeslagen groepen verschijnen als chips boven de rijen: klik op een chip om de leden te selecteren, en gebruik de verwijderknop om de groep te verwijderen.
- Klik met de rechtermuisknop op een rij om het menu te openen.

![Het rechtermuisknopmenu voor Copter 2 in het paneel Vloot: Tonen op kaart, Activeren, HUD op dit voertuig houden, Volg mij, Een formatie leiden, Setup, Parameters, Video, Naam en kleur, Voertuigpictogram, Voertuiglabels, Groepen, Modus, Terugkeren naar start, Landen, Stoppen en vasthouden, Verbreken en Ontkoppelen](https://docs.uavmatrix.com/img/mavcraft/fleet-menu.webp)

Het menu heeft deze acties voor één voertuig:

- **Tonen op kaart** centreert de kaart op het voertuig en volgt het.
- **Activeren**, **HUD op dit voertuig houden**, **Setup**, **Parameters** en **Video**.
- **Volg mij…** en **Een formatie leiden**.
- **Naam en kleur**, **Voertuigpictogram**, **Voertuiglabels** en **Groepen**.
- **Modus**, **Terugkeren naar start**, **Landen** en **Stoppen en vasthouden**, die alleen dit voertuig aansturen.
- **Verbreken** stopt met luisteren naar het voertuig, maar houdt het gekoppeld. **Ontkoppelen** verwijdert het uit de vloot.

## De selectie aansturen

De opdrachtbalk onderaan het paneel stuurt commando's naar de geselecteerde voertuigen. Is er niets geselecteerd, dan gaan ze naar de hele vloot, en het label zegt dat (*Commando, alle 4 voertuigen*).

![De opdrachtbalk van de vloot voor twee geselecteerde voertuigen: de knoppen Scherpzetten, Opstijgen, Missie, Modus, RTL, Landen en Ontwapenen naast elkaar; eronder een knop Formatie en een rode balk Ingedrukt houden om alles te stoppen](https://docs.uavmatrix.com/img/mavcraft/fleet-command-bar.webp)

De knoppen zijn **Scherpzetten**, **Opstijgen**, **Missie**, **Modus**, **RTL**, **Landen** en **Ontwapenen**. **Modus** toont eerst de vluchtmodi die alle doelen gemeen hebben, daarna de modi die sommige ervan hebben.

Elk commando opent eerst een voorbeeld voordat er iets wordt verstuurd. Het voorbeeld toont wat er met elk voertuig gebeurt, bijvoorbeeld *Landt hier vanaf 40 m*, en het noemt voertuigen die worden overgeslagen en waarom, zoals *Al ontwapend*. U kunt de hoogtes gespreid instellen, zodat elk voertuig een stap hoger klimt dan het vorige, en een starttijd in seconden instellen, zodat voertuigen na elkaar starten. Schuif om te versturen.

**Ingedrukt houden om alles te stoppen** stopt elk gescherpt voertuig waar het is. Houd de knop één seconde ingedrukt.

## Formatievlucht

Een formatie heeft één leider en wingmen. De leider vliegt zoals gewoonlijk, en de wingmen houden hun plaats rond de leider.

![Het dialoogvenster Vliegen in formatie met Copter 1 als leider, de V-vorm geselecteerd, afstand 15 m en hoogtelagen 5 m. Copter 2 is aangevinkt als wingman op laag 1 en 5 m hoger; Copter 3 is aangevinkt maar vliegt niet; Copter 4 is niet aangevinkt. Een schuifregelaar onderaan leest Schuif om te starten met 1 wingman](https://docs.uavmatrix.com/img/mavcraft/fleet-formation.webp)

Om een formatie te starten:

1. Selecteer de voertuigen, twee of meer, en kies **Formatie** in de opdrachtbalk. Of klik met de rechtermuisknop op een voertuig en kies **Een formatie leiden**.
2. Kies de **Leider**. Het actieve voertuig wordt eerst gekozen.
3. Kies een vorm: V-vorm, Lijn naast elkaar, Colonne, Echelon rechts, Echelon links, Ruit, Vierkant of Cirkel.
4. Stel de **Afstand** in, van 5 tot 200 m tussen naastliggende posities, en de **Hoogtelagen**, van 0 tot 20 m, zodat geen twee wingmen op dezelfde hoogte vliegen.
5. Vink de wingmen aan. Een wingman moet gescherpt zijn, vliegen en een positie hebben om mee te doen. Een voertuig dat niet klaar is, zegt waarom, zoals *Vliegt niet*.
6. Schuif om te starten.

Vanaf dat moment schakelen wingmen over naar Guided en volgen ze de positie en koers van de leider. Vliegen naar, Missie, Vasthouden, hoogte en snelheid die naar de groep worden gestuurd, gaan naar de leider, en de wingmen volgen die. Terugkeren, Landen en modus-wijzigingen gaan naar elk voertuig. Een wingman verlaat de formatie wanneer zijn modus verandert, of wanneer u hem een eigen commando stuurt. Vliegtuigen vliegen op een punt vóór hun plaats en versnellen of vertragen om dat punt te houden.

**Stoppen** in de formatiebalk, in het paneel Vloot, beëindigt de formatie. De wingmen blijven staan waar ze zijn, tot u ze een commando stuurt. Gaat de leider verloren of ontwapent hij, dan houdt elke wingman zijn positie.

## Één plan naar een vloot sturen

In de weergave Plannen stuurt de knop **Naar vloot** in de werkbalk één plan naar meerdere voertuigen, elk op de eigen route. Er zijn twee of meer voertuigen in de vloot nodig.

![De werkbalk van de weergave Plannen met de tabbladen Missie, Geofence en Rally, de knoppen Lezen en Schrijven, de knop Naar vloot met een groepspictogram, en een gedeeltelijk zichtbare knop Vliegen](https://docs.uavmatrix.com/img/mavcraft/fleet-to-fleet.webp)

Elk voertuig krijgt een eigen kopie van het plan. U kiest hoe de routes worden verdeeld:

- **Naast elkaar** geeft elk voertuig het hele plan, zijwaarts verschoven ten opzichte van het volgende, met een tussenruimte tussen de routes.
- **Lijnen verdelen** verdeelt de routepunten, zodat elk voertuig zijn eigen reeks meetlijnen vliegt.

U kunt ook de hoogtestap tussen voertuigen instellen, de starttijd in seconden, en de afstand waarop de routes uit elkaar moeten blijven. Voordat er iets wordt verstuurd, controleert MavCraft de routes onderling in de tijd. Het waarschuwt als twee voertuigen dichter bij elkaar komen dan die minimale afstand.

## Een drone toevoegen

![De kop van het paneel Vloot: de titel Vloot, een teller van 2 van 4 geselecteerd, de links Wissen en Alles selecteren, een knop + Toevoegen, en de pictogrammen minimaliseren en openen in een eigen venster](https://docs.uavmatrix.com/img/mavcraft/fleet-add.webp)

Klik in de kop van het paneel Vloot op **+ Toevoegen** om nog een voertuig te verbinden naast de voertuigen die al verbonden zijn. Voer het Connect ID, de UDP-poort, het TCP-adres of de USB-poort in. Hetzelfde formulier wordt geopend met **Voertuig toevoegen** in het paneel Verbindingen.

Voertuigen die MavCraft op een link hoort maar die niet in de vloot zitten, verschijnen onder **Nieuw voertuig gezien**. Alleen voertuigen die u toevoegt, krijgen commando's. Een voertuig dat hetzelfde systeem-ID deelt met een ander voertuig, vraagt u om een nieuw ID.

## Minimaliseren en losmaken

De kop van het paneel Vloot heeft ook twee knoppen:

- **Minimaliseren** verplaatst de vloot naar de navigatie.
- **Open de vloot in een eigen venster** toont het paneel in een apart venster. Selectie- en volginstellingen blijven gelijk tussen het hoofdvenster en het venster Vloot.

Voor de vluchtbedieningen die de geselecteerde voertuigen aansturen, zie [Vluchtbediening](https://docs.uavmatrix.com/nl/mavcraft/flight-controls/).

Source: https://docs.uavmatrix.com/nl/mavcraft/fleet/
