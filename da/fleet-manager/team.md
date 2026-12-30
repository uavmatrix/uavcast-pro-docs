# Inviter dit team

> Inviter piloter, operatører og kunder til din Fleet Manager-organisation via e-mail, skift roller, tilbagekald invitationer og overdrag ejerskabet.

Hver person logger ind med sin egen UAVmatrix-konto og får en rolle i din organisation: **Administrator** eller **Læser** (der er præcis én **Ejer**). Fleet Manager begrænser ikke antallet af medlemmer, og medlemmer bruger ikke licenser. Se [Roller og rettigheder](https://docs.uavmatrix.com/da/fleet-manager/team/roles-and-permissions/) for præcis, hvad hver rolle må.

Alt dette sker under **Team** (sidens titel **Teamadministration**). Ejere og administratorer kan administrere medlemmer. Læsere ser kun medlemslisten.

![Siden Teamadministration med organisationens medlemmer, roller og afventende invitationer](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team.webp)

*Teamadministration for en operatør med 13 medlemmer: én ejer, fire administratorer og otte læsere.*

## Inviter et medlem

1. På **Team** vælger du **Inviter medlem**.
2. I **Inviter teammedlem** indtaster du personens **E-mailadresse**, vælger **Organisation** (hvis du administrerer mere end én) og **Rolle**: **Administrator** eller **Læser**.
3. Vælg **Send invitation**.

![Dialogen Inviter teammedlem med felter til e-mail, organisation og rolle](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team--invite.webp)

*Dialogen Inviter teammedlem med Rolle sat til Læser for en kundekontakt.*

Fleet Manager sender et invitationslink på e-mail. Invitationen står under **Afventende invitationer**, indtil den er accepteret, og den udløber efter **7 dage**. Du kan ikke sende en ny invitation til en e-mail, der allerede har en afventende invitation: Tilbagekald den gamle først.

> **Inviter med den e-mail, de købte licenser med**
>
> Ejer personen UAVcast-Pro-licenser til droner, du vil parre, så inviter med den samme e-mail, som de brugte i UAVmatrix-butikken. Fleet Manager matcher licensejere med medlemmer via e-mail. Se [Licenser](https://docs.uavmatrix.com/da/fleet-manager/licenses/).

## Accepter en invitation

Den inviterede person åbner linket i e-mailen. Invitationssiden viser organisationen, **Invitationen er sendt til** og **Din rolle** med en kort beskrivelse af den.

- Hvis man allerede er logget ind: vælg **Accepter invitation**.
- Hvis man ikke er logget ind: vælg **Log ind** under **Log ind for at acceptere denne invitation**. Nye brugere vælger **Opret konto**, som åbner UAVmatrix-tilmeldingen med e-mailen udfyldt, og de vender tilbage til invitationen bagefter.

![Invitationssiden med organisationens navn, den inviterede e-mail, beskrivelse af rollen og knappen Accepter invitation](https://docs.uavmatrix.com/img/screenshots/fleet-manager/invite.webp)

*Invitationssiden, som den inviterede ser den: Din rolle Læser, adgang kun til at se droner og flådedata, og Accepter invitation.*

Hvis siden siger **Invitationen er udløbet**, **Invitationen er allerede brugt** eller **Allerede medlem**, så bed en ejer eller administrator om en ny invitation, eller log bare ind.

## Skift et medlems rolle

Åbn menuen ved siden af et medlem, og vælg **Skift rolle → Administrator** eller **Læser**. Ændringen træder i kraft med det samme; personen skal måske genindlæse siden for at se den. Administratorer kan ændre rollen for andre administratorer. Ingen kan ændre ejerens rolle: [overdrag ejerskabet](https://docs.uavmatrix.com/da/fleet-manager/team/#transfer-ownership) i stedet.

![Medlemsmenuen med Skift rolle, Overdrag ejerskab og Fjern medlem](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team--member-menu.webp)

*Medlemsmenuen åben for ejeren, med Skift rolle, Overdrag ejerskab og Fjern medlem.*

## Fjern et medlem eller tilbagekald en invitation

- **Fjern et medlem:** åbn medlemmets menu og vælg **Fjern medlem**. Personen mister adgangen med det samme. Ejeren kan ikke fjernes.
- **Tilbagekald en invitation:** under **Afventende invitationer** vælger du **Tilbagekald**. Linket holder op med at virke.

> **Ingen bekræftelsestrin**
>
> **Fjern medlem** og **Overdrag ejerskab** virker, så snart du vælger dem. Tjek navnet, før du klikker.

Når du fjerner et medlem, rører det ikke droner. Men hvis personen ejer licenserne til droner, du vil parre senere, fejler parringen af dem, indtil personen igen er medlem.

## Overdrag ejerskab

Kun ejeren kan gøre dette. Åbn menuen for det medlem, der skal overtage, og vælg **Overdrag ejerskab**. Medlemmet bliver **Ejer**, og du bliver **Administrator**.

Brug det, når den person, der oprettede organisationen, stopper, eller før du sletter din UAVmatrix-konto: Fleet Manager sletter ikke en konto, der stadig ejer en organisation.

## Samarbejde med kunder og partnere

En bruger kan være medlem af et vilkårligt antal organisationer med en forskellig rolle i hver. Typiske opsætninger:

- **Serviceudbyder:** dit personale er administratorer i din organisation. Hver kunde får rollen Læser, så de kan følge deres flyvninger live på kortet.
- **Underleverandør:** en partner inviterer din pilot som administrator i deres organisation. Din pilot skifter mellem begge med organisationsvælgeren.

Source: https://docs.uavmatrix.com/da/fleet-manager/team/
