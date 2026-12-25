# Support og FleetBot

> Få hjelp i Fleet Manager: spør FleetBot-assistenten, åpne en supportsak med skjermbilde, følg statusen og sjekk systemstatus.

Hjelp er ett klikk unna på hver side i Fleet Manager: den runde supportknappen nederst til høyre åpner et panel med to faner, **FleetBot** og **Sak**.

## Spør FleetBot

**FleetBot** er en KI-assistent som kjenner sidene og funksjonene i Fleet Manager. Spør for eksempel «Hvordan kobler jeg til en andre bakkestasjon?», så svarer den med lenker til riktig side.

![Supportpanelet på fanen FleetBot med et spørsmål og et svar som lenker til siden Nettverk](https://docs.uavmatrix.com/img/screenshots/fleet-manager/support-bubble--fleetbot.webp)

*Supportpanelet, fanen FleetBot, som svarer på hvordan du legger til en strømbinding, med en lenke til Nettverk → Strømbindinger.*

- Skriv inn spørsmålet ditt i **Spør FleetBot...** og send det.
- En samtale kan ha opptil 20 meldinger, hver på opptil 2 000 tegn. Når du når grensen, starter du en ny samtale.
- FleetBot kan ta feil, særlig på tall. Der den er uenig med disse dokumentene, er det dokumentene som gjelder.

> **Hva FleetBot ser**
>
> FleetBot får bare det du skriver i chatten, ikke data fra dronene dine. Meldingene sendes til Claude, KI-modellen fra Anthropic, for å lage svaret. Ikke lim inn autentiseringsnøkler, passord eller lisensnøkler.

## Åpne en supportsak

1. Åpne supportpanelet og velg fanen **Sak**.
2. Velg en **Kategori**: **Feilrapport**, **Funksjonsønske**, **Generell henvendelse** eller **Spørsmål**.
3. Skriv inn et **Emne** (5 til 200 tegn) og en **Melding** (20 til 5 000 tegn). Si hvilken drone det gjelder, hva du gjorde, og hva du forventet.
4. Valgfritt: legg til et skjermbilde. **Ta bilde** tar et bilde av skjermen gjennom nettleseren (du velger vinduet), og **Last opp** legger ved en bildefil på opptil 5 MB.
5. Velg **Send inn saken**.

![Supportpanelet på fanen Sak med felt for kategori, emne, melding og skjermbilde](https://docs.uavmatrix.com/img/screenshots/fleet-manager/support-bubble--ticket.webp)

*Fanen Sak utfylt som en feilrapport om en drone som står fast på PARING, med Ta bilde og Last opp for et valgfritt skjermbilde.*

Du får et saksnummer, for eksempel `SUP-7KQ2XA`. Fleet Manager registrerer også siden du var på og nettleseren din, så supporten kan gjenskape problemet.

> **Ta med logger ved problemer med dronen**
>
> For problemer på dronen hjelper logger mest. En sak tar bare imot et bilde, så send UAVcast-Pro-loggpakken (en ZIP-fil, se [Samle inn logger](https://docs.uavmatrix.com/nb/troubleshooting/collect-logs/)) eller filen **Last ned logger** fra dronens fane **Logger** til [support@uavmatrix.com](mailto:support@uavmatrix.com), med saksnummeret ditt (for eksempel `SUP-7KQ2XA`) i emnefeltet.

## Følg sakene dine

**Innstillinger → Support** lister sakene dine med status: **Åpen**, **Under behandling**, **Løst** eller **Lukket**. Åpne en for å se detaljene og det vedlagte skjermbildet. Velg **Lukk saken** når problemet er løst. Du kan også opprette en sak der med **Opprett supportsak**.

## Skjul supportknappen

Velg skjul-ikonet (**Skjul supportboblen**) i panelets topp, eller slå av **Chatboble for support** under **Innstillinger → Support**. Slå den på igjen samme sted. Du kan alltid åpne saker fra **Innstillinger → Support**.

## Andre måter å få hjelp

- **Systemstatus:** **System → Status** viser aktive og tidligere hendelser. Når mange droner blir frakoblet samtidig, sjekk den først. Se [Statusindikatorer og varsler](https://docs.uavmatrix.com/nb/fleet-manager/alerts-and-status/#status-page).
- **E-post:** [support@uavmatrix.com](mailto:support@uavmatrix.com).
- **Fellesskap:** [UAVmatrix Discord](https://discord.gg/xwqMTXh).

Source: https://docs.uavmatrix.com/nb/fleet-manager/support/
