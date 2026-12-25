# VPN

> Yhdistä drone ja maa-asema samaan yksityiseen verkkoon Fleet Manager VPN:llä tai omalla Tailscale- tai ZeroTier-verkolla, jotta telemetria ja video toimivat 4G/LTE-yhteydellä.

4G/LTE-yhteydellä drone saa matkapuhelinoperaattorin osoitteen, jonka maa-asema ei tavoita. VPN ratkaisee tämän: drone ja maa-asema liittyvät samaan yksityiseen verkkoon ja saavat siinä kiinteät osoitteet, missä ikinä ovatkin ja mitä verkkoa käyttävät. Avaa sivupalkista **Virtuaalinen yksityisverkko**.

Nopein tapa on **Fleet Manager VPN**, joka kuuluu UAVcast-Pro-lisenssiisi. Jos sinulla on jo oma Tailscale-tailnet tai ZeroTier-verkko, UAVcast-Pro voi liittyä siihen.

![Virtuaalinen yksityisverkko -sivu, jolla VPN on käytössä ja Tailscale on valittuna, Fleet Manager -välilehti ja VPN-tiedot-kohta, jossa lukee Ei yhdistetty](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtuaalinen yksityisverkko, jossa Tailscale on valittuna dronella, joka ei ole vielä liitetty tai kirjautunut.*

## Mitä niistä kannattaa käyttää?

|  | Fleet Manager VPN | Tailscale | ZeroTier |
| --- | --- | --- | --- |
| Tili | Fleet Manager -organisaatiosi (kuuluu lisenssiisi) | Oma Tailscale-tilisi | Oma ZeroTier-verkkosi (itse hallinnoitu) |
| Käyttöönotto dronella | Yksi napsautus parituksen aikana tai sen jälkeen | Kirjaudu selainlinkillä tai todennusavaimella | Liitä verkkotunnus |
| Maa-asemat | Liitetään Fleet Managerin **Verkko**-sivulta, striimit asetetaan striimikytkennöillä | Liity tailnetiisi | Liity omaan verkkoosi |
| Parhaimmillaan | Useimmille käyttäjille ja jokaiselle parvelle | Tiimeille, jotka käyttävät jo Tailscalea | Tiimeille, jotka käyttävät jo ZeroTieriä |

Tämän sivun kautta drone voi olla kerrallaan yhdessä VPN:ssä.

> **UAVnet lopetetaan**
>
> UAVnet, UAVmatrixin ylläpitämä ZeroTier-ohjain osoitteessa uavnet.uavmatrix.com, lopetetaan Fleet Managerin hyväksi. Jos dronesi käyttävät UAVnet-verkkoa, siirrä ne Fleet Manager VPN:ään. Tällä sivulla oleva painike **Avaa UAVNet-ohjain** avaa UAVnetin.

## Fleet Manager VPN

Fleet Manager VPN on organisaatiosi yksityinen verkko, jota Fleet Manager ylläpitää Tailscale-asiakasohjelmalla. Et tarvitse Tailscale-tiliä.

1. Avaa Fleet Managerissa **Verkko** ja valitse **Ota VPN-verkko käyttöön**, jos se ei ole vielä päällä. Katso [Verkko ja VPN](https://docs.uavmatrix.com/fi/fleet-manager/network/).
2. [Paritä drone](https://docs.uavmatrix.com/fi/uavcast-pro/fleet-pairing/) ja pidä **Ota VPN käyttöön tälle dronelle** valittuna paritusavustajassa. Jo parituksen tehnyt drone liittyy tämän sivun välilehdeltä **Fleet Manager** (katso alla) tai Fleet Managerin **Verkko**-sivun painikkeella **Lähetä droneen**.
3. Liitä jokainen maa-asema verkkoon Fleet Managerin **Verkko**-sivulta: [Liitä maa-asema](https://docs.uavmatrix.com/fi/fleet-manager/connect-gcs/).
4. Lähetä striimit sinne [striimikytkennällä](https://docs.uavmatrix.com/fi/fleet-manager/network/stream-bindings/). Fleet Manager lisää kohteen dronen [Maa-asemat](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/)-sivulle puolestasi.

Vaiheittaiset lentoasetukset 4G:n yli ovat ohjeessa [Lentäminen näköetäisyyden ulkopuolelle 4G:n yli](https://docs.uavmatrix.com/fi/guides/bvlos-4g/).

## Tailscale

Käytä tätä omaan tailnetiisi tai Fleet Manager VPN:ään dronella, joka on jo paritettu. UAVcast-Pro asentaa Tailscalen. Valitse, miten drone kirjautuu, yhdeltä kolmesta välilehdestä.

**Web-kirjautuminen**

1. Aseta **Ota VPN käyttöön** arvoon **Kyllä** ja valitse **Palvelut**-kohdasta **Tailscale**.
2. Kohdassa **Web-kirjautuminen** valitse **Luo kirjautumislinkki** ja sitten **Todenna tämä laite**.
3. Kirjaudu Tailscaleen uudessa välilehdessä ja hyväksy laite.
4. Palaa UAVcast-Proon: tila muuttuu arvoon **Yhdistetty** ja näyttää **IPv4-osoitteen**, **Isäntänimen** ja **tailnetin**.

**Todennusavain**

1. Luo todennusavain [Tailscalen hallintakonsolissa](https://login.tailscale.com/admin/settings/keys). Tee siitä ennalta hyväksytty. Jos määrität useita drooneja, tee siitä uudelleenkäytettävä.
2. Valitse UAVcast-Prossa **Tailscale**, liitä avain (`tskey-auth-…`) kenttään **Todennusavain** ja aseta halutessasi **Isäntänimi (valinnainen)**.
3. Valitse **Yhdistä todennusavaimella**.

Käytä tätä, kun selain ei ole käsillä, tai kun määrität monta dronea samalla tavalla.

**Fleet Manager**

Jos drone on [paritettu Fleet Manageriin](https://docs.uavmatrix.com/fi/uavcast-pro/fleet-pairing/) ja organisaatiosi on ottanut VPN:n käyttöön, valitse **Yhdistä Laivastonhallinnan VPN:ään**. Yhdistäminen voi kestää jopa 30 sekuntia. Sen jälkeen tila näyttää **Yhdistetty Laivastonhallintaan**.

Eikö drone ole vielä paritettu? Välilehti kertoo **Ei liitetty Laivastonhallintaan** ja linkittää kohtaan **Siirry Laivastonhallinnan liittämiseen**.

Asenna Tailscale maa-asemaan, kirjaudu samaan tailnetiin ja käytä sen Tailscale-IP-osoitetta (`100.x.y.z`) kohteena sivulla Maa-asemat.

Kun yhteys on muodostettu, **Sammuta liitäntä** sammuttaa Tailscale-liitännän kirjautumatta ulos, **Ota liitäntä käyttöön** palauttaa sen ja **Kirjaudu ulos** poistaa laitteen tailnetista.

> **Fleet Manager VPN korvaa oman Tailscale-kirjautumisesi**
>
> Fleet Manager VPN toimii Tailscalella Fleet Managerin omalla kirjautumispalvelimella. Yhdistäminen siihen kirjaa dronen ulos omasta tailnetistasi. Jos SSH-yhteytesi kulkee tuon tailnetin kautta, se katkeaa. Tee tämä paikallisverkosta.

## ZeroTier

Käytä tätä, jos ylläpidät omaa ZeroTier-verkkoa, esimerkiksi ZeroTier Centralissa tai omalla ohjaimellasi.

### Liitä drone

1. Siirry UAVcast-Prossa kohtaan **Virtuaalinen yksityisverkko**.
2. Aseta **Ota VPN käyttöön** arvoon **Kyllä**.
3. Valitse **Palvelut**-kohdasta **ZeroTier**.
4. Liitä 16-merkkinen verkkotunnus kenttään **Verkkotunnus** ja valitse **Liity verkkoon**.
5. Hyväksy drone ZeroTier-ohjaimessasi, jos verkko on yksityinen. **ZeroTier-verkko** -paneeli näyttää sitten tilan **Yhdistetty** ja **laitteen IP-osoitteen**.

**Pääsy estetty** tarkoittaa, että jäsen ei ole vielä valtuutettu.

### Liitä maa-asema

1. Asenna [ZeroTier One](https://www.zerotier.com/download/) maa-aseman tietokoneeseen.
2. Liity samaan verkkotunnukseen: Windowsissa ja macOS:ssä ZeroTierin ilmaisinalueen tai valikkopalkin kuvakkeesta (**Join New Network**); Linuxissa komennolla `sudo zerotier-cli join <network-id>`.
3. Hyväksy se ohjaimessasi ja merkitse muistiin sen saama IP-osoite.

Sivulla [Maa-asemat](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/) aseta **Kohteen IP tai isäntä** maa-aseman **ZeroTier**-IP-osoitteeksi. Telemetria ja video kulkevat nyt VPN:n kautta.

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
| ZeroTier näyttää **Pääsy estetty** | Hyväksy jäsen ZeroTier-ohjaimessasi. |
| Yhdistetty, mutta maa-asemalla ei ole telemetriaa | Kohde käyttää yhä lähiverkon IP-osoitetta. Käytä maa-aseman VPN-IP-osoitetta ja salli UDP 14550 ja 5600 sen palomuurissa. |
| *VPN-tietoja ei ole saatavilla* | VPN on pois käytöstä tai palvelu ei ole käynnissä. Tarkista **Ota VPN käyttöön** ja **Toimintolokit**. |
| Tailscalen web-kirjautuminen näyttää *Todennuslinkkiä ei ole* | Käytä sen sijaan välilehteä **Todennusavain**. |

Liitännät näkyvät sivulla [Verkot](https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/networks/) nimillä `zt…` (ZeroTier) tai `tailscale0`, merkintänä **VPN**.

Yhä jumissa? Katso [VPN on yhdistetty, mutta dronelle ei saada yhteyttä](https://docs.uavmatrix.com/fi/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/vpn/
