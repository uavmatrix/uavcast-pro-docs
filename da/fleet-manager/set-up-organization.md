# Opsæt din organisation

> Log ind i Fleet Manager med din UAVmatrix-konto, opret den organisation, dine droner og dit team hører til, og skift, omdøb eller slet den.

Alt i Fleet Manager hører til en organisation: droner, missioner, VPN-netværket, stream-bindinger og teammedlemmer. Opret en, før du parrer din første drone.

## Log ind

Fleet Manager har ingen særskilt adgangskode. Du logger ind med din UAVmatrix-konto, den samme som du bruger på [uavmatrix.com](https://uavmatrix.com/) til at købe og administrere UAVcast-Pro-licenser.

1. Gå til [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) og vælg **Log ind** (eller **Kom i gang**).
2. Log ind på UAVmatrix-siden, du sendes til. Har du ingen konto endnu, opretter du en dér.
3. Du vender tilbage til Fleet Managers **Dashboard**.

> **Log ind med den e-mail, der ejer dine licenser**
>
> Fleet Manager accepterer kun en drone, når dens UAVcast-Pro-licens ejes af et medlem af organisationen, matchet på e-mail. Hvis du logger ind med den konto, du købte licenserne med, undgår du en supportsag senere. Se [Licenser](https://docs.uavmatrix.com/da/fleet-manager/licenses/).

Profiloplysninger (navn, e-mail og adgangskode) administreres i din UAVmatrix-konto, ikke i Fleet Manager. **Indstillinger → Profil** linker dertil.

## Opret organisationen

1. Åbn organisationsskifteren øverst i sidepanelet, og vælg **Opret organisation**. Har du endnu ingen organisation, viser sider som **Flåde** og **Netværk** også **Ingen organisation endnu** med en knap **Opret organisation**.
2. Skriv et **Organisationens navn** (2 til 50 tegn), for eksempel dit firmanavn eller "Survey Operations Nord". Tilføj en **Beskrivelse (valgfrit)**, hvis du vil.
3. Vælg **Opret**.

![Dialogen Opret organisation med felterne Organisationens navn og Beskrivelse](https://docs.uavmatrix.com/img/screenshots/fleet-manager/onboarding--create-organization.webp)

*Dialogen Opret organisation, udfyldt med et firmanavn som Nordic Aerial Survey AS.*

Du bliver organisationens **Ejer**. Fleet Manager opretter også et privat VPN-netværk for organisationen i baggrunden. Det forbliver slukket, indtil du [aktiverer VPN](https://docs.uavmatrix.com/da/fleet-manager/network/).

> **Én organisation pr. ejer**
>
> Hver bruger kan oprette (eje) én organisation. Forsøger du at oprette en anden, svarer Fleet Manager **Du ejer allerede en organisation**. Du kan stadig være Admin eller Læser i et vilkårligt antal andre organisationer, for eksempel en kundes eller partners.

## Skift mellem organisationer

Hører du til mere end én organisation, lister skifteren øverst i sidepanelet dem under **Organisationer**. Den organisation, du vælger, bestemmer, hvad **Flåde**, **Flådekort**, **Missioner**, **Netværk** og dashboardet viser. Fleet Manager husker dit valg i denne browser.

![Organisationsskifteren åben i sidepanelet med to organisationer](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard--organization-switcher.webp)

*Organisationsskifteren er åben og lister to organisationer: Nordwind Aerial Services og Nordwind R&D Sandbox.*

## Omdøb eller slet organisationen

Gå til **Indstillinger → Organisationer**. Fanen lister de organisationer, hvor du er Ejer eller Admin.

- **Omdøb eller ændr beskrivelsen:** Ejer eller Admin. Rediger **Navn** eller **Beskrivelse**, og vælg **Gem ændringer**.
- **Slet:** kun Ejer. Vælg **Slet organisation** og bekræft. Det fjerner alle droner, deres telemetrihistorik, missioner, stream-bindinger og medlemskaber, og det kan ikke fortrydes.

![Indstillinger, fanen Organisationer med navn, beskrivelse og knappen Slet organisation](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--organizations.webp)

*Indstillinger → Organisationer for ejeren, med Gem ændringer og Slet organisation.*

> **Fjern droner, før du sletter en organisation**
>
> Sletning af organisationen underretter ikke dronerne. De bliver ved med at forsøge at forbinde, til du vælger **Afbryd forbindelsen til Fleet** i UAVcast-Pro på hver af dem. Fjern dronerne først fra deres UAV-side (se [Fjern eller overfør en drone](https://docs.uavmatrix.com/da/fleet-manager/fleet/remove-or-transfer/)), så Fleet Manager afparrer dem for dig.

Vil du i stedet overdrage organisationen til en anden, kan du [overdrage ejerskabet](https://docs.uavmatrix.com/da/fleet-manager/team/#transfer-ownership).

## Næste trin

- [Tilføj din første drone](https://docs.uavmatrix.com/da/fleet-manager/pair-uav/)
- [Inviter dit team](https://docs.uavmatrix.com/da/fleet-manager/team/)

Source: https://docs.uavmatrix.com/da/fleet-manager/set-up-organization/
