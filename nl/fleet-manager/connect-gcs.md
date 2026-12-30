# Een grondstation verbinden

> Nadat u een drone hebt gekoppeld, toont Fleet Manager hem zonder VPN en zonder iets in te stellen. Vlieg hem vanuit MavCraft via de directe link van de drone, of vanuit QGroundControl of Mission Planner via de eigen VPN van de drone.

Zodra een drone is [gekoppeld](https://docs.uavmatrix.com/nl/fleet-manager/pair-uav/), toont Fleet Manager hem al op de live kaart, streamt het zijn telemetrie en kunt u hem bedienen, zonder VPN en zonder iets in te stellen. Die verbinding loopt via de eigen versleutelde verbinding van de drone. Voor de meeste teams **is er hier verder niets te doen**: Fleet Manager is uw grondstation, in de browser.

Het rest van deze pagina is alleen nodig als u de drone ook wilt vliegen vanuit aparte grondsoftware op uw eigen computer.

> **De VPN van Fleet Manager is uitgefaseerd**
>
> Fleet Manager draait niet langer een privé-VPN voor uw organisatie. Drones bereiken Fleet Manager via hun eigen versleutelde verbinding, en een grondstation verbindt via de directe link van de drone of via de eigen VPN van de drone, zoals hieronder. Het eigen Tailscale- of ZeroTier-netwerk van een drone, ingesteld in UAVcast-Pro, werkt nog steeds.

## Vliegen vanuit MavCraft

[MavCraft](https://docs.uavmatrix.com/nl/mavcraft/) is de grondcontrole-app van UAVmatrix voor Windows, macOS en Linux. Die verbindt rechtstreeks met een drone via de directe link van de drone: geen VPN, geen poortdoorsturing en niets open te zetten op uw router.

1. **Kopieer het Connect ID van de drone.** Open in Fleet Manager **Connect GCS** in de zijbalk. Elk van uw drones toont een **Connect ID**, de code die de directe link identificeert. Kopieer het Connect ID van de drone die u wilt vliegen.
2. **Voeg de verbinding toe in MavCraft.** Voeg in MavCraft een verbinding toe en plak het Connect ID. (Met de kaart **Open in MavCraft** van een drone in Fleet Manager vult u het Connect ID automatisch in.)
3. **Keur het grondstation goed op de drone.** Open UAVcast-Pro, ga naar **Grondcontrolestations** en selecteer onder **Direct link** bij het wachtende grondstation **Allow**. Bevestig de code van 6 cijfers die MavCraft toont.

MavCraft ontvangt nu video en telemetrie van de drone via de directe link. Elk grondstation wordt per drone goedgekeurd, zodat niemand de drone van een andere operator bereikt.

## Vliegen vanuit QGroundControl of Mission Planner

QGroundControl en Mission Planner bereiken een drone via een privé-netwerk in plaats van de directe link. Fleet Manager biedt dat netwerk niet meer, dus gebruikt u de eigen VPN van de drone:

1. **Schakel een VPN in via UAVcast-Pro.** Open op de drone UAVcast-Pro en schakel **Tailscale** of **ZeroTier** in bij de VPN-instellingen. Zie [VPN-instellingen](https://docs.uavmatrix.com/nl/uavcast-pro/connectivity/vpn/).

2. **Zet het grondstation op hetzelfde netwerk.** Voeg de laptop met QGroundControl of Mission Planner toe aan hetzelfde Tailscale-tailnet of ZeroTier-netwerk, zodat hij een privéadres deelt met de drone.

3. **Stuur de streams ernaartoe.** Open in UAVcast-Pro de pagina **Grondcontrolestations** en voeg het VPN-adres van de laptop toe als bestemming, met de telemetrie- en videopoorten. Zie [Grondstations en video](https://docs.uavmatrix.com/nl/uavcast-pro/ground-stations/).

4. **Verbind de grondcontrolesoftware.**

   - **QGroundControl:** telemetrie op UDP 14550 verbindt automatisch. Voor video opent u **Application Settings → Video**, stelt u **Source** in op **UDP h.264 Video Stream** en stelt u de UDP-poort in op de poort die u in UAVcast-Pro hebt ingesteld.
   - **Mission Planner:** kies **UDP** in de keuzelijst voor de verbinding, selecteer **Connect** en voer de telemetriepoort in.

Voor meerdere drones op één laptop en de poortindeling, zie [Streamen naar meerdere grondstations](https://docs.uavmatrix.com/nl/guides/multiple-ground-stations/).

## Probleemoplossing

- **Grondstation verbonden, maar geen telemetrie of video:** controleer of de bestemming van het grondstation **Video** en **Telemetry** ingeschakeld heeft, en of de software van het grondstation luistert op de juiste poorten. De Windows-firewall blokkeert vaak inkomend UDP voor een nieuwe app. Zie [Geen telemetrie in het grondstation](https://docs.uavmatrix.com/nl/troubleshooting/no-telemetry-in-gcs/) en [Geen video in het grondstation](https://docs.uavmatrix.com/nl/troubleshooting/no-video-in-gcs/).
- **Kan de drone niet bereiken via VPN:** zie [VPN verbonden, maar de drone is niet bereikbaar](https://docs.uavmatrix.com/nl/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/nl/fleet-manager/connect-gcs/
