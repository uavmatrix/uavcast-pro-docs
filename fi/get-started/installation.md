# Asenna UAVcast-Pro

> Asenna UAVcast-Pro yhdellä komennolla 64-bittiseen Raspberry Pi OS:ään, Debianiin tai Ubuntuun (arm64 tai amd64). Avaa sitten verkkokäyttöliittymä ja luo ylläpitäjäkäyttäjä.

Asenna yhdellä komennolla

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Aja se aputietokoneella (64-bittinen Raspberry Pi OS, Debian tai Ubuntu, internetyhteydellä). Alla olevat vaiheet kertovat, mitä komento tekee ja miten laite valmistellaan.

> Dronen aktivointiin tarvitset UAVcast-Pro-lisenssin. Osta se UAVmatrix-kaupasta.
>
> [Osta UAVcast-Pro](https://uavmatrix.com/fi/checkout) · [Katso paketit ja hinnat](https://uavmatrix.com/fi/products)

UAVcast-Pro asennetaan yhdellä komennolla mihin tahansa 64-bittiseen Debian-pohjaiseen Linux-järjestelmään: Raspberry Pi OS, Debian tai Ubuntu, arm64- tai amd64-prosessorilla. Asennusohjelma lataa uusimman julkaisun, asentaa sen riippuvuudet ja palvelut ja tulostaa verkkokäyttöliittymän osoitteen, kun se on valmis. Asennus kestää noin 10 minuuttia, Raspberry Pi Zero 2 W:llä, Pi 2:lla tai Pi 3:lla noin 30 minuuttia.

## Ennen aloittamista

- 64-bittinen käyttöjärjestelmä aputietokoneella. Tarkista komennolla `uname -m`: tulosteen pitää olla `aarch64` tai `x86_64`.
- Vähintään 500 MB vapaana juurilevyllä (`df -h /`).
- Internetyhteys laitteella asennuksen aikana.
- SSH-yhteys tai näppäimistö ja näyttö laitteeseen sekä käyttäjä, jolla on `sudo`-oikeudet.

## Vaihe 1: Kirjoita käyttöjärjestelmä

**Raspberry Pi**

1. Avaa [Raspberry Pi Imager](https://www.raspberrypi.com/software/) ja valitse Pi-mallisi.
2. Valitse **Raspberry Pi OS (64-bit)**. **Lite**-versio riittää ja jättää enemmän suoritintehoa videolle.
3. Avaa käyttöjärjestelmän mukautusasetukset. Aseta isäntänimi, käyttäjätunnus ja salasana, Wi-Fi-verkkosi ja maa sekä ota SSH käyttöön.
4. Kirjoita kortti, aseta se Pi:hin ja kytke virta.

Ubuntu Server 64-bit Raspberry Pi:lle toimii myös.

**Muut arm64-kortit**

Kirjoita valmistajan 64-bittinen Ubuntu- tai Debian-levykuva (esimerkiksi NVIDIA Jetsonin JetPackin Ubuntu), tee ensikäynnistyksen asetukset ja ota SSH käyttöön.

Muut kuin Raspberry Pi -arm64-kortit vaativat UAVcast-Pro 6.5.3:n tai uudemman version. Vanhemmat asennusohjelmat pysähtyvät viestiin *Device is not a Raspberry Pi*.

**x86-64-PC**

Asenna 64-bittinen Debian tai Ubuntu (Server tai Desktop). Asennusohjelma ei tarkista julkaisun versiota, joten käytä ajankohtaista ja tuettua julkaisua, esimerkiksi Ubuntu 22.04 LTS:ää tai uudempaa.

Kirjaudu sitten SSH:lla ja päivitä järjestelmä:

```bash
sudo apt update && sudo apt full-upgrade -y
```

## Vaihe 2: Suorita asennusohjelma

Dronella:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Asennusohjelma:

1. Tunnistaa arkkitehtuurin ja lataa vastaavan julkaisun kansioon `/opt/uavcast-pro`.
2. Asentaa tarvitsemansa järjestelmäpaketit: NetworkManager, ModemManager, GStreamer, v4l-utils, Redis, Python ja muita.
3. Raspberry Pi:llä vapauttaa GPIO-UART:in lentokontrollerille (poistaa sarjakonsolin tiedostosta `cmdline.txt` ja siirtää Bluetoothin pois UART:ilta) ja suurentaa kameran muistialuetta kaksikameraisia kokoonpanoja varten. Alkuperäiset `config.txt` ja `cmdline.txt` varmuuskopioidaan ensin.
4. Asentaa ZeroTierin, Tailscalen, mavlink-routerin ja MediaMTX:n.
5. Asentaa ja käynnistää UAVcast-Pro-palvelut.
6. Tarkistaa, että tärkeimmät työkalut ovat paikallaan, ja tulostaa verkko-osoitteen.

Kun asennus on valmis, näet:

```text
✅ Installation completed successfully!

Please reboot your device to complete the installation.

To access the UAVcast-Pro web interface, open your browser and navigate to:
http://192.168.1.50
```

Käynnistä laite uudelleen, jotta UART- ja kameramuutokset tulevat voimaan:

```bash
sudo reboot
```

> **Anna hitaiden korttien valmistua**
>
> Pi Zero 2 W:llä edistymispalkki voi pysyä paikallaan minuuttikaupalla, kun apt työskentelee. Älä aloita toista asennusta: asennusohjelma ei käynnisty kahdesti, ja toinen kopio vain hidastaa ensimmäistä. Koko loki on tiedostossa `/opt/uavcast-pro/installer.log`.

### Asenna tietty versio

Listaa arkkitehtuuriisi sopivat versiot:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l
```

Asenna yksi niistä valitsemalla `-b`:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

Voit myös vaihtaa versiota myöhemmin verkkokäyttöliittymästä. Katso [Päivitä UAVcast-Pro](https://docs.uavmatrix.com/fi/get-started/updating/).

## Vaihe 3: Avaa verkkokäyttöliittymä

Samassa verkossa olevalla tietokoneella avaa selain ja mene asennusohjelman tulostamaan osoitteeseen, esimerkiksi `http://192.168.1.50`. Verkkokäyttöliittymä toimii portissa **80**.

Jos et tiedä osoitetta:

- Kokeile Raspberry Pi Imagerissa asettamaasi isäntänimeä, esimerkiksi `http://raspberrypi.local`. Tämä vaatii mDNS:n, joka toimii useimmissa kotiverkoissa sekä macOS:ssä, Linuxissa ja Windows 10:ssä tai uudemmassa.
- Etsi laite reitittimesi yhdistettyjen laitteiden luettelosta.
- Suorita laitteella komento `hostname -I`.

Ensimmäinen sivu, jonka näet, on **Sovellus**, koska UAVcast-Prolla ei ole vielä lisenssiä. Sivupalkki pysyy harmaana (*Ominaisuus vaatii lisenssin*), kunnes laite on lisensoitu.

## Vaihe 4: Aktivoi lisenssi

Kohdassa **Sovellus → Lisenssien hallinta** liitä avaimesi kenttään **Syötä lisenssiavain** ja valitse **Vahvista**. Laitteella pitää olla internetyhteys. Koko kulku, laitepaikat ja lisenssin siirtäminen on kuvattu sivulla [Lisensointi ja aktivointi](https://docs.uavmatrix.com/fi/get-started/license-activation/).

## Vaihe 5: Luo ylläpitäjäkäyttäjä

Uudessa asennuksessa ei ole **käyttäjiä eikä kirjautumista**: kuka tahansa, joka tavoittaa verkkokäyttöliittymän, saa täydet ylläpitäjän oikeudet. Luo ylläpitäjätili ennen kuin drone yhdistetään jaettuun verkkoon tai internetiin.

1. Mene sivupalkissa kohtaan **Käyttäjät** (kohdassa **Hallinta**).
2. Valitse **Lisää käyttäjä**.
3. Kirjoita **Käyttäjätunnus** (vähintään 3 merkkiä) ja **Salasana** (vähintään 6 merkkiä). Ensimmäinen käyttäjä on aina **Ylläpitäjä**.
4. Valitse **Luo käyttäjä**.

Tästä eteenpäin verkkokäyttöliittymä kysyy kirjautumista. Istunnot kestävät 7 päivää. Katso vain lukuoikeudelliset tilit sivulta [Käyttäjät ja käyttöoikeudet](https://docs.uavmatrix.com/fi/uavcast-pro/users/).

## Mitä asennetaan

| Osa | Sijainti |
| --- | --- |
| Sovellus, ohjelmatiedostot, tietokanta (`uavcast.db`), lokit | `/opt/uavcast-pro` |
| Asennusohjelman loki | `/opt/uavcast-pro/installer.log` |
| systemd-palvelut | `uavcast-web`, `uavcast-factory`, `mavlink-manager`, `uavcast-camera`, `uavcast-ntrip`, `uavcast-dns`, `mediamtx`, `internet-check` |
| MAVLink-reitittimen asetukset | `/etc/mavlink-router/main.conf` (UAVcast-Pro luo tiedoston, älä muokkaa sitä) |

Tarkista, että verkkopalvelu on käynnissä:

```bash
sudo systemctl status uavcast-web
```

## Poisto

Asennusohjelmassa on poistotila. Se pysäyttää ja poistaa kaikki UAVcast-Pro-palvelut, asetustietokannan ja ohjelmatiedostot kansiosta `/opt/uavcast-pro` sekä poistaa kokonaan ZeroTierin, Tailscalen ja Redisin, jos UAVcast-Pro asensi ne. Yleiset paketit, kuten NetworkManager, ModemManager ja GStreamer, jäävät paikalleen.

```bash
sudo /opt/uavcast-pro/factory/ApplicationInstaller --uninstall
```

UAVcast-Pro 6.5.3:sta alkaen lentotallenteet kansiossa `/opt/uavcast-pro/recordings` säilyvät. Lisää `--delete-recordings`, jos haluat poistaa tallenteet myös, tai `--purge-deps`, jos haluat poistaa myös ZeroTierin, Tailscalen ja Redisin, jotka asennettiin ennen UAVcast-Pro:ta. Vanhemmissa versioissa poisto poistaa koko kansion `/opt/uavcast-pro` tallenteineen, joten kopioi säilytettävät tallenteet ensin.

> **Poista laitteen rekisteröinti ensin**
>
> Poisto ei vapauta lisenssipaikkaa. Poista laitteen rekisteröinti kohdassa **Sovellus → Lisenssien hallinta** ennen kuin tyhjennät laitteen, muuten paikan vapauttaminen vaatii toisen laitteen. Katso [Lisensointi ja aktivointi](https://docs.uavmatrix.com/fi/get-started/license-activation/#unregister-a-device).

## Päivitys UAVcast-Pro 4.x- tai 5.x-versiosta

Versio 6 on täysin uudelleen kirjoitettu, eikä se tuo asetuksia versioista 4.x tai 5.x. Kirjoita muistiin maa-aseman, kameran ja modeemin asetukset, kirjoita uusi 64-bittinen käyttöjärjestelmä ja asenna versio 6.

Jos asennusohjelma ilmoittaa viestillä *An older version of UAVcast-Pro has been detected at /opt/UAVcast-Pro*, poista vanha versio ensin. Tämä poistaa vanhat asetukset:

```bash
sudo rm -rf /opt/UAVcast-Pro
```

## Jos asennus epäonnistuu

| Viesti tai oire | Korjaus |
| --- | --- |
| *No installation candidate for … found!* | Käyttöjärjestelmä on 32-bittinen tai arkkitehtuuria ei tueta. Tarkista `uname -m` ja kirjoita käyttöjärjestelmä uudelleen 64-bittisellä levykuvalla. |
| *Not enough free space. … need 500MB* | Vapauta tilaa tai käytä suurempaa korttia. |
| *Another process is currently using the system package manager* | Automaattinen päivitys on käynnissä. Odota muutama minuutti ja aja asennusohjelma uudelleen. |
| *Another installer is already running* | Anna ensimmäisen asennuksen valmistua. |
| *Installation completed with errors* ja punainen ✗ | Aja asennusohjelma uudelleen. Jos sama toistuu, lähetä tiedosto `/opt/uavcast-pro/installer.log` osoitteeseen [support@uavmatrix.com](mailto:support@uavmatrix.com). |
| Verkkosivu ei aukea | Tarkista `sudo systemctl status uavcast-web`, kokeile IP-osoitetta isäntänimen sijaan ja varmista, ettei mikään muu käytä porttia 80. |

Lisää korjauksia: [Asennus epäonnistuu](https://docs.uavmatrix.com/fi/troubleshooting/installation-fails/) ja [Verkkokäyttöliittymä ei aukea](https://docs.uavmatrix.com/fi/troubleshooting/web-interface-wont-open/).

Source: https://docs.uavmatrix.com/fi/get-started/installation/
