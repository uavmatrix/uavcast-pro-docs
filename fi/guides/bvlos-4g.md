# Lento näköetäisyyden ulkopuolelle 4G:llä Fleet Managerin VPN:llä

> Lennä dronea 4G/LTE:n yli UAVcast-Prolla, matkapuhelinmodeemilla ja Fleet Managerin VPN:llä. Telemetria ja live-video QGroundControlissa tai Mission Plannerissa.

Tämä opas vie dronen testipöydältä lentoon matkapuhelinverkon yli: telemetria ja live-video QGroundControlissa tai Mission Plannerissa siellä, missä kummassakin päässä on kuuluvuutta. Se käyttää [Fleet Managerin](https://docs.uavmatrix.com/fi/fleet-manager/) mukana tulevaa VPN:ää, joka kuuluu UAVcast-Pro-lisenssiin. Kumpikaan pää ei siis tarvitse julkista IP-osoitetta eikä porttiohjausta.

**Aika:** noin tunti. **Tarvitset:**

- Aputietokoneen (Raspberry Pi 4 tai 5, tai muu [tuettu kortti](https://docs.uavmatrix.com/fi/reference/supported-hardware/)), jossa on [asennettu UAVcast-Pro](https://docs.uavmatrix.com/fi/get-started/installation/) ja [aktivoitu lisenssi](https://docs.uavmatrix.com/fi/get-started/license-activation/).
- MAVLink-lentokontrollerin (ArduPilot tai PX4), USB-datakaapelin tai TELEM-kytkennät.
- USB-4G/LTE-modeemin ja datakäyttöisen SIM-kortin. Poista SIM-kortin PIN-koodi ensin puhelimesta, se säästää vaivaa.
- Kameran, jos haluat videota.
- Kannettavan tietokoneen, jossa on QGroundControl tai Mission Planner, ja [Tailscale-asiakasohjelman](https://tailscale.com/download).
- [Fleet Manager -organisaation](https://docs.uavmatrix.com/fi/fleet-manager/set-up-organization/), jossa olet omistaja tai ylläpitäjä.

> **Säännöt lentämiseen näkölinjan ulkopuolella**
>
> Lentäminen näkölinjan ulkopuolella (BVLOS) vaatii useimmissa maissa luvan. UAVcast-Pro tuo sinulle yhteyden. Toiminnallinen hyväksyntä, riskiarvio ja failsafe-toiminnot ovat sinun vastuullasi.

## Näin osat liittyvät toisiinsa

```text
Lentokontrolleri ──USB/UART── UAVcast-Pro ──4G──► internet ──► kannettava
                                    │                               │
                                    └──── Fleet Manager VPN ────────┘
                  telemetria ja video striimikytkennän porteissa
```

Drone lähettää MAVLink-viestit ja H.264-videon kannettavasi VPN-osoitteeseen. VPN tekee kannettavasta tavoitettavan 4G:n yli, aivan kuin molemmat olisivat samassa lähiverkossa.

> **Haluatko käyttää omaa VPN:ää?**
>
> Voit käyttää Fleet Managerin sijaan omaa ZeroTier-verkkoa tai Tailscale-tailnetia: katso [VPN](https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/vpn/) ja [Yhteys dronelle 4G:n yli Tailscalella](https://docs.uavmatrix.com/fi/guides/remote-access-tailscale/). Vaiheet 1, 2 sekä 7–9 pysyvät samoina.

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

## 3. Ota VPN käyttöön Fleet Managerissa

Avaa Fleet Managerissa **Verkko**. Jos siinä näkyy **Ota VPN-verkko käyttöön**, valitse se. Tämä luo organisaatiosi yksityisen verkon. Katso [Verkko ja VPN](https://docs.uavmatrix.com/fi/fleet-manager/network/).

## 4. Paritä drone ja liitä se VPN:ään

1. Siirry UAVcast-Prossa kohtaan **Hallinta → Laivastonhallinta** ja valitse **Yhdistä Fleet Manageriin**. Merkitse ylös 8-numeroinen koodi.
2. Siirry Fleet Managerissa kohtaan **Parvi → Parita laite**, syötä koodi ja vahvista laite.
3. Pidä **VPN-yhteys**-vaiheessa **Ota VPN käyttöön tälle dronelle** rastitettuna ja valitse **Viimeistele paritus**.
4. Drone näkyy kohdassa **Verkko → Yhdistetyt laitteet** tyypillä **UAV** ja `100.x.y.z`-osoitteella.

Koko ohje: [Lisää ensimmäinen drone Fleet Manageriin](https://docs.uavmatrix.com/fi/fleet-manager/pair-uav/).

## 5. Liitä kannettava VPN:ään

1. Asenna Tailscale kannettavaan. Tailscale-tiliä ei tarvita, koska Fleet Manager käyttää omaa VPN-palvelintaan.
2. Kopioi Fleet Managerissa kohdasta **Verkko → Laitteet** osion **Yhdistä laite** alta **GCS:n yhdistämiskomento** ja aja se kannettavalla järjestelmänvalvojana (macOS:ssä ja Linuxissa `sudo`-komennolla).
3. Kannettava ilmestyy kohtaan **Yhdistetyt laitteet**. Valitse sarakkeen **Tyyppi** kohdalta **Määritä**, valitse **Maa-asema (GCS)** ja valitse **Viimeistele määritys**.
4. Testaa: aja kannettavalta `ping <drone VPN IP>`. Dronen verkkokäyttöliittymän voit nyt avata osoitteesta `http://<drone VPN IP>/`.

Lisätiedot ja kuvakaappaukset: [Yhdistä maa-asema Fleet Managerin VPN-verkkoon](https://docs.uavmatrix.com/fi/fleet-manager/connect-gcs/).

## 6. Lähetä telemetria ja video kannettavalle

1. Siirry Fleet Managerissa kohtaan **Verkko → Striimikytkennät** ja valitse **Lisää kytkentä**.
2. Valitse drone ja kannettava ja valitse **Luo kytkentä**. Fleet Manager lähettää kohteen dronelle, ja se näkyy dronen **Maa-asemat**-sivulla pilvi-kuvakkeen kanssa.
3. Lue kytkennän portit sarakkeesta **Portit**: videoportti ja telemetriaportti. Kannettavalla ensimmäisen dronen oletusportit ovat `5600` ja `14550`.
4. Salli kannettavan palomuurissa saapuva UDP-liikenne näissä porteissa (komennot: [Ei videota QGroundControlissa tai Mission Plannerissa, tarkistus 3](https://docs.uavmatrix.com/fi/troubleshooting/no-video-in-gcs/#check-3)).

## 7. Käynnistä kamera

1. Avaa **Kamera → Kameran asetukset**, aseta **Otetaanko kamera käyttöön?** arvoon **Kyllä** ja valitse kamera kohdasta **Valitse kamera**.
2. LTE:llä aloita asetuksilla **Resoluutio** 1280×720, **Valitse FPS** 15–20 ja **Bittinopeus:** noin 1000–1500 kbps.
3. Asetukset tallentuvat heti, kun muutat niitä. Paina **Käynnistä**, jos kamera ei vielä käy.

## 8. Avaa maa-asema

- **QGroundControl** yhdistää UDP-porttiin 14550 itsestään. Videota varten aseta videoasetuksissa **Lähde**-kohdaksi **UDP h.264 Video Stream** ja käytä kytkennän videoporttia.
- **Mission Planner**: valitse **UDP**, paina **Yhdistä**, syötä kytkennän telemetriaportti. Videota varten aseta GStreamer-lähde kuten [Mission Plannerin ohjeessa](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/mission-planner/) kerrotaan.

## 9. Testaa 4G-yhteys ennen lentoa

1. Sammuta aputietokoneen Wi-Fi tai vie drone pois sen kuuluvuudelta, jotta ainoa yhteys on modeemi.
2. Tarkista yleisnäkymä: **Matkapuhelinverkko** yhdistetty, **VPN** yhdistetty, **Maa-asema** *Lähetetään*, **Video** käynnissä.
3. Seuraa yhteyttä maassa 10 minuuttia, mieluiten lentopaikalla. Etsi videon jäätymisiä ja telemetria-aukkoja.
4. Tarkista **Lentokontrolleri → Yhteys**-sivulta **GCS-failsafe-tiedot**. Jos siinä lukee **Varoitus – failsafe pois käytöstä**, ota GCS-failsafe käyttöön lentokontrollerilla (ArduPilot: `FS_GCS_ENABL` Planessa, `FS_GCS_ENABLE` Copterissa; PX4: `NAV_DLL_ACT`) ja valitse sen toiminto. Näin drone toimii itsenäisesti, kun yhteys katkeaa.

> **Tallenna jokainen lento**
>
> Ota käyttöön **Tallenna automaattisesti, kun drone on Armattu** kohdassa **Kamera → Tallenteet → Asetukset**. Saat jokaisesta lennosta videon ja telemetrialokin myöhempää tarkastelua varten: [Lentojen tallennus ja tarkastelu](https://docs.uavmatrix.com/fi/guides/recording-flight-review/).

> **UAVnet lopetetaan**
>
> UAVnet, UAVmatrixin isännöimä ZeroTier-kontrolleri, lopetetaan, ja sen tilalle tulee Fleet Manager. Jos dronesi käyttävät nyt UAVnet-verkkoa, siirrä ne Fleet Managerin VPN:ään yllä kuvatulla tavalla.

## Seuraavaksi

- [Videon ja telemetrian striimaus useisiin maa-asemiin](https://docs.uavmatrix.com/fi/guides/multiple-ground-stations/)
- [RTK-GPS 4G:n yli NTRIP-palvelimen kautta](https://docs.uavmatrix.com/fi/guides/rtk-ntrip-caster/)
- Hallitsetko useaa dronea? [Dronelaivaston käyttöönotto Fleet Managerilla](https://docs.uavmatrix.com/fi/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/fi/guides/bvlos-4g/
