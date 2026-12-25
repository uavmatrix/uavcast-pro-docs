# Roller og tillatelser

> Den nøyaktige tillatelsesmatrisen for rollene Eier, Administrator og Observatør i Fleet Manager: paring, flykommandoer, terminal, oppdrag, VPN og team.

Fleet Manager har tre roller, som settes per organisasjon. En person kan være Administrator i én organisasjon og Observatør i en annen.

| Rolle | Kort fortalt |
| --- | --- |
| **Eier** | Alt en administrator kan gjøre, pluss å slette organisasjonen og overføre eierskap. Nøyaktig én per organisasjon: personen som opprettet den, eller den eierskapet ble overført til. |
| **Administrator** | Driver flåten: parer og fjerner droner, sender kommandoer, åpner terminalen, planlegger og laster opp oppdrag, administrerer VPN og strømbindinger, og administrerer teamet. |
| **Observatør** | Skrivebeskyttet. Ser dashbordet, flåten, livekartet, flyhistorikk, oppdrag, nettverk og team, men kan ikke endre eller kommandere noe. |

Nye medlemmer inviteres som Administrator eller Observatør. Eierrollen skifter bare hender via [Overfør eierskap](https://docs.uavmatrix.com/nb/fleet-manager/team/#transfer-ownership).

## Tillatelsesmatrise

Matrisen kommer fra tillatelsesreglene Fleet Manager håndhever på serveren, så en skjult knapp er aldri den eneste hindringen.

| Handling | Eier | Administrator | Observatør |
| --- | --- | --- | --- |
| **Flåte og droner** |  |  |  |
| Se dashbord, flåteliste, dronesider og livekart | ✓ | ✓ | ✓ |
| Se avspilling av flyhistorikk | ✓ | ✓ | ✓ |
| Lagre, gi nytt navn til og slette navngitte flyturer | ✓ | ✓ | – |
| Pare en drone (**Par enhet**) | ✓ | ✓ | – |
| Gi nytt navn til en drone, endre kartfarge | ✓ | ✓ | – |
| Fjerne en drone | ✓ | ✓ | – |
| **Kommandoer** |  |  |  |
| Endre flymodus, RTL, Sveve, Sirkel | ✓ | ✓ | – |
| Armér, avarmér, tving armering | ✓ | ✓ | – |
| Preflight-kalibrering | ✓ | ✓ | – |
| Start, stopp og les oppdrag på en drone | ✓ | ✓ | – |
| Start på nytt eller slå av følgedatamaskinen | ✓ | ✓ | – |
| SSH-**Terminal** på dronesiden | ✓ | ✓ | – |
| **Åpne via proxy** (UAVcast-Pro nettgrensesnitt via Fleet Manager) | ✓ | ✓ | – |
| **Oppdrag** |  |  |  |
| Se lagrede oppdrag | ✓ | ✓ | ✓ |
| Opprette, redigere og slette oppdrag | ✓ | ✓ | – |
| **Last opp til drone** | ✓ | ✓ | – |
| **Nettverk og VPN** |  |  |  |
| Se nettverkssiden, enheter og strømbindinger | ✓ | ✓ | ✓ |
| Se VPN-autentiseringsnøkkelen og **Tilkoblingskommando for GCS** | ✓ | ✓ | – |
| Aktivere VPN, generere autentiseringsnøkler, **Send til drone** | ✓ | ✓ | – |
| Gi nytt navn til, endre type på eller fjerne VPN-enheter | ✓ | ✓ | – |
| Legge til, pause eller fjerne strømbindinger | ✓ | ✓ | – |
| Slette VPN-nettverket | ✓ | ✓ | – |
| **Team** |  |  |  |
| Se medlemmer og roller | ✓ | ✓ | ✓ |
| Invitere medlemmer (som Administrator eller Observatør) | ✓ | ✓ | – |
| Endre et medlems rolle (unntatt eierens) | ✓ | ✓ | – |
| Fjerne medlemmer (unntatt eieren), trekke tilbake invitasjoner | ✓ | ✓ | – |
| Overføre eierskap | ✓ | – | – |
| **Organisasjon og innstillinger** |  |  |  |
| Gi nytt navn til organisasjonen, redigere beskrivelsen | ✓ | ✓ | – |
| Endre oppbevaringstid for telemetri, slette historikk eller slette all historikk | ✓ | ✓ | – |
| Slette organisasjonen | ✓ | – | – |
| **Alle** |  |  |  |
| Bruke FleetBot, opprette og lukke egne supportsaker | ✓ | ✓ | ✓ |
| Redigere egen profil (i UAVmatrix-kontoen) | ✓ | ✓ | ✓ |

> **Administratorer kan administrere andre administratorer**
>
> En administrator kan invitere nye administratorer, nedgradere en annen administrator til Observatør og fjerne andre administratorer. Gi bare administratorrollen til personer du ville stolt på med hele flåten. Eieren er det eneste medlemmet en administrator ikke kan endre.

> **Hva observatører ser**
>
> Observatører får de samme sidene, uten kontrollene. Kontrollpanelet for drone viser en observatør live status og logger, men ingen knapper for flymodus, oppdrag eller armering, og ingen fane for Terminal. På **Nettverk** ser ikke observatører VPN-autentiseringsnøkkelen: *Bare eiere og administratorer kan se autentiseringsnøkkelen for VPN.* Fleet Manager sjekker også hver kommando på serveren, så en observatør kan ikke sende en på andre måter.

## Velge roller for en bedriftsflåte

| Person | Foreslått rolle |
| --- | --- |
| Flåte- eller driftsleder | Eier (én person) |
| Piloter, teknikere, personen som parer nye flyskrog | Administrator |
| Kunder som følger jobben sin live, ledelse, revisorer | Observatør |
| Innleide som trenger å fly dronene dine | Administrator, fjernes når jobben er ferdig |

## Ikke en rolle: superadministrator

UAVmatrix-ansatte har en egen supportrolle på tvers av alle organisasjoner. Den brukes til supportoppgaver, for eksempel å legge til [ekstra e-poster for lisenser](https://docs.uavmatrix.com/nb/fleet-manager/licenses/#licenses-bought-with-another-email) på en konto. Den er ikke en del av organisasjonen din, og kan ikke tildeles.

Source: https://docs.uavmatrix.com/nb/fleet-manager/team/roles-and-permissions/
