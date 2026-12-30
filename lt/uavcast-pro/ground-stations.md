# Antžeminės stotys

> Pridėkite antžeminės stoties paskirties vietas UAVcast-Pro, kad MAVLink telemetrija (UDP 14550) ir H.264 vaizdas (UDP 5600) būtų siunčiami į Mission Planner, QGroundControl ar kelis kompiuterius.

Paskirties vieta nurodo UAVcast-Pro, kur siųsti telemetriją ir vaizdą. Kiekviena jų – tai IP adresas, telemetrijos prievadas ir vaizdo prievadas. UAVcast-Pro siunčia į visas įjungtas paskirties vietas tuo pačiu metu per UDP, todėl Mission Planner viename nešiojamajame kompiuteryje ir QGroundControl planšetėje abu gali gauti duomenis iš drono. Šoninėje juostoje atidarykite puslapį **Antžeminės stotys**.

![Antžeminės stotys puslapis su dviem paskirties vietų kortelėmis ir mygtuku Pridėti paskirties vietą](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Dvi paskirties vietų kortelės: tuščia ir išjungta, bei įjungta paskirties vieta su įjungta telemetrija ir vaizdu.*

## Paskirties vietos pridėjimas

1. Pasirinkite **Pridėti paskirties vietą**. Atsiranda nauja kortelė. (Naujai įdiegta programa jau turi vieną tuščią kortelę.)
2. Įveskite **Pavadinimas**, pavyzdžiui, `Pilot laptop`.
3. Įveskite antžeminės stoties kompiuterio IPv4 adresą į **Paskirties IP arba serveris** ir paspauskite Enter. Žalias varnelės ženklas reiškia, kad įrašyta.
4. Patikrinkite **Telemetrijos prievadas** (numatytasis `14550`) ir **Vaizdo prievadas** (numatytasis `5600`). Naudokite prievadus, kuriuos klauso jūsų antžeminė stotis.
5. Įjunkite **Įjungti telemetriją** ir, jei norite vaizdo, **Įjungti vaizdą**.

Kiekvienas laukas išsaugomas, kai paspaudžiate Enter arba išeinate iš jo. Išsaugojimo mygtuko nėra. Telemetrijos siuntimas pritaiko pakeitimą per kelias sekundes.

> **Naudokite IPv4 adresą, o ne pagrindinio kompiuterio vardą**
>
> Nepaisant užrašo **Paskirties IP arba serveris**, UAVcast-Pro priima tik IPv4 adresą, pavyzdžiui, `192.168.1.20`, arba VPN adresą, pavyzdžiui, `10.147.17.5`. Pagrindinių kompiuterių vardai atmetami su pranešimu *Įveskite tinkamą IPv4 adresą, pavyzdžiui, 192.168.1.10.*

## Kurį IP adresą naudoti

| Kur yra antžeminė stotis | Ką naudoti |
| --- | --- |
| Tame pačiame Wi-Fi ar Ethernet tinkle kaip dronas | Antžeminės stoties LAN adresas, pavyzdžiui, `192.168.1.20`. |
| Bet kur, per 4G/LTE | Antžeminės stoties **VPN** adresas (jūsų ZeroTier ar Tailscale tinklas). Žr. [VPN](https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/vpn/). |
| Keli kompiuteriai | Po vieną paskirties vietą kiekvienam kompiuteriui. |

## Paskirties vietos nustatymai

| Nustatymas | Numatytoji reikšmė | Reikšmės | Pastabos |
| --- | --- | --- | --- |
| **Įjungti galinį tašką** | Įjungta | Įjungta, išjungta | Pagrindinis jungiklis. Išjungus, telemetrija, vaizdas ir garsas į šią paskirties vietą nebesiunčiami, bet jos nustatymai išlieka. |
| **Pavadinimas** | tuščia | iki 49 simbolių | Rodomas kortelėje ir suvestinėje. |
| **Paskirties IP arba serveris** | tuščia | IPv4 adresas | Reikalingas, kol negalite įjungti telemetrijos ar vaizdo. |
| **Telemetrijos prievadas** | `14550` | 1–65535 | UDP prievadas, kurį antžeminė stotis klauso MAVLink pranešimų. |
| **Vaizdo prievadas** | `5600` | 1–65535 | UDP prievadas H.264 RTP vaizdui (kamera 1). |
| **Vaizdo prievadas (kamera 2)** | tuščia = Vaizdo prievadas + 1 | 1–65535 | Rodomas tik tada, kai įjungtas [dvigubas srautas](https://docs.uavmatrix.com/lt/uavcast-pro/camera/multi-camera/). |
| **Įjungti vaizdą** | Išjungta | Įjungta, išjungta | Siunčia kameros srautą į šią paskirties vietą. |
| **Įjungti telemetriją** | Išjungta | Įjungta, išjungta | Siunčia MAVLink į šią paskirties vietą ir priima iš jos komandas. |
| **Tik skaitymui** | Išjungta | Įjungta, išjungta | Reikia **Įjungti telemetriją**. Antžeminė stotis gauna telemetriją, bet negali nieko pakeisti aparate: komandos, armavimas, režimų keitimas, parametrų keitimas, misijos keitimas, RC perrašymas ir rankinis valdymas iš jos yra blokuojami. Tai galioja nuo UAVcast-Pro 6.5.3; ankstesnėse versijose Tik skaitymui neblokuoja parametrų keitimo. |

Garsas, kai kameros puslapyje įjungiate **Siųsti garsą antžeminėms stotims**, siunčiamas į kiekvieną paskirties vietą, kuri gauna vaizdą, per **Vaizdo prievadas + 2** (pavyzdžiui, `5602`). Žr. [Garsas](https://docs.uavmatrix.com/lt/uavcast-pro/camera/audio/).

Taigi kiekviena paskirties vieta užima tris vaizdo pusės prievadus: **Vaizdo prievadas**, + 1 (kamera 2) ir + 2 (garsas). Jei dvi paskirties vietos nukreiptos į tą patį kompiuterį, jų vaizdo prievadus išdėstykite per 3, pavyzdžiui, `5600` ir `5603`. Žr. [Dvi stotys viename kompiuteryje](https://docs.uavmatrix.com/lt/guides/multiple-ground-stations/#3-two-stations-on-one-computer).

## Priimančiosios pusės nustatymas

Pasirinkite programą, kurią naudojate antžeminėje stotyje. Kiekviename puslapyje rasite tikslius nustatymus, ugniasienės žingsnį ir dažniausių klaidų taisymus.

| Antžeminė stotis | Telemetrija | Vaizdas | Puslapis |
| --- | --- | --- | --- |
| Mission Planner (Windows) | UDP 14550 | GStreamer šaltinis, 5600 | [Mission Planner](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/mission-planner/) |
| QGroundControl (Windows, macOS, Linux) | UDP 14550, prisijungia pats | UDP h.264 su 5600 | [QGroundControl](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/qgroundcontrol/) |
| Android planšetė ar telefonas | QGroundControl, UDP 14550 | UDP h.264 su 5600 | [Android](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/android/) |
| GStreamer sistemoje Windows | – | `gst-launch-1.0` su 5600 | [GStreamer sistemoje Windows](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/gstreamer-windows/) |
| GStreamer sistemoje Linux | – | `gst-launch-1.0` su 5600 | [GStreamer sistemoje Linux](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/gstreamer-linux/) |
| GStreamer sistemoje macOS | – | `gst-launch-1.0` su 5600 | [GStreamer sistemoje macOS](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC arba RTSP iš drono | – | SDP failas arba RTSP su 8554 | [VLC ir RTSP](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/vlc-and-rtsp/) |

### Ką siunčia dronas

| Srautas | Formatas | Prievadas antžeminėje stotyje |
| --- | --- | --- |
| Telemetrija | MAVLink per UDP | **Telemetrijos prievadas** (numatytasis `14550`) |
| Kameros 1 vaizdas | H.264 RTP, naudingosios apkrovos tipas 96, per UDP | **Vaizdo prievadas** (numatytasis `5600`) |
| Kameros 2 vaizdas (dvigubas srautas) | H.264 RTP, naudingosios apkrovos tipas 96, per UDP | **Vaizdo prievadas (kamera 2)** (numatytasis Vaizdo prievadas + 1, `5601`) |
| Garsas (neprivaloma) | Opus RTP, naudingosios apkrovos tipas 97, 48 kHz, per UDP. Su [AAC](https://docs.uavmatrix.com/lt/uavcast-pro/camera/audio/#aac): naudingosios apkrovos tipas 98 | Vaizdo prievadas + 2 (`5602`) |

Dronas kiekvieną srautą siunčia į paskirties vietą. Prisijungti prie drono nereikia, tačiau antžeminės stoties ugniasienė turi leisti įeiti UDP paketams.

## Kelios antžeminės stotys

Pridėkite po vieną paskirties vietą kiekvienam kompiuteriui. Jei dvi antžeminės stotys veikia **tame pačiame** kompiuteryje (pavyzdžiui, QGroundControl ir žurnalų įrankis), skirkite joms skirtingus telemetrijos prievadus, pavyzdžiui, `14550` ir `14551`, ir kiekvienai programai nustatykite jos prievadą.

Stebėtojams, naudingojo krovinio operatoriams ar antram ekranui naudokite **Tik skaitymui**: jie mato viską, bet negali valdyti aparato.

## Patvirtinkite tiesioginį ryšį iš Fleet Manager

Kai dronas susietas su Fleet Manager, MavCraft antžeminė stotis gali pasiekti droną per tiesioginį drono ryšį. Laukianti užklausa rodoma šiame puslapyje skiltyje **Direct link**: pasirinkite **Allow** ir patvirtinkite 6 skaitmenų kodą. Žr. [Antžeminės stoties prijungimas](https://docs.uavmatrix.com/lt/fleet-manager/connect-gcs/).

## Patikrinkite, ar duomenys tekės

- [Suvestinės](https://docs.uavmatrix.com/lt/uavcast-pro/dashboard/) eilutėje **Antžeminė stotis** rodoma *Siunčiama · 16 paketų/s* arba *Siunčiama į 2 · … paketų/s*.
- **Skrydžio valdiklis → Ryšys → Ryšio patikrinimas** rodo kiekvieną paskirties vietą su jos paketų dažniu.
- *1 nustatytas · laukiama skrydžio valdiklio* reiškia, kad paskirties vieta nustatyta teisingai, bet telemetrija iš skrydžio valdiklio dar neateina.

Naudotojai tik skaitymui mato šį puslapį, bet jo keisti negali.

## Trikčių šalinimas

- [Antžeminėje stotyje nėra telemetrijos](https://docs.uavmatrix.com/lt/troubleshooting/no-telemetry-in-gcs/)
- [QGroundControl ar Mission Planner nerodo vaizdo](https://docs.uavmatrix.com/lt/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/
