# UAVcast-Pro op afstand openen

> Bereik de instellingen van de UAVcast-Pro van een drone vanaf elke locatie via de ingebouwde proxy van Fleet Manager, zonder VPN en zonder portdoorsturing.

U kunt de UAVcast-Pro-instellingen van een drone (camera, modem, grondstations enzovoort) wijzigen zonder op hetzelfde netwerk als de drone te zitten. Op de [UAV-pagina](https://docs.uavmatrix.com/nl/fleet-manager/fleet/uav-details/) heeft de kaart **UAVcast Application** een knop **Open via Proxy**. Die bereikt de drone via de versleutelde verbinding van Fleet Manager, voor elke online drone, zonder VPN. Gebruik deze voor configuratiewijzigingen en basisbeheer.

De proxy is bedoeld voor Owners en Admins. Fleet Manager weigert de proxy voor Viewers met de melding **Access denied. Only administrators can access UAVcast remotely.**

## Openen via proxy

1. Selecteer op de UAV-pagina **Open via Proxy**.
2. Lees het dialoogvenster **Remote UAVcast Access via Proxy** en selecteer **Continue**.
3. UAVcast-Pro opent in een nieuw tabblad op de pagina **Application**. Meld u aan met de UAVcast-Pro-gebruiker van de drone: de proxy geeft uw Fleet Manager-login niet door. (Een drone zonder UAVcast-Pro-gebruikers opent zonder login.)

![Dialoogvenster Remote UAVcast Access via Proxy met een lijst van functies die niet beschikbaar zijn](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--proxy-warning.webp)

*Dialoogvenster Remote UAVcast Access via Proxy, met de WebSocket-functies die niet beschikbaar zijn: live telemetrie, MAVLink-verbindingsstatus en de vluchtkaart.*

De proxy verwerkt gewone paginaverzoeken, geen live verbindingen. **WebSocket features unavailable** betekent dat de volgende functies er niet werken:

- live telemetrie en realtime updates
- MAVLink-verbindingsstatus
- de vluchtkaart

Elk verzoek heeft 30 seconden om af te ronden. Op een trage verbinding kunnen grote pagina's een time-out krijgen met **Request timed out. UAVcast may be unreachable.** Als de drone offline is, krijgt u de melding **Drone is offline. UAVcast interface is not available.**

> **Wees voorzichtig met netwerkinstellingen via de proxy**
>
> De proxy loopt via de eigen internetverbinding van de drone. Als u de modem-, netwerkprioriteit- of VPN-instellingen wijzigt en de drone het internet verliest, verdwijnt de proxy ook. Dan hebt u lokale toegang nodig om het te herstellen.

Source: https://docs.uavmatrix.com/nl/fleet-manager/fleet/remote-uavcast/
