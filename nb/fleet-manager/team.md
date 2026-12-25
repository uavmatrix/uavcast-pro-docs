# Inviter teamet ditt

> Inviter piloter, operatører og kunder til Fleet Manager-organisasjonen din med e-post, endre roller, trekke tilbake invitasjoner og overføre eierskap.

Hver person logger inn med sin egen UAVmatrix-konto og får en rolle i organisasjonen din: **Administrator** eller **Observatør** (det finnes nøyaktig én **Eier**). Fleet Manager begrenser ikke antall medlemmer, og medlemmene bruker ikke opp lisenser. Se [Roller og tillatelser](https://docs.uavmatrix.com/nb/fleet-manager/team/roles-and-permissions/) for nøyaktig hva hver rolle kan gjøre.

Alt dette skjer på **Team** (sidetittel **Teamadministrasjon**). Eiere og administratorer kan administrere medlemmer. Observatører ser bare medlemslisten.

![Siden Teamadministrasjon med en liste over organisasjonens medlemmer med roller og ventende invitasjoner](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team.webp)

*Teamadministrasjon for en operatør med 13 medlemmer: én Eier, fire Administratorer og åtte Observatører.*

## Inviter et medlem

1. På **Team** velger du **Inviter medlem**.
2. I **Inviter teammedlem** skriver du inn personens **E-postadresse**, velger **Organisasjon** (hvis du administrerer flere) og **Rolle**: **Administrator** eller **Observatør**.
3. Velg **Send invitasjon**.

![Dialogen Inviter teammedlem med felt for e-post, organisasjon og rolle](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team--invite.webp)

*Dialogen Inviter teammedlem med Rolle satt til Observatør for en kundekontakt.*

Fleet Manager sender en invitasjonslenke på e-post. Invitasjonen står under **Ventende invitasjoner** til den er godtatt, og den utløper etter **7 dager**. Du kan ikke sende en ny invitasjon til en e-postadresse som allerede har en ventende; trekk den gamle tilbake først.

> **Inviter med e-posten de kjøpte lisensene med**
>
> Hvis denne personen eier UAVcast-Pro-lisenser for droner du vil parre, inviter med samme e-post som de brukte i UAVmatrix-butikken. Fleet Manager matcher lisenseiere med medlemmer på e-post. Se [Lisenser](https://docs.uavmatrix.com/nb/fleet-manager/licenses/).

## Godta en invitasjon

Den inviterte personen åpner lenken fra e-posten. Invitasjonssiden viser organisasjonen, **Invitasjonen er sendt til**, og **Din rolle** med en kort beskrivelse av den.

- Er du allerede logget inn: velg **Godta invitasjonen**.
- Er du ikke logget inn: velg **Logg inn** under **Logg inn for å godta invitasjonen**. Nye brukere velger **Opprett konto**, som åpner UAVmatrix-registreringen med e-posten utfylt, og kommer tilbake til invitasjonen etterpå.

![Invitasjonssiden med navnet på organisasjonen, den inviterte e-posten, rollebeskrivelsen og knappen Godta invitasjonen](https://docs.uavmatrix.com/img/screenshots/fleet-manager/invite.webp)

*Invitasjonssiden slik den inviterte ser den: Din rolle Observatør, bare lesetilgang til droner og flådedata, og Godta invitasjonen.*

Hvis siden sier **Invitasjonen er utløpt**, **Invitasjonen er allerede brukt** eller **Allerede medlem**, be en eier eller administrator om en ny invitasjon, eller bare logg inn.

## Endre et medlems rolle

Åpne menyen ved siden av et medlem og velg **Endre rolle → Administrator** eller **Observatør**. Endringen gjelder med en gang; de må kanskje laste siden på nytt for å se den. Administratorer kan endre rollen til andre administratorer. Ingen kan endre rollen til eieren: [overfør eierskapet](https://docs.uavmatrix.com/nb/fleet-manager/team/#transfer-ownership) i stedet.

![Medlemsmenyen med Endre rolle, Overfør eierskap og Fjern medlem](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team--member-menu.webp)

*Medlemsmenyen åpnet av eieren, som viser Endre rolle, Overfør eierskap og Fjern medlem.*

## Fjern et medlem eller trekk tilbake en invitasjon

- **Fjern et medlem:** åpne medlemmets meny og velg **Fjern medlem**. De mister tilgangen med en gang. Eieren kan ikke fjernes.
- **Trekk tilbake en invitasjon:** under **Ventende invitasjoner** velger du **Trekk tilbake**. Lenken slutter å fungere.

> **Ingen bekreftelsessteg**
>
> **Fjern medlem** og **Overfør eierskap** virker så snart du velger dem. Sjekk navnet før du klikker.

Å fjerne et medlem påvirker ikke dronene. Men hvis personen eier lisensene for droner du vil parre senere, vil paringen av disse dronene mislykkes til de er medlem igjen.

## Overfør eierskap

Bare eieren kan gjøre dette. Åpne menyen til medlemmet som skal ta over, og velg **Overfør eierskap**. Det medlemmet blir **Eier**, og du blir **Administrator**.

Bruk dette når personen som satte opp organisasjonen slutter, eller før du sletter UAVmatrix-kontoen din: Fleet Manager sletter ikke en konto som fortsatt eier en organisasjon.

## Arbeid med kunder og partnere

En bruker kan være medlem av et hvilket som helst antall organisasjoner, med en ulik rolle i hver. Vanlige oppsett:

- **Tjenesteleverandør:** dine ansatte er administratorer i organisasjonen din. Hver kunde får en Observatør-rolle, slik at de kan følge flyvningene sine live på kartet.
- **Underleverandør:** en partner inviterer piloten din som Administrator i sin organisasjon. Piloten din bytter mellom begge med organisasjonsvelgeren.

Source: https://docs.uavmatrix.com/nb/fleet-manager/team/
