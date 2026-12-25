# Diegimas nepavyksta

> Ištaisykite UAVcast-Pro diegimo klaidas, pvz., No installation candidate found arba failed dependencies: patikrinkite 64 bitų OS, internetą, diską ir diegimo žurnalą.

Paleidote `curl -fsSL https://install.uavmatrix.com | sudo bash`, o diegimas sustojo su klaida, užstrigo arba baigėsi, bet veikiančios žiniatinklio sąsajos nėra.

| Ką matote | Tikėtina priežastis | Pradėkite nuo |
| --- | --- | --- |
| No installation candidate for … found! | 32 bitų OS arba nepalaikoma architektūra | [Patikra 1](https://docs.uavmatrix.com/lt/troubleshooting/installation-fails/#check-1) |
| Failed to update package lists, or Failed to install dependencies | Nėra interneto arba sugadintas apt nustatymas | [Patikra 2](https://docs.uavmatrix.com/lt/troubleshooting/installation-fails/#check-2) |
| Ant Pi Zero 2 W ilgai užstringa | Mažai atminties ir lėta saugykla | [Patikra 3](https://docs.uavmatrix.com/lt/troubleshooting/installation-fails/#check-3) |
| Service failed to start | Po diegimo nepavyko paleisti komponento | [Patikra 4](https://docs.uavmatrix.com/lt/troubleshooting/installation-fails/#check-4) |

## 1 patikra: 64 bitų operacinė sistema

UAVcast-Pro v6 reikia 64 bitų OS: arm64 ar amd64 (x86 kompiuteriai). Ant arm64 plokščių, kurios nėra Raspberry Pi (Jetson ir kitos ARM plokštės), reikia UAVcast-Pro 6.5.3 ar naujesnės versijos. Senesnės diegimo programos sustoja su *Device is not a Raspberry Pi*.

```bash
dpkg --print-architecture   # turi išvesti arm64 arba amd64
uname -m                    # aarch64 arba x86_64
```

Jei matote `armhf`, `armv7l` ar `i686`, naudojate 32 bitų OS. Įrašykite **Raspberry Pi OS (64-bit)** naudodami Raspberry Pi Imager ir diegkite iš naujo. Palaikomos sistemos: Raspberry Pi OS, Debian ir Ubuntu; žr. [Palaikoma įranga](https://docs.uavmatrix.com/lt/reference/supported-hardware/).

## 2 patikra: Internetas ir apt

Diegimo programa atsisiunčia UAVcast-Pro ir sistemos paketus bei įdiegia ZeroTier ir Tailscale.

1. Patikrinkite interneto prieigą: `curl -I https://install.uavmatrix.com`.
2. Paleiskite `sudo apt update` rankiniu būdu ir ištaisykite visas klaidas, kurias jis parodo, pavyzdžiui, trečiosios šalies saugyklą su pasibaigusiu raktu.
3. Paleiskite diegimo programą dar kartą. Ją saugu paleisti daugiau nei vieną kartą.

## 3 patikra: Mažos galios plokštės

Ant Raspberry Pi Zero 2 W diegimas trunka gerokai ilgiau nei ant Pi 4 ar 5, o diegimo programa parodo laiko įvertį. Leiskite jam baigti. Naudokite greitą SD kortelę ir stabilų maitinimo šaltinį: įtampos nukritimas diegimo metu, dėl kurio įrenginys paleidžiamas iš naujo, palieka nebaigtą diegimą.

## 4 patikra: Perskaitykite diegimo žurnalą

Diegimo programa viską įrašo į `/opt/uavcast-pro/installer.log`.

```bash
sudo tail -n 100 /opt/uavcast-pro/installer.log
```

Pažiūrėkite paskutines klaidų eilutes. Jei diegimo programa nepavyksta dar prieš sukurdama `/opt/uavcast-pro`, žurnalas yra `/tmp/uavcast-installer.log`.

## Įdiekite konkrečią versiją

Norėdami sužinoti, kokios versijos prieinamos jūsų architektūrai, arba įdiegti vieną iš jų:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l          # rodyti versijas
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2  # įdiegti 6.5.2
```

## Problema išlieka

Siųskite failą `/opt/uavcast-pro/installer.log`, komandų `cat /etc/os-release` ir `dpkg --print-architecture` išvestį bei savo plokštės modelį el. paštu **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Susiję: [Įdiegti UAVcast-Pro](https://docs.uavmatrix.com/lt/get-started/installation/)

Source: https://docs.uavmatrix.com/lt/troubleshooting/installation-fails/
