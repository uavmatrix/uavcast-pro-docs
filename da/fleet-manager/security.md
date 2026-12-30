# Sikkerhed og privatliv

> Sådan sikrer Fleet Manager droner med certifikater pr. drone, håndhæver roller pr. organisation og gemmer data.

Denne side er for de personer, der skal godkende Fleet Manager: sikkerhedsansvarlige, IT- og driftschefer.

## Forbindelse til drone

- **Klientcertifikater pr. drone.** Ved parringen udsteder Fleet Manager hver drone sit eget TLS-klientcertifikat. Dronen bruger det til at forbinde til Fleet Managers MQTT-broker på port **8883**, brokerens eneste offentlige lytter. Der er ingen fælles adgangskode.
- **Hver drone kan kun bruge sine egne emner.** Certifikatets identitet er dronens enheds-ID, og brokeren lader kun en drone udgive og abonnere under sine egne emner. Én kompromitteret drone kan ikke læse eller styre en anden.
- **Kun udgående.** Droner forbinder udad til Fleet Manager. Du åbner ikke indgående porte på dronen eller dens netværk.
- **Kort parringsvindue.** Parringskoder er 8 tilfældige cifre, gyldige i 5 minutter og kan kun bruges én gang. Kodetjek er hastighedsbegrænset (10 tjek og 5 parringsforsøg pr. bruger pr. minut). Dronens certifikat udleveres kun, indtil dronen forbinder første gang, og aldrig senere end 15 minutter efter, at koden er udløbet.
- **Certifikatopgraderinger.** Når Fleet Manager strammer certifikatordningen, markeres ældre droner **Ny parring påkrævet** i stedet for at blive stiltiende betroet.

## Nå droner fra en jordstation

- Fleet Manager kører ikke længere sin egen VPN. En jordstation når en drone over dronens direkte link eller dronens egen VPN. Se [Forbind en jordstation](https://docs.uavmatrix.com/da/fleet-manager/connect-gcs/).
- Det direkte link godkendes pr. drone på selve dronen, i UAVcast-Pro, så én organisations jordstation aldrig når en anden organisations drone.

## Adgangskontrol

- Login går via din UAVmatrix-konto. Fleet Manager gemmer ingen adgangskoder.
- Tre roller pr. organisation (Ejer, Admin og Læser), håndhævet på serveren ved hver handling. Se [Roller og rettigheder](https://docs.uavmatrix.com/da/fleet-manager/team/roles-and-permissions/).
- SSH-terminalen og fjernadgang til UAVcast-Pro er begrænset til ejere og administratorer.
- Invitationslinks er krypterede, kan bruges én gang og udløber efter 7 dage.
- UAVmatrix kan suspendere konti eller organisationer, der overtræder vilkårene. Suspenderede brugere ser **Kontoen er suspenderet** eller **Organisationen er suspenderet** med begrundelsen og en supportkontakt.

## Data, som Fleet Manager gemmer

| Data | Opbevares |
| --- | --- |
| Telemetri (position, højde, hastighed, retning, batteri, tilstand, armeringstilstand, GPS, servicestatus), én gang i sekundet | Efter organisationens opbevaringsindstilling: 7 dage til 1 år (standard 1 år). Komprimeres efter 7 dage. Slettes, når dronen fjernes. |
| Gemte flynavne og tidsintervaller | Indtil de slettes, eller dronen fjernes |
| Kommandoer sendt til droner, med hvem der sendte dem | Indtil dronen fjernes |
| Aktivitetslog (hvem der parrede, fjernede, inviterede eller ændrede roller) | Bevares, når droner eller medlemmer fjernes |
| Missioner | Indtil de slettes, eller organisationen slettes |
| Supportsager og deres skærmbilleder | Gemmes til support |

Fleet Manager gemmer ikke video. Video og MAVLink til jordstationer sendes direkte mellem dine enheder, over dronens direkte link eller dit eget VPN, og Fleet Manager optager dem ikke.

Terminalen og den eksterne UAVcast-Pro-proxy går gennem Fleet Managers krypterede forbindelse til dronen. Deres indhold gemmes ikke.

## Tredjeparter

- **Kort:** kortfliserne kommer fra Esri, og luftrumslaget kommer fra OpenAIP via Fleet Manager.
- **FleetBot:** chatbeskeder sendes til Anthropic for at generere svar. Intet andet fra din organisation sendes. Se [Support og FleetBot](https://docs.uavmatrix.com/da/fleet-manager/support/#ask-fleetbot).
- **Produktanalyse og fejlrapporter:** Fleet Manager bruger PostHog til brugsanalyse, for eksempel hvilke sider der åbnes, og hvilke knapper der bruges, samt til at rapportere appfejl.

Source: https://docs.uavmatrix.com/da/fleet-manager/security/
