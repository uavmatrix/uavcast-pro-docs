# Ilma-alus, lähdöt ja lentoonlähtötarkistus

> Armaa, nouse ja vaihda lentotilaa MavCraft GCS:ssä, tarkista kulkuneuvon kunto, siirrä servoja ja releitä sekä aseta lentoonlähtötarkistuslista.

Nämä kolme välilehteä oikeassa reunassa koskevat edessäsi olevaa kulkuneuvoa.

## Toiminnot

![Toiminnot-osio Ilma-alus-sivupaneelissa: Liu’uta armataksesi, Armaa ja nouse 10 m, Armaa ja aloita lentosuunnitelma, RTL, Laskeudu, Nousukorkeus 10 m ja Maannopeus painikkeella Aseta](https://docs.uavmatrix.com/fi/img/mavcraft/settings/vehicle-actions.webp)

- **Liu’uta armataksesi:** vedä kahva kokonaan poikki. Liu’uta uudelleen, kun haluat disarmata.
- **Armaa ja nouse:** armaa kulkuneuvon ja nousee **Nousukorkeus**-arvoon, jonka asetat painikkeiden alapuolella.
- **Armaa ja aloita lentosuunnitelma:** lentää kulkuneuvolla olevan lentosuunnitelman.
- **RTL** palaa kotiin. **Laskeudu** laskeutuu siihen kohtaan, missä kulkuneuvo on.
- **Maannopeus:** muuttaa nopeuden lennon aikana.

> **vaara**
>
> Moottorit voivat käynnistyä heti, kun kulkuneuvo on armattu. Pidä ihmiset poissa potkureiden läheltä, ja irrota potkurit, kun testaat penkillä.

## Lentotilat

![Lentotilat-osio, jossa on painike jokaiselle tilalle, kuten Stabilize, Guided, Loiter ja RTL](https://docs.uavmatrix.com/fi/img/mavcraft/settings/vehicle-modes.webp)

Vaihda tilaan napsauttamalla sen painiketta. Luettelossa ovat tämän kulkuneuvon tilat. Kun kulkuneuvo on armattu, MavCraft kysyy ennen kuin vaihtaa tilaan, joka vaatii lentäjän ohjaussauvat.

## Kunto

![Kunto-osio: RC OK, EKF-varianssi 0,10, värinä, CPU-kuorma ja yhteyden laatu, hyvät arvot vihreinä](https://docs.uavmatrix.com/fi/img/mavcraft/settings/vehicle-health.webp)

- **EKF-varianssi:** kuinka varma autopilotti on sijainnistaan. Vihreä on hyvä. ArduPilot varoittaa arvosta 0,8.
- **Värinä:** kolmella akselilla, m/s². Pysy alle 30:ssä.
- **CPU-kuorma** lentokontrollerin.
- **Yhteys:** viestejä sekunnissa ja kuinka monta menetettiin.

## Asetukset ja kalibrointi

![Asetukset ja kalibrointi -osio, jossa on painike jokaiselle asetussivulle ja painike Käynnistä ilma-alus uudelleen](https://docs.uavmatrix.com/fi/img/mavcraft/settings/vehicle-setup.webp)

Jokainen painike avaa sivun kohdassa **Setup**, kuten rungon, kompassin, radion ja moottorin testin. **Käynnistä ilma-alus uudelleen** käynnistää lentokontrollerin uudelleen. Se toimii vain, kun kulkuneuvo on disarmattu.

## Lähdöt

**Lähdöt**-välilehdellä siirrät käsin servoja ja kytket releitä, esimerkiksi tarttujaa, valoa tai kameran laukaisijaa varten.

> **varoitus**
>
> Lähdöt, jotka ohjaavat moottoreita tai ohjauspintoja, voivat liikuttaa kulkuneuvoa. MavCraft piilottaa ne, kunnes napsautat **+4 moottorilähtöä**, ja kysyy ennen kuin lähettää niille mitään tai kun kulkuneuvo on armattu. Irrota potkurit ennen kuin testaat.

### Servolähdöt

![Servolähdöt-osio: yksi rivi per lähtö, jossa painikkeet Alas, Keski, Ylös ja Vaihda. Lähtö 9 on nimetty Tarttuja ja lähtö 10 Valot](https://docs.uavmatrix.com/fi/img/mavcraft/settings/outputs-servos.webp)

- **Alas**, **Keski** ja **Ylös** lähettävät kyseisen PWM-arvon. **Vaihda** menee Alas- tai Ylös-arvoon sen mukaan, kumpi on kauempana.
- Napsauta kynää, kun haluat **nimetä lähdön** ja asettaa sen Alas- ja Ylös-arvot. Ne alkavat arvoista 1100 ja 1900 µs, ja ne tallennetaan tälle kulkuneuvolle.
- ArduPilot sallii lähtöjen siirtämisen vain, jos ne ovat vapaita, RC-läpivientiä, tarttujaa tai ruiskua varten. Muut merkitään **käytössä**.

### Releet

![Releet-osio: yksi rele nimeltä Valonheitin ja painikkeet Pois, Päällä ja Vaihda](https://docs.uavmatrix.com/fi/img/mavcraft/settings/outputs-relays.webp)

Yksi rivi jokaiselle kulkuneuvoon asetetulle releelle. Nimeä ne napsauttamalla kynää.

Eikö releitä näy luettelossa? Aseta releen toiminto ja nasta Parametrit-näkymässä, esimerkiksi:

```text
RELAY1_FUNCTION  1
RELAY1_PIN       54
```

### Lisätoiminnot

![Lisätoiminnot-osio, jossa on rivit Camera Trigger, Gripper, Fence Enable ja Relay2 On/Off, joista kukin on Alas, Keski ja Ylös](https://docs.uavmatrix.com/fi/img/mavcraft/settings/outputs-aux.webp)

Suorittaa yhden ArduPilotin RC-lisätoiminnoista ilman kytkintä lähettimessä. Valitse toiminto luettelosta ja napsauta sitten **Alas**, **Keski** tai **Ylös**, aivan kuin siirtäisit kytkintä. Lisää rivi napsauttamalla **+**. Rivit tallennetaan tälle kulkuneuvolle.

### PX4-lähdöt

![Offboard-toimilaitteet-osio PX4-kulkuneuvolla: Toimilaite 1 MAIN 5:llä ja Toimilaite 2 MAIN 6:lla, Alas, Keski ja Ylös](https://docs.uavmatrix.com/fi/img/mavcraft/settings/px4-actuators.webp)

PX4:ssä voit siirtää lähtöjä, jotka on asetettu toimintoon **Offboard Actuator Set 1**–**6**. Aseta tämä toiminto ensin kohdassa **Setup › Toimilaitteet**. **Live-ulostulot** näyttää arvon jokaisessa lähdössä juuri nyt.

## Lentoonlähtötarkistus

**Lentoonlähtötarkistus**-välilehti näyttää tarkistuslistasi. Kopterille, lentokoneelle, VTOL:lle ja maa-ajoneuvolle on oma luettelonsa. MavCraft valitsee yhdistetylle kulkuneuvolle sopivan luettelon. Ylhäällä oleva laskuri näyttää, kuinka monta kohtaa on läpäisty.

### Autopilotin tarkistukset

![Autopilotin tarkistukset -osio: Ei voi armata, ja punaisella Kompassia ei ole kalibroitu sekä linkki Korjaa](https://docs.uavmatrix.com/fi/img/mavcraft/settings/preflight-autopilot.webp)

Mitä autopilotti itse sanoo armauksesta. Jos se ei voi armata, jokainen syy luetellaan tässä, ja **Korjaa** avaa sivun, jossa voit ratkaista sen.

### Automaattiset tarkistukset

![Automaattiset-osio: GPS-kiintopiste, satelliitit, akku, EKF ja muut tarkistukset vihreällä, keltaisella tai punaisella pisteellä, nykyinen arvo ja raja](https://docs.uavmatrix.com/fi/img/mavcraft/settings/preflight-automatic.webp)

MavCraft lukee nämä kulkuneuvolta. Vihreä tarkoittaa läpäisyä, punainen ei läpäisty, ja keltainen tarkoittaa, ettei tietoa ole vielä. Oikealla oleva harmaa luku on raja. Muuta rajoja tai lisää ja poista tarkistuksia napsauttamalla sivupaneelin yläreunassa olevaa kynää.

### Manuaaliset tarkistukset

![Manuaaliset-osio: luettelo valintaruuduista, kuten Potkurit kiinni ja ehjiä sekä Akku kiinnitetty kunnolla](https://docs.uavmatrix.com/fi/img/mavcraft/settings/preflight-manual.webp)

Asioita, jotka näet vain itse. Rastita ne, kun kierrät kulkuneuvon. Rastit tyhjennetään jokaisen lennon jälkeen. Kirjoita omat kohdat napsauttamalla kynää.

### Asetukset

![Asetukset-osio, jossa Varoita lukituksen poistossa on päällä](https://docs.uavmatrix.com/fi/img/mavcraft/settings/preflight-options.webp)

**Varoita lukituksen poistossa** kysyy ensin, jos liu’utat armataksesi avoimilla kohdilla. Se ei koskaan estä armausta.

Source: https://docs.uavmatrix.com/fi/mavcraft/settings/vehicle/
