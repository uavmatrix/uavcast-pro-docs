# VPN

> Yhdistä drone ja maa-asema samaan yksityiseen verkkoon omalla Tailscale- tai ZeroTier-verkolla, jotta telemetria ja video toimivat 4G/LTE-yhteydellä.

4G/LTE-yhteydellä drone saa matkapuhelinoperaattorin osoitteen, jonka maa-asema ei tavoita. VPN ratkaisee tämän: drone ja maa-asema liittyvät samaan yksityiseen verkkoon ja saavat siinä kiinteät osoitteet, missä ikinä ovatkin ja mitä verkkoa käyttävät. Avaa sivupalkista **Virtuaalinen yksityisverkko**.

UAVcast-Pro liittää dronen omaan **Tailscale**-tailnetiisi tai **ZeroTier**-verkkoosi. Valitse se, jota käytät jo, tai se, joka on tiimillesi helpoin ottaa käyttöön.

![Virtuaalinen yksityisverkko -sivu, jolla VPN on käytössä ja Tailscale on valittuna, sekä VPN-tiedot-kohta, jossa lukee Ei yhdistetty](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtuaalinen yksityisverkko, jossa Tailscale on valittuna dronella, joka ei ole vielä kirjautunut.*

> **Fleet Manager ei enää pyöritä omaa VPN:ää**
>
> Fleet Manager näyttää dronesi kartalla ja ohjaa niitä dronen oman salatun yhteyden kautta, ilman VPN:ää, jota pitäisi määrittää. Tämän sivun VPN on vain telemetrian ja videon lähettämiseen suoraan maa-asemalle, kuten QGroundControlille tai Mission Plannerille. Paritetun dronen lentämisestä maa-asemalta katso [Yhdistä maa-asema Fleet Manageriin](https://docs.uavmatrix.com/fi/fleet-manager/connect-gcs/).

## Mitä niistä kannattaa käyttää?

|  | Tailscale | ZeroTier |
| --- | --- | --- |
| Tili | Oma Tailscale-tilisi | Oma ZeroTier-verkkosi (itse hallinnoitu) |
| Käyttöönotto dronella | Kirjaudu selainlinkillä tai todennusavaimella | Liitä verkkotunnus |
| Maa-asemat | Liity tailnetiisi | Liity omaan verkkoosi |
| Parhaimmillaan | Tiimeille, jotka käyttävät jo Tailscalea | Tiimeille, jotka käyttävät jo ZeroTieriä |

Tämän sivun kautta drone voi olla kerrallaan yhdessä VPN:ssä.

> **UAVnet lopetetaan**
>
> UAVnet, UAVmatrixin ylläpitämä ZeroTier-ohjain osoitteessa uavnet.uavmatrix.com, lopetetaan. Jos dronesi käyttävät UAVnet-verkkoa, siirrä ne omaan Tailscale- tai ZeroTier-verkkoosi. Tällä sivulla oleva painike **Avaa UAVNet-ohjain** avaa UAVnetin.

## Tailscale

UAVcast-Pro asentaa Tailscalen. Valitse, miten drone kirjautuu, yhdeltä kahdesta välilehdestä.

**Web-kirjautuminen**

1. Aseta **Ota VPN käyttöön** arvoon **Kyllä** ja valitse **Palvelut**-kohdasta **Tailscale**.
2. Kohdassa **Web-kirjautuminen** valitse **Luo kirjautumislinkki** ja sitten **Todenna tämä laite**.
3. Kirjaudu Tailscaleen uudessa välilehdessä ja hyväksy laite.
4. Palaa UAVcast-Proon: tila muuttuu arvoon **Yhdistetty** ja näyttää **IPv4-osoitteen**, **Isäntänimen** ja **tailnetin**.

**Todennusavain**

1. Luo todennusavain [Tailscalen hallintakonsolissa](https://login.tailscale.com/admin/settings/keys). Tee siitä ennalta hyväksytty. Jos määrität useita drooneja, tee siitä uudelleenkäytettävä.
2. Valitse UAVcast-Prossa **Tailscale**, avaa **Todennusavain**, liitä avain (`tskey-auth-…`) ja aseta halutessasi **Isäntänimi (valinnainen)**.
3. Valitse **Yhdistä todennusavaimella**.

Käytä tätä, kun selain ei ole käsillä, tai kun määrität monta dronea samalla tavalla.

Asenna Tailscale maa-asemaan, kirjaudu samaan tailnetiin ja käytä sen Tailscale-IP-osoitetta (`100.x.y.z`) kohteena sivulla **Ground Control Stations**.

Kun yhteys on muodostettu, **Sammuta liitäntä** sammuttaa Tailscale-liitännän kirjautumatta ulos, **Ota liitäntä käyttöön** palauttaa sen ja **Kirjaudu ulos** poistaa laitteen tailnetista.

## ZeroTier

Käytä tätä, jos ylläpidät omaa ZeroTier-verkkoa, esimerkiksi ZeroTier Centralissa tai omalla ohjaimellasi.

### Liitä drone

1. Siirry UAVcast-Prossa kohtaan **Virtuaalinen yksityisverkko**.
2. Aseta **Ota VPN käyttöön** arvoon **Kyllä**.
3. Valitse **Palvelut**-kohdasta **ZeroTier**.
4. Liitä 16-merkkinen verkkotunnus kenttään **Verkkotunnus** ja valitse **Liity verkkoon**.
5. Hyväksy drone ZeroTier-ohjaimessasi, jos verkko on yksityinen. **ZeroTier-verkko** -paneeli näyttää sitten tilan **Yhdistetty** ja **Laitteen IP-osoitteen**.

**ACCESS_DENIED** tarkoittaa, että jäsen ei ole vielä valtuutettu.

### Liitä maa-asema

1. Asenna [ZeroTier One](https://www.zerotier.com/download/) maa-aseman tietokoneeseen.
2. Liity samaan verkkotunnukseen: Windowsissa ja macOS:ssä ZeroTierin ilmaisinalueen tai valikkopalkin kuvakkeesta (**Join New Network**); Linuxissa komennolla `sudo zerotier-cli join <network-id>`.
3. Hyväksy se ohjaimessasi ja merkitse muistiin sen saama IP-osoite.

Sivulla **Ground Control Stations** aseta **Kohteen IP tai isäntä** maa-aseman **ZeroTier**-IP-osoitteeksi. Telemetria ja video kulkevat nyt VPN:n kautta.

> **Vaihtaminen Wi-Fi:n ja 4G:n välillä**
>
> ZeroTier ja Tailscale seuraavat parasta käytettävissä olevaa verkkoa. Voit aloittaa kentällä Wi-Fi:llä, ja yhteys siirtyy modeemille, kun Wi-Fi jää kantaman ulkopuolelle, ilman että mikään osoite muuttuu.

## Asetukset

| Asetus | Oletus | Arvot | Huomautukset |
| --- | --- | --- | --- |
| **Ota VPN käyttöön** | **Ei** | **Kyllä**, **Ei** |  |
| **Palvelut** | **ZeroTier** | **ZeroTier**, **Tailscale** | Ei käytössä, ennen kuin VPN on otettu käyttöön. |
| **Verkkotunnus** (ZeroTier) | tyhjä | 16-merkkinen ZeroTier-verkkotunnus | Omasta ZeroTier-ohjaimestasi. |
| **Todennusavain** (Tailscale) | tyhjä | `tskey-auth-…` |  |
| **Isäntänimi (valinnainen)** (Tailscale) | järjestelmän isäntänimi | teksti | Nimi, joka näkyy Tailscalen hallintakonsolissa. |

## Vianmääritys

| Oire | Tarkista |
| --- | --- |
| ZeroTier näyttää **ACCESS_DENIED** | Hyväksy jäsen ZeroTier-ohjaimessasi. |
| Yhdistetty, mutta maa-asemalla ei ole telemetriaa | Kohde käyttää yhä lähiverkon IP-osoitetta. Käytä maa-aseman VPN-IP-osoitetta ja salli UDP 14550 ja 5600 sen palomuurissa. |
| *VPN-tietoja ei ole saatavilla* | VPN on pois käytöstä tai palvelu ei ole käynnissä. Tarkista **Ota VPN käyttöön** ja **Toimintolokit**. |
| Tailscalen web-kirjautuminen näyttää *Todennuslinkkiä ei ole* | Käytä sen sijaan välilehteä **Todennusavain**. |

Liitännät näkyvät sivulla [Verkot](https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/networks/) nimillä `zt…` (ZeroTier) tai `tailscale0`, merkintänä **VPN**.

Yhä jumissa? Katso [VPN on yhdistetty, mutta dronelle ei saada yhteyttä](https://docs.uavmatrix.com/fi/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/vpn/
