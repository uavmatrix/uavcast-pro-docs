# Lägg till en flotta drönare i Fleet Manager

> Planera licenser och namnge, parkoppla och anslut sedan 20+ UAVcast-Pro-drönare till UAVmatrix Fleet Manager, med teamroller, organisationens VPN och strömbindningar.

Den här guiden visar hur du får in en flotta på till exempel 20 drönare i [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/sv/fleet-manager/) på en gång: licenser, namn, parkoppling, organisationens VPN och kopplingen av markstationer till drönare. Den förutsätter att varje drönare redan kör UAVcast-Pro, har flygkontrollen ansluten och har internetåtkomst.

## 1. Planera licenserna

Två regler avgör om en drönare kan parkopplas:

- **Varje drönare behöver en aktiv UAVcast-Pro-licens** på enheten. En licens kan räcka till flera drönare: antalet **Tillåtna enheter** är antalet enhetsplatser. För 20 drönare behöver du 20 enhetsplatser totalt, fördelade på en eller flera licenser.
- **Licensen måste ägas av en medlem i organisationen** som du parkopplar in i. Fleet Manager matchar e-postadressen för butikskontot som köpte licensen mot medlemmarnas e-postadresser. Om licenserna köptes på ett annat konto bjuder du in det kontot till organisationen, eller ber supporten lägga till e-postadressen från köpet på din användare.

Kontrollera detta före parkopplingsdagen: en drönare vars licens tillhör någon utanför organisationen nekas med **Licensen ägs inte av någon medlem i den här organisationen**.

## 2. Ställ in organisationen och teamet

1. Logga in på [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) med ditt uavmatrix.com-konto och skapa organisationen. Se [Ställ in en organisation](https://docs.uavmatrix.com/sv/fleet-manager/set-up-organization/).
2. Under **Team** bjuder du in dina medarbetare. Ägare och administratörer kan parkoppla, styra och ta bort drönare. Läsare kan bara titta på dem. Se [Roller och behörigheter](https://docs.uavmatrix.com/sv/fleet-manager/team/roles-and-permissions/).
3. Dela upp parkopplingsarbetet mellan två eller tre administratörer om du har många drönare. Varje användare kan göra 5 parkopplingar per minut. Gränsen hindrar gissning av lösenord med brute force och bromsar också en person som parkopplar 20 drönare i följd.

## 3. Namnge varje drönare före parkoppling

Namnet som en drönare har i UAVcast-Pro blir dess namn i Fleet Manager. Kom överens om ett mönster, till exempel `SURVEY-01` … `SURVEY-20`, och märk ramarna så att de stämmer.

På varje drönare öppnar du UAVcast-Pro → **Flotthantering** och fyller i **Enhetsnamn**. Utan namn visas drönaren med sitt värdnamn. Du kan byta namn i Fleet Manager senare.

## 4. Parkoppla varje drönare

Upprepa för varje drönare. Med två webbläsarfönster bredvid varandra (drönarens UAVcast-Pro och Fleet Manager) tar varje parkoppling ungefär en minut.

1. I UAVcast-Pro öppnar du **Flotthantering** och klickar på **Anslut till Fleet Manager**. En åttasiffrig **Parkopplingskod** visas. Den går ut efter 5 minuter.
2. I Fleet Manager går du till **Flotta → Parkoppla enhet**.
3. **Välj organisation**, och sedan **Ange parkopplingskod**.
4. **Bekräfta enhet**: kontrollera namnet, värdnamnet, arkitekturen och UAVcast-versionen, så att du parkopplar den drönare du tror att du parkopplar.
5. **VPN-anslutning**: bocka i **Aktivera VPN för den här drönaren** om markstationerna ska nå drönaren över organisationens VPN. Om drönaren redan använder Tailscale flyttar **Ersätt befintligt VPN med Fleet Managers nätverk** den till organisationens nätverk.
6. **Slutför parkoppling**. I UAVcast-Pro ändras **Fleet-anslutning** till **Ansluten**.

![Fleet Managers parkopplingsguide på steget Bekräfta enhet, med drönarens namn, värdnamn, arkitektur och UAVcast-version](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

*Flotta → Parkoppla enhet, steget Bekräfta enhet.*

Fel och vad de betyder: [Parkopplingskoden är ogiltig eller har gått ut](https://docs.uavmatrix.com/sv/troubleshooting/pairing-code-invalid/). Hela guiden beskrivs i [Parkoppla din första drönare](https://docs.uavmatrix.com/sv/fleet-manager/pair-uav/).

## 5. Kontrollera flottan

Öppna **Flotta**. Varje drönare ska visas som online. På **Flottkarta** syns varje drönare på sin GPS-position när flygkontrollen har en GPS-fix. En drönare som visar **Offline** har inte rapporterat på 20 sekunder. Se [Drönaren är offline i Fleet Manager](https://docs.uavmatrix.com/sv/troubleshooting/drone-offline-fleet-manager/).

## 6. Anslut markstationerna

1. Gå till **Nätverk** och klicka på **Aktivera VPN-nätverk** om organisationens VPN inte är på än.
2. Klicka på **Anslut en enhet**, välj **Markstation (GCS)** och kopiera **Anslutningskommando för GCS**. Kör det i en terminal **på markstationens bärbara dator**, med Tailscale installerat. Klistra inte in det i UAVcast-Pro.
3. Den bärbara datorn visas under **Markstationer** när den är ansluten.
4. Under **Strömbindningar** klickar du på **Lägg till strömbindning** och kopplar varje drönare till den markstation som ska ta emot den. Drönaren måste vara online, eftersom Fleet Manager skickar målet till den.
5. Varje bindning får sitt eget block av portar på markstationen. Den första drönaren använder standardportarna, 5600 (video) och 14550 (telemetri), och varje ytterligare drönare får nästa lediga block. Ställ in markstationens programvara med de portar som visas för varje bindning.

![Fleet Managers nätverkssida med strömbindningar som kopplar flera drönare till en markstation, med automatiskt tilldelade portar](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Nätverk → Strömbindningar: varje bindning visar sin markstation och sina video- och telemetriportar.*

Mer information finns på sidorna [Anslut en markstation](https://docs.uavmatrix.com/sv/fleet-manager/connect-gcs/) och [Strömbindningar](https://docs.uavmatrix.com/sv/fleet-manager/network/stream-bindings/).

> **Dubbel ström och ljud**
>
> Varje bindning får sitt eget block av portar på markstationen, med plats för drönarens andra kamera och ljud efter dess videoport. Därför kan flera drönare dela en markstation.

## 7. Vardagen

- **Ny parkoppling krävs**: när Fleet Manager visar den märkningen parkopplar du drönaren en gång till från UAVcast-Pro. Den behåller sitt namn och sin historik. Se [Ta bort eller överför en drönare](https://docs.uavmatrix.com/sv/fleet-manager/fleet/remove-or-transfer/).
- **Att byta SD-kort eller kort i en drönare** frigör ingen enhetsplats av sig själv. Avregistrera den gamla enheten under **Applikation → Licenshantering → Aktiverade enheter** på en drönare som använder samma licens, och parkoppla sedan den nya.
- **Fjärrarbete på en drönare**: sidan för UAV-detaljer i Fleet Manager har en terminal, loggar och åtgärder som att starta om. Se [UAV-detaljer](https://docs.uavmatrix.com/sv/fleet-manager/fleet/uav-details/).

Source: https://docs.uavmatrix.com/sv/guides/fleet-onboarding/
