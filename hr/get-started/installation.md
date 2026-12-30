# Instalacija UAVcast-Pro

> Instalirajte UAVcast-Pro jednom naredbom na 64-bitni Raspberry Pi OS, Debian ili Ubuntu (arm64 ili amd64), zatim otvorite web sučelje i stvorite administratorskog korisnika.

Instalacija jednom naredbom

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Pokrenite je na pomoćnom računalu (64-bitni Raspberry Pi OS, Debian ili Ubuntu, s internetom). Koraci ispod objašnjavaju što radi i kako pripremiti uređaj.

> Za aktivaciju drona treba vam licenca UAVcast-Pro. Kupite je u trgovini UAVmatrix.
>
> [Kupi UAVcast-Pro](https://uavmatrix.com/hr/checkout) · [Pogledajte pakete i cijene](https://uavmatrix.com/hr/products)

UAVcast-Pro se instalira jednom naredbom na svakom 64-bitnom Linux sustavu temeljenom na Debianu: Raspberry Pi OS, Debian ili Ubuntu, na arm64 ili amd64. Instalater preuzima najnovije izdanje, instalira potrebne pakete i servise te na kraju ispiše adresu web sučelja. Traje oko 10 minuta, odnosno oko 30 minuta na Raspberry Pi Zero 2 W, 2 ili 3.

## Prije početka

- 64-bitni OS na pomoćnom računalu. Provjerite naredbom `uname -m`: mora ispisati `aarch64` ili `x86_64`.
- Najmanje 500 MB slobodno na korijenskom disku (`df -h /`).
- Pristup internetu na uređaju tijekom instalacije.
- SSH ili tipkovnica i zaslon na uređaju te korisnik s pravima `sudo`.

## Korak 1: Upis operativnog sustava

**Raspberry Pi**

1. Otvorite [Raspberry Pi Imager](https://www.raspberrypi.com/software/) i odaberite svoj model Pi-ja.
2. Odaberite **Raspberry Pi OS (64-bit)**. Verzija **Lite** je dovoljna i ostavlja više procesora za video.
3. Otvorite postavke prilagodbe OS-a. Postavite naziv računala, korisničko ime i lozinku, svoju Wi-Fi mrežu i državu te uključite SSH.
4. Zapišite karticu, stavite je u Pi i uključite napajanje.

Ubuntu Server 64-bit za Raspberry Pi također radi.

**Ostale arm64 ploče**

Upišite 64-bitnu Ubuntu ili Debian sliku proizvođača (na primjer Ubuntu iz JetPacka na NVIDIA Jetsonu), dovršite početno postavljanje pri prvom pokretanju i uključite SSH.

Arm64 ploče osim Raspberry Pi-ja trebaju UAVcast-Pro 6.5.3 ili noviji; stariji instaleri zaustavljaju se s porukom *Device is not a Raspberry Pi*.

**x86-64 računalo**

Instalirajte 64-bitni Debian ili Ubuntu (Server ili Desktop). Instalater ne provjerava verziju izdanja, pa koristite aktualno, podržano izdanje, na primjer Ubuntu 22.04 LTS ili noviji.

Zatim se prijavite preko SSH-a i ažurirajte sustav:

```bash
sudo apt update && sudo apt full-upgrade -y
```

## Korak 2: Pokretanje instalatera

Na dronu:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Instalater:

1. Prepoznaje arhitekturu i u `/opt/uavcast-pro` preuzima odgovarajuće izdanje.
2. Instalira sistemske pakete koji su mu potrebni: NetworkManager, ModemManager, GStreamer, v4l-utils, Redis, Python i ostale.
3. Na Raspberry Pi ploči oslobađa GPIO UART za kontroler leta (uklanja serijsku konzolu iz `cmdline.txt`, premješta Bluetooth s UART-a) i povećava memorijski spremnik kamere za postave s dvije kamere. Vaše izvorne datoteke `config.txt` i `cmdline.txt` prije toga se sigurnosno kopiraju.
4. Instalira ZeroTier, Tailscale, mavlink-router i MediaMTX.
5. Instalira i pokreće servise UAVcast-Pro.
6. Provjerava jesu li ključni alati prisutni i ispisuje web adresu.

Kad završi, vidjet ćete:

```text
✅ Installation completed successfully!

Please reboot your device to complete the installation.

To access the UAVcast-Pro web interface, open your browser and navigate to:
http://192.168.1.50
```

Ponovno pokrenite kako bi promjene za UART i kameru stupile na snagu:

```bash
sudo reboot
```

> **Strpite se sa sporim pločama**
>
> Na Pi Zero 2 W traka napretka može minutama stajati dok apt radi. Ne pokrećite drugu instalaciju: instalater ne dopušta dva pokretanja, a druga kopija samo usporava prvu. Cijeli zapis nalazi se u `/opt/uavcast-pro/installer.log`.

### Instalacija određene verzije

Popišite verzije dostupne za vašu arhitekturu:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l
```

Instalirajte jednu od njih opcijom `-b`:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

Verziju možete kasnije promijeniti i iz web sučelja. Vidi [Ažuriranje UAVcast-Pro](https://docs.uavmatrix.com/hr/get-started/updating/).

## Korak 3: Otvorite web sučelje

Na računalu u istoj mreži otvorite preglednik i idite na adresu koju je instalater ispisao, na primjer `http://192.168.1.50`. Web sučelje radi na portu **80**.

Ako ne znate adresu:

- Isprobajte naziv računala koji ste postavili u programu Raspberry Pi Imager, na primjer `http://raspberrypi.local`. Za to treba mDNS, koji radi u većini kućnih mreža i na macOS-u, Linuxu i Windowsu 10 ili novijem.
- Potražite uređaj na popisu spojenih klijenata na vašem usmjerivaču.
- Na uređaju pokrenite `hostname -I`.

Prva stranica koju vidite je **Aplikacija**, jer UAVcast-Pro još nema licencu. Bočna traka ostaje zasivljena (*Značajka zahtijeva licencu*) dok uređaj ne dobije licencu.

## Korak 4: Aktivirajte licencu

Na **Aplikacija → Upravljanje licencama** zalijepite ključ u polje **Unesite licencni ključ** i odaberite **Provjeri**. Za to uređaj treba pristup internetu. Cijeli postupak, mjesta za uređaje i premještanje licence opisani su u [Licenciranje i aktivacija](https://docs.uavmatrix.com/hr/get-started/license-activation/).

## Korak 5: Stvorite korisnika administratora

Nova instalacija nema **nijednog korisnika i nema prijave**: svatko tko može doći do web sučelja ima potpuni pristup kao administrator. Stvorite administratorski račun prije nego što dron bude na zajedničkoj mreži ili na internetu.

1. Idite na **Korisnici** u bočnoj traci (pod **Upravljanje**).
2. Odaberite **Dodaj korisnika**.
3. Unesite **Korisničko ime** (najmanje 3 znaka) i **Lozinku** (najmanje 6 znakova). Prvi korisnik uvijek je **Administrator**.
4. Odaberite **Stvori korisnika**.

Od sada web sučelje traži prijavu. Sesije traju 7 dana. Za račune samo za čitanje vidi [Korisnici i pristup](https://docs.uavmatrix.com/hr/uavcast-pro/users/).

## Što se instalira

| Stavka | Lokacija |
| --- | --- |
| Aplikacija, binarne datoteke, baza podataka (`uavcast.db`), zapisi | `/opt/uavcast-pro` |
| Zapis instalatera | `/opt/uavcast-pro/installer.log` |
| systemd servisi | `uavcast-web`, `uavcast-factory`, `mavlink-manager`, `uavcast-camera`, `uavcast-ntrip`, `uavcast-dns`, `mediamtx`, `internet-check` |
| Konfiguracija MAVLink routera | `/etc/mavlink-router/main.conf` (generira UAVcast-Pro, nemojte je mijenjati) |

Provjerite radi li web servis:

```bash
sudo systemctl status uavcast-web
```

## Deinstalacija

Instalater ima način rada za deinstalaciju. Zaustavlja i uklanja sve servise UAVcast-Pro, bazu postavki i programske datoteke u `/opt/uavcast-pro`, a briše ZeroTier, Tailscale i Redis ako ih je instalirao UAVcast-Pro. Opći paketi poput NetworkManagera, ModemManagera i GStreamera ostaju.

```bash
sudo /opt/uavcast-pro/factory/ApplicationInstaller --uninstall
```

Od UAVcast-Pro 6.5.3 snimke letova u `/opt/uavcast-pro/recordings` ostaju sačuvane. Dodajte `--delete-recordings` da se obrišu i one, ili `--purge-deps` da se uklone i ZeroTier, Tailscale i Redis koji su bili instalirani prije UAVcast-Pro. U starijim verzijama deinstalacija briše cijelu mapu `/opt/uavcast-pro`, uključujući snimke, pa prvo kopirajte snimke koje želite zadržati.

> **Prvo odjavite licencu**
>
> Deinstalacija ne oslobađa mjesto za licencu. Prije brisanja odjavite uređaj na **Aplikacija → Upravljanje licencama**, inače mjesto za uređaj ne možete osloboditi bez drugog uređaja. Vidi [Licenciranje i aktivacija](https://docs.uavmatrix.com/hr/get-started/license-activation/#unregister-a-device).

## Nadogradnja s UAVcast-Pro 4.x ili 5.x

Verzija 6 potpuno je prepisana i ne može uvesti postavke iz verzija 4.x ili 5.x. Zapišite postavke zemaljske stanice, kamere i modema, upišite novi 64-bitni OS i instalirajte verziju 6.

Ako instalater javi *An older version of UAVcast-Pro has been detected at /opt/UAVcast-Pro*, prvo ga uklonite. Time se brišu stare postavke:

```bash
sudo rm -rf /opt/UAVcast-Pro
```

## Ako instalacija ne uspije

| Poruka ili simptom | Rješenje |
| --- | --- |
| *No installation candidate for … found!* | OS je 32-bitni ili arhitektura nije podržana. Provjerite `uname -m` i ponovno upišite 64-bitnu sliku. |
| *Not enough free space. … need 500MB* | Oslobodite prostor ili koristite veću karticu. |
| *Another process is currently using the system package manager* | Pokrenulo se automatsko ažuriranje. Pričekajte nekoliko minuta i ponovno pokrenite instalater. |
| *Another installer is already running* | Pričekajte da prvi završi. |
| *Installation completed with errors* s crvenim ✗ | Ponovno pokrenite instalater. Ako se problem ponavlja, pošaljite `/opt/uavcast-pro/installer.log` na [support@uavmatrix.com](mailto:support@uavmatrix.com). |
| Web stranica se ne učitava | Provjerite `sudo systemctl status uavcast-web`, isprobajte IP adresu umjesto naziva računala i provjerite da nešto drugo ne koristi port 80. |

Više rješenja: [Instalacija ne uspijeva](https://docs.uavmatrix.com/hr/troubleshooting/installation-fails/) i [Web sučelje se ne otvara](https://docs.uavmatrix.com/hr/troubleshooting/web-interface-wont-open/).

Source: https://docs.uavmatrix.com/hr/get-started/installation/
