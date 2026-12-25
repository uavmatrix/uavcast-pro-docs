# Lähetä suorana

> Mistä löydät YouTuben suoratoiston avaimen, mihin liität sen MavCraft GCS:ssä ja miten lähetät suorana HUD:n kanssa. Myös Twitch, Facebook, mikä tahansa RTMP-palvelin ja SRT.

**Lähetä suorana** lähettää dronen videon HUD:n kanssa suoraan MavCraftista YouTubeen, Twitchiin, Facebookiin, omalle palvelimellesi tai lähetysvastaanottimeen. Et tarvitse OBS:ää tai muuta ohjelmaa.

Avaa oikeasta reunasta **Video**-välilehti ja avaa sen osio **Lähetä suorana**.

## Lähetä YouTubeen

Tarvitset yhden asian YouTubesta: **suoratoiston avaimen**. Se kertoo YouTubelle, mihin kanavaan video kuuluu.

### 1. Kopioi suoratoiston avain

*Kuva YouTube Studiosta: 1 oikeassa yläkulmassa Luo-painike, jonka valikossa on Go live, 2 vasemman valikon Stream, 3 Stream key -kenttä ja sen vieressä Kopioi-painike.*

*Kuva Missä suoratoiston avain on YouTube Studiossa.*

1. MavCraftissa napsauta osion **Lähetä suorana** kohdassa **Avaa YouTube Studio** ja kirjaudu kanavallesi.
2. Napsauta oikeassa yläkulmassa **Luo** ja sitten **Lähetä suorana**.
3. Napsauta vasemmalla olevasta valikosta **Virta**. Ensimmäisellä kerralla napsauta **Luo virta** ja anna sille nimi.
4. Napsauta **Suoratoiston avain** -kohdan vieressä **Kopioi**.

Sivulla ei tarvita suoratoiston osoitetta. MavCraft tuntee jo YouTuben osoitteen ja lähettää videon salattuna.

