# Koble til en bakkestasjon

> Etter paring viser Fleet Manager dronen din uten VPN og uten noe å sette opp. Fly den fra MavCraft over dronens direkte forbindelse, eller fra QGroundControl eller Mission Planner over dronens egen VPN.

Når en drone er [paret](https://docs.uavmatrix.com/nb/fleet-manager/pair-uav/), viser Fleet Manager den allerede på det live kartet, henter telemetrien og lar deg styre den, uten VPN og uten noe å sette opp. Den forbindelsen går over dronens egen krypterte forbindelse, så for de fleste team er det **ingenting mer å gjøre her**: Fleet Manager er bakkestasjonen din, i nettleseren.

Resten av denne siden trenger du bare hvis du også vil fly dronen fra egen bakkekontrollprogramvare på din egen datamaskin.

> **Fleet Manager VPN er utfaset**
>
> Fleet Manager kjører ikke lenger et eget privat VPN for organisasjonen din. Droner når Fleet Manager over sin egen krypterte forbindelse, og en bakkestasjon kobler seg enten over dronens direkte forbindelse eller over dronens egen VPN, som beskrevet nedenfor. Et Tailscale- eller ZeroTier-nettverk for dronen, satt opp i UAVcast-Pro, fungerer fortsatt.

## Fly fra MavCraft

[MavCraft](https://docs.uavmatrix.com/nb/mavcraft/) er UAVmatrix sin bakkekontrollapp for Windows, macOS og Linux. Den kobler seg direkte til en drone over dronens **Direct link** — ingen VPN, ingen portvideresending og ingenting å åpne i ruteren.

1. **Kopier dronens Connect ID.** I Fleet Manager åpner du **Connect GCS** i sidepanelet. Hver av dronene dine viser en **Connect ID**, koden som identifiserer dens direkte forbindelse. Kopier Connect ID-en til dronen du vil fly.
2. **Legg til forbindelsen i MavCraft.** I MavCraft legger du til en forbindelse og limer inn Connect ID-en. (Når du åpner en drones kort **Open in MavCraft** i Fleet Manager, fylles Connect ID-en inn for deg.)
3. **Godkjenn bakkestasjonen på dronen.** Åpne UAVcast-Pro, gå til **Ground Control Stations**, og velg **Allow** for den ventende bakkestasjonen under **Direct link**. Bekreft den 6-sifrede koden MavCraft viser.

MavCraft mottar nå dronens video og telemetri over den direkte forbindelsen. Hver bakkestasjon godkjennes per drone, så ingen når en annen operatørs drone.

## Fly fra QGroundControl eller Mission Planner

QGroundControl og Mission Planner når en drone over et privat nettverk i stedet for den direkte forbindelsen. Fleet Manager tilbyr ikke lenger det nettverket, så bruk dronens **egen VPN**:

1. **Slå på en VPN i UAVcast-Pro.** På dronen åpner du UAVcast-Pro og aktiverer **Tailscale** eller **ZeroTier** under VPN-innstillingene. Se [Nå dronen over 4G med et VPN](https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/vpn/).

2. **Sett bakkestasjonen på samme nettverk.** Koble laptopen med QGroundControl eller Mission Planner til samme Tailscale-tailnet eller ZeroTier-nettverk, slik at den får en privat adresse sammen med dronen.

3. **Send strømmene dit.** I UAVcast-Pro åpner du **Ground Control Stations** og legger til laptopens VPN-adresse som mål, med telemetri- og videoportene. Se [Send telemetri og video til bakkestasjonen](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/).

4. **Koble til bakkekontrollprogramvaren.**

   - **QGroundControl:** telemetri på UDP 14550 kobles til automatisk. For video åpner du **Application Settings → Video**, setter **Source** til **UDP h.264 Video Stream** og UDP-porten til den du satte i UAVcast-Pro.
   - **Mission Planner:** velg **UDP** i rullegardinlisten for forbindelser, velg **Connect** og skriv inn telemetriporten.

For flere droner til én laptop, og oppsettet av portene, se [Send til flere bakkestasjoner](https://docs.uavmatrix.com/nb/guides/multiple-ground-stations/).

Source: https://docs.uavmatrix.com/nb/fleet-manager/connect-gcs/
