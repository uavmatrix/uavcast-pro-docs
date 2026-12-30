# Asennus epäonnistuu

> Korjaa UAVcast-Pron asennusvirheet, kuten No installation candidate found tai failed dependencies: tarkista 64-bittinen käyttöjärjestelmä, internet, levytila ja asennuslokki.

Ajoit komennon `curl -fsSL https://install.uavmatrix.com | sudo bash` ja se pysähtyi virheeseen, jäi jumiin tai päättyi ilman toimivaa verkkokäyttöliittymää.

| Mitä näet | Todennäköinen syy | Aloita kohdasta |
| --- | --- | --- |
| No installation candidate for … found! | 32-bittinen käyttöjärjestelmä tai tukematon arkkitehtuuri | [Tarkistus 1](https://docs.uavmatrix.com/fi/troubleshooting/installation-fails/#check-1) |
| Failed to update package lists, or Failed to install dependencies | Ei internetiä tai rikkinäinen apt-asetus | [Tarkistus 2](https://docs.uavmatrix.com/fi/troubleshooting/installation-fails/#check-2) |
| Jumittuu pitkäksi aikaa Pi Zero 2 W:llä | Vähän muistia ja hidas tallennustila | [Tarkistus 3](https://docs.uavmatrix.com/fi/troubleshooting/installation-fails/#check-3) |
| Service failed to start | Komponentti ei käynnistynyt asennuksen jälkeen | [Tarkistus 4](https://docs.uavmatrix.com/fi/troubleshooting/installation-fails/#check-4) |

## Tarkistus 1: 64-bittinen käyttöjärjestelmä

UAVcast-Pro v6 vaatii 64-bittisen käyttöjärjestelmän: arm64:n tai amd64:n (x86-tietokoneet). arm64-arkkitehtuurilla muut kortit kuin Raspberry Pi (Jetson ja muut ARM-kortit) vaativat UAVcast-Pro 6.5.3:n tai uudemman. Vanhemmat asennusohjelmat pysähtyvät viestiin *Device is not a Raspberry Pi*.

```bash
dpkg --print-architecture   # pitää tulostaa arm64 tai amd64
uname -m                    # aarch64 tai x86_64
```

Jos näet `armhf`, `armv7l` tai `i686`, käyttöjärjestelmäsi on 32-bittinen. Kirjoita **Raspberry Pi OS (64-bit)** SD-kortille Raspberry Pi Imagerilla ja asenna UAVcast-Pro uudelleen. Tuettuja järjestelmiä ovat Raspberry Pi OS, Debian ja Ubuntu. Katso [Tuetut laitteistot](https://docs.uavmatrix.com/fi/reference/supported-hardware/).

## Tarkistus 2: Internet ja apt

Asennusohjelma lataa UAVcast-Pron ja järjestelmäpaketit sekä asentaa ZeroTierin ja Tailscalen.

1. Tarkista internet-yhteys: `curl -I https://install.uavmatrix.com`.
2. Aja `sudo apt update` käsin ja korjaa näytettävät virheet, esimerkiksi kolmannen osapuolen tietovaraston vanhentunut avain.
3. Aja asennusohjelma uudelleen. Sen ajaminen useammin kuin kerran on turvallista.

## Tarkistus 3: Vähätehoiset kortit

Raspberry Pi Zero 2 W:llä asennus kestää paljon kauemmin kuin Pi 4:llä tai 5:llä, ja asennusohjelma näyttää arvion ajasta. Anna sen valmistua. Käytä nopeaa SD-korttia ja vakaata virtalähdettä: asennuksen aikana tapahtuva alijännitteestä johtuva uudelleenkäynnistys jättää asennuksen kesken.

## Tarkistus 4: Lue asennuslokki

Asennusohjelma kirjoittaa kaiken tiedostoon `/opt/uavcast-pro/installer.log`.

```bash
sudo tail -n 100 /opt/uavcast-pro/installer.log
```

Katso viimeisiä virherivejä. Jos asennusohjelma pysähtyy ennen kuin se ehtii luoda kansion `/opt/uavcast-pro`, loki on tiedostossa `/tmp/uavcast-installer.log`.

## Asenna tietty versio

Jos haluat listata arkkitehtuurillesi saatavilla olevat versiot tai asentaa jonkin niistä:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l          # näytä versiot
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2  # asenna 6.5.2
```

## Vieläkö epäonnistuu?

Lähetä osoitteeseen **[support@uavmatrix.com](mailto:support@uavmatrix.com)** tiedosto `/opt/uavcast-pro/installer.log`, komentojen `cat /etc/os-release` ja `dpkg --print-architecture` tulosteet sekä kortin malli.

Aiheeseen liittyvää: [Asenna UAVcast-Pro](https://docs.uavmatrix.com/fi/get-started/installation/)

Source: https://docs.uavmatrix.com/fi/troubleshooting/installation-fails/
