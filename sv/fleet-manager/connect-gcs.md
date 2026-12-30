# Anslut en markstation

> Efter parkopplingen visar Fleet Manager din drönare utan VPN och utan något att konfigurera. Flyg den från MavCraft över drönarens direkta länk, eller från QGroundControl eller Mission Planner över drönarens egna VPN.

När en drönare är [parkopplad](https://docs.uavmatrix.com/sv/fleet-manager/pair-uav/) visar Fleet Manager den redan på kartan i realtid, strömmar dess telemetri och låter dig styra den, utan VPN och utan något att konfigurera. Anslutningen går över drönarens egna krypterade länk, så för de flesta team **finns det inget mer att göra här**: Fleet Manager är din markstation, i webbläsaren.

Resten av den här sidan behöver du bara om du även vill flyga drönaren från separat markstationsprogramvara på din egen dator.

> **Fleet Managers VPN har avvecklats**
>
> Fleet Manager kör inte längre någon privat VPN för din organisation. Drönare når Fleet Manager över sin egen krypterade anslutning, och en markstation ansluter antingen över drönarens direkta länk eller över drönarens egna VPN, enligt nedan. En drönares egna Tailscale- eller ZeroTier-nätverk, konfigurerade i UAVcast-Pro, fungerar fortfarande.

## Flyg från MavCraft

[MavCraft](https://docs.uavmatrix.com/sv/mavcraft/) är UAVmatrix markstationsapp för Windows, macOS och Linux. Den ansluter direkt till en drönare över drönarens **direkta länk**: ingen VPN, ingen portvidarebefordran och inget att öppna i routern.

1. **Kopiera drönarens Connect ID.** I Fleet Manager öppnar du **Connect GCS** i sidofältet. Varje drönare visar ett **Connect ID**, koden som identifierar dess direkta länk. Kopiera Connect ID för den drönare du vill flyga.
2. **Lägg till anslutningen i MavCraft.** I MavCraft lägger du till en anslutning och klistrar in Connect ID:t. (Om du öppnar en drönares kort **Open in MavCraft** i Fleet Manager fylls Connect ID i åt dig.)
3. **Godkänn markstationen på drönaren.** Öppna UAVcast-Pro, gå till **Ground Control Stations** och välj **Allow** för den väntande markstationen under **Direct link**. Bekräfta den 6-siffriga kod som MavCraft visar.

MavCraft tar nu emot drönarens video och telemetri över den direkta länken. Varje markstation godkänns per drönare, så ingen når någon annan operatörs drönare.

## Flyg från QGroundControl eller Mission Planner

QGroundControl och Mission Planner når en drönare över ett privat nätverk i stället för över den direkta länken. Fleet Manager tillhandahåller inte längre det nätverket, så använd drönarens **egna VPN**:

1. **Slå på en VPN i UAVcast-Pro.** På drönaren öppnar du UAVcast-Pro och aktiverar **Tailscale** eller **ZeroTier** under VPN-inställningarna. Se [Nå din drönare över 4G med ett VPN: Tailscale eller ZeroTier](https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/vpn/).

2. **Lägg markstationen på samma nätverk.** Anslut laptopen med QGroundControl eller Mission Planner till samma Tailscale-tailnet eller ZeroTier-nätverk, så att den delar en privat adress med drönaren.

3. **Skicka strömmarna dit.** I UAVcast-Pro öppnar du **Ground Control Stations** och lägger till laptopens VPN-adress som ett mål, med dess telemetri- och videoportar. Se [Skicka telemetri och video till din markstation](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/).

4. **Anslut markstationsprogramvaran.**

   - **QGroundControl:** telemetri på UDP 14550 ansluts automatiskt. För video öppnar du **Application Settings → Video**, ställer in **Source** på **UDP h.264 Video Stream** och UDP-porten på den du angav i UAVcast-Pro.
   - **Mission Planner:** välj **UDP** i anslutningslistan, välj **Connect** och ange telemetriporten.

För flera drönare till en laptop, och portlayouten, se [Strömma till flera markstationer](https://docs.uavmatrix.com/sv/guides/multiple-ground-stations/).

Source: https://docs.uavmatrix.com/sv/fleet-manager/connect-gcs/
