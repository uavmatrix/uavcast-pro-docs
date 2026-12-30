# Forbind en jordstation

> Efter parringen viser Fleet Manager din drone uden VPN og uden noget at opsætte. Flyv den fra MavCraft over droneens direkte link, eller fra QGroundControl eller Mission Planner over droneens egen VPN.

Når en drone er [parret](https://docs.uavmatrix.com/da/fleet-manager/pair-uav/), viser Fleet Manager den allerede på det live kort, streamer dens telemetri og lader dig styre den – uden VPN og uden noget at opsætte. Forbindelsen kører over dronens egen krypterede forbindelse, så for de fleste teams **er der intet mere at gøre her**: Fleet Manager er din jordstation, i browseren.

Du har kun brug for resten af denne side, hvis du også vil flyve dronen fra separat jordstationssoftware på din egen computer.

> **Fleet Manager-VPN’en er udfaset**
>
> Fleet Manager kører ikke længere en privat VPN for din organisation. Droner når Fleet Manager over deres egen krypterede forbindelse, og en jordstation forbinder enten over droneens direkte link eller over droneens egen VPN, som beskrevet nedenfor. En drones egne Tailscale- eller ZeroTier-netværk, som opsættes i UAVcast-Pro, virker stadig.

## Flyv fra MavCraft

[MavCraft](https://docs.uavmatrix.com/da/mavcraft/) er UAVmatrix’ jordstationsapp til Windows, macOS og Linux. Den forbinder direkte til en drone over droneens **direkte link** – ingen VPN, ingen portvideresendelse og intet, der skal åbnes på din router.

1. **Kopiér droneens Connect ID.** I Fleet Manager åbner du **Connect GCS** i sidemenuen. Hver af dine droner viser et **Connect ID**, koden der identificerer dens direkte link. Kopiér Connect ID’et for den drone, du vil flyve.
2. **Tilføj forbindelsen i MavCraft.** I MavCraft tilføjer du en forbindelse og indsætter Connect ID’et. (Når du åbner en drones kort **Open in MavCraft** i Fleet Manager, udfyldes Connect ID’et for dig.)
3. **Godkend jordstationen på dronen.** Åbn UAVcast-Pro, gå til **Ground Control Stations**, og vælg **Allow** under **Direct link** for den ventende jordstation. Bekræft den 6-cifrede kode, som MavCraft viser.

MavCraft modtager nu dronens video og telemetri over det direkte link. Hver jordstation godkendes pr. drone, så én operatør aldrig når en anden operatørs drone.

## Flyv fra QGroundControl eller Mission Planner

QGroundControl og Mission Planner når en drone over et privat netværk i stedet for det direkte link. Fleet Manager leverer ikke længere det netværk, så brug droneens **egen VPN**:

1. **Slå en VPN til i UAVcast-Pro.** Åbn UAVcast-Pro på dronen, og aktivér **Tailscale** eller **ZeroTier** under VPN-indstillingerne. Se [Nå din drone over 4G med en VPN](https://docs.uavmatrix.com/da/uavcast-pro/connectivity/vpn/).

2. **Placér jordstationen på samme netværk.** Tilslut laptoppen, der kører QGroundControl eller Mission Planner, til samme Tailscale-tailnet eller ZeroTier-netværk, så den deler en privat adresse med dronen.

3. **Send streamsene til den.** I UAVcast-Pro åbner du **Ground Control Stations** og tilføjer laptoppens VPN-adresse som destination med dens telemetri- og videoporte. Se [Send telemetri og video til din jordstation](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/).

4. **Forbind jordstationssoftwaren.**

   - **QGroundControl:** telemetri på UDP 14550 forbindes automatisk. Til video åbner du **Applikationsindstillinger → Video**, sætter **Kilde** til **UDP h.264 Video Stream** og UDP-porten til den, du har sat i UAVcast-Pro.
   - **Mission Planner:** vælg **UDP** i forbindelsesmenuen, vælg **Forbind**, og indtast telemetriporten.

Til flere droner på én laptop og portlayoutet, se [Stream til flere jordstationer](https://docs.uavmatrix.com/da/guides/multiple-ground-stations/).

Source: https://docs.uavmatrix.com/da/fleet-manager/connect-gcs/
