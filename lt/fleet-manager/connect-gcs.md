# Antžeminės stoties prijungimas

> Po susiejimo Fleet Manager rodo jūsų droną be VPN ir nieko nereikia nustatyti. Skraidinkite jį iš MavCraft per tiesioginį drono ryšį arba iš QGroundControl ar Mission Planner per paties drono VPN.

Kai dronas [susietas](https://docs.uavmatrix.com/lt/fleet-manager/pair-uav/), Fleet Manager jau rodo jį gyvame žemėlapyje, perduoda jo telemetriją ir leidžia jį valdyti – be VPN ir nieko nereikia nustatyti. Šis ryšys veikia per paties drono šifruotą ryšį, todėl daugumai komandų **čia daugiau nieko nereikia daryti**: Fleet Manager yra jūsų antžeminė stotis naršyklėje.

Likusį šį puslapį reikia skaityti tik tada, jei norite skraidinti droną ir iš atskiros antžeminės valdymo programos savo kompiuteryje.

> **Fleet Manager VPN nebeveikia**
>
> Fleet Manager nebeteikia privataus VPN jūsų organizacijai. Dronai pasiekia Fleet Manager per savo šifruotą ryšį, o antžeminė stotis jungiasi arba per tiesioginį drono ryšį, arba per paties drono VPN, kaip aprašyta toliau. Drono paties Tailscale ar ZeroTier tinklas, nustatytas UAVcast-Pro, vis dar veikia.

## Skraidinkite iš MavCraft

[MavCraft](https://docs.uavmatrix.com/lt/mavcraft/) – tai UAVmatrix antžeminės valdymo programa Windows, macOS ir Linux. Ji jungiasi tiesiai prie drono per jo **tiesioginį ryšį** – be VPN, be prievadų peradresavimo ir nereikia nieko atverti maršrutizatoriuje.

1. **Nukopijuokite drono Connect ID.** Fleet Manager šoninėje juostoje atidarykite **Connect GCS**. Kiekvienas jūsų dronas rodo **Connect ID** – kodą, kuris identifikuoja jo tiesioginį ryšį. Nukopijuokite norimo skraidinti drono Connect ID.
2. **Pridėkite ryšį MavCraft programoje.** MavCraft pridėkite ryšį ir įklijuokite Connect ID. (Atidarius drono kortelę **Open in MavCraft** Fleet Manager, Connect ID įrašomas už jus.)
3. **Patvirtinkite antžeminę stotį drone.** Atidarykite UAVcast-Pro, eikite į **Ground Control Stations** ir skiltyje **Direct link** pasirinkite **Allow** laukiančiai antžeminei stočiai. Patvirtinkite 6 skaitmenų kodą, kurį rodo MavCraft.

MavCraft dabar gauna drono vaizdą ir telemetriją per tiesioginį ryšį. Kiekviena antžeminė stotis patvirtinama atskirai kiekvienam droniui, todėl vienas operatorius niekada nepasiekia kito operatoriaus drono.

## Skraidinkite iš QGroundControl ar Mission Planner

QGroundControl ir Mission Planner pasiekia droną privačiu tinklu, o ne tiesioginiu ryšiu. Fleet Manager tokio tinklo nebeteikia, todėl naudokite paties drono **VPN**:

1. **Įjunkite VPN UAVcast-Pro programoje.** Drone atidarykite UAVcast-Pro ir VPN nustatymuose įjunkite **Tailscale** ar **ZeroTier**. Žr. [Dronas per 4G su VPN](https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/vpn/).

2. **Prijunkite antžeminę stotį prie to paties tinklo.** Prijunkite nešiojamąjį kompiuterį su QGroundControl ar Mission Planner prie to paties Tailscale tailnet ar ZeroTier tinklo, kad jis turėtų privatų adresą kartu su droną.

3. **Siųskite srautus į jį.** UAVcast-Pro atidarykite **Ground Control Stations** ir pridėkite nešiojamojo kompiuterio VPN adresą kaip paskirties vietą su jo telemetrijos ir vaizdo prievadais. Žr. [Antžeminės stotys](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/).

4. **Prijunkite antžeminės valdymo programą.**

   - **QGroundControl:** telemetrija prie UDP 14550 prisijungia automatiškai. Vaizdui atidarykite **Application Settings → Video**, nustatykite **Source** į **UDP h.264 Video Stream**, o UDP prievadą – į vaizdo prievadą, nustatytą UAVcast-Pro.
   - **Mission Planner:** prisijungimo sąraše pasirinkite **UDP**, spauskite **Connect** ir įveskite telemetrijos prievadą.

Keliems dronams vienam nešiojamajam kompiuteriui ir prievadų išdėstymui žr. [Telemetrijos ir vaizdo srautas į kelias antžemines stotis](https://docs.uavmatrix.com/lt/guides/multiple-ground-stations/).

Source: https://docs.uavmatrix.com/lt/fleet-manager/connect-gcs/
