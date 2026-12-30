# Tarnybos, failai ir diegimo programos parinktys

> systemd tarnybos, kurias įdiegia UAVcast-Pro, kur laikoma duomenų bazė, žurnalai ir įrašai, diegimo programos parinktys konkrečioms versijoms ir naudingos SSH komandos.

Kai dirbate su įrenginiu per SSH: kokios tarnybos sudaro UAVcast-Pro, kur yra jo failai ir kaip įdiegti konkrečią versiją.

## Tarnybos

UAVcast-Pro veikia kaip systemd tarnybų rinkinys. Kiekviena jų, nutrūkus veikimui, paleidžiama iš naujo pati.

| Tarnyba | Ką daro |
| --- | --- |
| `uavcast-web` | Žiniatinklio sąsaja (Node.js). Klauso 80 prievado, nebent pakeitėte **Serverio prievadas**. |
| `uavcast-factory` | Fono API: licencija, modemas, VPN, tinklas, žurnalai, įrašų saugykla ir ryšys su Fleet Manager. |
| `mavlink-manager` | Skrydžio valdiklio ryšys ir telemetrijos maršrutizatorius antžeminėms stotims. Paleidžiamas nelaukiant interneto. |
| `uavcast-camera` | Kameros užfiksavimas, H.264 kodavimas ir UDP vaizdo srautas. Paleidžiamas nelaukiant interneto. |
| `mediamtx` | Medijos serveris naršyklės peržiūrai, RTSP ir įrašams. |
| `uavcast-ntrip` | NTRIP klientas RTK pataisoms. |
| `uavcast-dns` | Dinaminio DNS atnaujintojas. |
| `redis-server` | Vidinė žinučių magistralė, nuo kurios priklauso kitos tarnybos. |
| `zerotier-one`, `tailscaled` | VPN klientai, kuriuos įdiegia UAVcast-Pro diegimo programa. |

Naudingos komandos:

```bash
sudo systemctl status uavcast-web            # ar veikia?
sudo systemctl restart uavcast-camera        # paleisti vieną tarnybą iš naujo
journalctl -u mavlink-manager -f             # sekti tarnybos žurnalą gyvai
journalctl -u uavcast-web --since yesterday  # skaityti naujausią istoriją
```

## Failai ir aplankai

Viskas yra aplanke `/opt/uavcast-pro`.

| Kelias | Turinys |
| --- | --- |
| `/opt/uavcast-pro/uavcast.db` | Nustatymų duomenų bazė (SQLite). Kopiją kurkite: **Programa → Duomenų bazė → Kurti duomenų bazės atsarginę kopiją**. |
| `/opt/uavcast-pro/logs/` | Tarnybų žurnalai, keičiami automatiškai. Atsisiųskite juos: **Programa → Žurnalavimas**. |
| `/opt/uavcast-pro/recordings/` | Kameros įrašai ir telemetrijos žurnalai vidinėje atmintyje (nebent **Saugojimo vieta** nukreipta į USB diską ar kitą aplanką). |
| `/opt/uavcast-pro/missions/` | Išsaugotos misijos. |
| `/opt/uavcast-pro/installer.log` | Paskutinio diegimo žurnalas. |
| `/etc/systemd/system/uavcast-web.service` | Žiniatinklio sąsajos tarnyba, įskaitant `SERVER_PORT`. |

## Diegimo programos parinktys

Diegimo programa – viena komanda. Ją galima bet kada paleisti iš naujo, kad sutaisytumėte ar atnaujintumėte diegimą.

```bash
# Įdiegti arba atnaujinti iki naujausios versijos
curl -fsSL https://install.uavmatrix.com | sudo bash

# Išvardyti šios įrenginio architektūros versijas
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Įdiegti konkrečią versiją
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

| Parinktis | Reikšmė |
| --- | --- |
| `-l` | Išvardyti šiai architektūrai (arm64 ar amd64) prieinamas versijas. |
| `-b <version>` | Įdiegti nurodytą versiją vietoj naujausios. |

Diegimo programa nustato architektūrą ir OS, įdiegia sistemos paketus, ZeroTier, Tailscale ir kameros paketus, sukonfigūruoja Raspberry Pi UART, nustato tarnybas ir paleidžia žiniatinklio sąsają. Jos žurnalas – `/opt/uavcast-pro/installer.log`.

Atnaujinti galite ir žiniatinklio sąsajoje: **Programa → Atnaujinti programą**, lauke **Pasirinkite versiją atnaujinimui** pasirinkite versiją, tada – **Atnaujinti dabar**.

## Integravimo taškai

UAVcast-Pro viešos REST API neturi. Integruodami naudokite:

- **MAVLink per UDP** kiekvienai antžeminės stoties paskirties vietai (pagal numatytuosius nustatymus 14550 prievadas), bet kuriai MAVLink palaikančiai programai.
- **Vaizdas** per RTP/UDP (5600 prievadas) arba RTSP iš drono (8554 prievadas). Žr. [VLC ir RTSP](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/vlc-and-rtsp/).
- **Injektoriai**, kuriais jūsų jutiklių reikšmes galima įrašyti į MAVLink srautą per HTTP, UDP ar nuoseklųjį prievadą. Žr. [Injektoriai](https://docs.uavmatrix.com/lt/uavcast-pro/flight-controller/injectors/).

Source: https://docs.uavmatrix.com/lt/reference/services-and-files/
