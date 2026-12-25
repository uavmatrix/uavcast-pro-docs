# Palvelut, tiedostot ja asennusvalinnat

> UAVcast-Pron asentamat systemd-palvelut, tietokannan, lokien ja tallenteiden sijainnit, asennusohjelman valinnat eri versioille ja hyödylliset SSH-komennot.

Kun työskentelet laitteella SSH:n kautta: mistä palveluista UAVcast-Pro koostuu, missä sen tiedostot ovat ja miten asennat tietyn version.

## Palvelut

UAVcast-Pro toimii joukkona systemd-palveluita. Jokainen käynnistyy itse uudelleen, jos se kaatuu.

| Palvelu | Tehtävä |
| --- | --- |
| `uavcast-web` | Verkkokäyttöliittymä (Node.js). Kuuntelee portissa 80, ellet ole vaihtanut **Palvelimen portti** -asetusta. |
| `uavcast-factory` | Taustapalvelun API: lisenssi, modeemi, VPN, verkko, lokit, tallenteiden tallennustila ja Fleet Managerin yhteys. |
| `mavlink-manager` | Lentokontrollerin yhteys ja telemetriareititin maa-asemille. Käynnistyy odottamatta internetiä. |
| `uavcast-camera` | Kameran kuvaus, H.264-koodaus ja UDP-videovirta. Käynnistyy odottamatta internetiä. |
| `mediamtx` | Mediapalvelin selaimen esikatselulle, RTSP:lle ja tallenteille. |
| `uavcast-ntrip` | NTRIP-asiakas RTK-korjauksille. |
| `uavcast-dns` | Dynaamisen DNS:n päivittäjä. |
| `redis-server` | Sisäinen viestiväylä, josta muut palvelut ovat riippuvaisia. |
| `zerotier-one`, `tailscaled` | VPN-asiakkaat, jotka UAVcast-Pron asennusohjelma asentaa. |

Hyödyllisiä komentoja:

```bash
sudo systemctl status uavcast-web            # onko se käynnissä?
sudo systemctl restart uavcast-camera        # käynnistä yksi palvelu uudelleen
journalctl -u mavlink-manager -f             # seuraa palvelun lokia reaaliajassa
journalctl -u uavcast-web --since yesterday  # lue viimeaikainen historia
```

## Tiedostot ja kansiot

Kaikki on kansiossa `/opt/uavcast-pro`.

| Polku | Sisältö |
| --- | --- |
| `/opt/uavcast-pro/uavcast.db` | Asetustietokanta (SQLite). Varmuuskopioi se kohdasta **Sovellus → Tietokanta → Varmuuskopioi tietokanta**. |
| `/opt/uavcast-pro/logs/` | Palvelulokit, joita kierrätetään automaattisesti. Lataa ne kohdasta **Sovellus → Lokitus**. |
| `/opt/uavcast-pro/recordings/` | Kameran tallenteet ja telemetrialokit sisäisellä tallennustilalla (ellei **Tallennussijainti** osoita USB-levylle tai toiseen kansioon). |
| `/opt/uavcast-pro/missions/` | Tallennetut tehtävät. |
| `/opt/uavcast-pro/installer.log` | Viimeisimmän asennuksen loki. |
| `/etc/systemd/system/uavcast-web.service` | Verkkokäyttöliittymän palvelu, mukaan lukien `SERVER_PORT`. |

## Asennusohjelman valinnat

Asennusohjelma on yksi komento. Aja se uudelleen milloin tahansa asennuksen korjaamiseksi tai päivittämiseksi.

```bash
# Asenna tai päivitä uusimpaan versioon
curl -fsSL https://install.uavmatrix.com | sudo bash

# Listaa tämän laitteen arkkitehtuurille saatavilla olevat versiot
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Asenna tietty versio
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

| Valitsin | Merkitys |
| --- | --- |
| `-l` | Listaa tälle arkkitehtuurille (arm64 tai amd64) saatavilla olevat versiot. |
| `-b <version>` | Asenna tämä versio uusimman sijaan. |

Asennusohjelma tunnistaa arkkitehtuurin ja käyttöjärjestelmän, asentaa järjestelmäpaketit, ZeroTierin, Tailscalen ja kamerapaketit, määrittää Raspberry Pi:n UART:in, asettaa palvelut ja käynnistää verkkokäyttöliittymän. Sen loki on `/opt/uavcast-pro/installer.log`.

Voit päivittää myös verkkokäyttöliittymästä: **Sovellus → Päivitä sovellus**, valitse versio kohdasta **Valitse päivitettävä versio** ja valitse sitten **Päivitä nyt**.

## Liitäntäkohdat

UAVcast-Prolla ei ole julkista REST-rajapintaa. Liittämiseen voit käyttää:

- **MAVLinkiä UDP:n yli** jokaiseen maa-aseman kohteeseen (oletuksena portti 14550), mihin tahansa MAVLink-yhteensopivaan ohjelmaan.
- **Videota** RTP/UDP:n (portti 5600) tai RTSP:n kautta dronelta (portti 8554). Katso [VLC ja RTSP](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/vlc-and-rtsp/).
- **Injektoreita**, joilla syötät omat anturiarvosi MAVLink-virtaan HTTP:n, UDP:n tai sarjaportin kautta. Katso [Injektorit](https://docs.uavmatrix.com/fi/uavcast-pro/flight-controller/injectors/).

Source: https://docs.uavmatrix.com/fi/reference/services-and-files/
