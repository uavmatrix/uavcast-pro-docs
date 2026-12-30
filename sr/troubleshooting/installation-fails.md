# Instalacija ne uspeva

> Rešite greške instalatera UAVcast-Pro, poput No installation candidate found ili failed dependencies: proverite 64-bitni OS, internet, disk i zapis instalatera.

Pokrenuli ste `curl -fsSL https://install.uavmatrix.com | sudo bash` i on je stao sa greškom, zamrznuo se ili je završio bez radećeg veb-interfejsa.

| Šta vidite | Verovatan uzrok | Počnite na |
| --- | --- | --- |
| No installation candidate for … found! | 32-bitni OS ili nepodržana arhitektura | [Provera 1](https://docs.uavmatrix.com/sr/troubleshooting/installation-fails/#check-1) |
| Failed to update package lists, or Failed to install dependencies | Nema interneta ili neispravna apt podešavanja | [Provera 2](https://docs.uavmatrix.com/sr/troubleshooting/installation-fails/#check-2) |
| Dugo se zamrzava na Pi Zero 2 W | Malo RAM-a i spor disk | [Provera 3](https://docs.uavmatrix.com/sr/troubleshooting/installation-fails/#check-3) |
| Servis nije uspeo da se pokrene | Komponenta se nije pokrenula posle instalacije | [Provera 4](https://docs.uavmatrix.com/sr/troubleshooting/installation-fails/#check-4) |

## Provera 1: 64-bitni operativni sistem

UAVcast-Pro v6 zahteva 64-bitni OS: arm64 ili amd64 (x86 PC-ovi). Na arm64 platformi, ploče koje nisu Raspberry Pi (Jetson i druge ARM ploče) zahtevaju UAVcast-Pro 6.5.3 ili noviji. Stariji instaleri se zaustavljaju sa *Device is not a Raspberry Pi*.

```bash
dpkg --print-architecture   # mora da ispiše arm64 ili amd64
uname -m                    # aarch64 ili x86_64
```

Ako vidite `armhf`, `armv7l` ili `i686`, imate 32-bitni OS. Upišite **Raspberry Pi OS (64-bit)** na karticu pomoću Raspberry Pi Imager-a i ponovo instalirajte. Podržani sistemi su Raspberry Pi OS, Debian i Ubuntu. Pogledajte [Podržani hardver](https://docs.uavmatrix.com/sr/reference/supported-hardware/).

## Provera 2: Internet i apt

Instalater preuzima UAVcast-Pro i sistemske pakete, i instalira ZeroTier i Tailscale.

1. Proverite pristup internetu: `curl -I https://install.uavmatrix.com`.
2. Ručno pokrenite `sudo apt update` i ispravite greške koje prikaže, na primer repozitorijum treće strane sa isteklim ključem.
3. Ponovo pokrenite instalater. Bezbedno je pokrenuti ga više puta.

## Provera 3: Ploče male snage

Na Raspberry Pi Zero 2 W instalacija traje znatno duže nego na Pi 4 ili 5, a instalater prikazuje procenu vremena. Pustite ga da završi. Koristite brzu SD karticu i stabilno napajanje: resetovanje zbog niskog napona tokom instalacije ostavlja nedovršenu instalaciju.

## Provera 4: Pročitajte zapis instalatera

Instalater sve upisuje u `/opt/uavcast-pro/installer.log`.

```bash
sudo tail -n 100 /opt/uavcast-pro/installer.log
```

Pogledajte poslednje redove sa greškom. Ako instalater otkaže pre nego što uspe da napravi `/opt/uavcast-pro`, zapis je u `/tmp/uavcast-installer.log`.

## Instalacija određene verzije

Da biste prikazali verzije dostupne za vašu arhitekturu ili instalirali jednu od njih:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l          # prikaz verzija
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2  # instalacija 6.5.2
```

## Još uvek ne uspeva?

Pošaljite `/opt/uavcast-pro/installer.log`, ispis komandi `cat /etc/os-release` i `dpkg --print-architecture` i model ploče na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Srodno: [Instalacija UAVcast-Pro](https://docs.uavmatrix.com/sr/get-started/installation/)

Source: https://docs.uavmatrix.com/sr/troubleshooting/installation-fails/
