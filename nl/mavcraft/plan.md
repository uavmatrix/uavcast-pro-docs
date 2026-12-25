# Weergave Plannen

> Bouw een missie in de weergave Plannen van MavCraft GCS, schrijf die naar het voertuig, start of hervat die, controleer de statistieken, voeg survey-patronen en geofences toe, en sla de kaart in de cache op voor offline vliegen.

In de weergave Plannen bouwt u een missie: de routepunten, en de items voor opstijgen, landen en terugkeren die een voertuig vliegt. Open haar via de knop **Plannen** in het linkerpaneel.

> **Alpha-software**
>
> MavCraft GCS is in alpha. Controleer elke missie op de kaart en in de lijst voordat u hem schrijft, en test hem eerst in de simulator.

## Overzicht

![De weergave Plannen: de kaart bovenaan met een missie van zes items over satellietbeelden van Mestia, Georgië, en de missielijst in een paneel eronder, met de knop Schrijven en de tabbladen Missie, Geofence en Rally in de werkbalk](https://docs.uavmatrix.com/img/mavcraft/plan-overview.webp)

De kaart vult het bovenste deel van het scherm. De **missielijst** loopt langs de onderkant: één rij per item, met het commando, de parameters, de positie, de hoogte en het referentiekader, en de afstand, helling, peiling en geschatte tijd vanaf het vorige item. De eerste rij, **Start**, is er altijd.

U kunt plannen zonder voertuig. Voeg routepunten toe, verplaats ze en sla ze op zonder dat er iets is verbonden. **Lezen** en **Schrijven** hebben een voertuig nodig dat MavCraft kan zien, dus die blijven grijs totdat er een is verbonden. Een plan dat u hebt gewijzigd, toont een marker **Niet opgeslagen**.

## Een missie maken

- **Een routepunt toevoegen:** klik op de kaart. Het routepunt komt aan het eind van de missie, op de standaardhoogte en het referentiekader die in de werkbalk zijn ingesteld.
- **Andere items toevoegen:** gebruik **+Takeoff**, **+Waypoint**, **+Land** of **+RTL** in de werkbalk, of gebruik de knop **+** op een rij om er een item na toe te voegen.
- **Een rij bewerken:** wijzig het commando in de lijst, of typ de waarden in de rij.
- **Volgorde wijzigen:** sleep een rij aan zijn greep naar een nieuwe plek in de lijst. U kunt ook een rij selecteren en de pijlen **Omhoog verplaatsen** en **Omlaag verplaatsen** gebruiken.
- **Verwijderen:** selecteer een rij en druk op **Delete**, of gebruik de verwijderknop op de rij.

Start blijft altijd eerst. Een routepunt op 0° 0° heeft geen positie: MavCraft markeert het als zodanig, omdat ArduPilot het zou vliegen als „waar het voertuig nu is”. Klik op de marker van die rij en sleep hem naar de gewenste plek.

## De missie naar het voertuig schrijven

![Close-up van de rijen van de missielijst, met de chip Geschreven naar voertuig 1, de knoppen Lezen en Schrijven erboven, en de kolommen Commando, P1 tot P4, Lat, Lon en Alt](https://docs.uavmatrix.com/img/mavcraft/plan-mission-list.webp)

Druk op **Schrijven** in de werkbalk om de missie naar het verbonden voertuig te sturen. **Lezen** doet het omgekeerde: het laadt de missie van het voertuig op de kaart.

![De werkbalk van Plannen met de tabbladen Missie, Geofence en Rally, een groene chip met de tekst Geschreven naar voertuig 1, 6 items, 19:16, en de knoppen Lezen en Schrijven](https://docs.uavmatrix.com/img/mavcraft/plan-write-chip.webp)

De chip naast de knoppen zegt wat het voertuig heeft:

- **Schrijven naar voertuig, met een voortgangsbalk:** de items worden verstuurd. De chip telt ze terwijl ze worden verzonden.
- **Geschreven naar voertuig, met het aantal items en de tijd:** het voertuig heeft dit plan.
- **Nog niet op het voertuig:** het plan op het scherm is gewijzigd sinds het is geschreven of gelezen. Druk op **Schrijven** om het te versturen.
- **Heeft een ander plan:** het plan van het voertuig is vervangen vanaf een ander grondstation of een script. Lees het, of schrijf dit plan.
- **Niet geschreven, met een reden:** het voertuig heeft een item geweigerd. De reden noemt wat er mis is, bijvoorbeeld „ongeldig item” of „het referentiekader van de hoogte wordt niet ondersteund”. Klik op het bericht om het item te selecteren waar het over gaat, wijzig het, en schrijf opnieuw.

## Een missie starten

Start de geschreven missie vanuit het gedeelte **Acties** van het paneel **Voertuig** in de weergave Vliegen. Missie starten vraagt om een bevestiging voordat die begint. **Activeren en missie starten** scherpt het voertuig eerst, als het niet gescherpt is.

- **Missie hervatten:** als het voertuig halverwege is gestopt, bijvoorbeeld na RTL of een landing, biedt de kaart **Missie hervatten** in de weergave Vliegen aan om verder te gaan vanaf een routepunt dat u kiest. Verplaats het routepunt met de pijlen, en ga daarna verder. Is er nog geen routepunt bereikt, dan zegt de kaart dat de missie vanaf het begin start.
- **Landing afbreken:** terwijl het voertuig gescherpt is, in AUTO en een landingsitem vliegt, verschijnt **Landing afbreken**. Het laat het voertuig klimmen naar de afbreekhoogte van de landing en de landing opnieuw vliegen. Het geldt alleen voor ArduPlane en QuadPlane.
- **Snelheid wijzigen:** de weergave Vliegen kan de kruissnelheid tijdens de vlucht wijzigen. ArduPlane neemt die over in AUTO, GUIDED of AVOID_ADSB. Copter neemt die over in AUTO, GUIDED, RTL, FOLLOW of AVOID_ADSB. Een sprong van 5 m/s of meer omhoog vraagt om een bevestiging.
- **Hier cirkelen:** klik met de rechtermuisknop op een punt op de kaart en kies **Hier cirkelen…** om de straal, richting, snelheid en hoogte in te stellen. Er is een vliegend voertuig nodig dat kan cirkelen.

## Missiestatistieken

Het aantal items aan het eind van de werkbalk opent het paneel met missiestatistieken (de tooltip luidt „Missiestatistieken tonen”). Het berekent wat de missie kost voordat u ermee vliegt.

![De groep Vliegtijd van het paneel met missiestatistieken: totaal 12:23, kruisvlucht 11:18, klimmen 0:12, dalen 0:53, vasthouden en wachttijd 0:00 en terugkeer naar start 0:00](https://docs.uavmatrix.com/img/mavcraft/plan-stats-flight-time.webp)

- **Vliegtijd:** het totaal, en hoeveel daarvan kruisvlucht, klimmen, dalen, vasthouden en wachttijd, en de terugkeer naar start is.
- **Route:** de afstand, hoeveel daarvan naar start wordt gevlogen, het verst verwijderde punt van start, en de hoogte boven start en boven de grond.
- **Accu:** de gebruikte lading en wat er bij de landing overblijft. Dit heeft de accucapaciteit nodig die is ingesteld onder **Setup › Accu**. De gemiddelde stroom komt van de vluchten van dit voertuig van een minuut of langer, of u kunt uw eigen waarde typen.
- **Overig:** het aantal fotoitems, hoe de missie eindigt, en de klim- en daalsnelheden.

De hoogtes boven de grond hebben de terreinhoogte nodig, ingesteld onder **Kaartinstellingen**. Zonder die telt MavCraft terreinhoogtes als hoogtes boven start.

## Survey, geofence en rally

- **+Survey:** voegt een meetpatroon toe. **Raster** vliegt banen heen en weer over een gebied. **Corridor** vliegt banen langs een weg, rivier of hoogspanningslijn. **Structuur** vliegt ringen rond een gebouw of toren, laag voor laag. Een voertuigtype dat geen meetmissies kan vliegen, toont deze opties als niet beschikbaar.
- **Geofence:** het tabblad **Geofence** tekent keep-in- en keep-out-gebieden en cirkels. Keep-in-gebieden zijn de plekken waar het voertuig moet blijven. Keep-out-gebieden zijn de plekken waar het niet mag komen. Stel in het paneel **Veiligheid** in wat het voertuig doet bij de geofence. Zie [Instellingenpanelen](https://docs.uavmatrix.com/nl/mavcraft/settings/).
- **Rally:** het tabblad **Rally** voegt rally-punten toe. Klik op de kaart om elk punt te plaatsen.

![Het tabblad Geofence van de werkbalk Plannen, met de knoppen Lezen en Schrijven, de vier knoppen Keep-in-gebied, Keep-in-cirkel, Keep-out-gebied en Keep-out-cirkel, en de melding dat er nog geen zones zijn ingesteld](https://docs.uavmatrix.com/img/mavcraft/plan-fence-tab.webp)

De tabbladen Geofence en Rally hebben hun eigen knoppen **Lezen**, **Schrijven**, **Laden** en **Opslaan**.

## Deze missie in de cache opslaan voor gebruik offline

**Deze missie in de cache opslaan** (het wolkpictogram in de werkbalk) downloadt de kaarttegels en het terrein rond de missie, zodat u hem kunt vliegen zonder internet. Een stip op de knop toont of het gebied is opgeslagen in de cache (groen) of deels (oranje). Het offline-preflight-item, onder **Plannen › Deze missie in de cache opslaan**, toont wat ontbreekt.

Source: https://docs.uavmatrix.com/nl/mavcraft/plan/
