# Instalacija ne uspijeva

> Riješite greške instalacijskog programa UAVcast-Pro poput No installation candidate found ili failed dependencies: provjerite 64-bitni OS, internet, disk i zapis instalacije.

Pokrenuli ste `curl -fsSL https://install.uavmatrix.com | sudo bash` i zaustavilo se s greškom, zapelo ili završilo bez radnog web sučelja.

| Što vidite | Vjerojatni uzrok | Počnite kod |
| --- | --- | --- |
| No installation candidate for … found! | 32-bitni OS ili nepodržana arhitektura | [Provjera 1](https://docs.uavmatrix.com/hr/troubleshooting/installation-fails/#check-1) |
| Failed to update package lists, ili Failed to install dependencies | Nema interneta ili pokvarena apt postavka | [Provjera 2](https://docs.uavmatrix.com/hr/troubleshooting/installation-fails/#check-2) |
| Dugo visi na Pi Zero 2 W | Malo memorije i spora pohrana | [Provjera 3](https://docs.uavmatrix.com/hr/troubleshooting/installation-fails/#check-3) |
| Usluga se ne pokreće | Neka komponenta se nakon instalacije nije mogla pokrenuti | [Provjera 4](https://docs.uavmatrix.com/hr/troubleshooting/installation-fails/#check-4) |

## Provjera 1: 64-bitni operacijski sustav

UAVcast-Pro v6 treba 64-bitni OS: arm64 ili amd64 (x86 računala). Na arm64 platformi, za ploče koje nisu Raspberry Pi (Jetson i druge ARM ploče) treba UAVcast-Pro 6.5.3 ili noviji; stariji instalacijski programi zaustavljaju se s porukom *Device is not a Raspberry Pi*.

```bash
dpkg --print-architecture   # mora ispisati arm64 ili amd64
uname -m                    # aarch64 ili x86_64
```

Ako vidite `armhf`, `armv7l` ili `i686`, imate 32-bitni OS. Zapišite **Raspberry Pi OS (64-bit)** na karticu pomoću programa Raspberry Pi Imager i ponovno instalirajte. Podržani sustavi su Raspberry Pi OS, Debian i Ubuntu; pogledajte [Podržani hardver](https://docs.uavmatrix.com/hr/reference/supported-hardware/).

## Provjera 2: Internet i apt

Instalacijski program preuzima UAVcast-Pro i sistemske pakete te instalira ZeroTier i Tailscale.

1. Provjerite pristup internetu: `curl -I https://install.uavmatrix.com`.
2. Ručno pokrenite `sudo apt update` i ispravite greške koje pokaže, na primjer repozitorij treće strane s isteklim ključem.
3. Ponovno pokrenite instalacijski program. Sigurno ga je pokrenuti više puta.

## Provjera 3: Ploče male snage

Na Raspberry Pi Zero 2 W instalacija traje mnogo duže nego na Pi 4 ili 5, a instalacijski program prikazuje procjenu vremena. Pustite je da završi. Koristite brzu SD karticu i stabilno napajanje: reset zbog podnapona tijekom instalacije ostavlja napola dovršenu instalaciju.

## Provjera 4: Pročitajte zapis instalacije

Instalacijski program sve zapisuje u `/opt/uavcast-pro/installer.log`.

```bash
sudo tail -n 100 /opt/uavcast-pro/installer.log
```

Pogledajte zadnje retke greške. Ako instalacijski program padne prije nego što može stvoriti `/opt/uavcast-pro`, zapis je u `/tmp/uavcast-installer.log`.

## Instalacija određene verzije

Za popis verzija dostupnih za vašu arhitekturu ili za instalaciju jedne od njih:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l          # popis verzija
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2  # instalira 6.5.2
```

## Još uvijek ne uspijeva?

Pošaljite `/opt/uavcast-pro/installer.log`, ispis naredbi `cat /etc/os-release` i `dpkg --print-architecture` te model svoje ploče na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Povezano: [Instalacija UAVcast-Pro](https://docs.uavmatrix.com/hr/get-started/installation/)

Source: https://docs.uavmatrix.com/hr/troubleshooting/installation-fails/
