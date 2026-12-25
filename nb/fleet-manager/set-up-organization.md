# Sett opp organisasjonen din

> Logg inn i Fleet Manager med UAVmatrix-kontoen din, opprett organisasjonen som droner og team tilhører, og bytt, gi nytt navn til eller slett den.

Alt i Fleet Manager hører til en organisasjon: droner, oppdrag, VPN-nettverket, strømbindinger og teammedlemmer. Opprett en før du parer den første dronen.

## Logg inn

Fleet Manager har ingen egen passordinnlogging. Du logger inn med UAVmatrix-kontoen din, den samme som du bruker på [uavmatrix.com](https://uavmatrix.com/) for å kjøpe og administrere UAVcast-Pro-lisenser.

1. Gå til [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) og velg **Logg inn** (eller **Kom i gang**).
2. Logg inn på UAVmatrix-siden du blir sendt til. Har du ingen konto ennå, oppretter du en der.
3. Du kommer tilbake til **Dashbord** i Fleet Manager.

> **Logg inn med e-posten som eier lisensene dine**
>
> Fleet Manager godtar bare en drone når UAVcast-Pro-lisensen eies av et medlem av organisasjonen, og den matcher på e-post. Logger du inn med kontoen du kjøpte lisensene med, sparer du deg for en supportforespørsel senere. Se [Lisenser og plasser](https://docs.uavmatrix.com/nb/fleet-manager/licenses/).

Profildetaljer (navn, e-post og passord) styres i UAVmatrix-kontoen din, ikke i Fleet Manager. **Innstillinger → Profil** lenker dit.

## Opprett organisasjonen

1. Åpne organisasjonsvelgeren øverst i sidepanelet og velg **Opprett organisasjon**. Har du ingen organisasjon ennå, viser sider som **Flåte** og **Nettverk** også **Ingen organisasjon ennå** med en knapp for **Opprett organisasjon**.
2. Skriv inn et **Organisasjonsnavn** (2 til 50 tegn), for eksempel firmanavnet ditt eller «Kartlegging Nord». Legg til en **Beskrivelse (valgfritt)** hvis du vil.
3. Velg **Opprett**.

![Dialogen Opprett organisasjon med feltene Organisasjonsnavn og Beskrivelse](https://docs.uavmatrix.com/img/screenshots/fleet-manager/onboarding--create-organization.webp)

*Dialogen Opprett organisasjon, utfylt med et firmanavn, for eksempel Nordic Aerial Survey AS.*

Du blir organisasjonens **Eier**. Fleet Manager oppretter også et privat VPN-nettverk for organisasjonen i bakgrunnen. Det er slått av til du [aktiverer VPN](https://docs.uavmatrix.com/nb/fleet-manager/network/).

> **Én organisasjon per eier**
>
> Hver bruker kan opprette (eie) én organisasjon. Prøver du å opprette en til, svarer Fleet Manager **Du eier allerede en organisasjon**. Du kan likevel være Administrator eller Observatør i et hvilket som helst antall andre organisasjoner, for eksempel hos en kunde eller en partner.

## Bytt mellom organisasjoner

Hvis du er med i mer enn én organisasjon, lister velgeren øverst i sidepanelet dem under **Organisasjoner**. Organisasjonen du velger, bestemmer hva **Flåte**, **Flåtekart**, **Oppdrag**, **Nettverk** og dashbordet viser. Fleet Manager husker valget ditt i denne nettleseren.

![Organisasjonsvelgeren i sidepanelet åpen, med to organisasjoner](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard--organization-switcher.webp)

*Organisasjonsvelgeren åpen, med Nordwind Aerial Services og Nordwind R&D Sandbox.*

## Gi nytt navn til eller slett organisasjonen

Gå til **Innstillinger → Organisasjoner**. Fanen lister organisasjonene der du er eier eller administrator.

- **Gi nytt navn eller endre beskrivelsen:** Eier eller Administrator. Rediger **Navn** eller **Beskrivelse**, og velg **Lagre endringer**.
- **Slett:** Bare Eier. Velg **Slett organisasjon** og bekreft. Dette fjerner alle droner, telemetrihistorikken deres, oppdrag, strømbindinger og teammedlemskap. Det kan ikke angres.

![Fanen Organisasjoner i innstillingene med navn, beskrivelse og knappen Slett organisasjon](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--organizations.webp)

*Innstillinger → Organisasjoner for eieren, med Lagre endringer og Slett organisasjon.*

> **Fjern paringen av droner før du sletter en organisasjon**
>
> Å slette organisasjonen varsler ikke dronene. De fortsetter å prøve å koble seg til, til du velger **Koble fra Fleet** i UAVcast-Pro på hver av dem. Fjern dronene først fra siden for hver drone (se [Fjern eller overfør en drone](https://docs.uavmatrix.com/nb/fleet-manager/fleet/remove-or-transfer/)), så fjerner Fleet Manager paringen for deg.

Vil du overlate organisasjonen til noen andre i stedet, kan du [overføre eierskapet](https://docs.uavmatrix.com/nb/fleet-manager/team/#transfer-ownership).

## Neste steg

- [Legg til den første dronen](https://docs.uavmatrix.com/nb/fleet-manager/pair-uav/)
- [Inviter teamet ditt](https://docs.uavmatrix.com/nb/fleet-manager/team/)

Source: https://docs.uavmatrix.com/nb/fleet-manager/set-up-organization/
