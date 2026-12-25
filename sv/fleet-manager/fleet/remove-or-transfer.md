# Parkoppla om, ta bort eller flytta en drönare

> Parkoppla om en drönare när Fleet Manager begär det, ta bort den från din organisation, flytta den till en annan eller byt ut dess följdator.

En drönare tillhör en organisation i taget. Den här sidan tar upp de tre saker du gör med en befintlig drönare: parkoppla den på nytt, ta bort den och flytta den någon annanstans.

## Parkoppla om en drönare

Att parkoppla om förnyar drönarens anslutningscertifikat. Drönaren behåller sin post i Fleet Manager: namn, telemetrihistorik, sparade flygningar och strömbindningar finns kvar som de är.

Du behöver det när:

- Fleet Manager visar **Ny parkoppling krävs** på drönaren, eller bannern **Den här drönaren måste parkopplas på nytt** på dess sida. Fleet Manager har gått över till ett nyare och strängare certifikat, och den här drönaren har fortfarande ett gammalt.
- Någon valde **Koppla från Fleet** i UAVcast-Pro.

![Drönarsidan med bannern Den här drönaren måste parkopplas på nytt](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--repair-required.webp)

*Drönarsidan med bannern Den här drönaren måste parkopplas på nytt, som förklarar stegen Koppla från Fleet och Anslut till Fleet Manager.*

1. I drönarens UAVcast-Pro-gränssnitt öppnar du **Flotthantering** och väljer **Koppla från Fleet**. Bekräfta **Koppla från Fleet?** Om sidan redan visar **Anslut till Fleet Manager** hoppar du över det här steget.
2. Välj **Anslut till Fleet Manager** för att få en ny kod med 8 siffror.
3. I Fleet Manager går du till **Flotta → Parkoppla enhet**, väljer **samma organisation** och anger koden. Följ guiden som i [Parkoppla din första drönare](https://docs.uavmatrix.com/sv/fleet-manager/pair-uav/).

Ta inte bort drönaren i Fleet Manager först. Borttagningen raderar dess historik, men en ny parkoppling behåller den.

## Ta bort en drönare

Använd det här när en drönare tas ur bruk, säljs eller flyttas till en annan organisation. Endast ägare och admins.

1. Öppna drönarens [drönarsida](https://docs.uavmatrix.com/sv/fleet-manager/fleet/uav-details/) och välj **Ta bort**.
2. Bekräfta **Ta bort drönare**.

Om drönaren är online säger Fleet Manager först åt UAVcast-Pro att ta bort parkopplingen och väntar i upp till 5 sekunder på ett svar. UAVcast-Pro visar sedan **Anslut till Fleet Manager** igen och lämnar organisationens VPN.

Om drönaren är offline eller inte svarar frågar **UAVcast svarar inte** om du vill fortsätta. **Ta bort ändå** tar bort den enbart från Fleet Manager. Nästa gång du når drönaren väljer du sedan själv **Koppla från Fleet** i UAVcast-Pro. Tills dess tror den att den är parkopplad.

![Bekräftelsedialogen Ta bort drönare som varnar för att telemetri och kommandohistorik tas bort](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--delete.webp)

*Dialogen Ta bort drönare för en utrangerad drönare, som varnar för att all telemetridata och kommandohistorik tas bort permanent.*

### Vad borttagningen raderar

| Tas bort | Behålls |
| --- | --- |
| Drönarposten och dess namn | Poster i **Senaste aktivitet** |
| All lagrad telemetri och all flyghistorik, inklusive sparade flygningar | Sparade uppdrag (de tillhör organisationen) |
| Kommandohistorik och strömbindningar | UAVcast-Pro-licensen, som förblir aktiverad på drönaren |
| Drönarens VPN-enhet |  |

> **Det här går inte att ångra**
>
> Det finns ingen export av flyghistorik innan du tar bort en drönare. Om du behöver datan, spela upp eller spela in det du behöver från [Flyghistorik](https://docs.uavmatrix.com/sv/fleet-manager/map/flight-history/) först.

## Flytta en drönare till en annan organisation

Fleet Manager har ingen knapp för att överföra en enskild drönare, eftersom historiken stannar i den organisation som samlade in den. Så här flyttar du en drönare:

1. I den nuvarande organisationen, [ta bort drönaren](https://docs.uavmatrix.com/sv/fleet-manager/fleet/remove-or-transfer/#remove-a-drone). Historiken där raderas.
2. Kontrollera att drönarens UAVcast-Pro-licens ägs av en medlem i den nya organisationen. Se [Licenser](https://docs.uavmatrix.com/sv/fleet-manager/licenses/).
3. I den nya organisationen [parkoppla drönaren](https://docs.uavmatrix.com/sv/fleet-manager/pair-uav/).

Om du försöker parkoppla en drönare som fortfarande tillhör en annan organisation stoppar Fleet Manager med **Drönaren är redan parkopplad med en organisation**. Det är bara en ägare eller admin i den organisationen som kan frigöra den.

Om du vill överlämna en **hel flotta** med dess historik (till exempel när ett företag säljs) behåller du organisationen och [överför ägarskapet](https://docs.uavmatrix.com/sv/fleet-manager/team/#transfer-ownership) till den nya ägaren i stället.

## Byt ut följdatorn

Fleet Manager identifierar en drönare med ett enhets-ID som UAVcast-Pro beräknar utifrån följdatorns processorserienummer och dess startdisk (SD-kort eller SSD). En ny följdator, eller ett nytt SD-kort eller en ny SSD i samma dator, visas som en **ny** drönare. Om du installerar om UAVcast-Pro på samma kretskort och samma disk behålls samma enhets-ID.

1. Ta bort den gamla drönaren i Fleet Manager (eller behåll den tills du inte längre behöver dess historik).
2. Installera UAVcast-Pro på den nya datorn och aktivera licensen. Se [Aktivera din licens](https://docs.uavmatrix.com/sv/get-started/license-activation/).
3. Parkoppla den som en ny drönare och skapa om dess strömbindningar.

Source: https://docs.uavmatrix.com/sv/fleet-manager/fleet/remove-or-transfer/
