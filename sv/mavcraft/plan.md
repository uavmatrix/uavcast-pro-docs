# Vyn Planera

> Bygg ett uppdrag i vyn Planera i MavCraft GCS, skriv det till farkosten, starta eller återuppta det, kontrollera statistiken, lägg till karteringsmönster och geofence och cacha kartan för flygning utan internet.

Vyn Planera är där du bygger ett uppdrag: vägpunkterna och objekten för start, landning och återvändning som en farkost flyger. Öppna den med knappen **Planera** i vänster list.

> **Alfaprogramvara**
>
> MavCraft GCS är i alfa. Kontrollera varje uppdrag på kartan och i listan innan du skriver det, och testa det i simulatorn först.

## Översikt

![Vyn Planera: kartan upptill med ett uppdrag med sex objekt ritat över satellitbilder av Mestia, Georgien, och uppdragslistan i en panel under den, med knappen Skriv och flikarna Uppdrag, Geofence och Samlingspunkter i verktygsfältet](https://docs.uavmatrix.com/img/mavcraft/plan-overview.webp)

Kartan fyller överdelen av skärmen. **uppdragslistan** går längs nederkanten: en rad per objekt, med kommandot, dess parametrar, positionen, höjden och höjdreferensen, samt sträckan, lutningen, kursen och uppskattad tid från objektet före. Den första raden, **Hem**, finns alltid där.

Du kan planera utan farkost. Lägg till, flytta och spara vägpunkter utan att något är anslutet. **Läs** och **Skriv** behöver en farkost som MavCraft kan se, så de är nedtonade tills en ansluts. En plan som du har ändrat visar en markering **Osparad**.

## Skapa ett uppdrag

- **Lägg till en vägpunkt:** klicka på kartan. Vägpunkten läggs sist i uppdraget, med standardhöjden och höjdreferensen som är inställd i verktygsfältet.
- **Lägg till andra objekt:** använd **+Start**, **+Vägpunkt**, **+Landa** eller **+RTL** i verktygsfältet, eller använd knappen **+** på en rad för att lägga till ett objekt efter den.
- **Redigera en rad:** ändra dess kommando i listan, eller skriv in dess värden på raden.
- **Ordna om:** dra en rad i greppet till en ny plats i listan. Du kan också markera en rad och använda pilarna **Flytta upp** och **Flytta ner**.
- **Radera:** markera en rad och tryck på **Radera**, eller använd raderingsknappen på raden.

Hem står alltid först. En vägpunkt på 0° 0° har ingen position: MavCraft markerar den som sådan, eftersom ArduPilot skulle flyga den som ”där farkosten är just nu”. Klicka på den radens markör och dra den sedan till den plats du vill ha.

## Skriv uppdraget till farkosten

![Närbild av uppdragslistans rader, med brickan Skriven till farkost 1, knapparna Läs och Skriv ovanför dem och kolumnerna Kommando, P1 till P4, Lat, Lon och Alt](https://docs.uavmatrix.com/img/mavcraft/plan-mission-list.webp)

Tryck på **Skriv** i verktygsfältet för att skicka uppdraget till den anslutna farkosten. **Läs** gör tvärtom: den läser in farkostens uppdrag på kartan.

![Verktygsfältet i vyn Planera med flikarna Uppdrag, Geofence och Samlingspunkter, en grön bricka Skriven till farkost 1, 6 objekt, 7:16 PM, och knapparna Läs och Skriv](https://docs.uavmatrix.com/img/mavcraft/plan-write-chip.webp)

Brickan bredvid knapparna visar vad farkosten har:

- **Skriver till farkost, med en förloppsindikator:** objekten skickas över. Brickan räknar dem när de skickas.
- **Skriven till farkost, med antalet objekt och tiden:** farkosten har den här planen.
- **Inte på farkosten än:** planen på skärmen har ändrats sedan den skrevs eller lästes. Tryck på **Skriv** för att skicka den.
- **Har en annan plan:** farkostens plan har ersatts från en annan markstation eller ett skript. Läs den, eller skriv den här.
- **Inte skriven, med en orsak:** farkosten har avvisat ett objekt. Orsaken anger vad som är fel, till exempel ”ogiltigt objekt” eller ”dess höjdreferens stöds inte”. Klicka på meddelandet för att markera objektet det gäller, ändra det och skriv igen.

## Starta ett uppdrag

Starta det skrivna uppdraget från avsnittet **Åtgärder** i sidopanelen **Farkost** i vyn Flyg. Starta uppdrag ber dig bekräfta innan det körs. **Armera och starta uppdrag** armerar farkosten först om den inte är armerad.

- **Återuppta uppdrag:** om farkosten stannade mitt i uppdraget, till exempel efter RTL eller en landning, erbjuder kortet **Återuppta uppdrag** i vyn Flyg att fortsätta från en vägpunkt du väljer. Stega fram vägpunkten med pilarna och fortsätt sedan. Om ingen vägpunkt har nåtts än säger kortet att uppdraget startar från början.
- **Avbryt landning:** när farkosten är armerad, i AUTO och flyger ett landningsobjekt, visas **Avbryt landning**. Den får farkosten att klättra till landningens avbrytningshöjd och flyga landningen igen. Den är bara för ArduPlane och QuadPlane.
- **Ändra hastighet:** vyn Flyg kan ändra kryssningshastigheten under flygning. ArduPlane tar emot den i AUTO, GUIDED eller AVOID_ADSB. Copter tar emot den i AUTO, GUIDED, RTL, FOLLOW eller AVOID_ADSB. En ökning med 5 m/s eller mer uppåt ber dig bekräfta.
- **Kretsa här:** högerklicka på en punkt på kartan och välj **Kretsa här…** för att ställa in dess radie, riktning, hastighet och höjd. Det krävs en flygande farkost som kan kretsa.

## Uppdragsstatistik

Antalet objekt i slutet av verktygsfältet öppnar panelen för uppdragsstatistik (dess verktygstips lyder ”Visa uppdragsstatistik”). Den räknar ut vad uppdraget tar innan du flyger det.

![Gruppen Flygtid i panelen för uppdragsstatistik: totalt 12:23, kryssning 11:18, klättring 0:12, nedstigning 0:53, uppehåll och fördröjningar 0:00 och återvändning hem 0:00](https://docs.uavmatrix.com/img/mavcraft/plan-stats-flight-time.webp)

- **Flygtid:** totalen, och hur mycket av den som är kryssning, klättring, nedstigning, uppehåll och fördröjningar, samt återvändningen hem.
- **Rutt:** sträckan, hur mycket av den som flygs hem, den punkt som ligger längst från hem, och höjden över hem och över marken.
- **Batteri:** den laddning som används och vad som är kvar vid landning. Det kräver att batterikapaciteten är inställd under **Inställning › Batteri**. Medelströmmen kommer från den här farkostens flygningar på minst en minut, eller så kan du skriva in ett eget värde.
- **Övrigt:** antalet fotoobjekt, hur uppdraget avslutas, och stig- och sjunkhastigheten.

Höjderna över marken kräver terrängens höjd, som ställs in under **Kartinställningar**. Utan den räknar MavCraft terränghöjder som höjder över hem.

## Kartering, geofence och samlingspunkter

- **+Kartering:** lägger till ett karteringsmönster. **Rutnät** flyger banor fram och tillbaka över ett område. **Korridor** flyger banor längs en väg, en flod eller en kraftledning. **Objekt** flyger ringar runt en byggnad eller ett torn, våning för våning. En farkostyp som inte kan flyga karteringsuppdrag visar dessa alternativ som otillgängliga.
- **Geofence:** fliken **Geofence** ritar områden och cirklar. Inneslutningsområden är där farkosten måste stanna. Uteslutningsområden är där den inte får gå. Ställ in vad farkosten gör vid staketet i sidopanelen **Säkerhet**. Se [Sidopanelerna för inställningar](https://docs.uavmatrix.com/sv/mavcraft/settings/).
- **Samlingspunkter:** fliken **Samlingspunkter** lägger till samlingspunkter. Klicka på kartan för att placera var och en.

![Fliken Geofence i verktygsfältet i vyn Planera, med knapparna Läs och Skriv, de fyra knapparna Inneslutningsområde, Inneslutningscirkel, Uteslutningsområde och Uteslutningscirkel, och meddelandet att inga zoner är inställda ännu](https://docs.uavmatrix.com/img/mavcraft/plan-fence-tab.webp)

Flikarna Geofence och Samlingspunkter har egna knappar **Läs**, **Skriv**, **Läs in** och **Spara**.

## Cacha det här uppdraget för offlineanvändning

**Cacha det här uppdraget** (molnikonen i verktygsfältet) laddar ner kartrutorna och terrängen runt uppdraget, så att du kan flyga det utan internet. En prick på knappen visar om området är cachat (grönt) eller delvis cachat (gult). Offline-objektet i listan Preflight, under **Planera › Cacha det här uppdraget**, listar vad som saknas.

Source: https://docs.uavmatrix.com/sv/mavcraft/plan/
