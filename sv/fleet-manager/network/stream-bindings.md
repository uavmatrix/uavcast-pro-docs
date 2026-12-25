# Strömbindningar

> Skicka video och MAVLink från valfri drönare till valfri markstation över VPN, hur Fleet Manager tilldelar UDP-portar och installation av QGC och Mission Planner.

En strömbindning talar om för en drönare att skicka sin video och telemetri till en markstation över din organisations VPN. En drönare kan strömma till flera markstationer, och en markstation kan ta emot flera drönare. Fleet Manager väljer portarna så att strömmarna aldrig krockar.

## Innan du börjar

- [VPN aktiverat](https://docs.uavmatrix.com/sv/fleet-manager/network/#enable-vpn) och drönaren på VPN:et (typ **UAV** under **Anslutna enheter**).
- Markstationen [ansluten och konfigurerad som **GCS**](https://docs.uavmatrix.com/sv/fleet-manager/connect-gcs/).
- Rollen **Ägare** eller **Admin**.
- Drönaren är **online**. Fleet Manager skickar de nya målen till UAVcast-Pro direkt och väntar på att den bekräftar.

## Lägg till en bindning

1. Gå till **Nätverk → Strömbindningar** och välj **Lägg till bindning**.
2. I **Lägg till strömbindning** väljer du **Drönare** och **Markstation**.
3. Välj **Skapa bindning**.

![Dialogen Lägg till strömbindning med väljare för drönare och markstation och en notis om automatiska portar](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--add-binding.webp)

*Dialogen Lägg till strömbindning med en drönare och en markstation valda, och notisen att portarna tilldelas automatiskt.*

Bindningen visas i tabellen med **Video** och **Telemetri** påslagna och dess **Portar** (video / telemetri). UAVcast-Pro börjar skicka inom några sekunder.

Om drönaren inte bekräftar inom 15 sekunder avbryter Fleet Manager bindningen med **Det gick inte att skicka konfigurationen till drönaren – den kan vara offline**. Kontrollera att drönaren är online och försök igen.

## Så tilldelas portarna

Portarna räknas **per markstation**. Varje bindning får ett eget block av UDP-portar på den markstationen, så att drönare aldrig överlappar:

- en **video**-port för kamera 1, följd av plats för **kamera 2** (dubbel ström) och **ljud**, som UAVcast-Pro skickar till nästa portar efter videoporten;
- en **telemetri**-port för MAVLink.

Den första bindningen på en markstation använder standardvärdena, video **5600** och telemetri **14550**. Senare bindningar får nästa lediga block.

Några saker värda att veta:

- **Varje markstation börjar på standardvärdena.** Samma drönare kan ha olika portar på två bärbara datorer, beroende på vad varje dator annars tar emot.
- **Lediga portar återanvänds.** När du tar bort en bindning frigörs dess block för nästa nya bindning till den datorn.
- **Portarna följer inte drönaren.** Om du tar bort och lägger till en bindning igen kan den få andra portar. Läs alltid kolumnen **Portar** innan du ställer in markstationens programvara.
- Portarna tilldelas av Fleet Manager och kan inte redigeras i appen.
- En **Videoport (kamera 2)** som satts för hand på drönaren behålls när Fleet Manager uppdaterar dess mål, men bara från UAVcast-Pro 6.5.3. På tidigare versioner rensas den vid nästa uppdatering.

## Ställ in markstationens programvara

Använd portarna från bindningens kolumn **Portar**. Strömmen kommer från drönarens VPN-adress.

**QGroundControl**

- **Telemetri:** QGroundControl lyssnar på UDP 14550 som standard, så den första drönaren ansluter av sig själv. För fler drönare öppnar du **Application Settings → Comm Links**, lägger till en länk av typen **UDP** med bindningens telemetriport och ansluter den.
- **Video:** under **Application Settings → Video** (under **General** i äldre versioner) ställer du in **Source** till **UDP h.264 Video Stream** och UDP-porten till bindningens videoport (**UDP URL** `0.0.0.0:<port>` i nyare versioner). QGroundControl visar en video i taget; för att se flera drönare kör du en andra instans eller använder en videospelare för de övriga.

**Mission Planner**

- **Telemetri:** i anslutningslistan uppe till höger väljer du **UDP**, väljer **Connect** och anger bindningens telemetriport. För flera drönare ansluter du en gång per port; Mission Planner listar varje farkost efter system-ID.
- **Video:** högerklicka på HUD:en, välj **Video → Set GStreamer Source** och ange en pipeline som lyssnar på bindningens videoport. Se [Mission Planner](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/mission-planner/) för den exakta pipelinen.

> **Ge varje drönare ett eget MAVLink-system-ID**
>
> När en markstation tar emot flera drönare behöver varje flygkontroll ett unikt `SYSID_THISMAV` (ArduPilot) eller `MAV_SYS_ID` (PX4). Annars blandar markstationen ihop dem.

Mer om att köra många farkoster från en station: [Strömma till flera markstationer](https://docs.uavmatrix.com/sv/guides/multiple-ground-stations/).

## Pausa eller ta bort en bindning

- Stäng av **Video** eller **Telemetri** i tabellen för att stoppa den strömmen utan att förlora bindningen eller dess portar. Gör detta medan drönaren är online, så att den får ändringen.
- Välj papperskorgsikonen för att ta bort bindningen. Portarna blir lediga för nästa bindning till den markstationen.

Använd sökfältet och filtret **Videostatus** (**All video**, **Video på**, **Video av**) för att hitta bindningar i en stor flotta.

![Tabellen Strömbindningar med drönare, markstationer, omkopplare för video och telemetri samt portar](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Fliken Strömbindningar: varje bindning visar sin drönare, markstation, omkopplarna Video och Telemetri och sina portar.*

## Bindningar på drönarsidan

Varje drönares [drönarsida](https://docs.uavmatrix.com/sv/fleet-manager/fleet/uav-details/#connected-ground-stations) listar dess markstationer under **Anslutna markstationer**, med samma omkopplare och **Pausa** / **Återuppta**. **Lägg till GCS** där skapar en bindning på samma sätt som **Lägg till bindning** här, med nästa lediga portar på den markstationen.

## Ingen ström kommer fram?

Se [Ingen telemetri i markstationen](https://docs.uavmatrix.com/sv/troubleshooting/no-telemetry-in-gcs/) och [Ingen video i markstationen](https://docs.uavmatrix.com/sv/troubleshooting/no-video-in-gcs/). De vanligaste orsakerna är en brandvägg på datorn som blockerar inkommande UDP, markstationsprogrammet som lyssnar på fel port, eller att strömmen är avstängd i bindningen.

Source: https://docs.uavmatrix.com/sv/fleet-manager/network/stream-bindings/
