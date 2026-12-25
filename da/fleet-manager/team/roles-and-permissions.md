# Roller og rettigheder

> Den præcise rettighedsmatrix for Fleet Managers roller Ejer, Administrator og Læser: parring, flykommandoer, terminal, missioner, VPN og team.

Fleet Manager har tre roller, der sættes pr. organisation. En person kan være administrator i én organisation og læser i en anden.

| Rolle | Kort fortalt |
| --- | --- |
| **Ejer** | Alt, en administrator kan, plus sletning af organisationen og overdragelse af ejerskabet. Præcis én pr. organisation: personen, der oprettede den, eller den person, ejerskabet er overdraget til. |
| **Administrator** | Driver flåden: parrer og fjerner droner, sender kommandoer, åbner terminalen, planlægger og uploader missioner, administrerer VPN og stream-bindinger og administrerer teamet. |
| **Læser** | Kun læseadgang. Ser dashboardet, flåden, livekortet, flyvehistorikken, missionerne, netværket og teamet, men kan ikke ændre eller styre noget. |

Nye medlemmer inviteres som administrator eller læser. Ejerrollen skifter kun hænder via [Overdrag ejerskab](https://docs.uavmatrix.com/da/fleet-manager/team/#transfer-ownership).

## Rettighedsmatrix

Matrixen bygger på de rettighedsregler, Fleet Manager håndhæver på serveren, så en skjult knap aldrig er den eneste barriere.

| Handling | Ejer | Administrator | Læser |
| --- | --- | --- | --- |
| **Flåde og droner** |  |  |  |
| Se dashboard, flådeliste, UAV-sider og livekort | ✓ | ✓ | ✓ |
| Se afspilning af flyvehistorik | ✓ | ✓ | ✓ |
| Gem, omdøb og slet navngivne flyvninger | ✓ | ✓ | – |
| Par en drone (**Par enhed**) | ✓ | ✓ | – |
| Omdøb en drone, skift dens farve på kortet | ✓ | ✓ | – |
| Fjern en drone | ✓ | ✓ | – |
| **Kommandoer** |  |  |  |
| Skift flyvetilstand, RTL, Loiter, Cirkel | ✓ | ✓ | – |
| Arm, afarm, tving armering | ✓ | ✓ | – |
| Preflight-kalibrering | ✓ | ✓ | – |
| Start, stop og læs missioner på en drone | ✓ | ✓ | – |
| Genstart eller luk companion-computeren ned | ✓ | ✓ | – |
| SSH-**Terminal** på UAV-siden | ✓ | ✓ | – |
| **Åbn via proxy** (UAVcast-Pro-webgrænsefladen via Fleet Manager) | ✓ | ✓ | – |
| **Missioner** |  |  |  |
| Se gemte missioner | ✓ | ✓ | ✓ |
| Opret, rediger og slet missioner | ✓ | ✓ | – |
| **Upload til drone** | ✓ | ✓ | – |
| **Netværk og VPN** |  |  |  |
| Se netværkssiden, enheder og stream-bindinger | ✓ | ✓ | ✓ |
| Se VPN-godkendelsesnøglen og **GCS-forbindelseskommandoen** | ✓ | ✓ | – |
| Aktivér VPN, generer godkendelsesnøgler, **Send til drone** | ✓ | ✓ | – |
| Omdøb, skift type på eller fjern VPN-enheder | ✓ | ✓ | – |
| Tilføj, sæt på pause eller fjern stream-bindinger | ✓ | ✓ | – |
| Slet VPN-netværket | ✓ | ✓ | – |
| **Team** |  |  |  |
| Se medlemmer og roller | ✓ | ✓ | ✓ |
| Inviter medlemmer (som administrator eller læser) | ✓ | ✓ | – |
| Skift et medlems rolle (undtagen ejerens) | ✓ | ✓ | – |
| Fjern medlemmer (undtagen ejeren), tilbagekald invitationer | ✓ | ✓ | – |
| Overdrag ejerskab | ✓ | – | – |
| **Organisation og indstillinger** |  |  |  |
| Omdøb organisationen, rediger dens beskrivelse | ✓ | ✓ | – |
| Skift opbevaring af telemetri, ryd op eller slet historik | ✓ | ✓ | – |
| Slet organisationen | ✓ | – | – |
| **Alle** |  |  |  |
| Brug FleetBot, opret og luk egne supportticketer | ✓ | ✓ | ✓ |
| Rediger egen profil (i UAVmatrix-kontoen) | ✓ | ✓ | ✓ |

> **Administratorer kan administrere andre administratorer**
>
> En administrator kan invitere nye administratorer, nedgradere en anden administrator til læser og fjerne andre administratorer. Giv kun rollen administrator til personer, du ville stole på med hele flåden. Ejeren er det eneste medlem, en administrator ikke kan ændre.

> **Hvad læsere ser**
>
> Læsere får de samme sider uden styringselementerne. UAV-kontrolpanelet viser læseren live-status og logs, men ingen knapper til flyvetilstand, mission eller arm og ingen fanen Terminal. På **Netværk** ser læsere ikke VPN-godkendelsesnøglen: *Kun ejere og administratorer kan se VPN-godkendelsesnøglen.* Fleet Manager kontrollerer også hver kommando på serveren, så en læser ikke kan sende en kommando på anden vis.

## Valg af roller til en erhvervsflåde

| Person | Foreslået rolle |
| --- | --- |
| Flåde- eller driftschef | Ejer (én person) |
| Piloter, teknikere, den person, der parrer nye droner | Administrator |
| Kunder, der følger deres opgave live, ledelse, revisorer | Læser |
| Entreprenører, der skal flyve dine droner | Administrator, fjernes, når opgaven er slut |

## Ikke en rolle: superadministrator

UAVmatrix-medarbejdere har en særskilt supportrolle på tværs af alle organisationer. Den bruges til supportopgaver, for eksempel at [tilføje ekstra licens-e-mails](https://docs.uavmatrix.com/da/fleet-manager/licenses/#licenses-bought-with-another-email) til en konto. Den er ikke en del af din organisation og kan ikke tildeles.

Source: https://docs.uavmatrix.com/da/fleet-manager/team/roles-and-permissions/
