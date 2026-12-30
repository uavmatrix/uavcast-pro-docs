# Vyn Flyg

> Använd vyn Flyg i MavCraft GCS: HUD:en och dess alternativ, HUD-layoutredigeraren, högerklicksmenyer på kartan, HUD och farkoster, samt kartans riktningslinjer, etiketter och luftrum.

Vyn Flyg är där du följer och styr en farkost. Kartan fyller skärmen. HUD:en sitter i en panel överst till vänster, och meddelandelisten går längs nederkanten. Den översta raden visar farkostens namn, firmware, armeringsläge, flygläge, GPS-fix, batteri och länken.

![Vyn Flyg med en multikopter ansluten: HUD överst till vänster, kartan, telemetrilisten längst ner till vänster och flikarna för sidopanelerna till höger](https://docs.uavmatrix.com/img/mavcraft/fly-main.webp)

- **Vänster list:** byt mellan Flyg, Planera, Inställning, Parametrar och Verktyg. Loggar, App och Hjälp sitter längst ner.
- **Höger list:** öppnar farkostens inställningspanelers sidopanel. Se [Sidopanelerna för inställningar](https://docs.uavmatrix.com/sv/mavcraft/settings/).
- **Telemetrilist:** höjd, markhastighet, stigning, kurs, avstånd till hem, vägpunkt, gas och ström. Stäng av den under **Karta › Telemetrilist** om du vill ha en tydligare karta.
- **Flygkontroller** och **Gadget** (uppe till höger) lägger till egna instrument. Se [Gadgets](https://docs.uavmatrix.com/sv/mavcraft/gadgets/).
- **Karta eller video i huvudvyn:** dubbelklicka på HUD:en eller videopanelen för att byta plats med huvudvyn.

## HUD

HUD:en är cockpitskärmen: konstgjord horisont, tonhöjdsskala, kursband, hastighets- och höjdband och statusobjekten. Dra den för att flytta den, och dra ett hörn för att ändra storlek. Högerklicka på den för dess meny.

Fäst HUD:en vid en farkost med **Behåll HUD på den här farkosten** (i farkostens högerklicksmeny), så att ett byte till en annan farkost inte flyttar den.

### Alternativ för HUD

Högerklicka på HUD:en (eller videon) för att öppna dess meny:

| Alternativ | Vad det gör |
| --- | --- |
| **HUD-överlägg: Full, Minimal, Av** | Hur mycket av HUD:en som ritas över videon. |
| **Huvudvy: Karta eller Video** | Vilken vy som fyller skärmen. |
| **Redigera HUD-layout…** | Flytta, ändra storlek på, dölj eller ge stil åt varje element. Se nedan. |
| **Egna objekt** | Lägg till extra telemetrivärden i HUD:en. |
| **Himmels- och markfärg** | Ändra de två färgerna på horisonten, eller återställ dem. |
| **Battericellspänning** | Visa volt per cell: av, automatiskt utifrån spänningen, eller ett fast antal celler. |
| **Syntetisk vision** | Visa terrängen bakom HUD:en, med kartan lagd över den. |
| **Visa ikoner** | Visa eller dölj länkstaplarna och markörerna för hem och vägpunkt. |
| **Hastighets- och höjdband** | Hastighet från mark eller luft, och höjd över hem eller över havet. |
| **HUD-objekt** | Visa eller dölj varje objekt: kurs, hastighet, höjd, anslutning, sidoavvikelse, roll och tonhöjd, GPS, batteri, batteri 2, EKF, vibrationer, PreArm-status, anfallsvinkel, vind, klocka och meddelanden från autopiloten. |
| **Byt karta och video** | Byt vyerna (tryck på **V**). |
| **Helskärm** | Fyll fönstret med HUD:en eller videon. |

Menyn har också **Video** (välj en ström, spela in den eller öppna den i ett eget fönster), **Strömstatistik** och **Tryck för att rikta gimbalen**. Dessa tas upp på fliken Video i [Sidopanelerna för inställningar](https://docs.uavmatrix.com/sv/mavcraft/settings/#video).

### HUD-layoutredigeraren

Välj **Redigera HUD-layout…** för att ändra HUD:en. Varje farkoststyp har sin egen layout: multikopter, helikopter, flygplan, VTOL-flygplan, rover, båt, ubåt och övrig. Din första ändring ger den typen en egen layout. Utan ansluten farkost visar redigeraren exempelvärden.

- **Flytta** ett element genom att dra det. **Ändra storlek** genom att dra i ett hörn. Håll ned **Alt** för att placera det utan att det fastnar i rutnätet.
- **Dölj** ett element med **Del** eller ögonikonen i listan **Element**.
- **Ångra** och **Gör om** med **Ctrl+Z** och **Ctrl+Skift+Z**.
- För varje element kan du ställa in färg, opacitet, bakgrund, storlek, linjetjocklek, kontur och textstorlek och textvikt. Tonhöjdsskalan har inställningar för avstånd, omfång, rullbåge och skalstreck.
- **Kopiera till…** ger andra farkostyper den här layouten. **Exportera** sparar layouten till en fil, och **Importera** läser in en.
- **Återställ till standard** lägger tillbaka varje element för den farkostypen.
- **Lägg till värde** placerar valfritt telemetrivärde på HUD:en.

Tryck på **Klar** för att lämna redigeraren.

![HUD-layoutredigeraren för en multikopter, med listan Element till höger](https://docs.uavmatrix.com/sv/assets/images/hud-editor-59a3ebfb04838abf185f135ee482b21d.webp)

![HUD högerklicksmeny](https://docs.uavmatrix.com/sv/assets/images/hud-menu-3b5f5cbbaaa982d950c8984bd23869b6.webp)

## Högerklicka på kartan

Högerklicka var som helst på kartan. Överst i menyn visas koordinaterna och höjden och kursen från farkosten. Alternativ som kräver en flygande farkost är nedtonade tills en är ansluten.

| Alternativ | Vad det gör |
| --- | --- |
| **Flyg hit** | Skickar farkosten till den här punkten och behåller dess höjd. Förhandsvisning först. |
| **Flyg hit på höjd…** | Samma, på en höjd du väljer. |
| **Flyg till koordinater…** | Skriv in en position att flyga till. |
| **Kretsa här…** | Kretsa kring den här punkten: radie, riktning, hastighet och höjd. Dra handtaget på kartan för att ändra radien. |
| **Starta…** | Starta och välj höjd. Förhandsvisning först. |
| **Peka kameran hit** | Rikta farkosten och gimbalen mot den här punkten. **Peka kameran mot koordinater…** gör samma sak för en inskriven position. |
| **Ta bild nu** och **Gimbal** | Utlös kameran, eller titta rakt ner eller framåt. **Sluta rikta** rensar målet. |
| **Kameraavtryck** | Ritar vad kameran ser, och ett avtryck per bild för att kontrollera överlappningen. |
| **Sätt hem** | Sätter hem här, eller sätter EKF-origo för flygning utan GPS. |
| **Hoppa till uppdragsobjekt** | Fortsätt uppdraget från ett av dess objekt. |
| **Intressepunkter** | Lägg till en punkt här, ta bort punkter, eller spara och läs in dem som en fil. |
| **Mät avstånd härifrån** | Klicka för att sätta slutpunkten. Klicka igen eller tryck på **Esc** för att rensa. |
| **Kopiera koordinater** | Kopiera positionen som decimalgrader eller grader, minuter och sekunder. |
| **Staketavstånd** | Ritar en ring med geofence-radien runt hem. |
| **Simulera här** | Startar en ArduPilot-simulator med hem på den här platsen. |

![Högerklicksmenyn på kartan utan ansluten farkost](https://docs.uavmatrix.com/sv/assets/images/map-menu-46186684e4bb565df32594d26fe7e636.webp)

## Högerklicka på en farkost

Högerklicka på en farkost i flottlistan för att öppna dess meny. Dess alternativ inkluderar **Visa på kartan**, **Gör aktiv**, **Fäst HUD**, **Inställning**, **Parametrar**, **Video**, **Namn och färg**, ikonstil och storlek, **Fordonsetiketter** och gruppering.

## Kartöverlägg

Fliken **Karta** på höger kant styr vad som ritas på kartan. Se [Sidopanelerna för inställningar › Karta](https://docs.uavmatrix.com/sv/mavcraft/settings/#map) för hela listan. De mest använda överlagren är:

- **Riktningslinjer:** varje linje har sin egen färg och visas bara när den är användbar.

  - **Kurs** (röd): dit nosen pekar.
  - **Nav** (grön, medan armerad): den kurs autopiloten vill ha.
  - **Vägpunkt** (orange, medan armerad): pejlingen till den aktuella vägpunkten.
  - **Färdriktning** (svart, över 1 m/s): den riktning farkosten faktiskt rör sig åt.
  - **Sväng** (cyan): bågen farkosten flyger med sin nuvarande fart och lutning.

- **Förklaring:** en liten nyckel som anger vilken färg varje linje har. Dölj den utan att dölja linjerna.

- **Vindpil:** vindriktningen och vindhastigheten bredvid farkosten, från dess egen vindskattning.

- **Andra farkoster:** rita linjer även för andra farkoster i flottan: av, valda eller alla.

- **Fordonsetiketter:** visa en etikett ovanför varje farkost med dess namn, läge, höjd, hastighet, batteri eller länk. Välj **Av**, **Flotta** eller **Alltid**.

- **Luftrum och flygplatser:** visa flygplatser och deras ringar, och kontrollera uppdrag mot dem. Luftrumsdata kräver en openAIP-nyckel, och flygplatslistan laddas ner vid första användningen.

- **Bakgrundskarta:** välj leverantör, gatu- eller satellittyp, och en mörk stil där leverantören har en.

> **Kartrutor**
>
> Bakgrundskartan hämtar rutor från den leverantör du väljer. Om du inte har någon internetanslutning laddar du ner ett offlineområde under **Karta › Offlinekartor** innan du ger dig ut, eller använder en kartserver som du själv äger.

Source: https://docs.uavmatrix.com/sv/mavcraft/fly/
