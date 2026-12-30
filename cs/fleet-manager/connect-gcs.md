# Připojení pozemní stanice

> Po spárování zobrazí Fleet Manager váš dron bez VPN a bez jakéhokoli nastavení. Létejte z MavCraftu přes přímé spojení dronu, nebo z QGroundControl či Mission Planner přes vlastní VPN dronu.

Jakmile je dron [spárovaný](https://docs.uavmatrix.com/cs/fleet-manager/pair-uav/), Fleet Manager ho už zobrazuje na živé mapě, přenáší jeho telemetrii a umožňuje ho ovládat – bez VPN a bez jakéhokoli nastavení. Toto spojení běží přes šifrované spojení samotného dronu, takže pro většinu týmů **zde není nic dalšího na práci**: Fleet Manager je vaše pozemní stanice v prohlížeči.

Zbytek této stránky potřebujete jen tehdy, pokud chcete dron létat i z odděleného pozemního řídicího softwaru na vlastním počítači.

> **VPN aplikace Fleet Manager byla vyřazena**
>
> Fleet Manager už pro vaši organizaci neprovozuje soukromou VPN. Drony se dostanou k Fleet Manageru přes své vlastní šifrované spojení a pozemní stanice se připojí buď přes přímé spojení dronu, nebo přes vlastní VPN dronu, jak je popsáno níže. Vlastní síť Tailscale nebo ZeroTier dronu, nastavená v UAVcast-Pro, dál funguje.

## Létání z MavCraftu

[MavCraft](https://docs.uavmatrix.com/cs/mavcraft/) je pozemní řídicí aplikace UAVmatrix pro Windows, macOS a Linux. Připojuje se přímo k dronu přes jeho **přímé spojení** – bez VPN, bez přesměrování portů a bez čehokoli, co byste museli otevírat na routeru.

1. **Zkopírujte Connect ID dronu.** Ve Fleet Manageru otevřete v postranním panelu **Connect GCS**. Každý váš dron zobrazuje **Connect ID**, kód, který identifikuje jeho přímé spojení. Zkopírujte Connect ID dronu, kterým chcete létat.
2. **Přidejte spojení v MavCraftu.** V MavCraftu přidejte spojení a vložte Connect ID. (Otevření karty **Open in MavCraft** u dronu ve Fleet Manageru Connect ID doplní za vás.)
3. **Schvalte pozemní stanici na dronu.** Otevřete UAVcast-Pro, přejděte na **Pozemní stanice → Přímé spojení** a u čekající pozemní stanice vyberte **Povolit**. Potvrďte šestimístný kód, který zobrazí MavCraft.

MavCraft pak přijímá video a telemetrii dronu přes přímé spojení. Každá pozemní stanice se schvaluje zvlášť pro každý dron, takže se jeden člověk nikdy nedostane k dronu jiného operátora.

## Létání z QGroundControl nebo Mission Planner

QGroundControl a Mission Planner se k dronu dostávají přes privátní síť, ne přes přímé spojení. Fleet Manager tuto síť už neposkytuje, takže použijte **vlastní VPN dronu**:

1. **Zapněte VPN v UAVcast-Pro.** Na dronu otevřete UAVcast-Pro a v nastavení VPN zapněte **Tailscale** nebo **ZeroTier**. Viz [Dosah na dron přes 4G s VPN](https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/vpn/).

2. **Připojte pozemní stanici do stejné sítě.** Připojte notebook s QGroundControl nebo Mission Planner do stejné sítě Tailscale (tailnet) nebo ZeroTier, aby měl s dronem společnou privátní adresu.

3. **Pošlete na ni streamy.** V UAVcast-Pro otevřete **Pozemní stanice** a přidejte VPN adresu notebooku jako cíl s jeho porty pro telemetrii a video. Viz [Posílejte telemetrii a video z dronu do pozemní stanice](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/).

4. **Připojte pozemní řídicí software.**

   - **QGroundControl:** telemetrie na UDP 14550 se připojí automaticky. Pro video otevřete **Application Settings → Video**, nastavte **Source** na **UDP h.264 Video Stream** a jako port UDP zadejte port, který jste nastavili v UAVcast-Pro.
   - **Mission Planner:** v rozbalovacím seznamu pro připojení vyberte **UDP**, zvolte **Connect** a zadejte port telemetrie.

Pro více dronů na jednom notebooku a rozložení portů viz [Streamování na více pozemních stanic](https://docs.uavmatrix.com/cs/guides/multiple-ground-stations/).

Source: https://docs.uavmatrix.com/cs/fleet-manager/connect-gcs/
