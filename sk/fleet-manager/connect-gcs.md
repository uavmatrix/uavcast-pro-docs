# Pripojenie pozemnej stanice

> Po spárovaní Fleet Manager zobrazí váš dron bez VPN a bez nastavovania. Lietajte z MavCraft cez direct link dronu alebo z QGroundControl či Mission Planner cez vlastnú VPN dronu.

Keď je dron [spárovaný](https://docs.uavmatrix.com/sk/fleet-manager/pair-uav/), Fleet Manager ho už zobrazuje na živej mape, streamuje jeho telemetriu a umožňuje ho ovládať — bez VPN a bez akéhokoľvek nastavovania. Toto spojenie beží cez šifrované spojenie dronu, takže pre väčšinu tímov **tu nie je nič ďalšie na urobenie**: Fleet Manager je vaša pozemná stanica v prehliadači.

Zvyšok tejto stránky potrebujete, iba ak chcete dron lietať aj z vlastného softvéru pozemnej riadiacej stanice na vlastnom počítači.

> **Vlastná VPN Fleet Manager bola ukončená**
>
> Fleet Manager už pre vašu organizáciu nespúšťa súkromnú VPN. Drony sa s Fleet Managerom spájajú cez vlastné šifrované spojenie a pozemná stanica sa pripája buď cez direct link dronu, alebo cez vlastnú VPN dronu, ako je popísané nižšie. Vlastná sieť Tailscale alebo ZeroTier dronu, nastavená v UAVcast-Pro, funguje aj naďalej.

## Lietanie z MavCraft

[MavCraft](https://docs.uavmatrix.com/sk/mavcraft/) je aplikácia UAVmatrix na pozemnú riadiacu stanicu pre Windows, macOS a Linux. Pripája sa priamo k dronu cez jeho **direct link** — bez VPN, bez presmerovania portov a bez čohokoľvek, čo by sa muselo otvárať na routeri.

1. **Skopírujte Connect ID dronu.** Vo Fleet Manager otvorte v bočnom paneli **Connect GCS**. Každý váš dron zobrazuje **Connect ID**, kód, ktorý identifikuje jeho direct link. Skopírujte Connect ID dronu, ktorým chcete lietať.
2. **Pridajte spojenie v MavCraft.** V MavCraft pridajte spojenie a vložte Connect ID. (Ak v Fleet Manager otvoríte kartu **Open in MavCraft** dronu, Connect ID sa doplní za vás.)
3. **Schváľte pozemnú stanicu na drone.** Otvorte UAVcast-Pro, prejdite na **Ground Control Stations** a v časti **Direct link** pri čakajúcej pozemnej stanici vyberte **Allow**. Potvrďte 6-miestny kód, ktorý zobrazí MavCraft.

MavCraft teraz prijíma video a telemetriu dronu cez direct link. Každá pozemná stanica sa schvaľuje zvlášť pre každý dron, takže jeden človek nikdy nedosiahne dron iného operátora.

## Lietanie z QGroundControl alebo Mission Planner

QGroundControl a Mission Planner sa k dronu dostanú cez súkromnú sieť, nie cez direct link. Fleet Manager túto sieť už neposkytuje, preto použite **vlastnú VPN dronu**:

1. **Zapnite VPN v UAVcast-Pro.** Na drone otvorte UAVcast-Pro a v nastaveniach VPN zapnite **Tailscale** alebo **ZeroTier**. Pozri [Dosiahnite dron cez 4G pomocou VPN](https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/vpn/).

2. **Pripojte pozemnú stanicu do tej istej siete.** Pripojte notebook s QGroundControl alebo Mission Planner do rovnakej siete tailnet Tailscale alebo ZeroTier, aby zdieľal súkromnú adresu s dronom.

3. **Pošlite mu streamy.** V UAVcast-Pro otvorte **Ground Control Stations** a pridajte VPN adresu notebooku ako cieľ s jeho portami telemetrie a videa. Pozri [Posielanie telemetrie a videa do pozemnej stanice](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/).

4. **Pripojte riadiaci softvér.**

   - **QGroundControl:** telemetria na UDP 14550 sa pripojí automaticky. Pre video otvorte **Application Settings → Video**, nastavte **Source** na **UDP h.264 Video Stream** a UDP port na ten, ktorý ste nastavili v UAVcast-Pro.
   - **Mission Planner:** v rozbaľovacej ponuke pripojenia vyberte **UDP**, zvoľte **Connect** a zadajte port telemetrie.

Pre viac dronov na jednom notebooku a rozloženie portov pozri [Posielanie MAVLink a videa do viacerých pozemných staníc](https://docs.uavmatrix.com/sk/guides/multiple-ground-stations/).

Source: https://docs.uavmatrix.com/sk/fleet-manager/connect-gcs/
