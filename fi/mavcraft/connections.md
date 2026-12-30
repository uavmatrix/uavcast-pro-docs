# Yhteydet

> Yhdistä MavCraft GCS USB:n, UDP:n tai TCP:n kautta tai UAVcast-droonille 4G:n tai 5G:n kautta Connect ID:llä. Lisää kulkuneuvoja, tallenna laivueet ja kokeile demoa.

Avaa **Yhteydet**-sivupaneeli napsauttamalla yläpalkin yhteyssirua. Se näyttää, mihin olet yhdistetty, ja siitä yhdistät, lisäät kulkuneuvoja ja kokeilet demoa.

![Yhteydet-sivupaneeli, joka on yhdistetty UDP-yhteyteen](https://docs.uavmatrix.com/fi/assets/images/drawer-link-01990e5146102dbd78e867cfed374fa8.webp)

## Kaksi tapaa yhdistää

Osiossa **Yhdistä** on kaksi välilehteä:

- **Paikallinen:** kulkuneuvo lähellä, USB:n, telemetriaradion, Wi-Fi:n tai tämän tietokoneen verkkoportin kautta.
- **UAVcast 4G/5G:** drooni, jossa on UAVcast-Pro ja joka on missä tahansa internetissä 4G:n tai 5G:n kautta, ilman porttiohjausta ja ilman VPN:ää.

## Yhdistä paikallinen yhteys

![Yhdistä-paneeli Paikallinen-välilehdellä: Etsi ilma-alus -painike, Yhdistä käynnistyksessä -valintaruutu ja Manuaalinen yhteys -valinnat Sarja, UDP ja TCP, kuunteluportti sekä Yhdistä-painike](https://docs.uavmatrix.com/img/mavcraft/connections-local.webp)

1. Avaa **Yhteydet** ja pysy **Paikallinen**-välilehdellä.

2. Napsauta **Etsi ilma-alus**. MavCraft etsii kulkuneuvoa UDP-portista 14550, TCP-portista 5760 sekä USB-autopiloteista ja telemetriaradioista. Kytke **Yhdistä käynnistyksessä** päälle, jos haluat tämän tapahtuvan joka kerta, kun sovellus avautuu.

3. Tai valitse linkki kohdasta **Viimeisimmät**, tai avaa **Manuaalinen yhteys** ja valitse tyyppi:

   - **Sarja:** valitse portti ja baud-nopeus (9600:sta 921600:aan).
   - **UDP:** kuunteluportti (yleisin on 14550).
   - **TCP:** isäntä ja portti. Simulaattori kuuntelee TCP-porttia 5760.

## Yhdistä UAVcast-droonille (4G/5G)

Ensin droonilla:

![UAVcast-Pron Maa-asemat-sivu: Suora yhteys -kytkin on päällä ja Connect ID -kentässä on Kopioi-painike](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-direct-link.webp)

1. Avaa UAVcast-Prossa **Maa-asemat**.
2. Kytke **Suora yhteys** päälle ja kopioi droonin **Connect ID**. Se on 64 merkkiä pitkä ja koostuu numeroista 0–9 sekä kirjaimista a–f.

Sitten MavCraftissa:

![Yhteyden vaihto -paneeli, jossa UAVcast 4G/5G -välilehti on valittuna: Connect ID -kenttä, Nimi-kenttä, pois käytöstä oleva Lisää kulkuneuvo -painike ja linkki Näytä tämän tietokoneen Connect ID](https://docs.uavmatrix.com/img/mavcraft/connections-uavcast.webp)

1. Avaa **Yhteydet** ja valitse **UAVcast 4G/5G** -välilehti.
2. Liitä Connect ID. Anna droonille nimi, jos haluat, ja valitse **Yhdistä**.
3. MavCraft näyttää **Odotetaan hyväksyntää** ja hyväksyntäkoodin. UAVcast-Prossa kohdassa **Maa-asemat › Suora yhteys** kirjoita tämä koodi pyyntöön ja salli se.

![UAVcast-Pron hyväksyntäkehote: MavCraftin pyyntö yhdistää, kuusi koodiruutua 6-numeroiselle koodille sekä painikkeet Hylkää, Salli vain katselu ja Salli](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-approve.webp)

Kun sallit yhteyden, telemetria ja video alkavat itsestään. Siru näyttää, onko polku **Suora** vai **Välittäjä**. Välittäjää käytetään vain silloin, kun suora polku on estetty, ja yhteys pysyy salattuna kummassakin tapauksessa.

Jos tarvitset koodin, voit myös kopioida tämän tietokoneen oman Connect ID:n kohdasta **Näytä tämän tietokoneen Connect ID**. Salli vain pyyntö, joka näyttää odottamasi koodin, sillä nimet voi väärentää.

> **huomautus**
>
> Suoran yhteyden kytkeminen päälle droonilla vaatii UAVcast-Prossa ylläpitäjätilin. Ilman sitä yhteys pysyy pois päältä.

## Lisää kulkuneuvo

Napsauta **Lisää kulkuneuvo**, kun haluat lentää useammalla kulkuneuvolla kerralla. Jo yhdistetyt kulkuneuvot pysyvät yhteydessä. Uusi liittyy parveen omalla yhteydellään: UAVcast-välilehden Connect ID:llä tai Paikallinen-välilehden UDP-portilla, TCP-osoitteella tai USB-portilla.

Jokaisella kulkuneuvolla on oltava oma yhteys. Jos kaksi kulkuneuvoa jakaa saman MAVLink-järjestelmätunnuksen, MavCraft tarjoutuu antamaan toiselle uuden tunnuksen, mikä käynnistää sen droonin autopilotin uudelleen. Droonin on oltava ensin disarmattu.

## Tilakortti

![Yhdistetty-tilakortti: Yhdistetty-teksti ja Katkaise yhteys -painike, tallennuspainike ja Lisää kulkuneuvo sekä yksi UDP-linkkirivi ⋯-valikkoineen](https://docs.uavmatrix.com/img/mavcraft/connections-status.webp)

Yläreunan tilakortti näyttää, montako yhteyttä on auki ja montako kulkuneuvoa on OK-tilassa, odottaa tai on kadoksissa. Jokainen yhteys on oma rivinsä:

- **Suodata kulkuneuvoja** löytää kulkuneuvon nimen tai yhteyden perusteella.
- Rivin **⋯**-valikko sisältää yhteyden toiminnot, kuten Connect ID:n kopioinnin tai yhteyden sulkemisen.
- **Kaksoisnapsauta** nimeä nimetäksesi kulkuneuvon uudelleen.
- **Katkaise kaikki** sulkee jokaisen yhteyden.

## Tallennetut laivueet

![Tallennetut laivueet -osio: laivue nimeltä Kartoitusryhmä, kolme yhteyttä ja painikkeet laivueen tallentamiseen tiedostoon, poistamiseen ja avaamiseen sekä Avaa laivuetiedosto](https://docs.uavmatrix.com/fi/img/mavcraft/settings/link-fleets.webp)

**Tallennetut laivueet** pitää joukon yhteyksiä yhden nimen alla, jotta voit avata useita kulkuneuvoja yhdessä. Yhdistä droonisi ja paina **Lisää kulkuneuvo** -painikkeen vieressä olevaa tallennuspainiketta. Napsauta **Avaa**, niin yhdistät kaikkiin uudelleen, tai tallenna laivue tiedostoon ja avaa se toisella tietokoneella.

## Sijaintisi

![Sijaintisi-osio: lähde GPS sarjaportissa/USB:ssä, sarjaportti, baud 9600, Ei vielä kiinnitystä ja Sijainti menetetty kun 3 sekuntia](https://docs.uavmatrix.com/fi/img/mavcraft/settings/link-position.webp)

Kertoo MavCraftille, missä **sinä** olet. Seuraa minua -toiminto ja antennin seurantalaitteet tarvitsevat sitä. Valitse **Lähde**:

- **GPS sarjaportissa/USB:ssä:** tähän tietokoneeseen kytketty GPS-vastaanotin.
- **NMEA TCP:n yli** tai **UDP:**: puhelinsovellus, joka jakaa GPS-sijaintinsa Wi-Fi-verkon yli.
- **Tämän tietokoneen sijainti:** helppo, mutta usein tarkka vain kymmenien metrien tarkkuudella.

**Sijainti menetetty kun** on aika, jonka Seuraa minua odottaa uutta sijaintia ennen kuin kulkuneuvo pysähtyy ja pitää paikkansa.

## Demo

![Yhteydet-sivupaneelin Demo-osio: Käynnistä demotila -painike ja painike, joka avaa lisää simulaattoreita, sekä lyhyt kuvaus](https://docs.uavmatrix.com/img/mavcraft/connections-demo.webp)

**Demo** käynnistää neljä simuloitua droonia, jotka lentävät tehtävän itsenäisesti, mukana video, varoitukset ja simuloitu ilmaliikenne. Mikään tässä ei kosketa oikeaan laitteistoon. Ota ohjaus milloin tahansa: vaihda tila, armaa tai lähetä tehtävä. Oikean kulkuneuvon yhdistäminen lopettaa demon.

- **Käynnistä demotila** käynnistää neljän droonin demon.
- Kohdassa **Lisää simulaattoreita** voit käynnistää yhden ArduCopter- tai PX4-simulaattorin, 2–20 kopterin parven tai pallon tai raketin lennon.
- Parveä varten valitse kopterien määrä, maa-asettelu (viiva, ruudukko tai ympyrä) ja niiden väli 3–50 metrin välillä.

Demo ilmoittaa itsensä kaikkialla, missä se toimii. Pysäytä se samasta paikasta.

## Lisäasetukset

**Lisäasetukset** sisältää asetukset, joita useimmat eivät koskaan muuta.

### Maa-asema

![Maa-aseman asetukset: MAVLink-järjestelmätunnus 255, Lähetä sydämenlyönti päällä, Vain katselu tällä laitteella pois päältä](https://docs.uavmatrix.com/fi/img/mavcraft/settings/link-ground-station.webp)

- **MAVLink-järjestelmätunnus:** tunnus, jolla tämä sovellus lähettää, välillä 1–255. 255 on tavallinen maa-aseman tunnus. Käytä toista, kun kaksi maa-asemaa ohjaa samaa kulkuneuvoa.
- **Lähetä sydämenlyönti:** kertoo kulkuneuvolle, että maa-asema on paikalla. [GCS-failsafe](https://docs.uavmatrix.com/fi/mavcraft/settings/safety/#gcs-link) tarvitsee sitä.
- **Vain katselu tällä laitteella:** estää tätä sovellusta lähettämästä mitään, mikä muuttaa kulkuneuvoa. Tavallisessa UDP- tai TCP-yhteydessä vain MavCraft valvoo tätä, ei kulkuneuvo.

### MAVLink-välitys

![MAVLink-välityksen asetukset: Käytössä pois päältä ja isäntänimi localhost:14445](https://docs.uavmatrix.com/fi/img/mavcraft/settings/link-forwarding.webp)

Lähettää kaiken, minkä kulkuneuvo lähettää, eteenpäin toiselle ohjelmalle, esimerkiksi QGroundControlille tai omalle skriptillesi. Kirjoita ohjelman osoite ja portti kenttään **Isäntänimi**.

```python
from pymavlink import mavutil

link = mavutil.mavlink_connection("udpin:0.0.0.0:14445")
link.wait_heartbeat()
print("Vehicle", link.target_system)
```

### Cursor-on-Target (TAK)

![Cursor-on-Target-asetukset: Lähetä ajoneuvot päällä, osoite 239.2.3.1:6969, kutsutunnus UAV ja Näytä ystävällisenä](https://docs.uavmatrix.com/fi/img/mavcraft/settings/link-cot.webp)

Näyttää kulkuneuvosi kartalla ATAK-, WinTAK- ja iTAK-sovelluksissa.

1. Kytke **Lähetä ajoneuvot** päälle.
2. Säilytä osoite `239.2.3.1:6969`, jos TAK-laitteet ovat samassa verkossa. Muuten kirjoita yhden TAK-laitteen osoite tai TAK-palvelimen UDP-sisääntulon osoite.
3. Valitse **Kutsutunnus**. Kulkuneuvon tunnus lisätään siihen, esimerkiksi UAV-1.

### Telemetrian nopeudet

![Telemetrian nopeudet -asetukset: nopeudet Auto, noin 3,7 kB/s kulkuneuvolta](https://docs.uavmatrix.com/fi/img/mavcraft/settings/link-rates.webp)

Kuinka usein kulkuneuvo lähettää tietonsa. **Auto** sopii useimmille yhteyksille. Valitse **Mukautettu** hitaalle radiolle ja laske nopeuksia, kunnes arvio mahtuu. Radio, jossa on 57600 baudin nopeus, kuljettaa noin 5 kB/s. **Kulkuneuvo** jättää nopeudet ennalleen.

### Viestien allekirjoitus

![Viestien allekirjoituksen asetukset: salalausekenttä, Luo avain ja Satunnainen avain, avain, Lähetä avain ilma-alukselle, Poista avain ilma-alukselta, Allekirjoita yhteyteni ja Hyväksy allekirjoittamattomat viestit](https://docs.uavmatrix.com/fi/img/mavcraft/settings/link-signing.webp)

Kun allekirjoitus on päällä, vain maa-asema, jolla on sama avain, voi antaa komentoja kulkuneuvolle.

1. Yhdistä luotettavan yhteyden kautta, kuten USB:llä.
2. Kirjoita salalause ja napsauta **Luo avain**, tai napsauta **Satunnainen avain**.
3. Napsauta **Lähetä avain ilma-alukselle**.
4. Kytke **Allekirjoita yhteyteni** päälle ja yhdistä uudelleen.

Sama salalause antaa saman avaimen Mission Plannerissa. Säilytä kopio siitä. Jos menetät avaimen, yhdistä ArduPilot-kulkuneuvoon USB:n kautta, sillä se toimii ilman avainta, ja poista avain siellä.

Source: https://docs.uavmatrix.com/fi/mavcraft/connections/
