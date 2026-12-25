# Bjud in ditt team

> Bjud in piloter, operatörer och kunder till din Fleet Manager-organisation via e-post, ändra roller, återkalla inbjudningar och överför ägarskap.

Varje person loggar in med sitt eget UAVmatrix-konto och får en roll i din organisation: **Admin** eller **Betraktare** (det finns exakt en **Ägare**). Fleet Manager begränsar inte antalet medlemmar, och medlemmar förbrukar inga licenser. Se [Roller och behörigheter](https://docs.uavmatrix.com/sv/fleet-manager/team/roles-and-permissions/) för exakt vad varje roll får göra.

Allt sker på **Team** (sidrubriken **Teamhantering**). Ägare och admins kan hantera medlemmar. Betraktare ser bara medlemslistan.

![Sidan Teamhantering som listar en organisations medlemmar med roller och väntande inbjudningar](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team.webp)

*Teamhantering för en operatör med 13 medlemmar: en Ägare, fyra Admin och åtta Betraktare.*

## Bjud in en medlem

1. På **Team** väljer du **Bjud in medlem**.
2. I **Bjud in teammedlem** anger du personens **E-postadress**, väljer **Organisation** (om du hanterar fler än en) och **Roll**: **Admin** eller **Betraktare**.
3. Välj **Skicka inbjudan**.

![Dialogen Bjud in teammedlem med fält för e-post, organisation och roll](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team--invite.webp)

*Dialogen Bjud in teammedlem med Roll satt till Betraktare för en kundkontakt.*

Fleet Manager skickar en inbjudningslänk via e-post. Inbjudan visas under **Väntande inbjudningar** tills den har accepterats, och den går ut efter **7 dagar**. Du kan inte skicka en ny inbjudan till en e-postadress som redan har en väntande: återkalla den gamla först.

> **Bjud in med den e-post som användes för licenserna**
>
> Om personen äger UAVcast-Pro-licenser för drönare du vill parkoppla, bjud in samma e-post som de använde i UAVmatrix-butiken. Fleet Manager matchar licensägare mot medlemmar via e-post. Se [Licenser](https://docs.uavmatrix.com/sv/fleet-manager/licenses/).

## Acceptera en inbjudan

Den inbjudna personen öppnar länken från e-postmeddelandet. Inbjudningssidan visar organisationen, **Inbjudan skickad till** och **Din roll** med en kort beskrivning av den.

- Redan inloggad: välj **Acceptera inbjudan**.
- Inte inloggad: välj **Logga in** under **Logga in för att acceptera inbjudan**. Nya användare väljer **Skapa konto**, som öppnar UAVmatrix-registreringen med e-postadressen ifylld, och kommer sedan tillbaka till inbjudan.

![Inbjudningssidan med organisationens namn, inbjuden e-post, rollbeskrivning och knappen Acceptera inbjudan](https://docs.uavmatrix.com/img/screenshots/fleet-manager/invite.webp)

*Inbjudningssidan så som den inbjudna ser den: Din roll Betraktare, skrivskyddad åtkomst till drönare och flottdata, och Acceptera inbjudan.*

Om sidan säger **Inbjudan har gått ut**, **Inbjudan har redan använts** eller **Redan medlem**, be en ägare eller admin om en ny inbjudan, eller logga bara in.

## Ändra en medlems roll

Öppna menyn bredvid en medlem och välj **Byt roll → Admin** eller **Betraktare**. Ändringen gäller direkt; personen kan behöva ladda om sidan för att se den. Admins kan ändra rollen för andra admins. Ingen kan ändra ägarens roll: [överför ägarskapet](https://docs.uavmatrix.com/sv/fleet-manager/team/#transfer-ownership) i stället.

![Menyn för medlemmens åtgärder med Byt roll, Överför ägarskap och Ta bort medlem](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team--member-menu.webp)

*Medlemsmenyn som ägaren öppnat, med Byt roll, Överför ägarskap och Ta bort medlem.*

## Ta bort en medlem eller återkalla en inbjudan

- **Ta bort en medlem:** öppna medlemmens meny och välj **Ta bort medlem**. Personen förlorar åtkomsten direkt. Ägaren kan inte tas bort.
- **Återkalla en inbjudan:** under **Väntande inbjudningar** väljer du **Återkalla**. Länken slutar fungera.

> **Ingen bekräftelse**
>
> **Ta bort medlem** och **Överför ägarskap** verkställs så fort du väljer dem. Kontrollera namnet innan du klickar.

Att ta bort en medlem påverkar inte drönarna. Men om personen äger licenserna för drönare du vill parkoppla senare, misslyckas parkopplingen tills de är medlemmar igen.

## Överför ägarskap

Bara ägaren kan göra det. Öppna menyn för medlemmen som ska ta över och välj **Överför ägarskap**. Den medlemmen blir **Ägare**, och du blir **Admin**.

Använd det när personen som satte upp organisationen slutar, eller innan du tar bort ditt UAVmatrix-konto: Fleet Manager tar inte bort ett konto som fortfarande äger en organisation.

## Att arbeta med kunder och partners

En användare kan vara medlem i valfritt antal organisationer, med olika roller i var och en. Vanliga upplägg:

- **Tjänsteleverantör:** din personal är Admin i din organisation. Varje kund får rollen Betraktare så att de kan följa sina flygningar live på kartan.
- **Underleverantör:** en partner bjuder in din pilot som Admin i deras organisation. Din pilot växlar mellan båda med organisationsväxlaren.

Source: https://docs.uavmatrix.com/sv/fleet-manager/team/
