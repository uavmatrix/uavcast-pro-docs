# Säkerhet och integritet

> Så säkrar Fleet Manager drönare med certifikat per drönare, upprätthåller roller per organisation och lagrar data.

Den här sidan är till för dem som ska godkänna Fleet Manager: säkerhetsansvariga, IT-chefer och driftansvariga.

## Drönaranslutning

- **Certifikat per drönare.** Vid parkoppling utfärdar Fleet Manager ett eget TLS-klientcertifikat till varje drönare. Drönaren använder det för att ansluta till Fleet Managers MQTT-broker på port **8883**, brokerns enda publika lyssnare. Det finns inget delat lösenord.
- **Varje drönare kan bara använda sina egna ämnen.** Certifikatets identitet är drönarens enhets-ID, och brokern låter en drönare publicera och prenumerera bara under sina egna ämnen. En komprometterad drönare kan inte läsa eller styra en annan.
- **Endast utgående.** Drönare ansluter utåt till Fleet Manager. Du öppnar inga inkommande portar på drönaren eller dess nätverk.
- **Kort parkopplingsfönster.** Parkopplingskoder är 8 slumpmässiga siffror, giltiga i 5 minuter och kan användas en gång. Kodkontroller är hastighetsbegränsade (10 kontroller och 5 parkopplingsförsök per användare och minut). Drönarens certifikat lämnas bara ut tills drönaren ansluter första gången, och aldrig senare än 15 minuter efter att koden gått ut.
- **Certifikatuppgraderingar.** När Fleet Manager skärper certifikatmetoden flaggas äldre drönare med **Ny parkoppling krävs** i stället för att de tyst betros.

## Privat VPN per organisation

- Fleet Manager kör inte längre sin egen VPN. En markstation når en drönare över drönarens direkta länk eller drönarens egna VPN. Se [Anslut en markstation](https://docs.uavmatrix.com/sv/fleet-manager/connect-gcs/).
- Den direkta länken godkänns per drönare på själva drönaren, i UAVcast-Pro, så en organisations markstation når aldrig en annan organisations drönare.

## Åtkomstkontroll

- Inloggning sker via ditt UAVmatrix-konto. Fleet Manager lagrar inga lösenord.
- Tre roller per organisation (Ägare, Admin, Betraktare), tillämpade på servern för varje åtgärd. Se [Roller och behörigheter](https://docs.uavmatrix.com/sv/fleet-manager/team/roles-and-permissions/).
- SSH-terminalen och fjärråtkomst till UAVcast-Pro är begränsad till Ägare och Admin.
- Inbjudningslänkar är krypterade, kan användas en gång och går ut efter 7 dagar.
- UAVmatrix kan stänga av konton eller organisationer som bryter mot villkoren. Avstängda användare ser **Kontot är avstängt** eller **Organisationen är avstängd** med skälet och en supportkontakt.

## Data som Fleet Manager lagrar

| Data | Sparas |
| --- | --- |
| Telemetri (position, höjd, fart, kurs, batteri, läge, armeringstillstånd, GPS, servicestatus), en gång per sekund | Enligt organisationens inställning för lagring: 7 dagar till 1 år (standard 1 år). Komprimeras efter 7 dagar. Raderas när drönaren tas bort. |
| Sparade flygnamn och tidsintervall | Tills de raderas, eller tills drönaren tas bort |
| Kommandon som skickats till drönare, med vem som skickade dem | Tills drönaren tas bort |
| Aktivitetslogg (vem som parkopplade, tog bort, bjöd in och ändrade roller) | Sparas när drönare eller medlemmar tas bort |
| Uppdrag | Tills de raderas, eller organisationen raderas |
| Supportärenden och deras skärmbilder | Sparas för supporten |

Fleet Manager lagrar inte video. Video och MAVLink till markstationer går direkt mellan dina enheter, över drönarens direkta länk eller din egen VPN, och Fleet Manager spelar inte in dem.

Terminalen och UAVcast-Pro-proxyn för fjärråtkomst går genom Fleet Managers krypterade anslutning till drönaren. Deras innehåll lagras inte.

## Tredje part

- **Kartor:** kartbilderna kommer från Esri; luftrumslagret från OpenAIP via Fleet Manager.
- **FleetBot:** chattmeddelanden skickas till Anthropic för att generera svar. Inget annat från din organisation skickas. Se [Support och FleetBot](https://docs.uavmatrix.com/sv/fleet-manager/support/#ask-fleetbot).
- **Produktanalys och felrapporter:** Fleet Manager använder PostHog för användningsanalys, till exempel vilka sidor som öppnas och vilka knappar som används, samt för att rapportera appfel.

Source: https://docs.uavmatrix.com/sv/fleet-manager/security/
