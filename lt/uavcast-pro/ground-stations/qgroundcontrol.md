# QGroundControl

> Gaukite UAVcast-Pro telemetriją ir gyvą H.264 vaizdą į QGroundControl Windows, macOS ar Linux: automatinis UDP 14550 prisijungimas, vaizdo šaltinis UDP h.264 prievade 5600, mažos delsos režimas ir sprendimai.

QGroundControl pagal numatytuosius nustatymus klauso MAVLink UDP prievade 14550, todėl UAVcast-Pro dronas pasirodo, vos tik atkeliauja jo telemetrija. Vaizdui vieną kartą nustatykite vaizdo šaltinį **UDP h.264 Video Stream** prievade 5600. QGroundControl turi įmontuotą GStreamer, todėl nieko kito įdiegti nereikia. Tas pats veikia Windows, macOS ir Linux; planšetėms žr. [Android](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/android/).

## Prieš pradedant

- Drone turi būti paskirties vieta puslapyje [Antžeminės stotys](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/) su šio kompiuterio IP adresu (per 4G – VPN adresu), įjungta **Įjungti telemetriją**, o vaizdui – ir **Įjungti vaizdą**.
- Kamera transliuoja srautą, nustatytą **Kamera → Kameros nustatymai**.
- QGroundControl iš [qgroundcontrol.com](https://qgroundcontrol.com/).

## Telemetrija

Paleiskite QGroundControl. Per kelias sekundes nuo pirmojo paketo atsiranda aparatas, o įrankių juostoje rodomas jo skrydžio režimas ir akumuliatorius.

![QGroundControl Fly rodinys, prijungtas prie ArduPilot aparato: įrankių juostoje Not Ready ir Stabilize, penkių taškų misija žemėlapyje su No GPS Lock for Vehicle, o apatiniame kairiajame kampe vaizdo langas su WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Telemetrija veikia: įrankių juostoje rodoma aparato būsena ir skrydžio režimas (Not Ready, Stabilize). Tai stendinė sąranka be GPS, todėl rodoma No GPS Lock for Vehicle. Vaizdo langas (apačioje kairėje) rodo WAITING FOR VIDEO, kol vaizdas nenustatytas žemiau.*

Nieko nepasirodo? Patikrinkite, ar įjungtas automatinis UDP prisijungimas: **Q** piktograma → **Application Settings**, tada **AutoConnect to the following devices** → pažymėtas **UDP** (numatytasis). Priklausomai nuo QGroundControl versijos, AutoConnect sąrašas yra puslapyje **Comm Links** arba **General**. Jei drone **Telemetrijos prievadas** nustatytas kitoks nei 14550, vietoj to pridėkite ryšį: **Application Settings** → **Comm Links** → **Add**, pasirinkite **UDP**, nurodykite pasirinktą prievadą, tada **Connect**.

## Vaizdas

1. Spustelėkite **Q** piktogramą (viršuje kairėje) → **Application Settings**.
2. Atidarykite **Video** puslapį. Senesnėse versijose vaizdas yra skiltis **Video** puslapyje **General**.
3. Nustatykite **Source** į **UDP h.264 Video Stream**.
4. Patikrinkite UDP adresą. Numatytasis `0.0.0.0:5600` klauso prievado 5600, o tai atitinka numatytąjį drono **Vaizdo prievadas**. Jei drone pakeitėte **Vaizdo prievadas**, čia naudokite tą prievadą. Naujesnėse versijose laukas vadinamas **UDP URL**, senesnėse rodomas **UDP Port** numeris.
5. Grįžkite į **Fly** rodinį. Vaizdas atsiranda mažame lange kampe. Spustelėkite jį, kad sukeistumėte vaizdą ir žemėlapį vietomis.

*QGroundControl programos nustatymų iliustracija: vaizdo puslapis, kuriame Šaltinis nustatytas į UDP h.264 Video Stream, UDP adresas 0.0.0.0:5600 ir Low Latency Mode.*

*Iliustracija QGroundControl, supaprastinta. (1) Q piktograma → Application Settings, (2) Video, (3) Source UDP h.264 Video Stream, (4) UDP URL su prievadu 5600.*

### Mažos delsos režimas

Tuose pačiuose vaizdo nustatymuose įjunkite **Low Latency Mode**. Tada QGroundControl meta vėlavusius kadrus, o ne juos buferizuoja, todėl geru ryšiu delsa sumažėja pastebimai. Silpname 4G ryšyje vaizdas gali trūkinėti; jei taip nutinka, vėl išjunkite.

## Ugniasienė

- **Windows**: kai Windows paklaus, leiskite QGroundControl **Private** ir **Public** tinkluose. VPN adapteriai (ZeroTier, Tailscale) dažnai priskiriami Public. Prievadus atverti rankiniu būdu žr. [Mission Planner: Windows ugniasienė](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/mission-planner/#allow-mission-planner-through-the-windows-firewall); taisyklės tos pačios.
- **macOS**: kai macOS paklaus, leiskite QGroundControl priimti įeinančius ryšius.
- **Linux**: jei `ufw` įjungtas, paleiskite `sudo ufw allow 14550/udp` ir `sudo ufw allow 5600:5602/udp`.

## Antra kamera ir garsas

QGroundControl rodo vieną vaizdo srautą. Įjungus [dvigubą srautą](https://docs.uavmatrix.com/lt/uavcast-pro/camera/multi-camera/), kamera 2 siunčiama į prievadą 5601: norėdami ją stebėti, UDP prievadą pakeiskite į `5601`, arba kamerą 2 atidarykite GStreamer lange ([Windows](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/gstreamer-linux/), [macOS](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/gstreamer-macos/)) šalia QGroundControl.

QGroundControl garso neapdoroja. Paleiskite jį su GStreamer prievade Vaizdo prievadas + 2 (`5602`).

## Dažniausios problemos

| Simptomas | Priežastis ir sprendimas |
| --- | --- |
| *Waiting For Vehicle Connection* | Telemetrija į šį kompiuterį nepasiekia. Patikrinkite paskirties IP (VPN IP per 4G), **Įjungti telemetriją** ir ugniasienę. |
| Telemetrija veikia, vaizdo lange rašoma, kad vaizdo nėra | Išjungta **Įjungti vaizdą**, kamera neveikia, šaltinis nėra **UDP h.264 Video Stream** arba UDP 5600 blokuojamas. |
| Vaizdas atsiranda, o per 4G sustingsta | Prarandama paketų. Sumažinkite bitų srautą drone, nustatykite **Srauto atsigavimo greitis** į 15–30 kadrų ir išjunkite **Low Latency Mode**. |
| Aparatas rodomas du kartus | Dvi paskirties vietos nukreiptos į šį kompiuterį arba antras ryšys dubliuoja automatinį prisijungimą. Pašalinkite vieną. |
| Vaizdas sustoja, kai paleidžiate GStreamer testą | UDP prievadą vienu metu gali klausyti tik viena programa. Uždarykite vieną iš jų. |

Daugiau patikrinimų: [QGroundControl ar Mission Planner nerodo vaizdo](https://docs.uavmatrix.com/lt/troubleshooting/no-video-in-gcs/).

Source: https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/qgroundcontrol/
