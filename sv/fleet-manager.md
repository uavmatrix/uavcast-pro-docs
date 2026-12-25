# Fleet Manager

> UAVmatrix Fleet Manager följer varje UAVcast-Pro-drönare på en och samma karta i realtid, med fjärrstyrning, uppdrag, VPN-streaming till markstationer och teamroller.

UAVmatrix Fleet Manager är en webbapp på [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) för att köra många drönare från ett och samma ställe. Varje drönare som kör UAVcast-Pro kan parkopplas till din organisation. Sedan ser du den på en karta i realtid, öppnar dess terminal, skickar kommandon, laddar upp uppdrag och styr dess video och telemetri till de markstationer dina piloter använder.

![Fleet Managers instrumentpanel med statistikkort, listan Drönarstatus och Senaste aktivitet](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard.webp)

*Instrumentpanelen: statistikkort, listan Drönarstatus och Senaste aktivitet från flera teammedlemmar.*

## Det här kan du göra

[Lägg till din första drönareParkoppla en UAVcast-Pro-drönare med en 8-siffrig kod på ungefär två minuter.](https://docs.uavmatrix.com/sv/fleet-manager/pair-uav/)[Följ flottan i realtidAlla drönare på en karta, med statusringar, ett spår på 5 minuter och följeläge.](https://docs.uavmatrix.com/sv/fleet-manager/map/)[Styr drönare på distansFlygägen, armering och avarmering, uppdrag och förflygningskalibrering från webbläsaren.](https://docs.uavmatrix.com/sv/fleet-manager/fleet/remote-control/)[Strömma till markstationerSkicka video och MAVLink från många drönare till QGroundControl eller Mission Planner över VPN.](https://docs.uavmatrix.com/sv/fleet-manager/network/stream-bindings/)[Bjud in ditt teamRollerna Ägare, Admin och Betraktare per organisation.](https://docs.uavmatrix.com/sv/fleet-manager/team/)[Planera uppdragRita vägpunkter, spara uppdrag för organisationen och ladda upp dem till valfri drönare.](https://docs.uavmatrix.com/sv/fleet-manager/missions/)

## Så hänger det ihop

Fleet Manager pratar aldrig direkt med flygkontrollen. UAVcast-Pro på drönarens följedator gör det, och håller en krypterad anslutning till Fleet Manager:

1. **Parkoppling.** UAVcast-Pro ber Fleet Manager om en parkopplingskod. Du skriver in koden i Fleet Manager. Fleet Manager ger sedan drönaren sitt eget klientcertifikat.
2. **Kontrollkanal.** Drönaren ansluter till Fleet Managers MQTT-broker över TLS på port **8883**, autentiserad med det certifikatet. Telemetri, heartbeat-meddelanden, kommandon, terminalsessioner och fjärråtkomst till UAVcast-Pro-webbgränssnittet går alla över den här anslutningen. Den fungerar bakom NAT och över mobilnät eftersom drönaren alltid ansluter utåt.
3. **Datakanal (valfri).** Video och MAVLink till en markstation går direkt mellan enheterna över organisationens privata VPN, ett WireGuard-nätverk som Fleet Manager kör. Utan VPN visar och styr Fleet Manager fortfarande drönaren, men den dirigerar inte strömmarna.

## Begrepp

| Begrepp | Vad det betyder i Fleet Manager |
| --- | --- |
| **Organisation** | Ditt företag eller team. Drönare, uppdrag, VPN-nätverket och medlemmar hör till en organisation. Varje användare kan äga en organisation och vara medlem i valfritt antal andra. |
| **UAV** | En drönare (eller rover, båt eller annat fordon) med UAVcast-Pro, parkopplad till en organisation i taget. Fleet Manager identifierar den med ett enhets-ID som UAVcast-Pro härleder från följedatorns processorserienummer och startdisk, så den behåller sin identitet vid omstarter och nätverksbyten. |
| **Parkoppling** | Att koppla en UAV till en organisation med en 8-siffrig kod som UAVcast-Pro visar. Koden gäller i 5 minuter. |
| **Markstation (GCS)** | En laptop eller dator som kör QGroundControl, Mission Planner eller liknande, ansluten till organisationens VPN så att den kan ta emot strömmar. |
| **Strömbindning** | En regel som säger ”skicka den här UAV:ns video och telemetri till den markstationen”. Varje bindning får egna UDP-portar, så en markstation kan ta emot många drönare samtidigt. |
| **Roller** | **Ägare**, **Admin** eller **Betraktare**, satta per organisation. Betraktare kan titta; Admin och Ägaren kan parkoppla, styra och konfigurera. Se [Roller och behörigheter](https://docs.uavmatrix.com/sv/fleet-manager/team/roles-and-permissions/). |
| **Licenser och platser** | Varje parkopplad UAV behöver en aktiv UAVcast-Pro-licens som ägs av en medlem i organisationen. Teammedlemmar förbrukar inga platser. Se [Licenser](https://docs.uavmatrix.com/sv/fleet-manager/licenses/). |
| **Status och larm** | Online, offline, ingen MAVLink och GPS-varningar på kartan och i flottlistan, samt systemmeddelanden. Se [Statusindikatorer och notiser](https://docs.uavmatrix.com/sv/fleet-manager/alerts-and-status/). |

## Det här behöver du

Fleet Manager ingår i din UAVcast-Pro-licens: inget separat abonnemang och inga extra platser.

> Fleet Manager ingår i en UAVcast-Pro-licens. Varje drönare du parkopplar behöver en.
>
> [Köp UAVcast-Pro](https://uavmatrix.com/sv/checkout) · [Se abonnemang och priser](https://uavmatrix.com/sv/products)

- Ett UAVmatrix-konto (samma som du använder på [uavmatrix.com](https://uavmatrix.com/) för att köpa licenser).
- Minst en följedator med UAVcast-Pro installerat och dess licens aktiverad. Se [Installation](https://docs.uavmatrix.com/sv/get-started/installation/) och [Aktivera din licens](https://docs.uavmatrix.com/sv/get-started/license-activation/).
- Internet på drönaren med utgående HTTPS (443) och TCP **8883** öppna.

## Börja här

1. [Konfigurera din organisation](https://docs.uavmatrix.com/sv/fleet-manager/set-up-organization/)
2. [Lägg till din första drönare](https://docs.uavmatrix.com/sv/fleet-manager/pair-uav/)
3. [Anslut en markstation](https://docs.uavmatrix.com/sv/fleet-manager/connect-gcs/)
4. [Bjud in ditt team](https://docs.uavmatrix.com/sv/fleet-manager/team/)

Source: https://docs.uavmatrix.com/sv/fleet-manager/
