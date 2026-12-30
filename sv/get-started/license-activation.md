# Licens och aktivering

> Så köper du en UAVcast-Pro-licens, aktiverar den på en drönare, kontrollerar enhetsplatser, förnyar den och flyttar den till en ny Raspberry Pi eller ett nytt SD-kort genom att avregistrera den gamla enheten.

UAVcast-Pro kräver en aktiverad licensnyckel på varje drönare. Du köper en licens i UAVmatrix-butiken, klistrar in nyckeln i **Applikation → Licenshantering** på drönaren och väljer **Validera**. Varje licens har ett antal enhetsplatser. Att aktivera en drönare använder en plats. Att avregistrera den frigör platsen för en annan drönare.

> Du behöver en UAVcast-Pro-licens för att aktivera drönaren. Köp en i UAVmatrix-butiken.
>
> [Köp UAVcast-Pro](https://uavmatrix.com/sv/checkout) · [Se abonnemang och priser](https://uavmatrix.com/sv/products)

## Köp en licens

Licenser säljs på [uavmatrix.com/products](https://uavmatrix.com/products/). Varje licens inkluderar uppdateringar under hela sin period och [Fleet Manager](https://docs.uavmatrix.com/sv/fleet-manager/), inklusive dess VPN för att nå drönaren över 4G.

| Abonnemang | Enhetsplatser | Giltig i |
| --- | --- | --- |
| Basic | 1 | 1 år |
| Silver | 2 | 1 år |
| Gold | 4 | 2 år |

Butikssidan visar alltid aktuella abonnemang och priser. Det finns ingen gratis provlicens.

Efter betalningen får du ett orderbekräftelsemejl med **licensnyckeln**, fem grupper med fyra tecken vardera.

Nyckeln finns också på ditt butikskonto under **Licenser**, med dess enhetsplatser och utgångsdatum.

> **Licensperioden startar vid första aktiveringen**
>
> En licens som köps idag och aktiveras nästa månad löper ut en period efter aktiveringsdatumet, inte köpdatumet.

## Aktivera licensen på en drönare

Drönaren behöver internetåtkomst när du aktiverar den (Wi-Fi, Ethernet eller modemet).

1. Öppna webbgränssnittet för UAVcast-Pro. En enhet utan licens öppnas alltid på **Applikation**.
2. I **Licenshantering** klistrar du in nyckeln i **Ange licensnyckel**.
3. Välj **Validera**. Du ser *Licensen aktiverades* och resten av sidofältet låses upp.

![UAVcast-Pro Licenshantering som visar en aktiv licens med registrerat namn, tillåtna och återstående enheter, utgångsdatum och tabellen över aktiverade enheter](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Applikation → Licenshantering efter aktivering. Den aktuella enheten är markerad som Aktuell i Aktiverade enheter.*

**Licensdetaljer** visar:

| Fält | Betydelse |
| --- | --- |
| **Registrerat namn** | Butikskontot som licensen tillhör. |
| **Licensstatus** | **Aktiv**, **Inaktivt** eller **Utgången**. |
| **Tillåtna enheter** | Totalt antal enhetsplatser. |
| **Återstående enheter** | Lediga platser. |
| **Aktiveringsdatum** / **Utgångsdatum** | När licensperioden startade och när den slutar. |

**Aktiverade enheter** listar varje drönare på licensen med dess **Enhetsnamn**, **Värdnamn** och **Aktiveringsdatum**. Drönaren du använder är markerad som **Aktuell**. Välj **Redigera** för att ge en enhet ett namn som du känner igen.

### Aktiveringsfel

| Meddelande | Vad du ska göra |
| --- | --- |
| *Maximalt antal aktiveringar är nått. Avaktivera först en annan enhet eller uppgradera din licens.* | Alla platser är använda. [Avregistrera en enhet](https://docs.uavmatrix.com/sv/get-started/license-activation/#unregister-a-device) eller lägg till platser. |
| *Ogiltig licensnyckel* | Kontrollera att det inte finns stavfel eller extra mellanslag. Kopiera nyckeln från ditt butikskonto. |
| *Licensen är redan aktiverad på den här enheten* | Inget att göra. Enheten har redan en plats (till exempel efter en ny installation på samma SD-kort). |
| *Nätverksfel! Kunde inte hämta licensdetaljerna…* | Enheten har ingen internetanslutning. Kontrollera **Nätverk** och försök igen. |

## Så kontrolleras licensen

- Drönaren kontrollerar licensen mot UAVmatrix licensserver var **4:e timme**.
- Om servern inte kan nås behåller drönaren sin senast kända status. Du kan flyga helt utan internetanslutning. Inget låses när du är offline.
- En enhet identifieras med processorns serienummer och serienumret på dess startdisk (SD-kort eller SSD). Om du installerar om på samma Pi och samma kort behålls samma identitet och plats. Ett nytt SD-kort eller en ny SSD räknas som en **ny enhet**.
- Licensdatan på drönaren är krypterad med den identiteten, så en [databassäkerhetskopia](https://docs.uavmatrix.com/sv/uavcast-pro/application-settings/#database) som återställs på annan hårdvara måste få licensen aktiverad på nytt.

## Avregistrera en enhet

Att avregistrera frigör en plats direkt. Du kan avregistrera **valfri** enhet på licensen från **valfri** drönare där licensen är aktiv, inte bara den drönare du är ansluten till.

1. Gå till **Applikation → Licenshantering → Aktiverade enheter**.
2. Hitta enheten och välj **Avregistrera**. Du ser *Enheten har avregistrerats*.

Om du avregistrerar drönaren du arbetar med blir den olicensierad, och webbgränssnittet låses till sidan **Applikation** tills du aktiverar en nyckel igen.

> **Du kan inte avregistrera i butiken**
>
> Butiken visar registrerade enheter men kan inte ta bort dem. Avregistrera i UAVcast-Pro på en av licensens enheter. Om alla enheter på licensen är förlorade eller rensade, mejla [support@uavmatrix.com](mailto:support@uavmatrix.com) med din licensnyckel.

## Flytta till ny hårdvara

Använd detta när du byter Pi, byter SD-kort eller flyttar från en testbänk till drönaren.

1. På den **gamla** enheten går du till **Applikation → Licenshantering** och väljer **Avregistrera** bredvid den. Gör detta innan du rensar kortet.
2. Installera UAVcast-Pro på den nya hårdvaran. Se [Installation](https://docs.uavmatrix.com/sv/get-started/installation/).
3. Aktivera samma nyckel på den nya enheten.

Om den gamla enheten är trasig avregistrerar du den från en annan drönare på samma licens, eller kontaktar supporten.

## Förnya eller uppgradera

Öppna licensen från ditt butikskonto och välj **Uppgraderingsalternativ**:

- **Förläng abonnemanget** lägger till en ny period. Om licensen fortfarande är giltig läggs den nya perioden till på det nuvarande utgångsdatumet. Om den har gått ut startar den på förnyelsedatumet. Nyckeln är densamma.
- **Lägg till enheter** lägger till platser på licensen. En utgången licens måste förnyas först.
- **Uppgradera nivå** flyttar licensen till ett abonnemang med fler platser.

Drönaren hämtar det nya utgångsdatumet och platserna vid nästa kontroll, inom 4 timmar. För att uppdatera direkt väljer du **Ändra** i **Licenshantering**, anger samma nyckel och väljer **Validera**.

## När en licens går ut

> **En utgången licens låser UAVcast-Pro**
>
> När en licens går ut kan UAVcast-Pro inte längre användas på någon av dess drönare. Den fortsätter inte att köra på den installerade versionen.

När licensservern rapporterar licensen som utgången markerar drönaren sig själv som olicensierad: webbgränssnittet öppnar bara **Applikation**, och telemetri, video, NTRIP och dynamisk DNS stoppas vid nästa omstart av deras tjänster. Förnya licensen före utgångsdatumet för att undvika driftstopp, och validera nyckeln igen på drönaren (eller vänta på nästa kontroll, inom 4 timmar) för att låsa upp den.

## Licenser och Fleet Manager

Fleet Manager ingår i din UAVcast-Pro-licens och använder samma licens. En drönare kan bara parkopplas med en organisation om dess licens tillhör en medlem i organisationen. Om du köpte licensen med en annan e-postadress än den du loggar in i Fleet Manager med, lägg till den e-postadressen i Fleet Manager (se [Licenser i Fleet Manager](https://docs.uavmatrix.com/sv/fleet-manager/licenses/)). Se [Parkoppla en drönare med Fleet Manager](https://docs.uavmatrix.com/sv/uavcast-pro/fleet-pairing/).

Problem med aktiveringen: se [Licensaktiveringen misslyckades](https://docs.uavmatrix.com/sv/troubleshooting/license-activation-failed/).

Source: https://docs.uavmatrix.com/sv/get-started/license-activation/
