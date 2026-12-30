# Anslutningar

> Anslut MavCraft GCS via USB, UDP eller TCP, eller till en UAVcast-drönare över 4G eller 5G med dess Connect ID. Lägg till farkoster, spara flottor och prova demoläget.

Öppna sidopanelen **Anslutningar** genom att klicka på länkbrickan i översta raden. Den visar vad du är ansluten till, och det är där du ansluter, lägger till farkoster och provar demoläget.

![Sidopanelen Anslutningar, ansluten till en UDP-länk](https://docs.uavmatrix.com/sv/assets/images/drawer-link-01990e5146102dbd78e867cfed374fa8.webp)

## Två sätt att ansluta

I avsnittet **Anslut** finns två flikar:

- **Lokal:** en farkost i närheten, via USB, en telemetriradio, Wi-Fi eller en nätverksport på den här datorn.
- **UAVcast 4G/5G:** en drönare med UAVcast-Pro var som helst på internet, över 4G eller 5G, utan portvidarebefordran och utan VPN.

## Anslut en lokal länk

![Panelen Anslut på fliken Lokal: en knapp Hitta fordon, kryssrutan Anslut vid start och de manuella anslutningarna Seriell, UDP och TCP med en lyssningsport och en knapp Anslut](https://docs.uavmatrix.com/img/mavcraft/connections-local.webp)

1. Öppna **Anslutningar** och stanna kvar på fliken **Lokal**.

2. Klicka på **Hitta fordon**. MavCraft letar efter en farkost på UDP 14550, på TCP 5760 och på USB-autopiloter eller telemetriradios. Bocka i **Anslut vid start** om du vill att detta ska ske varje gång appen öppnas.

3. Eller välj en länk under **Senaste**, eller öppna **Manuell anslutning** och välj typ:

   - **Seriell:** välj porten och baudhastigheten (från 9600 till 921600).
   - **UDP:** lyssningsporten (14550 är den vanliga).
   - **TCP:** värdnamnet och porten. Simulatorn lyssnar på TCP 5760.

## Anslut till en UAVcast-drönare (4G/5G)

Börja med drönaren:

![Sidan Markstationer i UAVcast-Pro: omkopplaren Direktlänk är på, och rutan för Connect ID har en knapp Kopiera](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-direct-link.webp)

1. I UAVcast-Pro öppnar du **Markstationer**.
2. Slå på **Direktlänk** och kopiera drönarens **Connect ID**. Det är 64 tecken långt och består av siffrorna 0 till 9 och bokstäverna a till f.

Sedan i MavCraft:

![Länkpanelen med fliken UAVcast 4G/5G vald: en ruta för Connect ID, ett fält för Namn, en inaktiverad knapp Lägg till fordon och länken Visa den här datorns Connect ID](https://docs.uavmatrix.com/img/mavcraft/connections-uavcast.webp)

1. Öppna **Anslutningar** och välj fliken **UAVcast 4G/5G**.
2. Klistra in Connect ID. Ge drönaren ett namn om du vill, och välj **Anslut**.
3. MavCraft visar **Väntar på godkännande** och en godkännandekod. I UAVcast-Pro, under **Markstationer › Direktlänk**, skriver du in den här koden i begäran och tillåter den.

![Godkännandeprompten i UAVcast-Pro: en begäran från MavCraft vill ansluta, med sex kodrutor för den 6-siffriga koden och knapparna Neka, Tillåt endast visning och Tillåt](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-approve.webp)

När du har tillåtit det startar telemetri och video av sig själva. Brickan visar om vägen är **Direkt** eller **Relä**. Ett relä används bara när en direkt väg är blockerad, och länken är krypterad i båda fallen.

Om du behöver en kod kan du också kopiera den här datorns egna Connect ID med **Visa den här datorns Connect ID**. Tillåt bara en begäran som visar den kod du väntar på, eftersom namn kan förfalskas.

> **anteckning**
>
> Att slå på Direktlänk på drönaren kräver ett adminkonto i UAVcast-Pro. Länken förblir avstängd på en drönare utan ett sådant.

## Lägg till en farkost

Klicka på **Lägg till fordon** för att flyga fler än en farkost samtidigt. De farkoster som redan är anslutna förblir anslutna. Den nya ansluts till flottan av sig själv på sin egen länk: ett Connect ID på fliken UAVcast, eller en UDP-port, TCP-adress eller USB-port på fliken Lokal.

Varje farkost behöver sin egen länk. Om två farkoster delar ett system-ID erbjuder MavCraft att ge en av dem ett nytt ID, vilket startar om den drönarens autopilot. Drönaren måste vara avarmerad först.

## Statuskortet

![Statuskortet när du är ansluten: en etikett Ansluten med knappen Koppla från, en sparaknapp och Lägg till fordon, och en UDP-länkrad med sin ⋯-meny](https://docs.uavmatrix.com/img/mavcraft/connections-status.webp)

Statuskortet överst visar hur många länkar som är öppna och hur många farkoster som är OK, väntar eller har förlorats. Varje länk är en rad:

- **Filtrera fordon** hittar en farkost efter namn eller länk.
- **⋯**-menyn på en rad innehåller länkens åtgärder, till exempel att kopiera Connect ID eller stänga länken.
- **Dubbelklicka** på ett namn för att byta namn på det.
- **Koppla från alla** stänger alla länkar.

## Sparade flottor

![Avsnittet Sparade flottor med en flotta som heter Karteringsteam, tre länkar och knappar för att spara den till en fil, ta bort den och öppna den, samt Öppna flottfil](https://docs.uavmatrix.com/sv/img/mavcraft/settings/link-fleets.webp)

**Sparade flottor** håller ihop flera länkar under ett namn, så att du kan öppna flera farkoster samtidigt. Anslut dina drönare och tryck på sparaknappen bredvid **Lägg till fordon**. Klicka på **Öppna** för att ansluta till alla igen, eller spara flottan till en fil och öppna den på en annan dator.

## Din position

![Avsnittet Din position: källa GPS via serie/USB, seriell port, baud 9600, Ingen GPS-låsning ännu och Position förlorad efter 3 sekunder](https://docs.uavmatrix.com/sv/img/mavcraft/settings/link-position.webp)

Berättar för MavCraft var **du** är. Följ mig och antennspårare behöver det. Välj en **Källa**:

- **GPS via serie/USB:** en GPS-mottagare inkopplad i den här datorn.
- **NMEA över TCP** eller **UDP:** en telefonapp som delar sin GPS över Wi-Fi.
- **Den här datorns plats:** enkel, men ofta bara noggrann till tiotals meter.

**Position förlorad efter** är hur länge Följ mig väntar på en ny position innan farkosten stannar och håller position.

## Demo

![Avsnittet Demo i sidopanelen Anslutningar: en knapp Starta demoläge och en knapp som öppnar fler simulatorer, med en kort beskrivning](https://docs.uavmatrix.com/img/mavcraft/connections-demo.webp)

**Demo** startar fyra simulerade drönare som flyger ett uppdrag av sig själva, med video, varningar och simulerad flygtrafik. Inget här rör riktig hårdvara. Du kan ta över när som helst: byta läge, armera eller ladda upp ett uppdrag. Att ansluta en riktig farkost avslutar demot.

- **Starta demoläge** startar demot med fyra drönare.
- Under **Fler simulatorer** kan du starta en enskild ArduCopter- eller PX4-simulator, en svärm med 2 till 20 multikoptrar, eller en ballong- eller raketflygning.
- För en svärm väljer du antalet multikoptrar, markplaceringen (linje, rutnät eller cirkel) och avståndet mellan dem, från 3 till 50 m.

Demot märker ut sig självt överallt där det körs. Stoppa det från samma ställe.

## Avancerat

**Avancerat** innehåller de inställningar som de flesta aldrig ändrar.

### Markstation

![Inställningarna för markstation: MAVLink-system-id 255, Skicka heartbeat på och Endast visning på den här enheten av](https://docs.uavmatrix.com/sv/img/mavcraft/settings/link-ground-station.webp)

- **MAVLink-system-id:** ID:t som appen skickar med, från 1 till 255. 255 är det vanliga markstations-ID:t. Använd ett annat när två markstationer styr samma farkost.
- **Skicka heartbeat:** låter farkosten veta att en markstation finns. [GCS-failsafen](https://docs.uavmatrix.com/sv/mavcraft/settings/safety/#gcs-link) behöver det.
- **Endast visning på den här enheten:** hindrar den här appen från att skicka något som ändrar farkosten. Över en vanlig UDP- eller TCP-länk är det bara MavCraft som upprätthåller detta, inte farkosten.

### MAVLink-vidarebefordran

![Inställningarna för MAVLink-vidarebefordran: Aktivera av och värdnamn localhost:14445](https://docs.uavmatrix.com/sv/img/mavcraft/settings/link-forwarding.webp)

Skickar allt som farkosten skickar vidare till ett annat program, till exempel QGroundControl eller ett eget skript. Skriv programmets adress och port i **Värdnamn**.

```python
from pymavlink import mavutil

link = mavutil.mavlink_connection("udpin:0.0.0.0:14445")
link.wait_heartbeat()
print("Vehicle", link.target_system)
```

### Cursor-on-Target (TAK)

![Inställningarna för Cursor-on-Target: Skicka fordon av, adress 239.2.3.1:6969, anropssignal UAV och Visa som vänlig](https://docs.uavmatrix.com/sv/img/mavcraft/settings/link-cot.webp)

Visar dina farkoster på kartan i ATAK, WinTAK och iTAK.

1. Slå på **Skicka fordon**.
2. Behåll adressen `239.2.3.1:6969` om TAK-enheterna finns på samma nätverk. Annars skriver du adressen till en TAK-enhet, eller till en UDP-ingång på en TAK-server.
3. Välj **Anropssignal**. Farkostens ID läggs till efter den, till exempel UAV-1.

### Telemetrihastigheter

![Inställningarna för telemetrihastigheter: Hastigheter Auto, ungefär 3.7 kB/s från farkosten](https://docs.uavmatrix.com/sv/img/mavcraft/settings/link-rates.webp)

Hur ofta farkosten skickar sin data. **Auto** passar för de flesta länkar. Välj **Anpassad** för en långsam radio och sänk hastigheterna tills beräkningen ryms. En radio på 57600 baud bär ungefär 5 kB/s. **Farkost** lämnar hastigheterna som farkosten har dem.

### Meddelandesignering

![Inställningarna för meddelandesignering: ett lösenfras-fält med knapparna Skapa nyckel och Slumpmässig nyckel, nyckeln, Skicka nyckel till farkost, Ta bort nyckel från farkost, Signera mina länkar och Acceptera osignerade meddelanden](https://docs.uavmatrix.com/sv/img/mavcraft/settings/link-signing.webp)

Med signering på kan bara en markstation med samma nyckel styra farkosten.

1. Anslut över en länk du litar på, till exempel USB.
2. Skriv en lösenfras och klicka på **Skapa nyckel**, eller klicka på **Slumpmässig nyckel**.
3. Klicka på **Skicka nyckel till farkost**.
4. Slå på **Signera mina länkar** och anslut igen.

Samma lösenfras ger samma nyckel i Mission Planner. Spara en kopia av den. Om du tappar nyckeln ansluter du till en ArduPilot-farkost över USB, vilket fungerar utan den, och tar bort nyckeln där.

Source: https://docs.uavmatrix.com/sv/mavcraft/connections/
