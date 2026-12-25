# Tinklai

> Peržiūrėkite visas drono tinklo sąsajas ir pasirinkite, ar srautą perduoda Wi-Fi, ar 4G/LTE modemas, kad ryšys išliktų mobiliajame tinkle, kai skraidinate už Wi-Fi zonos.

Puslapis **Tinklai** rodo visas drono tinklo sąsajas (Ethernet, Wi-Fi, modemą, VPN) ir tą, kuri yra numatytasis maršrutas. Čia taip pat pasirenkate, kam teikti pirmenybę, kai prijungti abu: Wi-Fi ar mobilusis modemas. Šoninėje juostoje atidarykite puslapį **Tinklai**.

![Puslapis Tinklai su suvestinės kortelėmis, tinklo prioritetu Automatinis (sistemos numatytasis) ir sąsajų lentele, kurioje yra eth0 ir wlan0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Tinklai su aktyviu Automatinis (sistemos numatytasis) ir Wi-Fi kaip numatytuoju maršrutu.*

## Tinklo prioriteto pasirinkimas

Kai ir Wi-Fi, ir modemas yra prijungti, Linux duomenis siunčia per tą, kurio maršruto metrika mažiausia. **Tinklo prioritetas** nustato šias metrikas už jus:

| Parinktis | Kada naudoti | Poveikis |
| --- | --- | --- |
| **WiFi prioritetas (vidaus režimas)** | Ant dirbtuvių stalo ar namuose, kad būtų taupomi mobiliojo ryšio duomenys. | Wi-Fi metrika 100, modemo metrika 600. |
| **Modemo prioritetas (lauko režimas)** | Prieš kiekvieną skrydį mobiliuoju ryšiu. | Modemo metrika 100, Wi-Fi metrika 600. |
| **Automatinis (sistemos numatytasis)** | Nenorite, kad UAVcast-Pro ką nors keistų. | NetworkManager savo metrikos. |

> **Prieš pakylant perjunkite į Modemo prioritetą**
>
> Jei dronas pakyla su Wi-Fi prioritetu, ryšys išlieka Wi-Fi, kol Wi-Fi prarandamas, o tada turi persijungti į modemą ore. Dėl to telemetrijoje ir vaizde atsiranda pertrauka. Prieš skrydį, žemėje, pasirinkite **Modemo prioritetas (lauko režimas)**.

Pakeitimas taikomas aktyviems ryšiams jų neperkraunant (*Taikomi pakeitimai...*).

> **Kurie ryšiai keičiami**
>
> Wi-Fi metrika nustatoma NetworkManager ryšiui pavadinimu `preconfigured`. Tai vardas, kurį Raspberry Pi Imager suteikia Wi-Fi, įvestam rašant atvaizdą. Wi-Fi, nustatytas kitu būdu, išlaiko savo metriką, o Ethernet niekada nekeičiamas.

## Sąsajų informacija

Suvestinės kortelėse rodomos **Aktyvios sąsajos**, **Numatytasis šliuzas** (ir sąsaja, per kurią jis eina) ir **Visos sąsajos**. **Tinklo sąsajos** sąraše kiekviena sąsaja rodoma su **Pavadinimas**, **IP adresas**, **Šliuzas**, **Būsena** (**Aktyvi**, **Neaktyvi**, **VPN**), **Greitis**, **Tipas** ir nurodoma, kuri yra **Numatytoji**.

Dažniausi sąsajų pavadinimai:

| Pavadinimas | Kas tai |
| --- | --- |
| `eth0`, `end0` | Laidinis Ethernet |
| `wlan0` | Wi-Fi |
| `ppp0`, `wwan0` | Tradicinis (PPP) modemas |
| `usb0`, `eth1` | HiLink modemas |
| `zt…` | ZeroTier |
| `tailscale0` | Tailscale |

Source: https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/networks/
