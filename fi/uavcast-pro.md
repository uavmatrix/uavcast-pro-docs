# UAVcast-Pro

> Viite UAVcast-Pron verkkokäyttöliittymälle: yleisnäkymä, lentokontrolleri, lentokartta, maa-asemat, kamera, modeemi, VPN, Fleet Managerin paritus, käyttäjät ja asetukset.

Tämä osio kertoo jokaisesta UAVcast-Pron verkkokäyttöliittymän sivusta sovelluksen sivupalkin järjestyksessä. Jokaisella sivulla kerrotaan, mihin näkymä on tarkoitettu, miten se otetaan käyttöön ja luetellaan jokainen asetus oletusarvoineen. Oletko uusi UAVcast-Pron kanssa? Aloita [pika-aloitusohjeesta](https://docs.uavmatrix.com/fi/get-started/quick-start/).

## Käyttö

[YleisnäkymäLentokontrollerin, GPS:n, yhteyksien, videon ja virransyötön kunto yhdellä silmäyksellä.](https://docs.uavmatrix.com/fi/uavcast-pro/dashboard/)[DatavirratOmat live-kojelaudat mille tahansa MAVLink- tai anturiarvolle.](https://docs.uavmatrix.com/fi/uavcast-pro/data-streams/)[LentokontrolleriUSB- tai UART-yhteys automaattisella portin ja siirtonopeuden tunnistuksella, NTRIP/RTK ja injektorit.](https://docs.uavmatrix.com/fi/uavcast-pro/flight-controller/)[LentokarttaLive-kartta, ohjaamon HUD, armaus ja disarmaus, tilat, tehtävät, radio, Inspector ja lokianalyysi.](https://docs.uavmatrix.com/fi/uavcast-pro/flight-map/)[Maa-asemat ja videoKohteet sekä vaiheittaiset ohjeet Mission Plannerille, QGroundControlille, GStreamerille, Androidille ja VLC:lle.](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/)

## Yhteydet

[ModeemiHiLink- ja perinteiset 4G/LTE-modeemit automaattisella APN:llä.](https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/cellular-modem/)[VPN (virtuaalinen yksityisverkko)Oma Tailscale- tai ZeroTier-verkko, jotta telemetria ja video toimivat 4G:n yli.](https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/vpn/)[Dynaaminen DNSPidä isäntänimi osoittamassa dronen julkiseen IP-osoitteeseen.](https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/dynamic-dns/)[VerkotLiitännät sekä Wi-Fi- ja modeemin prioriteetti.](https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/networks/)

## Media

[Kameran asetuksetCSI- ja USB-kamerat, resoluutio, bittinopeus, matalan viiveen H.264 UDP:n yli.](https://docs.uavmatrix.com/fi/uavcast-pro/camera/)[Kaksi kameraaRC-kanavan vaihto tai kaksoisvirta.](https://docs.uavmatrix.com/fi/uavcast-pro/camera/multi-camera/)[ÄäniMikrofonin ääni esikatselussa ja maa-asemille.](https://docs.uavmatrix.com/fi/uavcast-pro/camera/audio/)[TallenteetDronella tehtävä video- ja telemetriatallennus lennon katselulla.](https://docs.uavmatrix.com/fi/uavcast-pro/camera/recordings/)

## Hallinta

[LaivastonhallintaParitä drone UAVmatrix Fleet Manageriin.](https://docs.uavmatrix.com/fi/uavcast-pro/fleet-pairing/)[KäyttäjätYlläpitäjän kirjautuminen ja vain luku -käyttäjät.](https://docs.uavmatrix.com/fi/uavcast-pro/users/)[SovellusPortti, kieli, lokit tukea varten sekä tietokannan varmuuskopiointi ja palautus.](https://docs.uavmatrix.com/fi/uavcast-pro/application-settings/)

## Porttien yleiskatsaus

| Portti | Suunta | Käyttö |
| --- | --- | --- |
| TCP 80 | Selain → drone | Verkkokäyttöliittymä (muutettavissa) ja HTTP-injektorit |
| UDP 14550 | Drone → maa-asema | MAVLink-telemetria (kohdekohtainen, muutettavissa) |
| UDP 5600 | Drone → maa-asema | Video, kamera 1 (kohdekohtainen, muutettavissa) |
| UDP 5601 | Drone → maa-asema | Video, kamera 2 kaksoisvirralla (oletuksena Videoportti + 1) |
| UDP 5602 | Drone → maa-asema | Ääni (Videoportti + 2) |
| TCP 8889, UDP 8189 | Selain → drone | Live-esikatselu (WebRTC-signalointi ja media) |
| TCP 8883 | Drone → Fleet Manager | Fleet Manager -yhteys (MQTT TLS:n yli) |
| TCP 2101 | Drone → NTRIP-palvelin | RTK-korjaukset (palvelimen portti) |
| UDP 14600 | Anturi → drone | UDP-injektori (oletus, muutettavissa) |

Source: https://docs.uavmatrix.com/fi/uavcast-pro/
