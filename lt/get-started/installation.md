# UAVcast-Pro diegimas

> Įdiekite UAVcast-Pro viena komanda 64 bitų Raspberry Pi OS, Debian ar Ubuntu sistemoje (arm64 ar amd64), tada atidarykite žiniatinklio sąsają ir sukurkite administratoriaus naudotoją.

Įdiekite viena komanda

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Paleiskite ją borto kompiuteryje (64 bitų Raspberry Pi OS, Debian arba Ubuntu, su internetu). Žemiau paaiškinama, ką ji daro ir kaip paruošti įrenginį.

> Dronui aktyvinti reikia UAVcast-Pro licencijos. Įsigykite ją UAVmatrix parduotuvėje.
>
> [Įsigyti UAVcast-Pro](https://uavmatrix.com/lt/checkout) · [Žr. planus ir kainas](https://uavmatrix.com/lt/products)

UAVcast-Pro įdiegiamas viena komanda bet kurioje 64 bitų Debian pagrindo Linux sistemoje: Raspberry Pi OS, Debian ar Ubuntu, arm64 ar amd64 architektūroje. Diegimo programa atsisiunčia naujausią laidą, įdiegia jos priklausomybes ir paslaugas bei baigusi parodo žiniatinklio sąsajos adresą. Tai trunka apie 10 minučių, o Raspberry Pi Zero 2 W, 2 ar 3 modeliuose – apie 30 minučių.

## Prieš pradedant

- 64 bitų OS borto kompiuteryje. Patikrinkite su `uname -m`: turi išvesti `aarch64` arba `x86_64`.
- Šakniniame diske bent 500 MB laisvos vietos (`df -h /`).
- Įrenginys diegimo metu turi turėti interneto ryšį.
- SSH arba klaviatūra ir ekranas įrenginyje, taip pat naudotojas su `sudo` teisėmis.

## 1 žingsnis: operacinės sistemos įrašymas

**Raspberry Pi**

1. Atidarykite [Raspberry Pi Imager](https://www.raspberrypi.com/software/) ir pasirinkite savo Pi modelį.
2. Pasirinkite **Raspberry Pi OS (64-bit)**. Pakanka **Lite** versijos, ji palieka daugiau procesoriaus vaizdui.
3. Atidarykite OS pritaikymo nustatymus. Nustatykite kompiuterio vardą, naudotojo vardą ir slaptažodį, Wi-Fi tinklą ir šalį bei įjunkite SSH.
4. Įrašykite kortelę, įdėkite ją į Pi ir įjunkite maitinimą.

Ubuntu Server 64 bitų versija Raspberry Pi taip pat tinka.

**Kitos arm64 plokštės**

Įrašykite gamintojo 64 bitų Ubuntu ar Debian atvaizdį (pavyzdžiui, NVIDIA Jetson – JetPack Ubuntu), atlikite pirmojo paleidimo nustatymus ir įjunkite SSH.

Arm64 plokštėms, kurios nėra Raspberry Pi, reikalinga UAVcast-Pro 6.5.3 ar naujesnė versija; senesnės diegimo programos sustoja su pranešimu *Device is not a Raspberry Pi*.

**x86-64 PC**

Įdiekite 64 bitų Debian ar Ubuntu (Server arba Desktop). Diegimo programa OS versijos nepatikrina, todėl naudokite dabartinę, palaikomą versiją, pavyzdžiui, Ubuntu 22.04 LTS ar naujesnę.

Tada prisijunkite per SSH ir atnaujinkite sistemą:

```bash
sudo apt update && sudo apt full-upgrade -y
```

## 2 žingsnis: diegimo programos paleidimas

Ant drono:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Diegimo programa:

1. Aptinka architektūrą ir atsisiunčia atitinkamą laidą į `/opt/uavcast-pro`.
2. Įdiegia reikalingus sistemos paketus: NetworkManager, ModemManager, GStreamer, v4l-utils, Redis, Python ir kitus.
3. Raspberry Pi plokštėje atlaisvina GPIO UART skrydžio valdikliui (pašalina nuoseklaus prisijungimo konsolę iš `cmdline.txt`, perkelia Bluetooth nuo UART) ir padidina kameros atminties baseiną dviem kameroms. Prieš tai sukuriamos pradinių `config.txt` ir `cmdline.txt` atsarginės kopijos.
4. Įdiegia ZeroTier, Tailscale, mavlink-router ir MediaMTX.
5. Įdiegia ir paleidžia UAVcast-Pro paslaugas.
6. Patikrina, ar yra pagrindiniai įrankiai, ir parodo žiniatinklio adresą.

Baigus pamatysite:

```text
✅ Installation completed successfully!

Please reboot your device to complete the installation.

To access the UAVcast-Pro web interface, open your browser and navigate to:
http://192.168.1.50
```

Paleiskite iš naujo, kad UART ir kameros pakeitimai įsigaliotų:

```bash
sudo reboot
```

> **Leiskite lėtoms plokštėms baigti**
>
> Pi Zero 2 W eigos juosta kelias minutes gali stovėti vietoje, kol apt veikia. Nepradėkite antro diegimo: diegimo programa neleidžia jo paleisti dukart, o antra kopija tik sulėtina pirmąją. Visas žurnalas – `/opt/uavcast-pro/installer.log`.

### Konkrečios versijos diegimas

Išvardykite jūsų architektūrai prieinamas versijas:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l
```

Įdiekite vieną iš jų su `-b`:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

Versiją vėliau galite pakeisti ir žiniatinklio sąsajoje. Žr. [UAVcast-Pro atnaujinimas](https://docs.uavmatrix.com/lt/get-started/updating/).

## 3 žingsnis: žiniatinklio sąsajos atidarymas

Kompiuteryje tame pačiame tinkle atidarykite naršyklę ir eikite į diegimo programos išvestą adresą, pavyzdžiui, `http://192.168.1.50`. Žiniatinklio sąsaja veikia **80** prievade.

Jei nežinote adreso:

- Pabandykite kompiuterio vardą, kurį nustatėte Raspberry Pi Imager, pavyzdžiui, `http://raspberrypi.local`. Tam reikalingas mDNS; jis veikia daugumoje namų tinklų ir macOS, Linux bei Windows 10 ar naujesnėse versijose.
- Ieškokite įrenginio maršrutizatoriaus prijungtų klientų sąraše.
- Įrenginyje paleiskite `hostname -I`.

Pirmas puslapis, kurį matysite, yra **Programa**, nes UAVcast-Pro licencijos dar nėra. Šoninė juosta lieka pilka (*Funkcijai reikia licencijos*), kol įrenginys neturi licencijos.

## 4 žingsnis: licencijos aktyvinimas

Eikite į **Programa → Licencijų tvarkytuvė**, įklijuokite raktą į lauką **Įveskite licencijos raktą** ir pasirinkite **Patikrinti**. Tam įrenginiui reikia interneto ryšio. Visa eiga, įrenginių vietos ir licencijos perkėlimas aprašyti skyriuje [Licencijavimas ir aktyvinimas](https://docs.uavmatrix.com/lt/get-started/license-activation/).

## 5 žingsnis: administratoriaus naudotojo sukūrimas

Naujai įdiegtoje sistemoje **nėra naudotojų ir prisijungimo**: kiekvienas, kas gali pasiekti žiniatinklio sąsają, turi visišką administratoriaus prieigą. Sukurkite administratoriaus paskyrą, kol dronas nebus prijungtas prie bendro tinklo ar interneto.

1. Šoninėje juostoje eikite į **Naudotojai** (skyriuje **Valdymas**).
2. Pasirinkite **Pridėti naudotoją**.
3. Įveskite **Naudotojo vardas** (bent 3 simboliai) ir **Slaptažodis** (bent 6 simboliai). Pirmasis naudotojas visada yra **Administratorius**.
4. Pasirinkite **Sukurti naudotoją**.

Nuo dabar žiniatinklio sąsaja reikalaus prisijungimo. Sesijos galioja 7 dienas. Naudotojams tik skaitymui žr. [Naudotojai ir prieiga](https://docs.uavmatrix.com/lt/uavcast-pro/users/).

## Kas įdiegiama

| Elementas | Vieta |
| --- | --- |
| Programa, vykdomieji failai, duomenų bazė (`uavcast.db`), žurnalai | `/opt/uavcast-pro` |
| Diegimo programos žurnalas | `/opt/uavcast-pro/installer.log` |
| systemd paslaugos | `uavcast-web`, `uavcast-factory`, `mavlink-manager`, `uavcast-camera`, `uavcast-ntrip`, `uavcast-dns`, `mediamtx`, `internet-check` |
| MAVLink maršrutizatoriaus konfigūracija | `/etc/mavlink-router/main.conf` (sukuria UAVcast-Pro, nekeiskite) |

Patikrinkite, ar veikia žiniatinklio paslauga:

```bash
sudo systemctl status uavcast-web
```

## Pašalinimas

Diegimo programa turi pašalinimo režimą. Ji sustabdo ir pašalina visas UAVcast-Pro paslaugas, nustatymų duomenų bazę ir programos failus `/opt/uavcast-pro`, o jei ZeroTier, Tailscale ir Redis įdiegė UAVcast-Pro, pašalina ir juos. Bendrieji paketai, pavyzdžiui, NetworkManager, ModemManager ir GStreamer, lieka.

```bash
sudo /opt/uavcast-pro/factory/ApplicationInstaller --uninstall
```

Nuo UAVcast-Pro 6.5.3 skrydžių įrašai `/opt/uavcast-pro/recordings` išsaugomi. Pridėkite `--delete-recordings`, kad įrašai būtų pašalinti, arba `--purge-deps`, kad būtų pašalinti ir ZeroTier, Tailscale bei Redis, įdiegti prieš UAVcast-Pro. Ankstesnėse versijose pašalinus visas aplankas `/opt/uavcast-pro` ištrinamas, įskaitant įrašus, todėl pirmiausia nukopijuokite įrašus, kuriuos norite išsaugoti.

> **Pirmiausia išregistruokite licenciją**
>
> Pašalinus programą licencijos vieta neatlaisvinama. Prieš valydami įrenginį, išregistruokite jį skiltyje **Programa → Licencijų tvarkytuvė**, kitaip be kito įrenginio vietos atlaisvinti nebegalėsite. Žr. [Licencijavimas ir aktyvinimas](https://docs.uavmatrix.com/lt/get-started/license-activation/#unregister-a-device).

## Atnaujinimas iš UAVcast-Pro 4.x ar 5.x

6 versija – visiškai perrašyta ir negali importuoti 4.x ar 5.x nustatymų. Užsirašykite antžeminės stoties, kameros ir modemo nustatymus, įrašykite naują 64 bitų OS ir įdiekite 6 versiją.

Jei diegimo programa praneša *An older version of UAVcast-Pro has been detected at /opt/UAVcast-Pro*, pirmiausia pašalinkite ją. Tai ištrina senus nustatymus:

```bash
sudo rm -rf /opt/UAVcast-Pro
```

## Jei diegimas nepavyksta

| Pranešimas ar simptomas | Sprendimas |
| --- | --- |
| *No installation candidate for … found!* | OS yra 32 bitų arba architektūra nepalaikoma. Patikrinkite `uname -m` ir perrašykite 64 bitų atvaizdį. |
| *Not enough free space. … need 500MB* | Atlaisvinkite vietos arba naudokite didesnę kortelę. |
| *Another process is currently using the system package manager* | Vyksta automatinis atnaujinimas. Palaukite kelias minutes ir paleiskite diegimo programą iš naujo. |
| *Another installer is already running* | Palaukite, kol baigsis pirmoji diegimo programa. |
| *Installation completed with errors* su raudonu ✗ | Paleiskite diegimo programą iš naujo. Jei klaida kartojasi, išsiųskite `/opt/uavcast-pro/installer.log` palaikymo tarnybai adresu [support@uavmatrix.com](mailto:support@uavmatrix.com). |
| Žiniatinklio puslapis neatsidaro | Patikrinkite `sudo systemctl status uavcast-web`, pabandykite IP vietoj kompiuterio vardo ir įsitikinkite, kad 80 prievadą nenaudoja kita programa. |

Daugiau sprendimų: [Diegimas nepavyksta](https://docs.uavmatrix.com/lt/troubleshooting/installation-fails/) ir [Žiniatinklio sąsaja neatsidaro](https://docs.uavmatrix.com/lt/troubleshooting/web-interface-wont-open/).

Source: https://docs.uavmatrix.com/lt/get-started/installation/
