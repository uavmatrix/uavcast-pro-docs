# Mobiilimodeemi (4G/LTE)

> Liitä HiLink- tai perinteinen 4G/LTE-USB-modeemi UAVcast-Proon. Mukana automaattinen APN-tunnistus, SIM-PIN, automaattinen uudelleenyhdistys ja modeemin signaalitiedot lentämiseen matkapuhelinverkossa.

Mobiilimodeemi antaa dronelle internetyhteyden aina, kun matkapuhelinverkko kantaa, joten telemetria ja video kulkevat maa-asemalle paljon Wi-Fi-kantaman ulkopuolellakin. UAVcast-Pro tukee **HiLink**-modeemeja, jotka yhdistyvät itse, ja **Perinteinen (PPP)** -modeemeja, joita UAVcast-Pro yhdistää ModemManagerin kautta. Perinteisille modeemeille se löytää APN:n automaattisesti, yhdistää käynnistyksen yhteydessä ja muodostaa yhteyden uudelleen, kun se katkeaa. Avaa sivupalkista **Modeemi**.

![Modeemi-sivu, jolla on valittuna Perinteinen (PPP), APN jätetty tilaan Automaattinen ja paneeli Modeemia ei ole yhdistetty](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Modeemi-sivu, jolla on valittuna Perinteinen (PPP) ja APN jätetty tilaan Automaattinen, ennen kuin modeemi on kytketty.*

## Minkä tyyppinen modeemini on?

|  | HiLink | Perinteinen (PPP) |
| --- | --- | --- |
| Miten se näkyy | Verkkokorttina (`usb0` tai `eth1`). Modeemi pyörittää omaa reititintään ja verkkosivuaan, usein osoitteessa `192.168.8.1`. | Modeemilaitteena, jota ModemManager hallinnoi. Yhteys näkyy yleensä nimellä `ppp0` tai `wwan0`. |
| Kuka yhdistää | Modeemi itse. | UAVcast-Pro ModemManagerin ja NetworkManagerin kautta. |
| Asetukset UAVcast-Prossa | Ei mitään. Aseta APN tarvittaessa modeemin omalta verkkosivulta. | APN (valinnainen), käyttäjätunnus, salasana, PIN. |
| Esimerkkejä | Huawei E3372h, E8372 | Huawei E3372s, Quectel EC25 / EG25, Sierra Wireless |

Et ole varma? Kytke modeemi ja aja dronella komento `mmcli -L`. Jos ModemManager listaa sen, valitse **Perinteinen (PPP)**. Jos ei listaa, mutta **Verkot**-sivulle ilmestyy uusi verkkoliitäntä, kyseessä on HiLink.

## Perinteisen modeemin käyttöönotto

1. Aseta dataa tarjoava SIM-kortti ja kytke modeemi aputietokoneeseen.
2. Avaa **Modeemi**. Aseta **Otetaanko matkapuhelinmodeemi käyttöön?** arvoon **Kyllä** ja **Modeemin tyyppi** arvoon **Perinteinen (PPP)**.
3. Jätä kenttä **Yhteyspisteen nimi (APN, valinnainen)** tyhjäksi. UAVcast-Pro tunnistaa sen.
4. Anna **PIN-koodi (valinnainen)**, jos SIM-kortti vaatii sellaisen.
5. Odota 30–90 sekuntia. **Modeemin tiedot** näyttää yhdistymisen jälkeen operaattorin, tekniikan ja **IPv4-tiedot**.

Kytketty modeemi yhdistyy automaattisesti. Jos valitset **Katkaise yhteys**, se pysyy irti, kunnes yhdistät sen uudelleen, myös uudelleenkäynnistyksen jälkeen.

### Automaattisen APN:n toiminta

Kun APN-kenttä on tyhjä, UAVcast-Pro kokeilee tässä järjestyksessä:

1. APN, joka toimi viimeksi tämän SIM-kortin operaattorilla,
2. verkon oletus (tyhjä APN),
3. APN, jolla modeemi kiinnittyi LTE-verkkoon,
4. operaattorin internet-APN:t mobiililaajakaistan tarjoajatietokannasta.

Ensimmäinen APN, joka saa internetosoitteen, tallennetaan kyseiselle operaattorille. Kun vaihdat toisen operaattorin SIM-kortin, tunnistus tehdään uudelleen. Jos operaattorisi vaatii erikoisen APN:n (yksityinen APN, M2M- tai yritys-SIM-kortit), kirjoita se itse. Vain itse annettua APN:ää kokeillaan.

## HiLink-modeemin käyttöönotto

1. Kytke modeemi. Odota, että sen LED palaa tasaisesti.
2. Aseta **Modeemi**-sivulla **Otetaanko matkapuhelinmodeemi käyttöön?** arvoon **Kyllä** ja **Modeemin tyyppi** arvoon **HiLink**.
3. Tarkista **HiLink-modeemin tiedot**: näet **Liitännän** ja **IP-osoitteen**.

HiLink-modeemit yhdistävät, valitsevat verkon ja yhdistävät uudelleen itse, joten niissä ei ole yhdistämispainikkeita. Vaihda APN, PIN-koodi tai verkkotila modeemin omalta verkkosivulta. Selaa sinne dronen verkosta, usein osoitteessa `http://192.168.8.1`.

## Asetukset

| Asetus | Oletus | Arvot | Huomautukset |
| --- | --- | --- | --- |
| **Otetaanko matkapuhelinmodeemi käyttöön?** | **Kyllä** | **Kyllä**, **Ei** |  |
| **Modeemin tyyppi** | **Perinteinen (PPP)** | **HiLink**, **Perinteinen (PPP)** |  |
| **Yhteyspisteen nimi (APN, valinnainen)** | tyhjä (**Automaattinen**) | APN operaattoriltasi | Vain perinteinen. |
| **Käyttäjätunnus (valinnainen)** / **Salasana (valinnainen)** | tyhjä |  | Vain perinteinen. Useimmat operaattorit eivät vaadi kumpaakaan. |
| **PIN-koodi (valinnainen)** | tyhjä | SIM-PIN | Vain perinteinen. Jätä tyhjäksi, jos SIM-kortissa ei ole PIN-koodia. |

## Modeemin tiedot

Perinteisillä modeemeilla **Modeemin tiedot** näyttää **Signaalin laatu**, **Tekniikka** (LTE, UMTS …), **Avaus tarvitaan**, **Tila**, **Valmistaja**, **IMEI**, verkon (**Operaattori**, **Koodi**, **Rekisteri**), **IPv4-tiedot** (**IP-osoite**, **Yhdyskäytävä**, **DNS**, **MTU**) ja **Yhteyden ominaisuudet** (**APN**, **IP-tyyppi**, **Verkkovierailu**).

Yleisnäkymän rivi **Matkapuhelinverkko** näyttää saman signaaliyhteenvedon.

## Ennen lentämistä matkapuhelinverkossa

- Valitse sivulla [Verkot](https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/networks/) **Modeemi ensisijainen (ulkotila)**, jotta liikenne pysyy modeemilla, vaikka Wi-Fi olisi vielä kantamalla lentoonlähdössä.
- Käytä [VPN:ää](https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/vpn/): matkapuhelinoperaattorit eivät anna dronelle osoitetta, jonka maa-asemasi tavoittaa.
- Ota lentokontrollerissa GCS-failsafe käyttöön.
- Tarkista signaali korkeudessa: kuuluvuus on suunniteltu maan pinnalle, ja signaali muuttuu nousun aikana.

## Vianmääritys

| Oire | Tarkista |
| --- | --- |
| *Modeemia ei ole yhdistetty* | Modeemia ei tunnisteta. Tarkista USB-yhteys ja modeemin virran merkkivalo. Käytä virrallista keskitintä, jos Pi nollautuu modeemin yhdistyessä. |
| **Avaus tarvitaan** näyttää *lukittu* | Syötä SIM-PIN tai poista PIN-koodi käytöstä puhelimessa. |
| Rekisteröity, mutta IP-osoitetta ei ole | Väärä APN. Kirjoita operaattorin APN automaattisen tilalle. |
| Yhdistyy, mutta katkeaa kuormituksessa | Yleensä virta. Tarkista yleisnäkymän rivi **Virransyöttö**. |

**Toimintolokit** näyttävät jokaisen APN-yrityksen ja syyn, miksi se epäonnistui. Lisäohjeita on sivulla [Modeemi on yhdistetty, mutta internet ei toimi](https://docs.uavmatrix.com/fi/troubleshooting/modem-no-internet/).

Source: https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/cellular-modem/
