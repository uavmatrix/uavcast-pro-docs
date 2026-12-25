# Vluchtbediening

> Gebruik de gadget Vluchtbediening in de weergave Vliegen van MavCraft GCS om een voertuig te pauzeren of te laten doorgaan, de hoogte of snelheid te wijzigen, een landing af te breken en een gestopte missie te hervatten.

MavCraft GCS is in alpha. Reken op fouten, en test vluchtcommando's zorgvuldig voordat u erop vertrouwt.

De gadget **Vluchtbediening** is een kleine rij knoppen tijdens de vlucht in de weergave Vliegen. Hij stuurt de voertuigen die u in het paneel [Vloot](https://docs.uavmatrix.com/nl/mavcraft/fleet/) hebt geselecteerd, of het actieve voertuig als er niets is geselecteerd.

## De gadget Vluchtbediening

![De rij Vluchtbediening: een oranje knop Pauzeren, een hoogteknop met 42 m en een pijl omhoog en omlaag, en een snelheidsknop met 6,5 m/s en een meter. De rij heeft een donkere, afgeronde achtergrond](https://docs.uavmatrix.com/img/mavcraft/flight-controls-row.webp)

De rij is een gadget in de weergave Vliegen. Hij staat rechtsboven, net links van **+ Gadget**, en de weergave Vliegen begint er één keer mee. De knoppen tonen live waarden: de hoogte en de snelheid van het voertuig dat u bestuurt.

- Verwijder hem zoals elke gadget. Wilt u hem terugzetten, kies dan **Gadget** en daarna **Vluchtbediening**. Er is één rij per weergave Vliegen.
- Verplaats, stijl of vergrendel hem zoals elke andere gadget. De rij krijgt zijn breedte van zijn knoppen en kan niet worden vergroot of verkleind.
- Klik met de rechtermuisknop op de rij en kies **Vluchtbediening bewerken** om knoppen toe te voegen, te verwijderen of te verslepen. U kunt ook eigen actieknoppen toevoegen, die met dezelfde bevestiging werken als een bedieningspaneel.
- Elk soort voertuig heeft zijn eigen lijst: copters, vliegtuigen, VTOL-vliegtuigen, rovers en boten, onderwatervoertuigen en andere voertuigen. **Herstellen voor ...** zet één lijst terug naar de standaard.

De rij toont de ingebouwde bedieningen hieronder. Een bediening verschijnt alleen wanneer de geselecteerde voertuigen die kunnen gebruiken.

| Bediening | Wordt getoond wanneer | Werkt wanneer |
| --- | --- | --- |
| Pauzeren, daarna Doorgaan | Het voertuig heeft een Hold-modus | Pauzeren: het is gescherpt en niet gepauzeerd. Doorgaan: het is gepauzeerd |
| Hoogte | Het voertuig kan van hoogte veranderen | Het is gescherpt en vliegt |
| Snelheid | Het voertuig kan van snelheid veranderen | Het is gescherpt |
| Straal | Het voertuig is een vliegtuig | Altijd |
| Landing afbreken | Het actieve voertuig vliegt een landing in een missie | Altijd |

## Pauzeren en doorgaan

![De rij Vluchtbediening terwijl een voertuig gepauzeerd is: de knop Pauzeren is veranderd in een oranje knop Doorgaan met een afspeelpictogram, gevolgd door de hoogteknop met 42 m en de snelheidsknop met 6,5 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-paused.webp)

**Pauzeren** stopt de geselecteerde voertuigen waar ze zijn. In een missie zet **Doorgaan** de missie weer voort. Terwijl een voertuig gepauzeerd is, wordt de knop Pauzeren **Doorgaan**, en de knop blijft gemarkeerd.

Als de vluchtmodus van het voertuig op de plek kan stoppen, houdt Pauzeren het in die modus. In andere modi schakelt Pauzeren het voertuig over naar zijn Hold-modus. Doorgaan vraagt om een voorbeeld en een schuifbeweging, net als de andere commando's die naar het voertuig worden gestuurd.

Pauzeren vraagt standaard om een tweede klik. U kunt dat wijzigen in **Vluchtbediening bewerken**.

## Hoogte wijzigen

![Het paneel Hoogte wijzigen: een weergave Nu 42 m, een minknop, een veld met 42 en de eenheid m, een plusknop, de regel Boven start, en een oranje knop met de tekst Naar 42 m](https://docs.uavmatrix.com/img/mavcraft/flight-controls-altitude.webp)

Klik op de hoogteknop om **Hoogte wijzigen** te openen. Het paneel toont de huidige hoogte als **Nu**, en het doel boven start in de eenheid die u gebruikt. Stel het in met de knoppen **−** en **+**, of typ het in, en druk daarna op de knop **Naar** met de nieuwe hoogte. Is het doel gelijk aan de huidige hoogte, dan zegt het paneel dat, en is de knop uit.

Bij meerdere geselecteerde voertuigen begint het paneel bij het hoogste. Het commando gaat via hetzelfde voorbeeld als de andere vlootcommando's, zodat u elk voertuig kunt controleren voordat u schuift om te versturen.

De hoogte kan ook met een vaste stap per klik worden ingesteld, in plaats van het paneel te openen. Kies daarvoor **Stappen** in **Vluchtbediening bewerken**.

## Snelheid wijzigen

![Het paneel Grondsnelheid: een weergave Nu 6,5 m/s, een minknop, een veld met 7 en de eenheid m/s, een plusknop, en een oranje knop met de tekst Instellen op 7 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-speed.webp)

Klik op de snelheidsknop om het snelheidspaneel te openen. Het heet **Grondsnelheid** voor de meeste voertuigen, of **Luchtsnelheid** voor vliegtuigen, en toont de huidige waarde als **Nu**. Stel het doel in met **−** en **+**, of typ het in, en druk daarna op **Instellen** met de nieuwe snelheid.

Een snelheidswijziging wordt alleen overgenomen in Auto of Guided. In elke andere modus waarschuwt het voorbeeld dat de wijziging *Niet overgenomen in ...* is. Wijzig dus eerst de modus.

## Straal (vliegtuigen)

De knop **Straal** verschijnt alleen voor vliegtuigen. Hij stelt de cirkelstraal in die vliegtuigen vliegen wanneer ze cirkelen, in Loiter, Guided, Terugkeren en bij missie-loiters. Stel hem ook vóór het opstijgen in.

## Hier cirkelen

**Hier cirkelen** staat niet op de rij. Klik met de rechtermuisknop op een punt op de kaart en kies **Hier cirkelen…**. Een kaart vraagt om de straal, de richting, de snelheid en de hoogte. Een cirkel op de kaart toont de baan, die u kunt slepen om het formaat aan te passen.

Alleen voertuigen die rond een punt kunnen cirkelen, bieden dit aan. Bij een copter gaat de gashendel in de cirkelmodus nog steeds omhoog en omlaag, dus houd hem in het midden terwijl het voertuig cirkelt. Het voorbeeld zegt wanneer een voertuig eerst in Guided naar het midden vliegt en daarna naar de cirkel.

## Landing afbreken

**Landing afbreken** verschijnt alleen terwijl het actieve voertuig het landingsdeel van een missie vliegt. Het is een doorstart: het voertuig klimt naar de afbreekhoogte van de landing en vliegt de landing opnieuw. Standaard vraagt het om een tweede klik.

De knop verschijnt alleen voor voertuigen die een doorstart kunnen maken, zoals ArduPlane en QuadPlane.

## Missie hervatten

**Missie hervatten** is een kaart in de weergave Vliegen. Ze verschijnt nadat een missie is gestopt, bijvoorbeeld na Terugkeren, Landen of ontwapenen, en ze houdt bij waar het voertuig is gestopt:

- Zolang het voertuig nog gescherpt is, biedt de kaart **Missie doorgaan bij WP** en een routepuntnummer aan.
- Zodra het voertuig ontwapend is, kiest u **Hervatten vanaf** een routepunt met een teller. De kaart kan daarna **Missie uploaden vanaf WP** en zeggen *Scherp het voertuig, start daarna de missie*.
- Als het voertuig na het laatste routepunt is geland, zegt de kaart *Geland na het laatste routepunt* en vraagt of de missie van het voertuig moet worden verwijderd. **Behouden** laat hem daar staan.

Hervatten slaat de routepunten over die al zijn gevlogen, en behoudt de instellingen voor opstijgen, snelheid en camera uit het plan.

Source: https://docs.uavmatrix.com/nl/mavcraft/flight-controls/
