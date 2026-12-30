# Fleet Manager

> UAVmatrix Fleet Manager samler alle UAVcast-Pro-droner på ét live kort med fjernstyring, missioner, forbindelser til jordstationer og teamroller.

UAVmatrix Fleet Manager er en webapp på [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/), som du bruger til at styre mange droner fra ét sted. Enhver drone med UAVcast-Pro kan parres med din organisation. Derefter kan du se den på et live kort, åbne dens terminal, sende kommandoer, uploade missioner og sende dens video og telemetri til de jordstationer, dine piloter bruger.

![Fleet Manager-dashboard med statistikkort, UAV-statusliste og seneste aktivitet](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard.webp)

*Dashboard: statistikkort, listen UAV-status og Seneste aktivitet fra flere teammedlemmer.*

## Hvad du kan gøre med den

[Tilføj din første dronePar en UAVcast-Pro-drone med en 8-cifret kode på cirka to minutter.](https://docs.uavmatrix.com/da/fleet-manager/pair-uav/)[Følg flåden liveAlle droner på ét kort med statusringe, et 5-minutters spor og følgetilstand.](https://docs.uavmatrix.com/da/fleet-manager/map/)[Styr droner på afstandFlyvetilstande, armering og afarmering, missioner og kalibrering før flyvning fra browseren.](https://docs.uavmatrix.com/da/fleet-manager/fleet/remote-control/)[Forbind en jordstationFlyv fra MavCraft over droneens direkte link, eller fra QGroundControl eller Mission Planner over din egen VPN.](https://docs.uavmatrix.com/da/fleet-manager/connect-gcs/)[Inviter dit teamRollerne Ejer, Admin og Læser pr. organisation.](https://docs.uavmatrix.com/da/fleet-manager/team/)[Planlæg missionerTegn waypoints, gem missioner for organisationen, og upload dem til en vilkårlig drone.](https://docs.uavmatrix.com/da/fleet-manager/missions/)

## Sådan hænger det sammen

Fleet Manager taler aldrig direkte med flycontrolleren. Det gør UAVcast-Pro på dronens companion-computer, og den holder én krypteret forbindelse til Fleet Manager:

1. **Parring.** UAVcast-Pro beder Fleet Manager om en parringskode. Du indtaster koden i Fleet Manager. Derefter giver Fleet Manager dronen sit eget klientcertifikat.
2. **Styrekanal.** Dronen forbinder sig til Fleet Managers MQTT-broker over TLS på port **8883**, godkendt med det certifikat. Telemetri, heartbeats, kommandoer, terminalsessioner og fjernadgang til UAVcast-Pros webgrænseflade kører alle over denne forbindelse. Den virker gennem NAT og mobilnetværk, fordi dronen altid forbinder sig udad.
3. **Jordstationssoftware (valgfri).** For også at flyve dronen fra software på din egen computer forbinder MavCraft over droneens direkte link, og QGroundControl eller Mission Planner over droneens egen VPN. Fleet Manager har brug for ingen af disse for at vise og styre dronen. Se [Forbind en jordstation](https://docs.uavmatrix.com/da/fleet-manager/connect-gcs/).

## Begreber

| Begreb | Hvad det betyder i Fleet Manager |
| --- | --- |
| **Organisation** | Din virksomhed eller dit team. Droner, missioner og medlemmer hører alle til én organisation. Hver bruger kan eje én organisation og være medlem af et vilkårligt antal andre. |
| **UAV** | En drone (eller rover, båd eller andet køretøj) med UAVcast-Pro, parret til én organisation ad gangen. Fleet Manager identificerer den med et enheds-ID, som UAVcast-Pro udleder af companion-computerens CPU-serienummer og bootdisken. Derfor beholder den sin identitet ved genstart og netværksskift. |
| **Parring** | Kobling af en UAV til en organisation med en 8-cifret kode, som UAVcast-Pro viser. Koden er gyldig i 5 minutter. |
| **Jordstation (GCS)** | En laptop eller pc med MavCraft, QGroundControl, Mission Planner eller lignende, der modtager en drones video og telemetri. Se [Forbind en jordstation](https://docs.uavmatrix.com/da/fleet-manager/connect-gcs/). |
| **Connect ID** | Koden, der identificerer en drones direkte link. Indsæt den i MavCraft for at flyve dronen uden VPN. |
| **Roller** | **Ejer**, **Admin** eller **Læser**, sat pr. organisation. Læsere kan se. Admins og ejeren kan parre, styre og konfigurere. Se [Roller og rettigheder](https://docs.uavmatrix.com/da/fleet-manager/team/roles-and-permissions/). |
| **Licenser og pladser** | Hver parret UAV kræver en aktiv UAVcast-Pro-licens, der ejes af et medlem af organisationen. Teammedlemmer bruger ikke pladser. Se [Licenser](https://docs.uavmatrix.com/da/fleet-manager/licenses/). |
| **Status og alarmer** | Online-, offline-, ingen MAVLink- og GPS-advarsler på kortet og i flådelisten, plus systemmeddelelser. Se [Statusindikatorer og notifikationer](https://docs.uavmatrix.com/da/fleet-manager/alerts-and-status/). |

## Hvad du skal bruge

Fleet Manager er inkluderet i din UAVcast-Pro-licens: intet særskilt abonnement og ingen ekstra pladser.

> Fleet Manager følger med en UAVcast-Pro-licens. Hver drone, du parrer, skal have en.
>
> [Køb UAVcast-Pro](https://uavmatrix.com/da/checkout) · [Se planer og priser](https://uavmatrix.com/da/products)

- En UAVmatrix-konto (den samme, som du bruger på [uavmatrix.com](https://uavmatrix.com/) til at købe licenser).
- Mindst én companion-computer med UAVcast-Pro installeret og licensen aktiveret. Se [Installation](https://docs.uavmatrix.com/da/get-started/installation/) og [Aktivér din licens](https://docs.uavmatrix.com/da/get-started/license-activation/).
- Internet på dronen med udgående HTTPS (443) og TCP **8883** åben.

## Kom i gang

1. [Opsæt din organisation](https://docs.uavmatrix.com/da/fleet-manager/set-up-organization/)
2. [Tilføj din første drone](https://docs.uavmatrix.com/da/fleet-manager/pair-uav/)
3. [Forbind en jordstation](https://docs.uavmatrix.com/da/fleet-manager/connect-gcs/)
4. [Inviter dit team](https://docs.uavmatrix.com/da/fleet-manager/team/)

Source: https://docs.uavmatrix.com/da/fleet-manager/
