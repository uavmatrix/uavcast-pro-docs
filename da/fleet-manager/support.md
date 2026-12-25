# Support og FleetBot

> Få hjælp i Fleet Manager: spørg FleetBot-assistenten, åbn en supportsag med et skærmbillede, følg dens status og tjek systemstatus.

Hjælp er et klik væk på hver side i Fleet Manager. Den runde supportknap nederst til højre åbner et panel med to faner, **FleetBot** og **Sag**.

## Spørg FleetBot

**FleetBot** er en AI-assistent, der kender Fleet Managers sider og funktioner. Spørg den for eksempel "Hvordan forbinder jeg en anden jordstation?", så svarer den med links til den rigtige side.

![Supportpanelet på fanen FleetBot med et spørgsmål og et svar, der linker til siden Netværk](https://docs.uavmatrix.com/img/screenshots/fleet-manager/support-bubble--fleetbot.webp)

*Supportpanelet, fanen FleetBot, der svarer på, hvordan du tilføjer en stream-binding, med et link til Netværk → Stream-bindinger.*

- Skriv dit spørgsmål i **Spørg FleetBot...**, og send det.
- En samtale kan rumme op til 20 beskeder, hver på op til 2.000 tegn. Når du rammer grænsen, starter du en ny samtale.
- FleetBot kan tage fejl, især med tal. Hvor den er uenig med disse dokumenter, har dokumenterne ret.

> **Hvad FleetBot ser**
>
> FleetBot modtager kun det, du skriver i chatten, ikke dine drones data. Beskederne sendes til Anthropics AI-model Claude for at generere svaret. Indsæt ikke godkendelsesnøgler, adgangskoder eller licensnøgler.

## Åbn en supportsag

1. Åbn supportpanelet, og vælg fanen **Sag**.
2. Vælg en **Kategori**: **Fejlrapport**, **Ønske om funktion**, **Generel henvendelse** eller **Spørgsmål**.
3. Skriv et **Emne** (5 til 200 tegn) og en **Besked** (20 til 5.000 tegn). Skriv hvilken drone, hvad du gjorde, og hvad du forventede.
4. Valgfrit: tilføj et skærmbillede. **Tag billede** fanger skærmen gennem din browser (du vælger vinduet), og **Upload** vedhæfter en billedfil op til 5 MB.
5. Vælg **Indsend sag**.

![Supportpanelet på fanen Sag med felter til kategori, emne, besked og skærmbillede](https://docs.uavmatrix.com/img/screenshots/fleet-manager/support-bubble--ticket.webp)

*Fanen Sag udfyldt som en fejlrapport om en drone, der sidder fast på PARRER, med Tag billede og Upload til et valgfrit skærmbillede.*

Du får et sagsnummer, for eksempel `SUP-7KQ2XA`. Fleet Manager registrerer også den side, du var på, og din browser, så supporten kan genskabe problemet.

> **Vedlæg logs ved problemer på dronen**
>
> Ved problemer på dronesiden hjælper logs mest. En sag accepterer kun et billede, så send UAVcast-Pro-logpakken (en ZIP-fil, se [Indsaml logs](https://docs.uavmatrix.com/da/troubleshooting/collect-logs/)) eller filen **Hent logs** fra dronens fane **Logs** til **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Skriv dit sagsnummer (for eksempel `SUP-7KQ2XA`) i emnefeltet.

## Følg dine sager

**Indstillinger → Support** lister dine sager med deres status: **Åben**, **Under behandling**, **Løst** eller **Lukket**. Åbn en for at se detaljerne og det vedhæftede skærmbillede. Vælg **Luk sag**, når dit problem er løst. Du kan også oprette en sag dér med **Opret supportsag**.

## Skjul supportknappen

Vælg skjul-ikonet (**Skjul supportboblen**) i panelets header, eller slå **Chatboble til support** fra i **Indstillinger → Support**. Slå den til igen samme sted. Du kan altid åbne sager fra **Indstillinger → Support**.

## Andre måder at få hjælp

- **Systemstatus:** **System → Status** viser aktive og tidligere hændelser. Hvis mange droner går offline på én gang, så tjek den først. Se [Statusindikatorer og notifikationer](https://docs.uavmatrix.com/da/fleet-manager/alerts-and-status/#status-page).
- **E-mail:** [support@uavmatrix.com](mailto:support@uavmatrix.com).
- **Fællesskab:** [UAVmatrix Discord](https://discord.gg/xwqMTXh).

Source: https://docs.uavmatrix.com/da/fleet-manager/support/
