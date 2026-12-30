# App, Logboeken en Help

> Wijzig het thema, de taal en de eenheden van MavCraft GCS, beheer plug-ins en updates, zoek vluchtlogs en speel ze af, en stuur diagnose naar support.

Deze panelen staan in het **linkerpaneel**. Ze gaan over MavCraft zelf, niet over één voertuig.

## Weergave

![De sectie Weergave: thema Donker of Licht, interfacegrootte van 80 tot 150, taal, en Startscherm aan](https://docs.uavmatrix.com/nl/img/mavcraft/settings/app-appearance.webp)

- **Thema:** donker, of licht voor fel daglicht.
- **Interfacegrootte:** maakt alles groter of kleiner. **Ctrl +**, **Ctrl −** en **Ctrl 0** doen hetzelfde.
- **Taal:** MavCraft spreekt 36 talen. De wijziging gaat meteen in.
- **Startscherm:** wordt getoond op de weergave Vliegen zolang er geen drone is verbonden, met uw drones en waar u het laatst mee bezig was.

## Eenheden

![De sectie Eenheden: de stelsels Metrisch, Imperiaal en Luchtvaart, en een keuze voor afstand, hoogte, snelheid, klimsnelheid en temperatuur](https://docs.uavmatrix.com/nl/img/mavcraft/settings/app-units.webp)

Kies een **Systeem**, of stel elke eenheid zelf in. **Luchtvaart** gebruikt voet voor hoogte, knopen en voet per minuut, en meter voor afstand.

Eenheden veranderen alleen wat u ziet. Parameters op het voertuig houden hun eigen eenheden.

## Plug-ins

![De sectie Plug-ins: Alle plug-ins uit, ingesteld op Uit, en een knop Plug-ins openen](https://docs.uavmatrix.com/nl/img/mavcraft/settings/app-plugins.webp)

**Alle plug-ins uit** stopt alle plug-ins in één keer. Gebruik het om te ontdekken of een plug-in een probleem veroorzaakt. **Plug-ins openen** toont de lijst met plug-ins die u kunt installeren. Zie [Plug-ins](https://docs.uavmatrix.com/nl/mavcraft/plugins/).

### Grenzen voor vliegende plug-ins

![De sectie Grenzen voor vliegende plug-ins: maximale hoogte 120 m, grootste afstand van start 500 m, hoogste snelheid 15 m/s, laagste accustand 25 %, grootste kanteling 60° en langste taak 30 minuten](https://docs.uavmatrix.com/nl/img/mavcraft/settings/app-limits.webp)

Geen enkele plug-in die een drone vliegt, kan buiten deze grenzen komen, ook AI-agents niet. U kiest ook per drone en per plug-in of die mag vliegen. Zie [Agentbesturing](https://docs.uavmatrix.com/nl/mavcraft/plugins/agent-control/).

## Updates

- **Controleren op updates** zoekt naar een nieuwe versie wanneer de app start en elke paar uur. Er wordt niets gedownload of geïnstalleerd totdat u dat kiest.
- **Kanaal:** **Stabiel** is voor iedereen. **Beta** krijgt nieuwe functies eerder.
- **Nu controleren** zoekt meteen.

Een update wordt nooit geïnstalleerd terwijl een voertuig scherp staat.

## Bestanden openen

MavCraft opent telemetrielogs (`.tlog`), vluchtlogs (`.bin`, `.ulg`) en missies (`.plan`, `.waypoints`) wanneer u er dubbel op klikt. Zo maakt u het de standaardapp:

**Windows**

Klik met de rechtermuisknop op een log en kies **Openen met › Kies een andere app**. Kies MavCraft GCS en vink **Altijd** aan.

**macOS**

Selecteer een log in de Finder en druk op **⌘I**. Kies onder **Openen met** MavCraft GCS en klik daarna op **Alles wijzigen**.

**Linux**

Klik met de rechtermuisknop op een log en kies **Openen met**. Kies MavCraft GCS en stel het in als standaard. Dit heeft het `.deb`- of `.rpm`-pakket nodig.

## Logboeken

Het paneel **Logboeken** legt elke vlucht vast en speelt die terug af.

### Opnemen

![De sectie Opnemen: telemetrielogboek Altijd, de map, logboek opslaan na elke vlucht aan, oude logs verwijderen Nooit en CSV-logboek opslaan uit](https://docs.uavmatrix.com/nl/img/mavcraft/settings/logs-recording.webp)

- **Telemetrielogboek:** **Altijd** legt alles vast vanaf het moment dat u verbindt. **Alleen bewapend** bewaart alleen sessies waarin het voertuig scherp stond.
- **Map:** waar de logs worden opgeslagen. Het mappictogram opent die map.
- **Logboek opslaan na elke vlucht:** maakt één bestand per vlucht.
- **Oude logs verwijderen:** verwijdert telemetrielogs die ouder zijn dan dit. Logs die van het voertuig zijn gedownload, blijven bewaard.
- **CSV-logboek opslaan:** schrijft ook een bestand dat u in een spreadsheet kunt openen.
- **Bladwijzer toevoegen:** markeert dit moment in het logboek. Druk tijdens de vlucht op **B**.

### Operatorlogboek

![De sectie Operatorlogboek, nog leeg: opdrachten, modewijzigingen, parameterschrijfacties en bladwijzers verschijnen hier](https://docs.uavmatrix.com/nl/img/mavcraft/settings/logs-operator.webp)

Een lijst van wat u hebt gedaan: opdrachten, modewijzigingen, gewijzigde parameters en bladwijzers, met het tijdstip en het antwoord van het voertuig.

### Logbestanden

![De sectie Logboeken met de knop Een log openen om af te spelen](https://docs.uavmatrix.com/nl/img/mavcraft/settings/logs-files.webp)

Uw logs, nieuwste eerst. **Afspelen** speelt de vlucht opnieuw af op de kaart en de HUD. **Exporteren** slaat hem op als CSV, als KML voor Google Earth, of als GPX.

## Help

Het paneel **Help** bevat het versienummer, links en sneltoetsen, en helpt u als er iets mis is.

### Diagnose

![De sectie Diagnose: Diagnose downloaden, Diagnose kopiëren, Pagina met issues openen, uitgebreide logging uit, en het applogboek met een knop Tonen](https://docs.uavmatrix.com/nl/img/mavcraft/settings/help-diagnostics.webp)

Als iets niet werkt:

1. Zet **Uitgebreide logging** aan.
2. Laat het probleem zich opnieuw voordoen.
3. Klik op **Diagnose downloaden** en stuur het bestand naar support, of voeg het toe aan een issue op GitHub.

Sleutels, tokens en wachtwoorden worden uit het bestand verwijderd. Er wordt niets vanzelf verstuurd. Vink **Nieuwste vluchtlog opnemen** alleen aan als u wilt delen waar u hebt gevlogen.

Source: https://docs.uavmatrix.com/nl/mavcraft/settings/app/
