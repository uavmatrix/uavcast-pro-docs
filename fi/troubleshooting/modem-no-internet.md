# 4G-modeemi yhdistetty, mutta ei internetiä

> LTE-modeemi näyttää signaalin ja operaattorin, mutta drone ei saa internetiä? Tarkista modeemin tyyppi, APN, SIM-PIN ja data, verkon prioriteetti ja oletusreitti.

Sivu **Modeemi** näyttää signaalin, operaattorin ja ehkä IP-osoitteen, mutta drone ei saa yhteyttä internetiin: VPN ei yhdisty, lisenssiä ei voi tarkistaa, eikä video ja telemetria saavu maa-asemalle LTE:n yli.

| Mitä näet | Todennäköinen syy | Aloita kohdasta |
| --- | --- | --- |
| Modeemia ei ole yhdistetty | Linux ei näe modeemia tai siltä puuttuu virta | [Tarkistus 1](https://docs.uavmatrix.com/fi/troubleshooting/modem-no-internet/#check-1) |
| Virhe, jossa mainitaan HiLink-modeemi, tai USB-tikulle ei ole Yhdistä-painiketta | Väärä modeemin tyyppi | [Tarkistus 2](https://docs.uavmatrix.com/fi/troubleshooting/modem-no-internet/#check-2) |
| Rekisteröitynyt verkkoon, mutta ei IPv4-osoitetta | Väärä APN, PIN-koodi tai SIM-kortilla ei ole dataa | [Tarkistus 3](https://docs.uavmatrix.com/fi/troubleshooting/modem-no-internet/#check-3) |
| Modeemilla on IP-osoite, mutta internet kulkee yhä Wi-Fi:n kautta | Verkon prioriteetti suosii Wi-Fi:tä | [Tarkistus 4](https://docs.uavmatrix.com/fi/troubleshooting/modem-no-internet/#check-4) |
| Toimii kotona, ei kentällä (tai päinvastoin) | Verkkovierailu, mobiilikattavuus tai kotiverkko modeemin aliverkossa | [Tarkistus 5](https://docs.uavmatrix.com/fi/troubleshooting/modem-no-internet/#check-5) |

![UAVcast-Pron Modeemi-sivu, jossa on valittuna Perinteinen (PPP) ja paneeli Modeemia ei ole yhdistetty](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Modeemi-sivu, jossa on valittuna Perinteinen (PPP) ja ei modeemia kytkettynä. Kun modeemi on kytketty, oikeanpuoleinen kortti näyttää signaalin laadun, tilan, operaattorin ja IPv4-tiedot.*

## Tarkistus 1: Löytyykö modeemi?

Jos sivulla lukee **Modeemia ei ole yhdistetty**:

1. Tarkista, että modeemin virranvalo palaa ja modeemi istuu tukevasti USB-porttiin.
2. Modeemi voi vetää enemmän virtaa kuin Raspberry Pi:n USB-portti antaa. Seuraa yleisnäkymän riviä **Virransyöttö**. Jos siinä lukee **Jännite liian matala – käytä tehokkaampaa virtalähdettä**, korjaa virta ensin: [Alijännite ja suorituskyvyn rajoitus](https://docs.uavmatrix.com/fi/troubleshooting/undervoltage-and-throttling/).
3. Aja Pi:llä `lsusb` nähdäksesi modeemin ja `mmcli -L` nähdäksesi, onko ModemManager löytänyt sen. HiLink-modeemi ei näy `mmcli`:ssä; se näkyy verkkoliitäntänä komennossa `ip addr`.

Modeemi ilmestyy sivulle itsestään, kun se on havaittu.

## Tarkistus 2: Valitse oikea modeemin tyyppi

USB-modeemeja on kahta tyyppiä, ja **Modeemin tyyppi** on vastattava omaasi.

|  | **HiLink** | **Perinteinen (PPP)** |
| --- | --- | --- |
| Miten Linux näkee sen | Verkkosovitin (modeemi on pieni reititin) | Modeemi, jota ModemManager hallitsee |
| Kuka yhdistää | Modeemi itse, automaattisesti | UAVcast-Pro, painikkeilla **Yhdistä** ja **Katkaise yhteys** |
| Huawei-esimerkki | E3372**h** | E3372**s** |

Jos valitset **Perinteinen (PPP)** HiLink-modeemille, loki kertoo *HiLink modem detected … Please change your modem type to 'HiLink' in settings.* Vaihda **Modeemin tyyppi** ja virhe katoaa.

## Tarkistus 3: APN, PIN-koodi ja SIM-kortti

**Perinteinen (PPP)**-modeemilla:

1. Jätä **Yhteyspisteen nimi (APN, valinnainen)** aluksi tyhjäksi. UAVcast-Pro kokeilee silloin verkkosi oletus-APN:ää ja SIM-kortille tunnettuja APN:iä ja muistaa toimivan (*Found a working … it will be used from now on* lokissa).
2. Jos se ei toimi, syötä operaattorisi mobiilidatalle antama APN. Jotkin operaattorit vaativat myös **Käyttäjätunnus (valinnainen)** ja **Salasana (valinnainen)**.
3. Jos SIM-kortissa on PIN-koodi, syötä se kenttään **PIN-koodi (valinnainen)** tai poista PIN-koodi laittamalla SIM-kortti puhelimeen. **Avaus tarvitaan** kohdassa **Modeemin tiedot** kertoo, onko SIM lukittu.
4. Laita SIM-kortti puhelimeen ja tarkista, että mobiilidata toimii ja liittymässä on datamäärää jäljellä.

**HiLink**-modeemilla APN asetetaan modeemin omalla verkkosivulla, yleensä osoitteessa `http://192.168.8.1`. Avaa se Pi:ltä tai kytke modeemi kannettavaan.

> **UAVcast-Pro yrittää jatkuvasti**
>
> Perinteinen modeemi yhdistyy käynnistyksessä ja yhdistää uudelleen signaalin katkettua itsestään. Jos modeemi yhdistyy saamatta osoitetta, UAVcast-Pro vaihtaa sen raaka-IP-tilaan ja yrittää uudelleen. Odota minuutti käynnistyksen jälkeen ennen kuin muutat asetuksia.

## Tarkistus 4: Tee modeemista oletusreitti

Jos Pi on myös Wi-Fi:ssä tai Ethernetissä, liikenne lähtee ulos ensisijaisen liitännän kautta, ei välttämättä modeemin.

1. Siirry kohtaan **Verkot**.
2. Valitse kohdasta **Verkon prioriteetti** ennen lentoa **Modeemi ensisijainen (ulkotila)**. **WiFi ensisijainen (sisätila)** säästää matkapuhelindataa kotona, mutta lähettää kaiken Wi-Fi:n kautta.
3. Kohdassa **Verkkoliitännät** tarkista, että modeemiliitäntä on merkitty **Oletus**-liitännäksi ja että **Oletusyhdyskäytävä** näyttää *via* modeemiliitännän.

![Verkot-sivu, jossa Verkon prioriteetti on Auto ja liitäntätaulukossa wlan0 on oletus](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Verkot-sivu, jossa on käytössä Auto (järjestelmän oletus) ja Wi-Fi (wlan0) oletusreittinä. Valitse tässä Modeemi ensisijainen (ulkotila), jotta liikenne kulkee modeemin kautta.*

Testaa Pi:ltä pelkän modeemin kautta:

```bash
ping -c 3 -I wwan0 1.1.1.1   # Perinteinen modeemi (liitännän nimi voi erota)
ip route                     # ensimmäinen "default via" -rivi on käytössä oleva reitti
```

## Tarkistus 5: Vain kentällä ilmenevät ongelmat

- **Verkkovierailu**: ulkomailla käytettävä SIM-kortti voi tarvita operaattorin aktivoiman verkkovierailun. Tarkista puhelimella samalla SIM-kortilla.
- **Mobiilikattavuus**: katso kohtia **Signaalin laatu** ja **Tekniikka**. Jotkin IoT-SIM-kortit toimivat vain tietyillä taajuuksilla tai tekniikoilla.
- **Aliverkon päällekkäisyys**: HiLink-modeemit jakavat osoitteita `192.168.8.x`. Jos kotiverkkosi tai toimistoverkkosi käyttää myös `192.168.8.0/24`, reititys hajoaa. Vaihda paikallisverkon tai modeemin aliverkko.

## Vieläkö ei internetiä?

[Lataa lokit](https://docs.uavmatrix.com/fi/troubleshooting/collect-logs/) valiten **Modeemin hallinta**, lisää komentojen `mmcli -m 0` ja `ip route` tulos ja lähetä ne osoitteeseen **[support@uavmatrix.com](mailto:support@uavmatrix.com)** modeemin mallin ja operaattorin kanssa.

Aiheeseen liittyvää: [Matkapuhelinmodeemi](https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/cellular-modem/) · [Verkot](https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/networks/)

Source: https://docs.uavmatrix.com/fi/troubleshooting/modem-no-internet/
