# Portit ja protokollat

> Kaikki portit, joita UAVcast-Pro ja Fleet Manager käyttävät: MAVLink UDP 14550, video UDP 5600, kamera 2 ja ääni, verkko, esikatselu, RTSP, NTRIP ja MQTT 8883.

Käytä tätä sivua palomuurien määrittämiseen maa-asemalla, dronen verkossa ja yritysverkoissa. Oletusarvot on näytetty. Kun portin voi vaihtaa, asetuksen nimi on mainittu.

## Maa-asema: saapuva liikenne

UAVcast-Pro **lähettää** telemetrian ja videon jokaiselle maa-asemalle. Maa-aseman tarvitsee vain hyväksyä saapuva UDP. Dronen puolella ei tarvitse kuunnella mitään tätä varten.

| Portti (oletus) | Protokolla | Käyttö | Asetus |
| --- | --- | --- | --- |
| **14550** | UDP | MAVLink-telemetria, molempiin suuntiin, kun GCS vastaa | **Maa-asemat → Telemetriaportti** |
| **5600** | UDP | Video: H.264 RTP:ssä, payload-tyyppi 96 | **Videoportti** |
| **Videoportti + 1** (5601) | UDP | Kameran 2 video, kun **Kaksoisvirta** on päällä | **Videoportti (kamera 2)** (tyhjä = Videoportti + 1) |
| **Videoportti + 2** (5602) | UDP | Ääni: Opus (payload-tyyppi 97) tai AAC (98) RTP:ssä, kun **Lähetä ääni maa-asemille** on päällä | Seuraa asetusta **Videoportti** |

> **TCP 5760 on suljettu**
>
> Versiosta 6.5.0 alkaen telemetriareititin ei kuuntele TCP-porttia 5760. Maa-asemat yhdistävät UDP:llä lisäämiisi kohteisiin.

**Kun käytät Fleet Managerin striimikytkentöjä**, ensimmäinen maa-asemaan kytketty drone käyttää portteja 5600/14550, ja jokainen lisädrone saa oman porttilohkonsa: videoportin, jonka perässä on tilaa kameralle 2 ja äänelle, sekä telemetriaportin. Lue portit jokaisesta kytkennästä.

## Drone: palvelut, joihin yhdistät

| Portti | Protokolla | Käyttö | Huomioitavaa |
| --- | --- | --- | --- |
| **80** | TCP (HTTP) | Verkkokäyttöliittymä | Vaihda kohdassa **Sovellus → Asetukset → Palvelimen portti** (80 tai suurempi). |
| **8889** | TCP (HTTP) | Live-esikatselu selaimessa (WebRTC) | Käytetään kohdissa **Kamera → Live-esikatselu** ja Lentokartan videoikkunoissa. |
| 8189 | UDP | WebRTC-media live-esikatselulle | Median palvelimen oletus. |
| **9996** | TCP (HTTP) | Tallenteiden toisto | Käytetään tallennekirjastossa ja lennon tarkastelun toistimessa. |
| **8554** | TCP (RTSP) | RTSP-kopio kameran virrasta (`/camera`, `/camera2`) | Käytettävissä, kun live-esikatselu tai tallennus on päällä. |
| 8888 | TCP (HTTP) | HLS-kopio kameran virrasta | Verkkokäyttöliittymä ei käytä. |
| HTTP-injektori | TCP (HTTP) | `http://<drone>/api/inject/<token>` | Palvellaan verkkokäyttöliittymän portissa. Katso [Injektorit](https://docs.uavmatrix.com/fi/uavcast-pro/flight-controller/injectors/). |
| UDP-injektori | UDP | Oma valinta (14600 on turvallinen oletus) | Aseta kullekin injektorille kohdassa **Lentokontrolleri → Injektorit**. |

VPN:n yli näiden porttien pitää olla tavoitettavissa dronen VPN-osoitteesta. Matkapuhelinverkon puolella porttiohjausta ei tarvita.

## Drone: lähtevä liikenne

Dronen avaa nämä yhteydet itse. Verkot, jotka sallivat vain web-liikenteen, estävät osan niistä.

| Kohde | Portti | Protokolla | Käyttö |
| --- | --- | --- | --- |
| Maa-asemat | 14550, 5600 (+1, +2) | UDP | Telemetria, video, ääni |
| `uavmatrix.com` | 443 | HTTPS | Lisenssin aktivointi ja säännölliset tarkistukset |
| `install.uavmatrix.com` | 443 | HTTPS | Asennusohjelma ja päivitykset |
| `fleet-manager.uavmatrix.com` | 443 | HTTPS | Fleet Managerin paritus |
| Fleet Managerin välittäjä | **8883** | MQTT TLS:n yli (asiakassertifikaatit) | Fleet Managerin tila, telemetria ja komennot |
| `vpn-connect.uavmatrix.com` | 443 | HTTPS | Fleet Managerin VPN-kirjautumispalvelin |
| Oma NTRIP-palvelin | 2101 (tai asetettu portti) | TCP, valinnainen TLS | RTCM-korjaukset |
| ZeroTier / Tailscale | ZeroTier 9993, Tailscale 41641 (ja varaportti 443) | UDP | VPN-tunnelit |
| Oma DNS-palveluntarjoaja | 443 | HTTPS | Dynaamisen DNS:n päivitykset |

## Dronen sisällä (vain paikallinen)

Näitä portteja käytetään UAVcast-Pron omien palvelujen välillä, eikä niihin tarvita palomuurisääntöjä:

| Portti | Käyttö |
| --- | --- |
| 6379 | Redis, sisäinen viestiväylä |
| 12550, 12551 | Telemetriareititin UAVcast-Pro-sovellukseen ja NTRIP-asiakkaaseen |
| 8090 | Injektorin HTTP-kuuntelija (tavoitetaan `/api/inject/…`-polun kautta portissa 80) |
| 9997 | Median palvelimen API |
| 5000 | UAVcast-Pron taustapalvelun API, jota verkkokäyttöliittymä käyttää |

## Palomuurisäännöt maa-asemalle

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

Lisää portteja, jos käytät muita telemetria- tai videoportteja tai useita dronia Fleet Managerin striimikytkentöjen kautta.

Source: https://docs.uavmatrix.com/fi/reference/ports-and-protocols/
