# App, logs og hjælp

> Skift tema, sprog og enheder i MavCraft GCS, styr udvidelser og opdateringer, find og afspil flyvelogs, og send diagnostik til support.

Disse paneler findes i **venstre kant**. De handler om MavCraft selv, ikke om ét køretøj.

## Udseende

![Afsnittet Udseende: tema Mørkt eller Lyst, grænsefladestørrelse fra 80 til 150, sprog og Startskærm slået til](https://docs.uavmatrix.com/da/img/mavcraft/settings/app-appearance.webp)

- **Tema:** mørkt, eller lyst til klart dagslys.
- **Grænsefladestørrelse:** gør alt større eller mindre. **Ctrl +**, **Ctrl −** og **Ctrl 0** gør det samme.
- **Sprog:** MavCraft taler 36 sprog. Skiftet sker med det samme.
- **Startskærm:** vises i Fly, når ingen drone er forbundet, med dine droner og det, du arbejdede på sidst.

## Enheder

![Afsnittet Enheder: systemerne Metrisk, Imperisk og Luftfart samt et valg for afstand, højde, hastighed, stigehastighed og temperatur](https://docs.uavmatrix.com/da/img/mavcraft/settings/app-units.webp)

Vælg et **System**, eller sæt hver enhed selv. **Luftfart** bruger fod til højde, knob og fod pr. minut og meter til afstand.

Enheder ændrer kun det, du ser. Parametre på køretøjet beholder deres egne enheder.

## Udvidelser

![Afsnittet Udvidelser: Alle udvidelser fra, sat til Fra, og en knap Åbn Udvidelser](https://docs.uavmatrix.com/da/img/mavcraft/settings/app-plugins.webp)

**Alle udvidelser fra** stopper alle udvidelser med det samme. Brug den til at finde ud af, om en udvidelse forårsager et problem. **Åbn Udvidelser** viser listen over udvidelser, du kan installere. Se [Udvidelser](https://docs.uavmatrix.com/da/mavcraft/plugins/).

### Grænser for flyvende udvidelser

![Afsnittet Grænser for flyvende udvidelser: største højde 120 m, længste afstand fra hjem 500 m, højeste hastighed 15 m/s, laveste batteri 25 %, største hældning 60° og længste job 30 minutter](https://docs.uavmatrix.com/da/img/mavcraft/settings/app-limits.webp)

Ingen udvidelse, der flyver en drone, kan gå uden for disse grænser, og det gælder også AI-agenter. Du vælger også, pr. drone og pr. udvidelse, om den overhovedet må flyve. Se [Agentstyring](https://docs.uavmatrix.com/da/mavcraft/plugins/agent-control/).

## Opdateringer

- **Søg efter opdateringer** kigger efter en ny version, når appen starter, og hver få timer. Intet hentes eller installeres, før du vælger det.
- **Kanal:** **Stabil** er til alle. **Beta** får nye funktioner tidligere.
- **Søg nu** kigger med det samme.

En opdatering installeres aldrig, mens et køretøj er armeret.

## Åbn filer

MavCraft åbner telemetrilogs (`.tlog`), flyvelogs (`.bin`, `.ulg`) og missioner (`.plan`, `.waypoints`), når du dobbeltklikker på dem. Sådan gør du den til standardappen:

**Windows**

Højreklik på en log, og vælg **Åbn med** › **Vælg en anden app**. Vælg MavCraft GCS, og sæt kryds i **Altid**.

**macOS**

Vælg en log i Finder, og tryk på **⌘I**. Under **Åbn med** vælger du MavCraft GCS og klikker på **Skift alle**.

**Linux**

Højreklik på en log, og vælg **Åbn med**. Vælg MavCraft GCS, og sæt den som standard. Det kræver `.deb`- eller `.rpm`-pakken.

## Logs

Panelet **Logs** optager hver flyvning og spiller den af igen.

### Optagelse

![Afsnittet Optagelse: telemetrilog Altid, mappen, gem log efter hver flyvning slået til, slet gamle logs Aldrig og gem CSV-log fra](https://docs.uavmatrix.com/da/img/mavcraft/settings/logs-recording.webp)

- **Telemetrilog:** **Altid** optager alt fra det øjeblik, du forbinder. **Kun når armeret** gemmer kun sessioner, hvor køretøjet var armeret.
- **Mappe:** hvor logs gemmes. Mappeikonet åbner den.
- **Gem log efter hver flyvning:** laver én fil pr. flyvning.
- **Slet gamle logs:** fjerner telemetrilogs, der er ældre end dette. Logs hentet fra køretøjet bliver.
- **Gem CSV-log:** skriver også en fil, du kan åbne i et regneark.
- **Tilføj bogmærke:** markerer dette øjeblik i loggen. Tryk på **B** i flyvningen.

### Operatørlog

![Afsnittet Operatørlog, stadig tomt: kommandoer, tilstandsskift, parameterskrivninger og bogmærker vises her](https://docs.uavmatrix.com/da/img/mavcraft/settings/logs-operator.webp)

En liste over det, du har gjort: kommandoer, tilstandsskift, ændrede parametre og bogmærker, med tidspunkt og køretøjets svar.

### Logfiler

![Afsnittet Logs med knappen Åbn en log for at afspille](https://docs.uavmatrix.com/da/img/mavcraft/settings/logs-files.webp)

Dine logs, nyeste først. **Afspil** spiller flyvningen igen på kortet og HUD'et. **Eksportér** gemmer den som CSV, KML til Google Earth eller GPX.

## Hjælp

Panelet **Hjælp** har versionsnummeret, links og tastaturgenveje, og det hjælper dig, når noget er galt.

### Diagnostik

![Afsnittet Diagnostik: Download diagnostik, Kopiér diagnostik, Åbn siden med sager, detaljeret logning slået fra og app-loggen med en knap Vis](https://docs.uavmatrix.com/da/img/mavcraft/settings/help-diagnostics.webp)

Hvis noget ikke virker:

1. Slå **Detaljeret logning** til.
2. Få problemet til at ske igen.
3. Klik på **Download diagnostik**, og send filen til support, eller vedhæft den til en sag på GitHub.

Nøgler, tokens og adgangskoder fjernes fra filen. Intet sendes af sig selv. Sæt kun kryds i **Medtag den nyeste flyvelog**, hvis du vil dele, hvor du har fløjet.

Source: https://docs.uavmatrix.com/da/mavcraft/settings/app/
