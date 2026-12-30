# Android ja tabletit

> Vastaanota UAVcast-Pro-telemetria ja live-video Android-puhelimella tai -tabletilla QGroundControlilla Wi-Fi:n tai 4G:n kautta VPN:llä, sekä iPad-selainvaihtoehto.

QGroundControl Androidille vastaanottaa UAVcast-Pro-telemetrian UDP-portista 14550 ja videon UDP-portista 5600, aivan kuten tietokoneversio. 4G:n yli asenna tablettiin Tailscale- tai ZeroTier-sovellus, jotta drone tavoittaa sen.

## QGroundControlin asennus Androidille

1. Asenna **QGroundControl** [Google Playsta](https://play.google.com/store/apps/details?id=org.mavlink.qgroundcontrol).

2. Yhdistä tabletti verkkoon, johon drone lähettää:

   - **Sama Wi-Fi**: tabletin IP löytyy kohdasta **Asetukset → Wi-Fi → (verkkosi) → Lisäasetukset** tai vastaavasta.
   - **4G:n yli**: asenna jompikumpi sovelluksista [ZeroTier One](https://play.google.com/store/apps/details?id=com.zerotier.one) tai [Tailscale](https://play.google.com/store/apps/details?id=com.tailscale.ipn), liity samaan verkkoon kuin drone (katso [VPN](https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/vpn/)) ja merkitse tabletin VPN-osoite muistiin.

3. Lisää dronessa sivulla [Maa-asemat](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/) kohde, jossa on tabletin IP-osoite, ja kytke päälle **Ota telemetria käyttöön** ja **Ota video käyttöön**.

4. Avaa QGroundControl. Kulkuneuvo ilmestyy näkyviin, kun telemetria saapuu.

5. Videota varten: valitse **Q**-kuvake → **Application Settings** → **Video** (vanhemmissa versioissa **General**-sivun **Video**-osio), aseta **Source** arvoon **UDP h.264 Video Stream** ja tarkista, että UDP-osoite käyttää porttia `5600`.

Kun kaikki toimii, **Fly**-näkymä näyttää dronen kartalla, lentotilan ja akun työkalurivillä sekä kameran kuvan pienessä videoikkunassa kulmassa. Napauta ikkunaa vaihtaaksesi video ja kartta keskenään.

> **Pidä VPN-sovellus yhteydessä**
>
> Android saattaa pysäyttää VPN-sovellukset taustalla akun säästämiseksi. Jätä ZeroTier tai Tailscale akun optimoinnin ulkopuolelle ja pidä VPN päällä lennon ajan.

Videoasetukset, matalan viiveen tila ja yleisimmät ongelmat on kerrottu sivulla [QGroundControl](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/qgroundcontrol/).

## iPad, iPhone ja muut laitteet: käytä selainta

UAVcast-Pron verkkokäyttöliittymä toimii missä tahansa nykyaikaisessa selaimessa. Avaa iPadilla tai puhelimella `http://<drone-ip>` (4G:n yli VPN-osoite) ja käytä [Lentokarttaa](https://docs.uavmatrix.com/fi/uavcast-pro/flight-map/): live-karttaa, ohjaamon HUD:ta, kameran videota, armausta ja disarmausta sekä RTL:ää. Video on siellä live-esikatselu (WebRTC), joten selaimen täytyy tavoittaa dronen portti 8889.

## Yleisiä ongelmia

| Oire | Korjaus |
| --- | --- |
| Kulkuneuvo ei näy koskaan 4G:n yli | VPN-sovellus tabletissa on pois päältä tai kohde käyttää Wi-Fi-IP-osoitetta. Käytä tabletin VPN-osoitetta. |
| Toimii, kunnes näyttö sammuu | Android keskeytti VPN-sovelluksen. Poista sovelluksen akun optimointi käytöstä. |
| Telemetria toimii, videota ei ole | Tarkista **Ota video käyttöön**, kamera ja QGroundControlin videolähteen asetukset. |

Source: https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/android/
