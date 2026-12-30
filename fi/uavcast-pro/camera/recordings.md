# Tallenteet ja lennon katselu

> Tallenna kameran video ja MAVLink-telemetria dronella UAVcast-Prolla automaattisesti, kun moottorit armataan, SD-kortille tai USB-SSD-levylle, ja tarkastele lentoja videon, kartan ja datan kanssa.

UAVcast-Pro tallentaa jokaisen lennon dronelle itselleen: kameran videon ja MAVLink-telemetrialokin (`.tlog`). Tallennus käyttää jo koodattua virtaa, joten se ei kuluta lisää suoritinta eikä koskaan keskeytä live-videota maa-asemalle. Koska tiedostot kirjoitetaan dronelle, saat täyden laadun videon myös silloin, kun mobiiliyhteys katkeaa. Tallennukset alkavat automaattisesti, kun moottorit armataan, tai käsin Lentokartalta. Vaatii version 6.5.1 tai uudemman.

Avaa **Kamera → Tallenteet**. Sivulla on kaksi välilehteä: **Kirjasto** ja **Asetukset**.

![Tallenteiden kirjasto, jossa on tallennustilapalkki ja kaksi tallennettua lentoa kestoineen sekä merkit KAMERA 1 ja Telemetria](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Kamera → Tallenteet → Kirjasto, jossa on kaksi tallennettua lentoa.*

## Tallennus automaattisesti armattaessa

Tämä on oletuksena päällä. Tallennus alkaa, kun moottorit armataan, ja pysähtyy, kun ne disarmataan. Jos yhteys katkeaa lennon aikana, tallennus jatkuu.

Ennen kuin luotat siihen:

- Tarkista vapaa tila kohdasta **Tallennustila** Lentokartalla tai kohdassa **Asetukset**.
- Tallennus ei vaadi **Otetaanko live-esikatselu käyttöön?** -asetusta. Kun tallennus on päällä, kamera pitää kopion virrasta sisäänrakennetussa mediapalvelimessa, vaikka esikatselu olisi pois päältä.

## Tallennus käsin

Lentokartan yläpalkissa on ryhmä **Tallennus**: **KAMERA 1** (ja **KAMERA 2** kaksoisvirralla) videon käynnistämiseen ja pysäyttämiseen sekä **Telemetria** telemetrialokin käynnistämiseen ja pysäyttämiseen. Punainen piste näyttää, mitä tallennetaan. Vain luku -käyttäjät eivät voi käynnistää tallennuksia.

## Tallennuksen asetukset

Avaa **Kamera → Tallenteet → Asetukset**.

| Asetus | Oletus | Arvot | Huomautukset |
| --- | --- | --- | --- |
| **Tallennussijainti** | **Sisäinen tallennustila** | Sisäinen tallennustila, tunnistettu USB-asema tai SSD, **Tai toinen kansio** | Kytke levy ja valitse **Etsi levyjä uudelleen**, jotta näet sen. Sisäinen tallennustila on `/opt/uavcast-pro/recordings/video`. |
| **Pidä vapaana** | `2` GB | 0,5–1000 GB | Tallennus ei koskaan täytä levyä tämän yli. Järjestelmäkin tarvitsee tilaa. |
| **Poista vanhimmat tallenteet, kun tila loppuu** | Päällä | Päällä, pois | Kuten autokamerassa: tallennus ei koskaan pysähdy tilan puutteen takia. Pois päältä: tallennus pysähtyy sen sijaan. |
| **Poista tallenteet, jotka ovat vanhempia kuin** | `0` päivää | 0–3650 päivää | `0` säilyttää tallenteet, kunnes tilaa tarvitaan. |
| **Tallenna automaattisesti, kun drone on Armattu** | Päällä | Päällä, pois |  |
| **Tallenna kamera 1** | Päällä | Päällä, pois | Koskee automaattista tallennusta. |
| **Tallenna kamera 2** | Päällä | Päällä, pois | Vain kun kaksoisvirta on päällä. |
| **Tiedoston pituus** | `1` min | 1–30 min | Video tallennetaan tämän pituisina osina. Lyhyemmät osat menettävät vähemmän virtakatkon jälkeen. |
| **Tallenna telemetria** | **Kun drone on Armattu** | **Kun drone on Armattu**, **Aina yhdistettynä**, **Pois** | Videon vieressä näkyvä `.tlog`. **Aina** kirjaa myös maassa ja aloittaa uuden tiedoston jokaisessa armauksessa, disarmauksessa ja tunnin välein. |

![Tallennuksen asetukset, joissa Sisäinen tallennustila on valittuna, Pidä vapaana 2 GB, Poista vanhimmat tallenteet, kun tila loppuu on päällä ja Tallenna automaattisesti, kun drone on Armattu on päällä](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Sisäinen tallennustila valittuna, automaattinen tallennus armattaessa päällä.*

> **Tallennus USB-SSD:lle**
>
> USB 3 -SSD on nopeampi ja huomattavasti kestävämpi jatkuvaan videoon kuin microSD-kortti. Kytke se, valitse **Etsi levyjä uudelleen** ja valitse se kohdasta **Tallennussijainti**.

## Tiedostot ja muodot

- Video kirjoitetaan fragmentoituina MP4-osina, jotka pysyvät toistettavina, jos virta katkeaa kesken lennon. Lataukset ovat MP4-muotoisia.
- Telemetria on vakiomuotoinen MAVLink-`.tlog`, joka luetaan Mission Plannerissa, MAVExplorerissa, UAV Log Viewerissa ja [Lentoanalytiikassa](https://docs.uavmatrix.com/fi/uavcast-pro/flight-map/flight-analytics/).
- Kirjaston tallennus on yksi klippi, niin kauan kuin tiedostojen väliin ei jää yli 15 sekunnin aukkoa.

## Lennon katselu

Valitse tallenteesta **Toista**, niin avautuu **Lennon katselu**: video, karttareitti, ohjaamonäkymä ja lentodata yhdellä aikajanalla.

- Aikajana merkitsee kohdat **Armattu**, **Disarmattu** ja lentotilan muutokset.
- **Takaisin 10 sekuntia**, **Toista**/**Keskeytä**, **Eteenpäin 10 sekuntia** ja **Toistonopeus** (0,5×–4×).
- Kahdella kameralla **Vaihda videon asettelua** vaihtaa tilojen **Kuva kuvassa** ja **Vierekkäin** välillä, ja **Näytä tämä kamera suurena** vaihtaa ne keskenään.
- Datapaneeli näyttää nykyhetken arvot: **Korkeus**, **Nopeus**, **Akku**, **Satelliitit** ja **Tila**.
- **Lataa** tallentaa klipin MP4-muodossa.

![Lennon katselun soitin, jossa ovat videoalue, karttareitti, ohjaamonäkymä ja aikajana toistonäppäimineen](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Lennon katselu: video, kartta, ohjaamo ja telemetria yhdellä aikajanalla.*

Jos soitin sanoo *Tälle tallenteelle ei ole telemetrialokia*, telemetria ei tallentunut sillä hetkellä (oletuksena se kirjaa vain, kun drone on Armattu).

## Tallenteiden poistaminen

Valitse tallenteesta **Poista**. Jos siinä on telemetrialoki, valitse **Poista vain video** tai **Poista video ja telemetria**. Poistaminen on pysyvää. Käynnissä oleva tallennus on ensin pysäytettävä.

Source: https://docs.uavmatrix.com/fi/uavcast-pro/camera/recordings/
