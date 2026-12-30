# Lentojen tallennus ja tarkastelu

> Tallenna kameravideo ja telemetria dronella automaattisesti, kun drone on armattu. Tallenna USB- tai SSD-levylle ja toista video, kartta ja lentotiedot samalla aikajanalla.

Versiosta v6.5.1 alkaen UAVcast-Pro tallentaa suoraan dronelle: kameravideon ja telemetrialokin. Tallennus käynnistyy yhdellä napsautuksella lentokartalta tai automaattisesti joka kerta, kun armaat dronen. Tallennus käyttää jo koodattua virtaa, joten se ei kuormita suoritinta lisää eikä keskeytä live-videota maa-asemalle. Myöhemmin lennon tarkastelusoitin näyttää videon, karttareitin, ohjaamonäkymän ja lentotiedot yhdellä aikajanalla.

## 1. Valitse, mihin tallenteet menevät

1. Kytke USB-muisti tai SSD, jos haluat tallentaa siihen. Tallenteet täyttävät tallennustilan nopeasti, ja USB-SSD kestää paremmin kuin SD-kortti.
2. Avaa **Kamera → Tallenteet** ja välilehti **Asetukset**.
3. Valitse kohdasta **Tallennussijainti** levy tai **Sisäinen tallennustila**. Paina **Etsi levyjä uudelleen**, jos levy kytkettiin sen jälkeen, kun sivu avattiin. **Tai toinen kansio** -vaihtoehdolla voit syöttää polun ja vahvistaa sen painikkeella **Käytä tätä kansiota**.
4. Aseta **Pidä vapaana** (oletus 2 GB). Tallennus ei koskaan täytä levyä tämän määrän yli.

![Tallenteet-asetukset: tallennussijainti Sisäinen tallennustila, Pidä vapaana, Poista vanhimmat tallenteet, kun tila loppuu, Poista tallenteet, jotka ovat vanhempia kuin ja Tallenna automaattisesti, kun drone on Armattu](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Kamera → Tallenteet → Asetukset: Sisäinen tallennustila valittuna ja Tallenna automaattisesti, kun drone on Armattu päällä.*

## 2. Päätä, milloin tallennetaan

| Asetus | Oletus | Mitä se tekee |
| --- | --- | --- |
| **Tallenna automaattisesti, kun drone on Armattu** | Päällä | Käynnistyy, kun moottorit armataan, ja pysähtyy, kun ne disarmataan. Jos yhteys katkeaa lennon aikana, tallennus jatkuu. |
| **Tallenna kamera 1** / **Tallenna kamera 2** | Päällä | Kamera 2 tallentaa vain, kun kaksoisvirta on päällä. |
| **Poista vanhimmat tallenteet, kun tila loppuu** | Päällä | Toimii kuin autokamera: tallennus ei koskaan pysähdy tilan puutteen takia. Kun asetus on pois päältä, tallennus pysähtyy sen sijaan. |
| **Poista tallenteet, jotka ovat vanhempia kuin** | 0 päivää | 0 säilyttää tallenteet, kunnes tilaa tarvitaan. |
| **Tiedoston pituus** | 1 min | Tallenteet tallennetaan 1–30 minuutin paloina. Lyhyemmät palat menettävät vähemmän sähkökatkon jälkeen. |
| **Tallenna telemetria** | **Kun drone on Armattu** | **Aina yhdistettynä** kirjaa myös maassa, ja aloittaa uuden tiedoston jokaisella armauksella, disarmauksella ja tunnilla. **Pois** tallentaa vain videon. |

## 3. Tallenna käsin

**Lentokartalla** **Tallennus**-painikkeet käynnistävät ja pysäyttävät kunkin kameran (**Tallenna kamera 1**, **Lopeta kameran 1 tallennus**) sekä telemetrialokin. Vain luku -käyttäjät voivat seurata, mutta eivät aloittaa tallennuksia.

## 4. Etsi lento

Avaa **Kamera → Tallenteet → Kirjasto**. Jokainen lento on listattu videoineen, pikkukuvineen ja telemetrioineen. Käynnissä oleva tallennus näyttää merkin **REC**.

![Tallenteiden kirjasto, jossa on tallennustilapalkki ja kaksi tallennettua lentoa. Kummassakin merkit KAMERA 1 ja Telemetria sekä Toista-painike](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Kamera → Tallenteet → Kirjasto, jossa kaksi tallennettua lentoa. Kummassakin on kameravideo ja telemetria.*

Kirjastosta voit:

- **Toista** lento lennon tarkastelusoittimessa,
- **Lataa** videoleikkeet MP4-muodossa,
- **Poista** tallenne: **Poista vain video** tai **Poista video ja telemetria**.

## 5. Tarkastele lentoa

Lennon tarkastelusoitin toistaa videon karttareitin, ohjaamonäkymän ja lentotiedot (**Korkeus**, **Nopeus**, **Akku**, **Satelliitit**, **Tila**) rinnalla yhdellä aikajanalla.

![Lennon tarkastelusoitin, jossa videoalue, kartta, ohjaamonäkymä ja aikajana toistonäppäimineen](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Lennon tarkastelusoitin: video, kartta ja ohjaamonäkymä yhden aikajanan yläpuolella.*

- Aikajanalla näkyvät armaukset, disarmaukset ja lentotilan vaihdot, joten voit hypätä kohtaan, joka on tärkeä.
- Käytä **Takaisin 10 sekuntia** ja **Eteenpäin 10 sekuntia** -painikkeita sekä **Toistonopeutta** väliltä 0,5×–4×.
- Kahdella kameralla **Vaihda videon asettelua** vaihtaa tilojen **Kuva kuvassa** ja **Vierekkäin** välillä. **Näytä tämä kamera suurena** vaihtaa kameroiden paikat.
- Jos tallenteella ei ole telemetriaa, soitin kertoo: *Tällä tallenteella ei ole telemetrialokia. Telemetria kirjataan, kun drone on Armattu.*

## Hyvä tietää

- Tallenteet ovat dronella. Lataa tarvitsemasi tallenteet ennen kuin **Poista vanhimmat tallenteet, kun tila loppuu** poistaa ne.
- Yleisnäkymän kortti **Tallennustila** ja tallennustilan yhteenveto näyttävät vapaan tilan.
- Tallennus jatkuu, vaikka **Otetaanko live-esikatselu käyttöön?** on pois päältä.
- Jos tallennuspalvelu lakkaa vastaamasta, sivu kertoo: *Tallennuspalvelu ei vastaa.* Käynnistä kameran palvelu uudelleen kohdasta **Kamera → Kameran asetukset** ja [kerää lokit](https://docs.uavmatrix.com/fi/troubleshooting/collect-logs/), jos se toistuu.

Source: https://docs.uavmatrix.com/fi/guides/recording-flight-review/
