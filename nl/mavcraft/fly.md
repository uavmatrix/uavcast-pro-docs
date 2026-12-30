# Weergave Vliegen

> Gebruik de weergave Vliegen van MavCraft GCS: de HUD en de opties, de HUD-indelingseditor, rechtermuisklikmenu's op de kaart, HUD en voertuigen, en de richtingslijnen, labels en het luchtruim op de kaart.

In de weergave Vliegen volgt en bestuurt u een voertuig. De kaart vult het scherm. De HUD zit linksboven in een paneel, en de berichtenstrook loopt langs de onderkant. De bovenbalk toont de naam van het voertuig, de firmware, de scherpstatus, de vluchtmodus, de GPS-fix, de accu en de link.

![De weergave Vliegen met een verbonden copter: HUD linksboven, kaart, telemetriestrook linksonder en de paneeltabbladen rechts](https://docs.uavmatrix.com/img/mavcraft/fly-main.webp)

- **Linkerpaneel:** wissel tussen Vliegen, Plannen, Setup, Params en Tools. Logboeken, App en Help staan onderaan.
- **Rechterpaneel:** opent de instellingenpanelen van het voertuig. Zie [Instellingenpanelen](https://docs.uavmatrix.com/nl/mavcraft/settings/).
- **Telemetriestrook:** hoogte, grondsnelheid, klimsnelheid, koers, afstand tot start, routepunt, gas en stroom. Zet hem uit onder **Kaart › Telemetriestrook** als u een overzichtelijker kaart wilt.
- **Vluchtbediening** en **Gadget** (rechtsboven) voegen uw eigen instrumenten toe. Zie [Gadgets](https://docs.uavmatrix.com/nl/mavcraft/gadgets/).
- **Kaart of video in de hoofdweergave:** dubbelklik op het HUD- of videopaneel om het met de hoofdweergave te wisselen.

## HUD

De HUD is het cockpitscherm: kunstmatige horizon, pitchladder, koersband, snelheids- en hoogtebanden, en de statusitems. Sleep hem om te verplaatsen, en sleep een hoek om het formaat te wijzigen. Klik met de rechtermuisknop voor het menu.

Zet de HUD vast aan één voertuig met **HUD op dit voertuig houden** (in het rechtermuisklikmenu van het voertuig), zodat het kiezen van een ander voertuig de HUD niet verplaatst.

### HUD-opties

Klik met de rechtermuisknop op de HUD (of op de video) om het menu te openen:

| Optie | Wat het doet |
| --- | --- |
| **HUD-overlay: Volledig, Minimaal, Uit** | Hoeveel van de HUD over de video wordt getekend. |
| **Hoofdweergave: Kaart of Video** | Welke weergave het scherm vult. |
| **HUD-indeling bewerken…** | Verplaats, wijzig het formaat van, verberg of stijl elk element. Zie hieronder. |
| **Gebruikersitems** | Voeg extra telemetriewaarden aan de HUD toe. |
| **Kleur van lucht en grond** | Wijzig de twee kleuren van de horizon, of zet ze terug. |
| **Celspanning van de batterij** | Toon volt per cel: uit, automatisch op basis van de spanning, of een ingesteld aantal cellen. |
| **Synthetisch zicht** | Toon het terrein achter de HUD, met de kaart erover heen gedrapeerd. |
| **Iconen tonen** | Toon of verberg de linkbalken en de markers voor start en routepunt. |
| **Snelheids- en hoogteschalen** | Snelheid van de grond of luchtsnelheid, en hoogte boven start of boven zeeniveau. |
| **HUD-items** | Toon of verberg elk item: koers, snelheid, hoogte, verbinding, afwijking dwarsbaan, roll en pitch, GPS, accu, accu 2, EKF, trillingen, pre-arm-status, aanvalshoek, wind, klok en autopilotberichten. |
| **Kaart en video wisselen** | Wissel de weergaven (druk op **V**). |
| **Volledig scherm** | Vul het venster met de HUD of video. |

Het menu heeft ook **Video** (kies een stream, neem hem op, of open hem in een eigen venster), **Streamstatistieken** en **Tik om gimbal te richten**. Deze staan op het tabblad Video in [Instellingenpanelen](https://docs.uavmatrix.com/nl/mavcraft/settings/#video).

### HUD-indelingseditor

Kies **HUD-indeling bewerken…** om de HUD te wijzigen. Elk type voertuig heeft zijn eigen indeling: multicopter, helikopter, vliegtuig, VTOL-vliegtuig, rover, boot, onderwatervoertuig en overig. Uw eerste wijziging geeft dat type zijn eigen indeling. Zonder verbonden voertuig toont de editor voorbeeldwaarden.

- **Verplaats** een element door het te slepen. **Wijzig het formaat** vanuit een hoek. Houd **Alt** ingedrukt om het te plaatsen zonder op het raster vast te klikken.
- **Verberg** een element met **Del** of het oogpictogram in de lijst **Elementen**.
- **Ongedaan maken** en **opnieuw** met **Ctrl+Z** en **Ctrl+Shift+Z**.
- Voor elk element kunt u de kleur, dekking, achtergrond, grootte, lijndikte, omlijning en tekstgrootte en -dikte instellen. De pitchladder heeft instellingen voor afstand, bereik, rollboog en streepjes.
- **Kopiëren naar…** geeft andere voertuigtypen deze indeling. **Exporteren** slaat de indeling op in een bestand, en **Importeren** laadt een indeling.
- **Standaard herstellen** zet elk element terug voor dat voertuigtype.
- **Waarde toevoegen** zet elke telemetriewaarde op de HUD.

Druk op **Klaar** om de editor te verlaten.

![De HUD-indelingseditor voor een multicopter, met de lijst Elementen rechts](https://docs.uavmatrix.com/nl/assets/images/hud-editor-59a3ebfb04838abf185f135ee482b21d.webp)

![Het rechtermuisklikmenu van de HUD](https://docs.uavmatrix.com/nl/assets/images/hud-menu-3b5f5cbbaaa982d950c8984bd23869b6.webp)

## Klik met de rechtermuisknop op de kaart

Klik met de rechtermuisknop ergens op de kaart. Bovenaan het menu staan de coördinaten en de hoogte en peiling vanaf het voertuig. Items die een vliegend voertuig nodig hebben, zijn grijs totdat er een is verbonden.

| Optie | Wat het doet |
| --- | --- |
| **Hier naartoe vliegen** | Stuurt het voertuig naar dit punt, met behoud van de hoogte. Eerst een voorbeeld. |
| **Hier naartoe vliegen op hoogte…** | Hetzelfde, op een hoogte die u kiest. |
| **Naar coördinaten vliegen…** | Typ een positie om naartoe te vliegen. |
| **Hier cirkelen…** | Cirkel dit punt: straal, richting, snelheid en hoogte. Sleep het handvat op de kaart om de straal te wijzigen. |
| **Opstijgen…** | Stijg op en kies de hoogte. Eerst een voorbeeld. |
| **Camera hierop richten** | Richt het voertuig en de gimbal op dit punt. **Camera richten op coördinaten…** doet hetzelfde voor een getypte positie. |
| **Nu een foto maken** en **Gimbal** | Activeer de camera, of kijk recht omlaag of vooruit. **Stoppen met richten** wist het doel. |
| **Cameravoetafdruk** | Teken wat de camera ziet, en één voetafdruk per foto om de overlap te controleren. |
| **Start instellen** | Stel de start hier in, of stel de EKF-oorsprong in om zonder GPS te vliegen. |
| **Naar missie-item springen** | Ga verder met de missie vanaf een van de items. |
| **Interessepunten** | Voeg hier een punt toe, verwijder punten, of sla ze op en laad ze als bestand. |
| **Afstand meten vanaf hier** | Klik om het eindpunt in te stellen. Klik opnieuw of druk op **Esc** om te wissen. |
| **Coördinaten kopiëren** | Kopieer de positie als decimale graden of graden, minuten en seconden. |
| **Fence-afstand** | Teken een ring op de geofence-straal rond de start. |
| **Hier simuleren** | Start een ArduPilot-simulator met de start op deze plek. |

![Het rechtermuisklikmenu van de kaart zonder verbonden voertuig](https://docs.uavmatrix.com/nl/assets/images/map-menu-46186684e4bb565df32594d26fe7e636.webp)

## Klik met de rechtermuisknop op een voertuig

Klik met de rechtermuisknop op een voertuig in de vlootlijst om het menu te openen. De items omvatten **Tonen op kaart**, **Activeren**, **HUD vastzetten**, **Setup**, **Parameters**, **Video**, **Naam en kleur**, de pictogramstijl en -grootte, **Voertuiglabels** en groepering.

## Kaartlagen

Het tabblad **Kaart** aan de rechterrand bepaalt wat op de kaart wordt getekend. Zie [Instellingenpanelen › Kaart](https://docs.uavmatrix.com/nl/mavcraft/settings/#map) voor de volledige lijst. De meest gebruikte kaartlagen zijn:

- **Richtingslijnen:** elke lijn heeft zijn eigen kleur en is alleen zichtbaar wanneer hij nuttig is.

  - **Koers** (rood): waar de neus naartoe wijst.
  - **Nav** (groen, terwijl gescherpt): de koers die de autopilot wil.
  - **Routepunt** (oranje, terwijl gescherpt): de peiling naar het huidige routepunt.
  - **Baan** (zwart, boven 1 m/s): de richting waarin het voertuig werkelijk beweegt.
  - **Bocht** (cyaan): de boog die het voertuig vliegt bij zijn huidige snelheid en hellingshoek.

- **Legenda:** een kleine sleutel die elke lijnkleur benoemt. Verberg hem zonder de lijnen te verbergen.

- **Windpijl:** de windrichting en -snelheid naast het voertuig, op basis van de eigen windschatting.

- **Andere voertuigen:** teken ook lijnen op andere voertuigen in de vloot: uit, geselecteerd of allemaal.

- **Voertuiglabels:** toon een label boven elk voertuig met de naam, modus, hoogte, snelheid, accu of link. Kies **Uit**, **Vloot** of **Altijd**.

- **Luchtruim en luchthavens:** toon luchthavens en hun ringen, en controleer missies daarop. Luchtruimdata heeft een openAIP-sleutel nodig, en de lijst met luchthavens wordt bij het eerste gebruik gedownload.

- **Basiskaart:** kies de aanbieder, het type straat- of satellietkaart, en een donkere stijl waar de aanbieder die heeft.

> **Kaarttegels**
>
> De basiskaart laadt tegels van de aanbieder die u kiest. Hebt u geen internetverbinding, download dan een offlinegebied onder **Kaart › Offline kaarten** voordat u gaat vliegen, of gebruik een tegelserver die u zelf beheert.

Source: https://docs.uavmatrix.com/nl/mavcraft/fly/
