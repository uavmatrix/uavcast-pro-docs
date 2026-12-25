# Nėra vaizdo QGroundControl ar Mission Planner

> Telemetrija veikia, bet vaizdas lieka juodas QGroundControl ar Mission Planner? Patikrinkite kamerą, Įjungti vaizdą, paskirties IP, UDP 5600 ir antžeminę stotį.

Telemetrija pasiekia, o dronas rodomas žemėlapyje, bet vaizdo sritis lieka juoda arba QGroundControl vaizdo langas rodo **WAITING FOR VIDEO**. Patikras atlikite eilės tvarka. Dažniausiai padeda 2 ar 3 patikra.

![QGroundControl Fly vaizdas, prijungtas prie ArduPilot aparato: įrankių juostoje Not Ready ir Stabilize, žemėlapyje penkių taškų misija, rodomas No GPS Lock for Vehicle, o apatiniame kairiajame kampe vaizdo langas rodo WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Simptomas QGroundControl programoje: telemetrija pasiekia (Not Ready ir Stabilize įrankių juostoje; No GPS Lock, nes šiame stende GPS nėra), bet vaizdo langas apatiniame kairiajame kampe rodo WAITING FOR VIDEO.*

| Ką matote | Tikėtina priežastis | Pradėkite nuo |
| --- | --- | --- |
| Vaizdas juodas antžeminėje stotyje ir UAVcast-Pro tiesioginėje peržiūroje | Kamera drone neveikia | [Patikra 1](https://docs.uavmatrix.com/lt/troubleshooting/no-video-in-gcs/#check-1) |
| Tiesioginė peržiūra veikia, antžeminė stotis lieka juoda | Įjungti vaizdą išjungtas tai antžeminei stočiai arba neteisingas IP | [Patikra 2](https://docs.uavmatrix.com/lt/troubleshooting/no-video-in-gcs/#check-2) |
| Veikė namuose per Wi-Fi, per 4G juoda | Paskirties vieta naudoja vietinį IP, o ne VPN IP | [Patikra 2](https://docs.uavmatrix.com/lt/troubleshooting/no-video-in-gcs/#check-2) |
| Viskas atrodo teisingai, bet Windows vis tiek juoda | Ugniasienė blokuoja įeinantį UDP prievadą 5600 | [Patikra 3](https://docs.uavmatrix.com/lt/troubleshooting/no-video-in-gcs/#check-3) |
| QGroundControl rodo vaizdą, Mission Planner – ne | Mission Planner neturi nustatyto GStreamer šaltinio | [Patikra 4](https://docs.uavmatrix.com/lt/troubleshooting/no-video-in-gcs/#check-4) |

## 1 patikra: patikrinkite, ar kamera transliuoja iš drono

Jei dronas nesiunčia vaizdo, joks antžeminės stoties nustatymas nepadės.

1. Atidarykite UAVcast-Pro žiniatinklio sąsają ir eikite į **Kamera → Kameros nustatymai**.
2. Patikrinkite, ar **Įjungti kamerą?** nustatyta į **Taip** ir lauke **Pasirinkti kamerą** pasirinkta kamera.
3. Patikrinkite, ar kamera veikia: valdymo skydelio eilutėje **Vaizdas** turėtų būti **Veikia**. Jei kamera sustabdyta, kameros puslapyje paspauskite **Pradėti** (kol kamera veikia, mygtukas rodo **Perkrauti**).
4. Įjunkite **Įjungti tiesioginę peržiūrą?** ir pažiūrėkite į **Tiesioginė peržiūra**. Jei matote vaizdą, kamera veikia ir galite pereiti prie 2 patikros.
5. Jei **Pasirinkti kamerą** rodo **Kamerų nėra**, eikite į [Kamera nerandama](https://docs.uavmatrix.com/lt/troubleshooting/camera-not-detected/).

![UAVcast-Pro kameros nustatymų puslapis su įjungta CAM 1 ir tiesioginės peržiūros skydeliu, kuriame rodoma Vaizdas nepasiekiamas](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Kamera → Kameros nustatymai su įjungta CAM 1. Tiesioginė peržiūra rodo Vaizdas nepasiekiamas, kol nepažymėtas Įjungti tiesioginę peržiūrą?.*

> **Peržiūra nėra antžeminės stoties srautas**
>
> Naršyklės peržiūra eina per įmontuotą medijos serverį (WebRTC per 8889 prievadą). Antžeminė stotis gauna atskirą H.264 srautą per UDP. Veikianti peržiūra įrodo, kad kamera veikia, bet neįrodo, kad UDP srautas pasiekia jūsų nešiojamąjį kompiuterį.

Jei kameros puslapio **Veiksmų žurnalai** rodo, kad kamera *does not support* tam tikros skiriamosios gebos, pasirinkite kitą vertę lauke **Skiriamoji geba**. UAVcast-Pro pereina prie didžiausio palaikomo dydžio ir žurnale įrašo, kurį panaudojo.

## 2 patikra: patikrinkite antžeminės stoties paskirties vietą

UAVcast-Pro vaizdą siunčia tik į paskirties vietas, kuriose vaizdas įjungtas. Telemetrijai ir vaizdui yra atskiri jungikliai, o **abu išjungti naujoje paskirties vietoje**.

1. Eikite į **Antžeminės stotys** ir raskite kortelę kompiuteriui, kuriame veikia jūsų antžeminė stotis.
2. Įsitikinkite, kad **Įjungti galinį tašką** ir **Įjungti vaizdą** įjungti.
3. Patikrinkite **Paskirties IP arba serveris**. Tai turi būti antžeminės stoties kompiuterio IPv4 adresas, matomas iš drono. Kompiuterio vardai nepriimami.
4. Patikrinkite, ar **Vaizdo prievadas** yra `5600` arba prievadas, kurį klauso jūsų antžeminė stotis.
5. Laukai išsaugomi, kai iš jų išeinate arba paspaudžiate Enter. Žalia varnelė patvirtina, kad išsaugota.

![Vaizdo prievadas 5600 ir įjungtas jungiklis Įjungti vaizdą](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--video-enabled.webp)

*Antžeminės stotys: paskirties vieta su įjungtu Įjungti vaizdą ir Vaizdo prievadas 5600.*

> **Skrendate per 4G? Naudokite VPN IP**
>
> Per mobilųjį ryšį dronas nepasiekia jūsų nešiojamojo kompiuterio vietinio adreso (pavyzdžiui, `192.168.1.20`). Naudokite adresą, kurį nešiojamasis kompiuteris turi VPN tinkle (Fleet Manager VPN, Tailscale ar ZeroTier). Windows sistemoje komanda `ipconfig` parodo Tailscale ar ZeroTier adapterį.

Naudojate Fleet Manager? Paskirties vietos sukuriamos automatiškai, kai pridedate srautų priskyrimą, o kiekvienas papildomas dronas toje pačioje antžeminėje stotyje gauna savo prievadus. Vaizdo prievadą tikrinkite pagal susiejime nurodytą reikšmę, o ne pagal 5600. Žr. [Srautų priskyrimai](https://docs.uavmatrix.com/lt/fleet-manager/network/stream-bindings/).

## 3 patikra: atleiskite UDP 5600 per ugniasienę

Vaizdas ateina kaip įeinantis UDP srautas. Windows sistemoje tai blokuojama pagal numatytuosius nustatymus, net jei telemetrija pasiekia, nes antžeminė stotis prašė išimties.

**Windows**

Atidarykite **PowerShell as Administrator** ir paleiskite:

```powershell
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600 -Action Allow
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
```

ZeroTier ir Tailscale adapteriai dažnai priskiriami *Public* tinklui. Taip sukurta taisyklė galioja visiems profiliams.

**Linux**

```bash
sudo ufw allow 5600/udp comment 'UAV Video'
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
```

**macOS**

macOS ugniasienė leidžia įeinantį UDP programoms, kurias patvirtinote. Jei paleidžiant QGroundControl pirmą kartą paspaudėte *Atmesti*, leiskite jai dar kartą skiltyje **System Settings → Network → Firewall → Options**.

## 4 patikra: nustatykite vaizdą savo antžeminėje stotyje

**QGroundControl**

1. Spustelėkite **Q** piktogramą, tada **Application Settings**.
2. Atidarykite vaizdo nustatymus (**Video**, arba **General → Video** senesnėse versijose).
3. Nustatykite **Source** į **UDP h.264 Video Stream** ir patikrinkite, ar UDP adresas naudoja `5600` prievadą (**UDP URL** `0.0.0.0:5600` naujesnėse versijose, **UDP Port** `5600` senesnėse).
4. Grįžkite į Fly vaizdą. Vaizdo plytelėje per kelias sekundes turėtų pasirodyti vaizdas.

**Mission Planner**

Mission Planner rodo vaizdą HUD. Jei jis lieka juodas, nustatykite šaltinį rankiniu būdu:

1. Dešiniuoju pelės klavišu spustelėkite HUD ir pasirinkite **Video → Set GStreamer Source**.
2. Įklijuokite šią GStreamer grandinę ir patvirtinkite:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

## 5 patikra: išbandykite srautą be antžeminės stoties

Tai pašalina antžeminės stoties programą iš lygties. Jei atsidaro langas su vaizdu, dronas, tinklas ir ugniasienė veikia, o problema yra antžeminės stoties nustatymuose.

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Windows: pasirinkite Complete diegimą**
>
> Diegdami GStreamer (MSVC 64 bitų vykdymo aplinka), pasirinkite **Complete**. Diegimo tipas Typical neįtraukia H.264 dekoderio, o komanda nepavyksta su `no element "avdec_h264"`.

Uždarykite testą prieš vėl atidarydami antžeminę stotį: vienu metu prievadą 5600 gali klausyti tik viena programa. Išsamūs gavėjo nustatymai: [Mission Planner](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/qgroundcontrol/), o GStreamer – [GStreamer sistemoje Windows](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/gstreamer-windows/), [GStreamer sistemoje Linux](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/gstreamer-linux/) ar [GStreamer sistemoje macOS](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/gstreamer-macos/).

> **Vaizdas jau yra, bet per 4G stringa?**
>
> Žr. [Vaizdas stringa, vėluoja ar išsitepa per 4G](https://docs.uavmatrix.com/lt/troubleshooting/choppy-or-delayed-video/).

## Vaizdo vis dar nėra

[Atsisiųskite žurnalus](https://docs.uavmatrix.com/lt/troubleshooting/collect-logs/) pasirinkę **Kameros serveris** žurnalų sąraše ir siųskite juos el. paštu **[support@uavmatrix.com](mailto:support@uavmatrix.com)** kartu su UAVcast-Pro versija, kameros modeliu ir antžeminės stoties programa, kurią naudojate.

Susiję: [Kameros nustatymai](https://docs.uavmatrix.com/lt/uavcast-pro/camera/) · [Antžeminės stotys](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/)

Source: https://docs.uavmatrix.com/lt/troubleshooting/no-video-in-gcs/
