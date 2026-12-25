# Lägg till din första drönare

> Parkoppla en UAVcast-Pro-drönare med din Fleet Manager-organisation med den 8-siffriga parkopplingskoden, välj VPN-åtkomst och se den live på flottkartan.

Parkoppling kopplar en drönare som kör UAVcast-Pro till din organisation. Efter parkopplingen håller drönaren en certifikatautentiserad anslutning till Fleet Manager och ansluter automatiskt igen efter omstart eller nätverksbyte. Du parkopplar varje drönare en gång, och det tar ungefär två minuter.

Du arbetar i två webbläsarflikar: drönarens webbgränssnitt för UAVcast-Pro och Fleet Manager. Håll båda öppna.

## Innan du börjar

- **UAVcast-Pro installerat med en aktiverad licens.** UAVcast-Pro vägrar starta parkopplingen utan en och visar **Ingen giltig licens hittades. Aktivera din licens först.** Se [Aktivera din licens](https://docs.uavmatrix.com/sv/get-started/license-activation/).
- **Licensen ägs av en medlem i din organisation.** Fleet Manager jämför e-postadressen för licensägaren i UAVmatrix Store med e-postadresserna för dina medlemmar. Se [Licenser](https://docs.uavmatrix.com/sv/fleet-manager/licenses/).
- **Ägare eller Admin-roll** i organisationen. Betraktare ser inte **Parkoppla enhet**. Se [Roller och behörigheter](https://docs.uavmatrix.com/sv/fleet-manager/team/roles-and-permissions/).
- **Internet på drönaren** via Ethernet, Wi-Fi eller ett mobilmodem, med utgående HTTPS (TCP 443) och TCP **8883** öppna. Port 8883 bär den krypterade MQTT-anslutningen till Fleet Manager.
- **En aktuell UAVcast-Pro 6-version.** Parkopplingen startar från **Hantering → Flotthantering** i UAVcast-Pro. Armering, avarmering och förflygningskalibrering från Fleet Manager kräver UAVcast-Pro 6.3.0_rc13 eller nyare. Fleet Manager markerar dem med en versionsmärkning på äldre drönare.

## Parkoppla drönaren

1. **Hämta en parkopplingskod i UAVcast-Pro.** Öppna drönarens webbgränssnitt. I sidofältet under **Hantering** väljer du **Flotthantering** och sedan **Anslut till Fleet Manager**. UAVcast-Pro visar en 8-siffrig **Parkopplingskod**, en nedräkning **Går ut om** och **Väntar på att Manager ska bekräfta parkopplingen...**

   ![Kortet Anslut till Fleet Manager i UAVcast-Pro med knappen Anslut till Fleet Manager](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

   *UAVcast-Pro → Flotthantering före parkoppling. När du väljer Anslut till Fleet Manager visas den 8-siffriga koden, nedräkningen Går ut om och Väntar på att Manager ska bekräfta parkopplingen...*

   > **Koden gäller i 5 minuter**
   >
   > Om nedräkningen tar slut innan du anger koden väljer du **Anslut till Fleet Manager** igen. Skriv alltid in koden som visas just nu: UAVcast-Pro väntar bara på den senaste koden.

2. **Öppna Parkoppla enhet i Fleet Manager.** Gå till **Flotta** och välj **Parkoppla enhet**. Guiden **Parkoppla drönare** öppnas.

3. **Välj organisationen.** På steget **Organisation** väljer du den organisation som drönaren ska tillhöra och väljer **Fortsätt**. Listan visar bara organisationer där du är Ägare eller Admin. Om du bara har en väljer Fleet Manager den och hoppar över steget.

4. **Ange koden.** På steget **Parkopplingskod** skriver du in de 8 siffrorna och väljer **Fortsätt**. Fleet Manager slår upp koden och går vidare till **Bekräfta enhet**.

   ![Guiden Parkoppla drönare på steget Parkopplingskod med en 8-siffrig kod inmatad](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code.webp)

   *Flotta → Parkoppla enhet, steget Parkopplingskod, med förloppsindikatorn som visar att Organisation är klart.*

5. **Bekräfta enheten.** Kontrollera uppgifterna som UAVcast-Pro skickade: **Namn**, **Värdnamn**, **OS**, **Arkitektur** och **UAVcast-version**. Se till att de stämmer med drönaren framför dig och välj sedan **Slutför parkoppling**. Om din organisation har VPN aktiverat står det **Fortsätt** på knappen och nästa steg är VPN.

   ![Steget Bekräfta enhet med namn, värdnamn, OS, arkitektur och UAVcast-version](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

   *Steget Bekräfta enhet: kontrollera att namn, värdnamn, OS, arkitektur och UAVcast-version stämmer med drönaren framför dig.*

6. **Välj VPN-åtkomst (endast om VPN är aktiverat).** Steget **VPN-anslutning** visas när organisationen har [VPN aktiverat](https://docs.uavmatrix.com/sv/fleet-manager/network/). Med VPN på tar markstationer i organisationens nätverk emot den här drönarens video och telemetri direkt, över 4G, Wi-Fi eller satellit, utan portvidarebefordran.

   - **Aktivera VPN för den här drönaren** är ikryssad som standard. UAVcast-Pro ansluter till organisationens VPN direkt efter parkopplingen.
   - Om drönaren redan finns i ett Tailscale-nätverk visar Fleet Manager **Befintlig VPN-anslutning upptäckt** med det nätverkets server och IP. Rutan ändras till **Ersätt befintligt VPN med Fleet Managers nätverk** och är inte ikryssad. Kryssa i den bara om du vill att drönaren ska lämna sitt nuvarande nätverk.

   Välj **Slutför parkoppling**.

   ![Steget VPN-anslutning med kryssrutan Aktivera VPN för den här drönaren ikryssad](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--vpn.webp)

   *Steget VPN-anslutning, med de tre fördelarna listade och Aktivera VPN för den här drönaren ikryssad.*

   > **Att ersätta ett VPN kan bryta din SSH-session**
   >
   > Om du ersätter en befintlig Tailscale-anslutning och din nuvarande SSH- eller webbläsarsession mot drönaren går över den, bryts sessionen. Anslut till drönaren via det lokala nätverket innan du fortsätter, eller använd dess nya VPN-adress efteråt.

7. **Ge drönaren ett namn.** **Parkopplingen är klar!** visas med ett fält **Drönarens namn**. Skriv ett namn som ditt team känner igen på kartan, till exempel drönarens registreringsnummer eller ”Survey-14”, och välj **Spara**. Namnet synkas till UAVcast-Pro när drönaren är online. Välj **Visa drönare** för att öppna dess sida.

   ![Skärmen Parkopplingen är klar! med fältet Drönarens namn och knappen Visa drönare](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--complete.webp)

   *Parkopplingen är klar! med fältet Drönarens namn redigerat till ett registreringsnummer.*

Under tiden tar UAVcast-Pro, som kontrollerar var femte sekund, emot drönarens certifikat och anslutningsinställningar (och VPN-nyckeln om du valde VPN). Sidan Flotthantering växlar till **Ansluten**.

## Kontrollera anslutningen

Drönaren visas under **Flotta** och på **Flottkarta** inom några sekunder. Dess märke visar:

| Märke | Betydelse |
| --- | --- |
| **PARKOPPLAR** | Fleet Manager har utfärdat certifikatet och väntar på drönarens första heartbeat. |
| **ONLINE** | Drönaren är ansluten. UAVcast-Pro skickar en heartbeat var femte sekund. |
| **OFFLINE** | Ingenting har tagits emot på 20 sekunder. Kortet visar när drönaren sågs senast. |

Om märket står kvar på **PARKOPPLAR** eller blir **OFFLINE**, kontrollera från drönaren att den kan nå Fleet Manager på port 8883:

```bash
nc -vz fleet-manager.uavmatrix.com 8883
```

En rad som slutar med `succeeded!` betyder att porten är öppen. Allt annat pekar på en brandvägg eller en operatör som blockerar porten. Se [Drönare offline i Fleet Manager](https://docs.uavmatrix.com/sv/troubleshooting/drone-offline-fleet-manager/).

## Skicka video och telemetri till en markstation

Parkopplingen startar inga strömmar. För att flyga från QGroundControl eller Mission Planner [ansluter du en markstation](https://docs.uavmatrix.com/sv/fleet-manager/connect-gcs/) till VPN:et och lägger till en [strömbindning](https://docs.uavmatrix.com/sv/fleet-manager/network/stream-bindings/). Fleet Manager ger varje bindning ett eget block med portar (video, plats för kamera 2 och ljud, samt telemetri), så flera drönare kan strömma till en markstation samtidigt. Den första drönaren använder standardportarna, 5600 och 14550. Läs de andra från bindningens kolumn **Portar**.

## Om parkopplingen misslyckas

| Meddelande | Orsak och åtgärd |
| --- | --- |
| **Ogiltig parkopplingskod** | Koden finns inte. Kontrollera siffrorna eller hämta en ny kod i UAVcast-Pro. |
| **Parkopplingskoden har gått ut** | Det har gått mer än 5 minuter. Välj **Anslut till Fleet Manager** igen i UAVcast-Pro. |
| **Parkopplingskoden har redan använts** | Koden har redan tagits i bruk, av dig eller en kollega. Kontrollera **Flotta** efter drönaren innan du parkopplar igen. |
| **Licensen ägs inte av någon medlem i den här organisationen** | Licensen på drönaren tillhör en e-postadress som inte är medlem. Bjud in personen, eller be supporten lägga till e-postadressen på ditt konto. Se [Licenser](https://docs.uavmatrix.com/sv/fleet-manager/licenses/#licenses-bought-with-another-email). |
| **Licensen har gått ut** / **Licensen har återbetalats** | Licensen på drönaren är inte längre aktiv. Förnya den eller aktivera en annan licens i UAVcast-Pro. |
| **Drönaren är redan parkopplad med en organisation** | Drönaren tillhör en annan organisation. Den måste tas bort där först. Se [Ta bort eller överför en drönare](https://docs.uavmatrix.com/sv/fleet-manager/fleet/remove-or-transfer/). |
| **För många försök. Vänta en minut och försök igen.** | Fler än 10 kodkontroller eller 5 parkopplingsförsök på en minut. Vänta en minut. |

Fler orsaker och kontroller: [Parkopplingskod ogiltig eller har gått ut](https://docs.uavmatrix.com/sv/troubleshooting/pairing-code-invalid/).

## Parkoppla samma drönare igen

Om du parkopplar en drönare igen till **samma** organisation behålls dess namn, telemetrihistorik och strömbindningar, och bara certifikatet förnyas. Det behöver du efter att du väljer **Koppla från Fleet** i UAVcast-Pro, eller när Fleet Manager visar **Ny parkoppling krävs**. Se [Gör en ny parkoppling av drönaren](https://docs.uavmatrix.com/sv/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

Source: https://docs.uavmatrix.com/sv/fleet-manager/pair-uav/