> **Ensimmäinen kerta tällä kanavalla?**
>
> YouTube voi kestää **jopa 24 tuntia** ennen kuin suoratoisto on käytössä kanavalla, ja kanava on vahvistettava. Tee tämä päivää ennen, kun tarvitset sitä. Katso [Aloita suoratoisto](https://support.google.com/youtube/answer/2474026) YouTuben ohjeesta.

### 2. Liitä se MavCraftiin ja lähetä suorana

![Lähetä suorana -osio viidellä numeroidulla merkillä: Lähetä kohteeseen asetettuna YouTube, Suoratoiston avain -kenttä täynnä pisteitä, Lähetä asetettuna Video + HUD, bittinopeus ja oranssi painike Lähetä suorana](https://docs.uavmatrix.com/fi/img/mavcraft/settings/golive-youtube.webp)

1. Aseta **Lähetä kohteeseen** arvoon **YouTube**.
2. Liitä avain kenttään **Suoratoiston avain** ja paina **Enter**. Se tallennetaan tämän tietokoneen avainnippuun, joten teet tämän vain kerran.
3. Valitse, mitä lähetetään kohdassa **Lähetä**. **Video + HUD** on tavallisin valinta.
4. Pidä koko ja bittinopeus ennallaan, kun kokeilet ensimmäistä kertaa. Katso [Kuvanlaatu](https://docs.uavmatrix.com/fi/mavcraft/settings/go-live/#quality).
5. Napsauta **Lähetä suorana**.

### 3. Tarkista, että lähetys on käynnissä

![Lähetä suorana -osion alareuna suoratoiston aikana: painike Lopeta lähetys ja rivi, jossa on punainen piste, Live, 1280×720, 30 fps, 4,1 Mbit/s, GPU-koodain ja ääni päällä](https://docs.uavmatrix.com/fi/img/mavcraft/settings/golive-live.webp)

Rivi painikkeen alla näyttää **Live**, kun YouTube on hyväksynyt videon. Tämä kestää muutaman sekunnin.

Punainen **LIVE**-siru ja lähetysaika pysyvät yläpalkissa jokaisella sivulla, joten unohdat varmasti, että lähetys on päällä. Napsauta sitä palataksesi näihin asetuksiin.

![Lähetysaika näkyvänä LIVE-sirussa yläpalkissa](data:image/webp;base64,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)

YouTube Studio näyttää kuvan muutaman sekunnin päästä. Jos **automaattinen käynnistys** on pois päältä suoratoistollasi, paina myös **Lähetä suorana** YouTube Studiossa.

Kun olet valmis, napsauta MavCraftissa **Lopeta lähetys**.

> **Kokeile ensin yksityisesti**
>
> Aseta suoratoisto YouTube Studiossa tilaan **Yksityinen** tai **Linkillä näkyvä** ennen kokeilua. Katsojat näkevät kaiken, mitä HUD näyttää.

> **Pidä suoratoiston avain salassa**
>
> Jokainen, jolla on avaimesi, voi lähettää kanavallesi. MavCraft ei koskaan näytä tallennettua avainta, eikä sitä kirjoiteta asetustiedostoihin tai lokeihin. Jos avain on vuotanut, esimerkiksi kuvakaappauksessa, napsauta sen vieressä YouTube Studiossa **Palauta** ja liitä uusi avain MavCraftiin.

## Twitch, Facebook ja muut RTMP-palvelimet

![Lähetä suorana -osio, jossa Lähetä kohteeseen on asetettuna RTMP, palvelimen osoite alkaa rtmps://live.example.com/app ja suoratoiston avain näkyy pisteinä](https://docs.uavmatrix.com/fi/img/mavcraft/settings/golive-rtmp.webp)

1. Aseta **Lähetä kohteeseen** arvoon **RTMP**.
2. Kirjoita **Palvelin**-osoite alla olevasta taulukosta.
3. Liitä **Suoratoiston avain** ja paina **Enter**.
4. Napsauta **Lähetä suorana**.

Jos sait yhden pitkän osoitteen, jonka lopussa on avain, liitä koko osoite kenttään **Palvelin**. MavCraft siirtää avaimen omaan kenttäänsä.

| Palvelu | Palvelin | Mistä avain löytyy |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboardin kohdassa Settings › Stream, **Primary Stream key** |
| Facebook | **Server URL**, joka näkyy avaimen vieressä | Live Producer › Streaming software |
| Vimeo, Wowza ja muut | RTMP- tai RTMPS-osoite tapahtuman asetuksissa | Sama sivu |
| Oma MediaMTX- tai nginx-rtmp-palvelin | `rtmp://192.168.1.10/live` | Mikä tahansa nimi, esimerkiksi `drone` |

Valitse osoite, joka alkaa `rtmps://`, kun palvelu tarjoaa sellaisen. Video on silloin salattu matkalla.

## SRT komentokeskukselle tai lähettäjälle

SRT lähettää kadonneen videon uudelleen, joten se selviytyy heikosta verkosta paremmin kuin RTMP. Käytä sitä, kun vastaanottaja pyytää sitä.

![Lähetä suorana -osio, jossa Lähetä kohteeseen on asetettuna SRT, palvelin 203.0.113.5:9000, suoratoiston tunnus ja salalause pisteinä sekä viive 200 ms](https://docs.uavmatrix.com/fi/img/mavcraft/settings/golive-srt.webp)

1. Aseta **Lähetä kohteeseen** arvoon **SRT**.
2. Kirjoita **Palvelin**-kenttään vastaanottajan isäntä ja portti, esimerkiksi `203.0.113.5:9000`.
3. Täytä **Suoratoiston tunnus** ja **Salalause**, jos sait ne. Salalauseessa on 10–79 merkkiä, ja se salaa suoratoiston.
4. Aseta **Viive**. Käytä noin nelinkertaista kierrosaikaa vastaanottajaan, ja enemmän heikossa verkossa. 200 ms on hyvä lähtökohta.
5. Napsauta **Lähetä suorana**.

Voit myös liittää koko SRT-osoitteen kenttään **Palvelin**. MavCraft täyttää muut kentät siitä:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

Kokeile omassa verkossasi [MediaMTX](https://mediamtx.org/):llä: käytä palvelinta `192.168.1.10:8890` ja suoratoiston tunnusta `publish:drone`. Avaa sitten selaimessa osoite `http://192.168.1.10:8888/drone` katsoaksesi kuvan.

## Kuvanlaatu

| Internet-yhteytesi | Koko | Kuvataajuus | Bittinopeus |
| --- | --- | --- | --- |
| Heikko 4G, lähetysnopeus noin 3 Mbit/s | 480p | 25 | 1500 kbit/s |
| Normaali 4G tai 5G, lähetysnopeus 6 Mbit/s tai enemmän | 720p | 30 | 4000 kbit/s (oletus) |
| Nopea, lähetysnopeus 12 Mbit/s tai enemmän | 1080p | 30 | 8000 kbit/s |

Nämä ovat hyviä lähtökohtia. Lähetysnopeutesi kannattaa olla noin puolitoistakertainen bittinopeuteen verrattuna, koska yhteys ei ole koskaan tasainen. YouTubella on oma luettelonsa [suositelluista bittinopeuksista](https://support.google.com/youtube/answer/2853702).

- **Lähetä:** **Video + HUD** piirtää mittarit videon päälle. **Vain HUD** lähettää mittarit ilman kameran kuvaa. **Vain video** välittää kameran oman virran sellaisenaan, ja se kuluttaa lähes ei lainkaan prosessoria.
- **HUD:** **Täysi** tai **Minimi** mittarit suoratoistossa. Tämä ei muuta omaa näyttöäsi.
- **Ääni:** lähettää päävideon äänen, vaikka omat kaiuttimesi olisivat pois päältä. Voit vaihtaa sen suorankin aikana.

Muut asetukset ovat lukittuina, kun olet suorana. Lopeta lähetys, jos haluat muuttaa niitä.

## Jos se ei toimi

| Viesti | Mitä tehdä |
| --- | --- |
| **Odotetaan videota** | Päävideo ei vielä toistu. Aloita se kohdassa [Video › Lähde](https://docs.uavmatrix.com/fi/mavcraft/settings/video/#source). |
| **Palvelin hylkäsi lähetyksen. Tarkista suoratoiston avain** | Kopioi avain uudelleen. Varmista, että se on tälle kanavalle tehty eikä sitä ole palautettu. |
| **Palvelin sulkee yhteyden jatkuvasti** | Avain on väärä, tai suoratoisto ei ole vielä käytössä kanavalla. |
| **Palvelimen nimeä ei löydy** tai **Palvelimeen ei saada yhteyttä** | Tarkista palvelimen osoite ja tämän tietokoneen internet-yhteys. Jotkin yritysverkot estävät portin 1935 (RTMP). Kokeile `rtmps://`-osoitetta. |
| **Internet-yhteys ei pysy perässä** | Laske **Bittinopeutta**, sitten **Kokoa**. |
| **Tämä tietokone ei ehdi piirtää suoratoistoa tarpeeksi nopeasti** | Laske **Kokoa** tai **Kuvataajuutta**, tai käytä **Vain video** -vaihtoehtoa. |
| **Vastaanottaja ei vastaa** (SRT) | Tarkista osoite, ja että vastaanotin on käynnissä ja kuuntelee sitä UDP-porttia. |
| **Väärä salalause, tai vain toinen osapuoli käyttää salalausetta** (SRT) | Kirjoita sama salalause molemmille puolille, tai jätä se tyhjäksi molemmilta. |
| **Yhdistetään uudelleen** | Yhteys katkesi. MavCraft yrittää itse uudelleen. |

Kun lähetät [demoa](https://docs.uavmatrix.com/fi/mavcraft/connections/#demo), HUD-merkintänä on **DEMO**, joten kukaan ei luule sitä oikeaksi lennoksi.

Jos haluat lähettää kuvan omassa verkossasi olevalle ohjelmalle, katso [HUD-ulostulo](https://docs.uavmatrix.com/fi/mavcraft/settings/hud-output/).

Source: https://docs.uavmatrix.com/fi/mavcraft/settings/go-live/
