# Konfigurera din organisation

> Logga in i Fleet Manager med ditt UAVmatrix-konto, skapa organisationen som dina drönare och ditt team hör till, och byt namn på eller ta bort den.

Allt i Fleet Manager hör till en organisation: drönare, uppdrag, VPN-nätverket, strömbindningar och teammedlemmar. Skapa en innan du parkopplar din första drönare.

## Logga in

Fleet Manager har inget separat lösenord. Du loggar in med ditt UAVmatrix-konto, samma konto som du använder på [uavmatrix.com](https://uavmatrix.com/) för att köpa och hantera UAVcast-Pro-licenser.

1. Gå till [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) och välj **Logga in** (eller **Kom igång**).
2. Logga in på UAVmatrix-sidan du skickas till. Har du inget konto än skapar du ett där.
3. Du kommer tillbaka till Fleet Managers **Instrumentpanel**.

> **Logga in med e-postadressen som äger dina licenser**
>
> Fleet Manager accepterar bara en drönare när dess UAVcast-Pro-licens ägs av en medlem i organisationen, matchat via e-post. Om du loggar in med kontot du köpte licenserna med slipper du en supportförfrågan senare. Se [Licenser](https://docs.uavmatrix.com/sv/fleet-manager/licenses/).

Profiluppgifter (namn, e-post, lösenord) hanteras i ditt UAVmatrix-konto, inte i Fleet Manager. **Inställningar → Profil** länkar dit.

## Skapa organisationen

1. Öppna organisationsväxlaren överst i sidofältet och välj **Skapa organisation**. Om du inte har någon organisation än visar sidor som **Flotta** och **Nätverk** också **Ingen organisation än** med en knapp **Skapa organisation**.
2. Ange ett **Organisationens namn** (2 till 50 tecken), till exempel företagets namn eller ”Survey Operations North”. Lägg till en **Beskrivning (valfritt)** om du vill.
3. Välj **Skapa**.

![Dialogen Skapa organisation med fälten Organisationens namn och Beskrivning](https://docs.uavmatrix.com/img/screenshots/fleet-manager/onboarding--create-organization.webp)

*Dialogen Skapa organisation, ifylld med ett företagsnamn som Nordic Aerial Survey AS.*

Du blir organisationens **Ägare**. Fleet Manager skapar också ett privat VPN-nätverk för organisationen i bakgrunden. Det är avstängt tills du [aktiverar VPN](https://docs.uavmatrix.com/sv/fleet-manager/network/).

> **En organisation per ägare**
>
> Varje användare kan skapa (äga) en organisation. Om du försöker skapa en till svarar Fleet Manager **Du äger redan en organisation**. Du kan fortfarande vara Admin eller Betraktare i valfritt antal andra organisationer, till exempel en kunds eller en partners.

## Byt mellan organisationer

Om du tillhör fler än en organisation listar växlaren överst i sidofältet dem under **Organisationer**. Organisationen du väljer avgör vad **Flotta**, **Flottkarta**, **Uppdrag**, **Nätverk** och instrumentpanelen visar. Fleet Manager kommer ihåg ditt val i den här webbläsaren.

![Organisationsväxlaren öppen i sidofältet med två organisationer](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard--organization-switcher.webp)

*Organisationsväxlaren öppen med Nordwind Aerial Services och Nordwind R&D Sandbox.*

## Byt namn på eller ta bort organisationen

Gå till **Inställningar → Organisationer**. Fliken listar de organisationer där du är Ägare eller Admin.

- **Byt namn eller ändra beskrivningen:** Ägare eller Admin. Redigera **Namn** eller **Beskrivning** och välj **Spara ändringar**.
- **Ta bort:** endast Ägare. Välj **Ta bort organisation** och bekräfta. Det tar bort alla drönare, deras telemetrihistorik, uppdrag, strömbindningar och teammedlemskap, och det går inte att ångra.

![Fliken Organisationer i Inställningar med namn, beskrivning och knappen Ta bort organisation](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--organizations.webp)

*Inställningar → Organisationer för Ägaren, med Spara ändringar och Ta bort organisation.*

> **Ta bort drönarna innan du raderar en organisation**
>
> Om du tar bort organisationen meddelas inte drönarna. De fortsätter att försöka ansluta tills du väljer **Koppla från Fleet** i UAVcast-Pro på varje drönare. Ta bort drönarna först från deras drönarsida (se [Ta bort eller överför en drönare](https://docs.uavmatrix.com/sv/fleet-manager/fleet/remove-or-transfer/)) så att Fleet Manager avparkopplar dem åt dig.

Om du i stället vill överlåta organisationen till någon annan, [överför ägarskapet](https://docs.uavmatrix.com/sv/fleet-manager/team/#transfer-ownership).

## Nästa steg

- [Lägg till din första drönare](https://docs.uavmatrix.com/sv/fleet-manager/pair-uav/)
- [Bjud in ditt team](https://docs.uavmatrix.com/sv/fleet-manager/team/)

Source: https://docs.uavmatrix.com/sv/fleet-manager/set-up-organization/
