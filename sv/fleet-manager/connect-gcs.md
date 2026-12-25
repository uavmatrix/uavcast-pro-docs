# Anslut en markstation

> Anslut en laptop med QGroundControl eller Mission Planner till organisationens VPN med ett Tailscale-kommando och börja ta emot drönarens video och telemetri.

En markstation (GCS) är datorn eller laptopen där piloten kör QGroundControl, Mission Planner eller liknande. För att ta emot en drönares video och telemetri via Fleet Manager ansluter markstationen till organisationens privata VPN. Sedan väljer du vilka drönare som ska strömma till den med [strömbindningar](https://docs.uavmatrix.com/sv/fleet-manager/network/stream-bindings/).

Det tar cirka fem minuter per markstation.

## Innan du börjar

- **Roll som Ägare eller Admin.** Betraktare kan se sidan **Nätverk** men inte autentiseringsnyckeln eller anslutningskommandot, och de kan inte aktivera VPN eller konfigurera enheter. De ser *Be en Ägare eller Admin i den här organisationen att ansluta en ny enhet till VPN:et.*
- **VPN aktiverat** för organisationen. Om **Nätverk** visar **Aktivera VPN-nätverk** väljer du den först. Se [Nätverk och VPN](https://docs.uavmatrix.com/sv/fleet-manager/network/).
- **Administratörsrättigheter** på markstationens dator, för att installera Tailscale och köra ett kommando.
- Minst en drönare [parkopplad](https://docs.uavmatrix.com/sv/fleet-manager/pair-uav/) och ansluten till VPN:et.

> **Fleet Manager kör sin egen VPN-server**
>
> Organisationens nätverk använder Tailscale-klienten men Fleet Managers egna kontrollserver, inte ett tailscale.com-konto. Du behöver inte registrera dig hos Tailscale. Om datorn redan är ansluten till ett annat Tailscale-nätverk flyttar kommandot nedan den till organisationens nätverk.

## Anslut markstationen till VPN:et

1. **Installera Tailscale** på markstationen från [tailscale.com/download](https://tailscale.com/download) (Windows, macOS eller Linux).

2. **Kopiera anslutningskommandot.** I Fleet Manager öppnar du **Nätverk**, stannar kvar på fliken **Enheter** och hittar **Anslut en enhet**. Under **Anslutningskommando för GCS** kopierar du kommandot. Det ser ut så här:

   ```bash
   tailscale up --authkey=<your-org-key> --login-server=https://vpn-connect.uavmatrix.com
   ```

   ![Kortet Anslut en enhet med varningen Endast GCS-dator och kommandot tailscale up](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--connect-device.webp)

   *Nätverk → Enheter → Anslut en enhet, med varningen Endast GCS-dator och kopieringsknappen bredvid kommandot (autentiseringsnyckeln är suddad).*

   > **För endast markstationen**
   >
   > Klistra inte in det här kommandot i UAVcast-Pro och kör det inte på drönaren. Drönare ansluter till VPN:et vid parkoppling, eller med **Skicka till drönaren** på samma sida.

3. **Kör kommandot som administratör.**

   - Windows: öppna **Terminal** eller **PowerShell** med **Kör som administratör** och klistra in kommandot.
   - macOS och Linux: klistra in det i en terminal, med `sudo` först.

   När kommandot avslutas utan fel är datorn på nätverket. `tailscale status` listar drönarna och andra enheter som den ser.

4. **Hitta datorn under Anslutna enheter.** Tillbaka i Fleet Manager visas datorn under **Anslutna enheter** med sitt värdnamn och en adress `100.x.y.z`. Välj **Synka** om den inte dyker upp inom några sekunder. En ny enhet har typen **Okänd**, och en banner visar hur många enheter som behöver konfigureras.

5. **Markera den som markstation.** I kolumnen **Typ** väljer du **Konfigurera**. Välj **Markstation (GCS)**, välj **Fortsätt** och sedan **Slutför konfigurationen**.

   ![Enhetsguiden med frågan Vilken typ av enhet är det här? och Markstation (GCS) vald](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--setup-wizard.webp)

   *Dialogen Konfigurera: Vilken typ av enhet är det här? med Markstation (GCS) vald för en laptop som heter ops-laptop-03.*

Datorn har nu märket **GCS** och visas i listan **Markstation** när du lägger till en strömbindning.

> **Ge markstationerna namn efter person eller position**
>
> Använd **Byt namn** i enhetens åtgärdsmeny (knappen **⋯**) för att ge den ett namn som "Fältlaptop – Team Nord". Bindningslistorna är mycket lättare att läsa i en stor flotta.

## Börja ta emot en drönare

1. Gå till **Nätverk → Strömbindningar** och välj **Lägg till bindning**.

2. Välj **Drönare** och **Markstation**, och välj sedan **Skapa bindning**. Drönaren måste vara online.

3. Läs portarna i kolumnen **Portar**, till exempel `5600 / 14550`.

4. Lyssna på de portarna i ditt markstationsprogram:

   - **QGroundControl:** telemetri på UDP 14550 ansluts automatiskt. För video öppnar du **Application Settings → Video** (under **General** i äldre versioner), ställer in **Source** på **UDP h.264 Video Stream** och UDP-porten till bindningens videoport (**UDP URL** `0.0.0.0:<port>` i nyare versioner). För fler drönare lägger du till en UDP-länk på telemetriporten för varje bindning under **Application Settings → Comm Links**.
   - **Mission Planner:** välj **UDP** i anslutningslistan, välj **Connect** och ange telemetriporten.

Mer information, inklusive många drönare på en markstation: [Strömbindningar](https://docs.uavmatrix.com/sv/fleet-manager/network/stream-bindings/) och [Strömma till flera markstationer](https://docs.uavmatrix.com/sv/guides/multiple-ground-stations/).

## Autentiseringsnyckeln

Kommandot innehåller en återanvändbar nyckel för organisationens nätverk. Den gäller i 90 dagar och kan användas på hur många markstationer som helst. Ägare och Admin kan välja uppdateringsknappen i **Anslut en enhet** för att skapa en ny nyckel. Markstationer som redan har anslutit förblir anslutna. Om kortet visar **Ingen giltig autentiseringsnyckel finns. Skapa en ny nyckel för att ansluta enheter.**, så har nyckeln gått ut. Skapa en ny.

## Ta bort en markstation

Under **Nätverk → Enheter** öppnar du enhetens åtgärdsmeny och väljer **Ta bort enhet**. Det tar bort den från VPN:et och raderar dess strömbindningar. För att ansluta den igen senare kör du anslutningskommandot på nytt.

## Felsökning

- **Kommandot misslyckas eller får timeout:** kontrollera att datorn kan nå `https://vpn-connect.uavmatrix.com` och att nyckeln inte har gått ut.
- **Markstationen är ansluten men ingen telemetri eller video:** kontrollera att det finns en bindning, att **Video** och **Telemetri** är påslagna och att markstationsprogrammet lyssnar på bindningens portar. Windows-brandväggen blockerar ofta inkommande UDP för en ny app. Se [Ingen telemetri i markstationen](https://docs.uavmatrix.com/sv/troubleshooting/no-telemetry-in-gcs/) och [Ingen video i markstationen](https://docs.uavmatrix.com/sv/troubleshooting/no-video-in-gcs/).
- **Kan inte nå drönaren över VPN:** se [VPN ansluten men kan inte nå drönaren](https://docs.uavmatrix.com/sv/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/sv/fleet-manager/connect-gcs/
