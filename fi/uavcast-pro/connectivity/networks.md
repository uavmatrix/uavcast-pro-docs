# Verkot

> Katso kaikki dronen verkkoliitännät ja valitse, kuljettaako Wi-Fi vai 4G/LTE-modeemi liikenteen, jotta yhteys pysyy matkapuhelinverkossa, kun lennät Wi-Fi-kantaman ulkopuolelle.

Sivulla Verkot näkyvät kaikki dronen verkkoliitännät (Ethernet, Wi-Fi, modeemi, VPN) ja se, mikä liitäntä on oletusreitti. Sieltä valitset myös, kumpi on ensisijainen, kun sekä Wi-Fi että matkapuhelinmodeemi ovat yhdistettyinä. Avaa sivupalkista **Verkot**.

![Verkot-sivu, jolla on yhteenvetokortit, Verkon prioriteetti asetettuna arvoon Auto (järjestelmän oletus) ja liitäntätaulukko, jossa eth0 ja wlan0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Verkot, kun Auto (järjestelmän oletus) on käytössä ja Wi-Fi on oletusreitti.*

## Valitse verkon prioriteetti

Kun Wi-Fi ja modeemi ovat molemmat yhdistettyinä, Linux lähettää liikenteen sen kautta, jolla on pienin reittimetriikka. **Verkon prioriteetti** asettaa nämä metriikat puolestasi:

| Vaihtoehto | Käytä, kun | Vaikutus |
| --- | --- | --- |
| **WiFi ensisijainen (sisätila)** | Penkillä tai kotona, jotta mobiilidataa säästyy. | Wi-Fi-metriikka 100, modeemin metriikka 600. |
| **Modeemi ensisijainen (ulkotila)** | Ennen jokaista lentoa matkapuhelinverkossa. | Modeemin metriikka 100, Wi-Fi-metriikka 600. |
| **Auto (järjestelmän oletus)** | Et halua, että UAVcast-Pro muuttaa mitään. | NetworkManagerin omat metriikat. |

> **Vaihda Modeemi ensisijainen (ulkotila) ennen lentoonlähtöä**
>
> Jos drone lähtee lentoon Wi-Fi-ensisijaisena, yhteys pysyy Wi-Fi:ssä, kunnes Wi-Fi katoaa, ja sen on sitten vaihduttava modeemiin ilmassa. Se aiheuttaa katkon telemetriassa ja videossa. Valitse **Modeemi ensisijainen (ulkotila)** maassa.

Muutos tulee voimaan aktiivisiin yhteyksiin uudelleenkäynnistämättä niitä (*Otetaan muutoksia käyttöön...*).

> **Mihin yhteyksiin muutos kohdistuu**
>
> Wi-Fi-metriikka asetetaan NetworkManager-yhteydelle nimeltä `preconfigured`. Raspberry Pi Imager antaa tämän nimen Wi-Fi-verkolle, jonka syötät levykuvaa kirjoittaessasi. Muulla tavalla määritetty Wi-Fi säilyttää oman metriikkansa, ja Ethernetiä ei muuteta koskaan.

## Liitäntätiedot

Yhteenvetokorteissa näkyvät **Aktiiviset liitännät**, **Oletusyhdyskäytävä** (ja liitäntä, jonka kautta se kulkee) sekä **Liitäntöjä yhteensä**. **Verkkoliitännät** listaa jokaisen liitännän tiedoilla **Nimi**, **IP-osoite**, **Yhdyskäytävä**, **Tila** (**Aktiivinen**, **Ei aktiivinen**, **VPN**), **Nopeus**, **Tyyppi** ja tieto siitä, mikä liitäntä on **Oletus**.

Yleisiä liitäntänimiä:

| Nimi | Mikä se on |
| --- | --- |
| `eth0`, `end0` | Langallinen Ethernet |
| `wlan0` | Wi-Fi |
| `ppp0`, `wwan0` | Perinteinen modeemi |
| `usb0`, `eth1` | HiLink-modeemi |
| `zt…` | ZeroTier |
| `tailscale0` | Tailscale |

Source: https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/networks/
