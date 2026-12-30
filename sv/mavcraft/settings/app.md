# App, loggar och hjälp

> Ändra MavCraft GCS-tema, språk och enheter, styr tillägg och uppdateringar, hitta och spela upp flyggloggar och skicka diagnostik till supporten.

De här sidopanelerna finns i **vänster list**. De handlar om MavCraft i sig, inte om en enskild farkost.

## Utseende

![Avsnittet Utseende: tema Mörkt eller Ljust, gränssnittsstorlek från 80 till 150, språk och Startskärm på](https://docs.uavmatrix.com/sv/img/mavcraft/settings/app-appearance.webp)

- **Tema:** mörkt, eller ljust för starkt dagsljus.
- **Gränssnittsstorlek:** gör allt större eller mindre. **Ctrl +**, **Ctrl −** och **Ctrl 0** gör samma sak.
- **Språk:** MavCraft talar 36 språk. Ändringen sker direkt.
- **Startskärm:** visas i Flyg när ingen drönare är ansluten, med dina drönare och det du arbetade med senast.

## Enheter

![Avsnittet Enheter: systemen Metriskt, Imperiskt och Flyg, och ett val för avstånd, höjd, hastighet, stigningshastighet och temperatur](https://docs.uavmatrix.com/sv/img/mavcraft/settings/app-units.webp)

Välj ett **System**, eller ställ in varje enhet själv. **Flyg** använder fot för höjd, knop och fot per minut, och meter för avstånd.

Enheterna ändrar bara det du ser. Parametrar på farkosten behåller sina egna enheter.

## Tillägg

![Avsnittet Tillägg: Alla tillägg av, inställd på Av, och en knapp Öppna Tillägg](https://docs.uavmatrix.com/sv/img/mavcraft/settings/app-plugins.webp)

**Alla tillägg av** stoppar alla tillägg på en gång. Använd den för att se om ett tillägg orsakar ett problem. **Öppna Tillägg** visar listan över tillägg du kan installera. Se [Tillägg](https://docs.uavmatrix.com/sv/mavcraft/plugins/).

### Gränser för flygande tillägg

![Avsnittet Gränser för flygande tillägg: högsta höjd 120 m, längsta avstånd från hem 500 m, högsta hastighet 15 m/s, lägsta batteri 25 %, största lutning 60° och längsta jobb 30 minuter](https://docs.uavmatrix.com/sv/img/mavcraft/settings/app-limits.webp)

Inget tillägg som flyger en drönare kan gå utanför dessa gränser, och det gäller även AI-agenter. Du väljer också, per drönare och per tillägg, om det över huvud taget får flyga. Se [Agentstyrning](https://docs.uavmatrix.com/sv/mavcraft/plugins/agent-control/).

## Uppdateringar

- **Sök efter uppdateringar** letar efter en ny version när appen startar och med några timmars mellanrum. Inget hämtas eller installeras förrän du väljer det.
- **Kanal:** **Stabil** är för alla. **Beta** får nya funktioner tidigare.
- **Sök nu** letar direkt.

En uppdatering installeras aldrig medan en farkost är armerad.

## Öppna filer

MavCraft öppnar telemetriloggar (`.tlog`), flyggloggar (`.bin`, `.ulg`) och uppdrag (`.plan`, `.waypoints`) när du dubbelklickar på dem. Så här gör du MavCraft till standardprogram:

**Windows**

Högerklicka på en logg och välj **Öppna med › Välj en annan app**. Välj MavCraft GCS och bocka i **Alltid**.

**macOS**

Markera en logg i Finder och tryck på **⌘I**. Välj MavCraft GCS under **Öppna med** och klicka sedan på **Ändra alla**.

**Linux**

Högerklicka på en logg och välj **Öppna med**. Välj MavCraft GCS och ange det som standard. Det kräver paketet `.deb` eller `.rpm`.

## Loggar

Sidopanelen **Loggar** spelar in varje flygning och spelar upp den igen.

### Inspelning

![Avsnittet Inspelning: telemetrilogg Alltid, mappen, spara logg efter varje flygning på, radera gamla loggar Aldrig och spara CSV-logg av](https://docs.uavmatrix.com/sv/img/mavcraft/settings/logs-recording.webp)

- **Telemetrilogg:** **Alltid** spelar in allt från den stund du ansluter. **Bara när armerad** behåller bara sessioner där farkosten var armerad.
- **Mapp:** där loggarna sparas. Mappikonen öppnar den.
- **Spara logg efter varje flygning:** gör en fil per flygning.
- **Radera gamla loggar:** tar bort telemetriloggar som är äldre än detta. Loggar som hämtats från farkosten behålls.
- **Spara CSV-logg:** skriver också en fil som du kan öppna i ett kalkylblad.
- **Lägg till bokmärke:** markerar det här ögonblicket i loggen. Tryck på **B** i flygning.

### Operatörslogg

![Avsnittet Operatörslogg, fortfarande tomt: kommandon, lägesändringar, parameterskrivningar och bokmärken visas här](https://docs.uavmatrix.com/sv/img/mavcraft/settings/logs-operator.webp)

En lista över vad du gjorde: kommandon, lägesändringar, ändrade parametrar och bokmärken, med tiden och farkostens svar.

### Loggfiler

![Avsnittet Loggar med knappen Öppna en logg för att spela upp](https://docs.uavmatrix.com/sv/img/mavcraft/settings/logs-files.webp)

Dina loggar, nyast först. **Spela upp** spelar upp flygningen igen på kartan och HUD:en. **Exportera** sparar den som CSV, KML för Google Earth eller GPX.

## Hjälp

Sidopanelen **Hjälp** har versionsnumret, länkar och kortkommandon, och hjälper dig när något är fel.

### Diagnostik

![Avsnittet Diagnostik: Ladda ner diagnostik, Kopiera diagnostik, Öppna sidan med ärenden, detaljerad loggning av och applogg med en knapp Visa](https://docs.uavmatrix.com/sv/img/mavcraft/settings/help-diagnostics.webp)

Om något inte fungerar:

1. Slå på **Detaljerad loggning**.
2. Låt problemet uppstå igen.
3. Klicka på **Ladda ner diagnostik** och skicka filen till supporten, eller bifoga den i ett ärende på GitHub.

Nycklar, token och lösenord tas bort från filen. Ingenting skickas av sig självt. Bocka i **Ta med den senaste flygloggen** bara om du vill dela var du flög.

Source: https://docs.uavmatrix.com/sv/mavcraft/settings/app/
