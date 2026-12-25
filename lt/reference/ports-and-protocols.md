# Prievadai ir protokolai

> Visi prievadai, kuriuos naudoja UAVcast-Pro ir Fleet Manager: MAVLink UDP 14550, vaizdas UDP 5600, 2 kamera ir garsas, žiniatinklis, peržiūra, RTSP, NTRIP ir MQTT 8883.

Naudokite šį puslapį ugniasienėms nustatyti antžeminėje stotyje, drono tinkle ir įmonių tinkluose. Rodomi numatytieji nustatymai; ten, kur prievadą galima pakeisti, nurodytas nustatymas.

## Antžeminė stotis: įeinantis srautas

UAVcast-Pro **siunčia** telemetriją ir vaizdą kiekvienai antžeminei stočiai. Antžeminė stotis turi priimti tik įeinantį UDP; šiam tikslui ant drono nieko klausytis nereikia.

| Prievadas (numatytasis) | Protokolas | Kas tai | Nustatymas |
| --- | --- | --- | --- |
| **14550** | UDP | MAVLink telemetrija, abiem kryptimis, kai GCS atsako | **Antžeminės stotys → Telemetrijos prievadas** |
| **5600** | UDP | Vaizdas: H.264 RTP, payload type 96 | **Vaizdo prievadas** |
| **Vaizdo prievadas + 1** (5601) | UDP | 2 kameros vaizdas, kai įjungtas **Dvigubas srautas** | **Vaizdo prievadas (kamera 2)** (tuščias = Vaizdo prievadas + 1) |
| **Vaizdo prievadas + 2** (5602) | UDP | Garsas: Opus (payload type 97) arba AAC (98) RTP, kai įjungta **Siųsti garsą antžeminėms stotims** | Seka **Vaizdo prievadą** |

> **TCP 5760 uždarytas**
>
> Nuo v6.5.0 telemetrijos maršrutizatorius neklauso TCP 5760 prievado. Antžeminės stotys jungiasi per UDP prie paskirties vietų, kurias pridedate.

**Su Fleet Manager srautų priskyrimais** pirmasis antžeminei stočiai priskirtas dronas naudoja 5600/14550, o kiekvienas papildomas dronas gauna savo prievadų bloką: vaizdo prievadą, po kurio eina vietos 2 kamerai ir garsui, bei telemetrijos prievadą. Prievadus kiekviename priskyrime rasite skiltyje **Prievadai**.

## Dronas: paslaugos, prie kurių jungiatės

| Prievadas | Protokolas | Kas tai | Pastabos |
| --- | --- | --- | --- |
| **80** | TCP (HTTP) | Žiniatinklio sąsaja | Keičiama: **Programa → Nustatymai → Serverio prievadas** (80 ar didesnis). |
| **8889** | TCP (HTTP) | Tiesioginė peržiūra naršyklėje (WebRTC) | Naudoja **Kamera → Tiesioginė peržiūra** ir skrydžio žemėlapio vaizdo langai. |
| 8189 | UDP | WebRTC medija tiesioginei peržiūrai | Medijos serverio numatytasis. |
| **9996** | TCP (HTTP) | Įrašų atkūrimas | Naudoja įrašų biblioteka ir skrydžio peržiūros grotuvas. |
| **8554** | TCP (RTSP) | RTSP kameros srauto kopija (`/camera`, `/camera2`) | Pasiekiama, kol įjungta tiesioginė peržiūra ar įrašymas. |
| 8888 | TCP (HTTP) | HLS kameros srauto kopija | Žiniatinklio sąsaja jos nenaudoja. |
| HTTP injektorius | TCP (HTTP) | `http://<drone>/api/inject/<token>` | Teikiamas žiniatinklio sąsajos prievade. Žr. [Injektoriai](https://docs.uavmatrix.com/lt/uavcast-pro/flight-controller/injectors/). |
| UDP injektorius | UDP | Pasirenkate patys (14600 – saugus numatytasis) | Nustatoma kiekvienam injektoriui skiltyje **Skrydžio valdiklis → Injektoriai**. |

Per VPN šie prievadai turi būti pasiekiami per drono VPN adresą. Mobiliojo ryšio pusėje prievadų peradresavimo nereikia.

## Dronas: išeinantis srautas

Dronas šiuos ryšius pradeda pats. Tinklai, kuriuose leidžiamas tik žiniatinklio srautas, dalį jų blokuos.

| Paskirties vieta | Prievadas | Protokolas | Kas tai |
| --- | --- | --- | --- |
| Antžeminės stotys | 14550, 5600 (+1, +2) | UDP | Telemetrija, vaizdas, garsas |
| `uavmatrix.com` | 443 | HTTPS | Licencijos aktyvinimas ir periodinės patikros |
| `install.uavmatrix.com` | 443 | HTTPS | Diegimo programa ir naujinimai |
| `fleet-manager.uavmatrix.com` | 443 | HTTPS | Fleet Manager susiejimas |
| Fleet Manager posrednikas (broker) | **8883** | MQTT per TLS (kliento sertifikatai) | Fleet Manager būsena, telemetrija ir komandos |
| `vpn-connect.uavmatrix.com` | 443 | HTTPS | Fleet Manager VPN prisijungimo serveris |
| Jūsų NTRIP serveris | 2101 (arba kaip nustatyta) | TCP, pasirinktinai TLS | RTCM pataisos |
| ZeroTier / Tailscale | ZeroTier 9993, Tailscale 41641 (ir 443 atsarginis) | UDP | VPN tuneliai |
| Jūsų DNS teikėjas | 443 | HTTPS | Dinaminio DNS atnaujinimai |

## Dronas viduje (tik vietiniai)

Šiuos prievadus naudoja patys UAVcast-Pro servisai tarpusavyje, todėl ugniasienės taisyklių jiems nereikia:

| Prievadas | Kas tai |
| --- | --- |
| 6379 | Redis, vidinė žinučių magistralė |
| 12550, 12551 | Telemetrijos maršrutizatorius UAVcast-Pro programai ir NTRIP klientui |
| 8090 | Injektoriaus HTTP klausytojas (pasiekiamas per `/api/inject/…` 80 prievade) |
| 9997 | Medijos serverio API |
| 5000 | UAVcast-Pro fono paslaugos API, naudojamas žiniatinklio sąsajos |

## Ugniasienės taisyklės antžeminei stočiai

**Windows**

```powershell
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

**Linux (UFW)**

```bash
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
sudo ufw allow 5600:5602/udp comment 'UAV Video and audio'
```

Pridėkite daugiau prievadų, jei naudojate kitus telemetrijos ar vaizdo prievadus arba kelis dronus per Fleet Manager srautų priskyrimus.

Source: https://docs.uavmatrix.com/lt/reference/ports-and-protocols/
