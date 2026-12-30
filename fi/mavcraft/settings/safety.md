# Turvallisuus

> Aseta, mitä ArduPilot- tai PX4-kulkuneuvosi tekee matalalla akulla, menetetyn radion tai maa-aseman kohdalla, sekä paluukorkeus, laskeutumisnopeus ja geoaita MavCraft GCS:ssä.

**Turvallisuus**-välilehti asettaa, mitä kulkuneuvo tekee itsestään, kun jokin menee pieleen. Nämä asetukset ovat kulkuneuvon parametreja, joten ne toimivat, vaikka MavCraft on suljettu.

Arvo lähetetään kulkuneuvolle, kun muutat sitä. Näet vain ne osiot ja asetukset, jotka kulkuneuvollasi on. Kuvat ovat ArduPilot-kopterista. **Näytä kaikki parametrit** avaa koko luettelon Parametrit-näkymässä.

> **Testaa ennen kuin luotat siihen**
>
> Muutoksen jälkeen tarkista se maassa potkurit irrotettuina, tai lennä ensin [simulaattorissa](https://docs.uavmatrix.com/fi/mavcraft/simulator/).

## Akku

![Akku-osio: matala jännite 14 V, toiminto RTL, kriittinen jännite 13,2 V, toiminto Laskeudu, matala kapasiteetti pois ja kapasiteetti 5200 mAh](https://docs.uavmatrix.com/fi/img/mavcraft/settings/safety-battery.webp)

Tasoja on kaksi. **Matala** -tason pitäisi jättää riittävästi virtaa lentää kotiin. **Kriittinen** on viimeinen mahdollisuus laskeutua.

- **Matala jännite** ja **Matalan akun toiminto:** yleensä **RTL**.
- **Kriittinen jännite** ja **Kriittinen toiminto:** yleensä **Laskeudu**.
- **Matala kapasiteetti:** lasketaan myös matalaksi, kun jäljellä on alle tämän verran mAh. 0 kytkee sen pois.
- **Kapasiteetti:** akun koko mAh-yksiköissä.

Yleinen lähtökohta LiPo-akulle on 3,5 V per kenno matalalle tasolle ja 3,3 V kriittiselle. Neljälle kennolle se on 14,0 V ja 13,2 V. Tarkista akkusi tuotetiedot.

PX4:ssä tasot ovat prosentteina: **Matala**, **Kriittinen** ja **Hätäraja**.

## Radio

![Radio-osio: Radion toiminto RTL ja Radio PWM 975 µs](https://docs.uavmatrix.com/fi/img/mavcraft/settings/safety-radio.webp)

Mitä kulkuneuvo tekee, kun lähettimen signaali katoaa.

- **Radion toiminto:** yleensä **RTL**.
- **Radio PWM:** signaali lasketaan kadonneeksi, kun kaasu on tätä arvoa alempana. Aseta se vähintään 10 µs alemmaksi kuin alin kaasuasentosi, ja korkeammaksi kuin mitä vastaanotin lähettää, kun se on menettänyt lähettimen.

PX4:ssä **Radion katkoksen aikakatkaisu** on se, kuinka kauan signaalin täytyy olla poissa.

## Maa-asemayhteys

![Maa-asemayhteys-osio: Maa-aseman toiminto RTL ja Maa-aseman aikakatkaisu 5 sekuntia](https://docs.uavmatrix.com/fi/img/mavcraft/settings/safety-gcs.webp)

Mitä kulkuneuvo tekee, kun se ei enää kuule MavCraftia.

- **Maa-aseman toiminto:** mitä tehdä. Ota tämä käyttöön, kun lennät ilman lähetintä, esimerkiksi 4G:n yli.
- **Maa-aseman aikakatkaisu:** kuinka monta sekuntia odotetaan. Mobiiliverkossa voi olla lyhyitä katkoksia, joten 5 sekuntia tai enemmän estää turhat hälytykset.

> **huomautus**
>
> Kun tämä on päällä, MavCraftin sulkeminen tai sen yhteyden katkaiseminen lennon aikana laukaisee myös toiminnon.

## EKF

![EKF-osio: EKF-toiminto Laskeudu ja EKF-kynnysarvo 0,8](https://docs.uavmatrix.com/fi/img/mavcraft/settings/safety-ekf.webp)

EKF laskee, missä kulkuneuvo on. Kun se ei ole enää varma, esimerkiksi huonon GPS:n tai häiriintyneen kompassin vuoksi, tämä toiminto käynnistyy. Pidä kynnysarvo arvossa 0,8, ellet tiedä, miksi muutat sitä.

## Paluu

![Paluu-osio: paluukorkeus 30 m, paluunopeus 0, kiertää kotona 5 sekuntia ja laskeutumisnopeus 0,5 m/s](https://docs.uavmatrix.com/fi/img/mavcraft/settings/safety-return.webp)

- **Paluukorkeus:** kulkuneuvo nousee tähän korkeuteen ennen kuin lentää kotiin. Aseta se korkeammaksi kuin kaikki ympärilläsi olevat puut, mastot ja rakennukset.
- **Paluunopeus:** 0 käyttää kulkuneuvon tavallista nopeutta.
- **Kiertää kotona:** kuinka kauan se odottaa kotipisteen yläpuolella ennen laskeutumista.
- **Laskeutumisnopeus:** nopeus laskeutumisen viimeisessä vaiheessa.

## Geoaita

![Geoaita-osio: Geoaita päällä, Suurin korkeus 100 m, Säde 300 m ja Geoaidan toiminto RTL tai Laskeudu](https://docs.uavmatrix.com/fi/img/mavcraft/settings/safety-fence.webp)

Raja, jonka kohdalla kulkuneuvo kääntyy takaisin.

- **Geoaita:** päällä tai pois.
- **Suurin korkeus** ja **Säde:** mitataan kotipisteestä.
- **Geoaidan toiminto:** mitä tapahtuu, kun raja saavutetaan.

Jos haluat piirtää kartalle sallittuja ja kiellettyjä alueita, käytä **Geoaita**-välilehteä kohdassa [Suunnittele](https://docs.uavmatrix.com/fi/mavcraft/plan/).

## Offboard (PX4)

![Offboard-osio PX4-kulkuneuvolla: Offboard-katkoksen toiminto Sijainti-tila](https://docs.uavmatrix.com/fi/img/mavcraft/settings/px4-offboard.webp)

Mitä PX4-kulkuneuvo tekee, kun aputietokone, joka lentää sitä Offboard-tilassa, lakkaa lähettämästä.

## Muut autopilotit

Jotkin lentokontrollerit ilmoittavat olevansa ArduPilot- tai PX4-kortteja, mutta käyttävät omia parametrinimiään. MavCraft listaa silloin parametrit, jotka vaikuttavat turvallisuuteen. Lue lentokontrollerin käyttöohje ennen kuin muutat niitä.

Source: https://docs.uavmatrix.com/fi/mavcraft/settings/safety/
