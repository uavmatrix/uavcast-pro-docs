# Lento näköetäisyyden ulkopuolelle 4G:llä

> Lennä dronea 4G/LTE:n yli UAVcast-Prolla, matkapuhelinmodeemilla ja omalla Tailscale- tai ZeroTier-VPN:llä. Telemetria ja live-video QGroundControlissa tai Mission Plannerissa.

Tämä opas vie dronen testipöydältä lentoon matkapuhelinverkon yli: telemetria ja live-video QGroundControlissa tai Mission Plannerissa siellä, missä kummassakin päässä on kuuluvuutta. 4G:llä dronella ei ole julkista osoitetta, johon kannettava pääsisi käsiksi, joten drone ja kannettava liittyvät samaan VPN:ään – omaan Tailscale-tailnetiisi tai ZeroTier-verkkoosi – eikä kumpikaan pää tarvitse julkista IP-osoitetta eikä porttiohjausta.

[Fleet Manager](https://docs.uavmatrix.com/fi/fleet-manager/) näyttää ja ohjaa dronea ilman VPN:ää lainkaan; tämä opas on silloin, kun haluat lisäksi oman maa-aseman.

**Aika:** noin tunti. **Tarvitset:**

- Aputietokoneen (Raspberry Pi 4 tai 5, tai muu [tuettu kortti](https://docs.uavmatrix.com/fi/reference/supported-hardware/)), jossa on [asennettu UAVcast-Pro](https://docs.uavmatrix.com/fi/get-started/installation/) ja [aktivoitu lisenssi](https://docs.uavmatrix.com/fi/get-started/license-activation/).
- MAVLink-lentokontrollerin (ArduPilot tai PX4), USB-datakaapelin tai TELEM-kytkennät.
- USB-4G/LTE-modeemin ja datakäyttöisen SIM-kortin. Poista SIM-kortin PIN-koodi ensin puhelimesta, se säästää vaivaa.
- Kameran, jos haluat videota.
- Kannettavan tietokoneen, jossa on QGroundControl tai Mission Planner, sekä [Tailscale-asiakasohjelman](https://tailscale.com/download) tai ZeroTierin.
- Oman Tailscale-tailnetin tai ZeroTier-verkon, ja tilin, jolla voit kirjata laitteita sisään.

> **Säännöt lentämiseen näkölinjan ulkopuolella**
>
> Lentäminen näkölinjan ulkopuolella (BVLOS) vaatii useimmissa maissa luvan. UAVcast-Pro tuo sinulle yhteyden. Toiminnallinen hyväksyntä, riskiarvio ja failsafe-toiminnot ovat sinun vastuullasi.

## Näin osat liittyvät toisiinsa

```text
Flight controller ──USB/UART── UAVcast-Pro ──4G──► internet ──► laptop
                                    │                               │
                                    └──── your VPN (Tailscale/ZeroTier) ────┘
                           telemetry and video to the laptop's VPN address
```

Drone lähettää MAVLink-viestit ja H.264-videon kannettavasi VPN-osoitteeseen. VPN tekee kannettavasta tavoitettavan 4G:n yli, aivan kuin molemmat olisivat samassa lähiverkossa.

## 1. Yhdistä lentokontrolleri

1. Kytke lentokontrolleri aputietokoneeseen USB:llä, tai kytke TELEM-portti (TX→RX, RX→TX, GND→GND) ja ota MAVLink käyttöön kyseisessä portissa (`SERIALx_PROTOCOL = 2` ArduPilotissa, `MAV_x_CONFIG` PX4:ssä).
2. Avaa UAVcast-Prossa **Lentokontrolleri → Yhteys**. Valitse yhteystyypiksi **USB** tai **UART / sarja** ja jätä **Portti** ja **Siirtonopeus** kohtaan **Automaattinen**.
3. Odota, että tila on **Yhdistetty** ja kohdassa **Ilma-alus** näkyy ilma-alus. Jos tila pysyy kohdassa **Ei sydämenlyöntiä**, katso [Lentokontrollerilta ei tule MAVLink-heartbeatia](https://docs.uavmatrix.com/fi/troubleshooting/no-mavlink-heartbeat/).

## 2. Määritä modeemi

1. Kytke modeemi ja avaa **Modeemi**.
2. Aseta **Otetaanko matkapuhelinmodeemi käyttöön?** arvoon **Kyllä** ja valitse **Modeemin tyyppi**: **HiLink** modeemeille, jotka toimivat USB-verkkosovittimena (esimerkiksi Huawei E3372h), muille **Perinteinen (PPP)**.
3. Perinteisellä modeemilla jätä **Yhteyspisteen nimi (APN, valinnainen)** tyhjäksi. UAVcast-Pro selvittää SIM-kortillesi sopivan APN:n ja muistaa sen.
4. Odota kohdassa **Modeemin tiedot**, että operaattori ja IPv4-osoite tulevat näkyviin.
5. Siirry kohtaan **Verkot** ja valitse **Modeemi ensisijainen (ulkotila)**, jotta liikenne kulkee modeemin kautta, vaikka Wi-Fi olisi lähellä.

Lisätiedot: [4G/LTE-USB-modeemin asetukset](https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/cellular-modem/). Jos modeemi yhdistyy, mutta mikään ei lataudu: [Modeemi yhdistetty, mutta ei internetiä](https://docs.uavmatrix.com/fi/troubleshooting/modem-no-internet/).

## 3. Laita drone VPN:ään

1. Avaa UAVcast-Prossa **Virtuaalinen yksityisverkko** ja aseta **Ota VPN käyttöön** arvoon **Kyllä**.
2. Valitse **Palvelut**-kohdasta **Tailscale** tai **ZeroTier** ja kirjaa drone sisään: Tailscalella käytä **Web-kirjautuminen → Luo kirjautumislinkki** -toimintoa tai välilehteä **Todennusavain**; ZeroTierillä syötä **Verkkotunnus** ja hyväksy drone ZeroTier-ohjaimessasi.
3. Odota, että **VPN-tiedot** näyttää tilan **Yhdistetty** ja osoitteen `100.x.y.z` (Tailscale) tai `10.x` (ZeroTier).

Lisätiedot: [Tavoita drone 4G:n yli VPN:llä](https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/vpn/) ja [Etäyhteys Tailscalella](https://docs.uavmatrix.com/fi/guides/remote-access-tailscale/).

## 4. Laita kannettava samaan VPN:ään

1. Asenna Tailscale- tai ZeroTier-asiakasohjelma kannettavalle ja liity samaan tailnetiin tai verkkoon.
2. Selvitä kannettavan VPN-osoite: `tailscale ip` (tai Tailscale-sovellus) tai ZeroTier-sovittimen osoite.
3. Testaa: aja kannettavalta `ping <drone VPN IP>`. Dronen verkkokäyttöliittymän voit nyt avata osoitteesta `http://<drone VPN IP>/`.

## 5. Lähetä telemetria ja video kannettavalle

1. Avaa UAVcast-Prossa **Ground Control Stations** ja valitse **Lisää kohde**.
2. Kirjoita kenttään **Kohteen IP tai isäntä** kannettavasi **VPN**-osoite, ei sen Wi-Fi-osoite.
3. Aseta telemetria- ja videoportit. Oletukset ovat `14550` ja `5600`. Kytke **Ota telemetria käyttöön** ja **Ota video käyttöön** päälle.
4. Salli kannettavan palomuurissa saapuva UDP-liikenne näissä porteissa (komennot: [Ei videota QGroundControlissa tai Mission Plannerissa, tarkistus 3](https://docs.uavmatrix.com/fi/troubleshooting/no-video-in-gcs/#check-3)).

## 6. Käynnistä kamera

1. Avaa **Kamera → Kameran asetukset**, aseta **Otetaanko kamera käyttöön?** arvoon **Kyllä** ja valitse kamera kohdasta **Valitse kamera**.
2. LTE:llä aloita asetuksilla **Resoluutio** 1280×720, **Valitse FPS** 15–20 ja **Bittinopeus:** noin 1000–1500 kbps.
3. Asetukset tallentuvat heti, kun muutat niitä. Paina **Käynnistä**, jos kamera ei vielä käy.

## 7. Avaa maa-asema

- **QGroundControl** yhdistää UDP-porttiin 14550 itsestään. Videota varten aseta videoasetuksissa **Source** arvoon **UDP h.264 Video Stream** kohteen videoporttiin.
- **Mission Planner**: valitse **UDP**, paina **Yhdistä**, syötä kohteen telemetriaportti. Videota varten aseta GStreamer-lähde kuten [Mission Plannerin ohjeessa](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/mission-planner/) kerrotaan.

## 8. Testaa 4G-yhteys ennen lentoa

1. Sammuta aputietokoneen Wi-Fi tai vie drone pois sen kuuluvuudelta, jotta ainoa yhteys on modeemi.
2. Tarkista yleisnäkymä: **Matkapuhelinverkko** yhdistetty, **VPN** yhdistetty, **Maa-asema** *Lähetetään*, **Video** käynnissä.
3. Seuraa yhteyttä maassa 10 minuuttia, mieluiten lentopaikalla. Etsi videon jäätymisiä ja telemetria-aukkoja.
4. Tarkista **Lentokontrolleri → Yhteys**-sivulta **GCS-failsafe-tiedot**. Jos siinä lukee **Varoitus – failsafe pois käytöstä**, ota GCS-failsafe käyttöön lentokontrollerilla (ArduPilot: `FS_GCS_ENABL` Planessa, `FS_GCS_ENABLE` Copterissa; PX4: `NAV_DLL_ACT`) ja valitse sen toiminto. Näin drone toimii itsenäisesti, kun yhteys katkeaa.

> **Tallenna jokainen lento**
>
> Ota käyttöön **Tallenna automaattisesti, kun drone on Armattu** kohdassa **Kamera → Tallenteet → Asetukset**. Saat jokaisesta lennosta videon ja telemetrialokin myöhempää tarkastelua varten: [Lentojen tallennus ja tarkastelu](https://docs.uavmatrix.com/fi/guides/recording-flight-review/).

> **UAVnet lopetetaan**
>
> UAVnet, UAVmatrixin isännöimä ZeroTier-kontrolleri, lopetetaan. Jos dronesi käyttävät nyt UAVnet-verkkoa, siirrä ne omaan Tailscale- tai ZeroTier-verkkoosi yllä kuvatulla tavalla.

## Seuraavaksi

- [Videon ja telemetrian striimaus useisiin maa-asemiin](https://docs.uavmatrix.com/fi/guides/multiple-ground-stations/)
- [RTK-korjaukset NTRIP-palvelimelta](https://docs.uavmatrix.com/fi/guides/rtk-ntrip-caster/)
- Hallitsetko useaa dronea? [Dronelaivaston käyttöönotto Fleet Managerilla](https://docs.uavmatrix.com/fi/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/fi/guides/bvlos-4g/
