# Android ir planšetės

> Gaukite UAVcast-Pro telemetriją ir gyvą vaizdą Android telefone ar planšetėje su QGroundControl per Wi-Fi ar 4G per VPN, o iPad naudokite per naršyklę.

QGroundControl Android versija gauna UAVcast-Pro telemetriją per UDP 14550 ir vaizdą per UDP 5600, lygiai taip pat kaip kompiuterio versija. Per 4G įdiekite planšetėje Tailscale ar ZeroTier programėlę, kad dronas galėtų ją pasiekti.

## QGroundControl nustatymas Android įrenginyje

1. Įdiekite **QGroundControl** iš [Google Play](https://play.google.com/store/apps/details?id=org.mavlink.qgroundcontrol).

2. Prijunkite planšetę prie tinklo, į kurį dronas siunčia duomenis:

   - **Tas pats Wi-Fi**: planšetės IP rasite skiltyje **Nustatymai → Wi-Fi → (jūsų tinklas) → Išplėstiniai** ar panašiai.
   - **Per 4G**: įdiekite [ZeroTier One](https://play.google.com/store/apps/details?id=com.zerotier.one) ar [Tailscale](https://play.google.com/store/apps/details?id=com.tailscale.ipn) programėlę, prisijunkite prie to paties tinklo kaip dronas (žr. [VPN](https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/vpn/)) ir užsirašykite planšetės VPN adresą.

3. Drone pridėkite paskirties vietą puslapyje [Antžeminės stotys](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/) su planšetės IP, įjungę **Įjungti telemetriją** ir **Įjungti vaizdą**.

4. Atidarykite QGroundControl. Aparatas pasirodo, kai ateina telemetrija.

5. Vaizdui: **Q** piktograma → **Application Settings** → **Video** (senesnėse versijose – skiltis **Video** puslapyje **General**), nustatykite **Source** į **UDP h.264 Video Stream** ir patikrinkite, ar UDP adrese naudojamas prievadas `5600`.

Kai viskas veikia, **Fly** rodinyje žemėlapyje matysite droną, o įrankių juostoje – jo skrydžio režimą ir akumuliatorių. Kampe esančiame mažame vaizdo lange rodomas kameros vaizdas. Palieskite langą, kad sukeistumėte vaizdą ir žemėlapį vietomis.

> **Palikite VPN programėlę prijungtą**
>
> Android gali sustabdyti VPN programėles fone, kad taupytų bateriją. Išskirkite ZeroTier ar Tailscale iš baterijos optimizavimo ir skrydžio metu palikite VPN įjungtą.

Išsamią informaciją apie vaizdo nustatymus, mažos delsos režimą ir dažniausias problemas rasite [QGroundControl puslapyje](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/qgroundcontrol/).

## iPad, iPhone ir kiti įrenginiai: naudokite naršyklę

UAVcast-Pro žiniatinklio sąsaja veikia bet kurioje šiuolaikinėje naršyklėje. Planšetėje iPad ar telefone atidarykite `http://<drone-ip>` (VPN adresas per 4G) ir naudokite [Skrydžio žemėlapį](https://docs.uavmatrix.com/lt/uavcast-pro/flight-map/): gyvą žemėlapį, kabinos HUD, kameros vaizdą, armavimą ir disarmavimą bei RTL. Vaizdas čia yra tiesioginė peržiūra (WebRTC), todėl naršyklė turi pasiekti drono prievadą 8889.

## Dažniausios problemos

| Simptomas | Sprendimas |
| --- | --- |
| Aparatas per 4G niekada nepasirodo | Planšetės VPN programėlė išjungta arba paskirties vietoje naudojamas Wi-Fi IP. Naudokite planšetės VPN adresą. |
| Veikia, kol išsijungia ekranas | Android sustabdė VPN programėlę. Išjunkite jai baterijos optimizavimą. |
| Telemetrija veikia, vaizdo nėra | Patikrinkite **Įjungti vaizdą**, kamerą ir vaizdo šaltinio nustatymus QGroundControl. |

Source: https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/android/
