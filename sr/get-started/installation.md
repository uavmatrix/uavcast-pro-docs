# Instalacija UAVcast-Pro

> Instalirajte UAVcast-Pro jednom komandom na 64-bitnom Raspberry Pi OS-u, Debian-u ili Ubuntu-u (arm64 ili amd64), zatim otvorite veb-interfejs i napravite administratorskog korisnika.

Instalacija jednom komandom

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Pokrenite je na prateći računar (64-bitni Raspberry Pi OS, Debian ili Ubuntu, sa internet vezom). Koraci ispod objašnjavaju šta radi i kako da pripremite uređaj.

> Za aktivaciju drona potrebna vam je licenca za UAVcast-Pro. Kupite je u UAVmatrix prodavnici.
>
> [Kupi UAVcast-Pro](https://uavmatrix.com/sr-Latn/checkout) · [Pogledajte pakete i cene](https://uavmatrix.com/sr-Latn/products)

UAVcast-Pro se instalira jednom komandom na svakom 64-bitnom Linux sistemu zasnovanom na Debian-u: Raspberry Pi OS, Debian ili Ubuntu, na arm64 ili amd64. Instalacioni program preuzima najnoviju verziju, instalira zavisnosti i servise i na kraju ispisuje adresu veb-interfejsa. Traje oko 10 minuta, ili oko 30 minuta na Raspberry Pi Zero 2 W, 2 ili 3.

## Pre početka

- 64-bitni OS na pratećem računaru. Proverite sa `uname -m`: mora da ispiše `aarch64` ili `x86_64`.
- Najmanje 500 MB slobodnog prostora na korenskom disku (`df -h /`).
- Pristup internetu na uređaju tokom instalacije.
- SSH ili tastatura i ekran na uređaju, i korisnik sa `sudo` pravima.

## Korak 1: Upišite operativni sistem

**Raspberry Pi**

1. Otvorite [Raspberry Pi Imager](https://www.raspberrypi.com/software/) i izaberite model svog Pi-ja.
2. Izaberite **Raspberry Pi OS (64-bit)**. Verzija **Lite** je dovoljna i ostavlja više procesorske snage za video.
3. Otvorite podešavanja prilagođavanja OS-a. Podesite ime hosta, korisničko ime i lozinku, Wi-Fi mrežu i državu i uključite SSH.
4. Upišite karticu, stavite je u Pi i uključite ga.

Ubuntu Server 64-bit za Raspberry Pi takođe radi.

**Ostale arm64 ploče**

Upišite 64-bitnu Ubuntu ili Debian sliku proizvođača (na primer Ubuntu iz JetPack-a za NVIDIA Jetson), završite početno podešavanje i uključite SSH.

Arm64 ploče koje nisu Raspberry Pi zahtevaju UAVcast-Pro 6.5.3 ili noviji; stariji instalacioni programi se zaustavljaju uz poruku *Device is not a Raspberry Pi*.

**x86-64 računar**

Instalirajte 64-bitni Debian ili Ubuntu (Server ili Desktop). Instalacioni program ne proverava verziju izdanja, pa koristite noviju, podržanu verziju, na primer Ubuntu 22.04 LTS ili noviji.

Zatim se prijavite preko SSH-a i ažurirajte sistem:

```bash
sudo apt update && sudo apt full-upgrade -y
```

## Korak 2: Pokrenite instalacioni program

Na dronu:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Instalacioni program:

1. Proverava arhitekturu i preuzima odgovarajuće izdanje u `/opt/uavcast-pro`.
2. Instalira sistemske pakete koji su mu potrebni: NetworkManager, ModemManager, GStreamer, v4l-utils, Redis, Python i još.
3. Na Raspberry Pi-ju oslobađa GPIO UART za kontroler leta (uklanja serijsku konzolu iz `cmdline.txt`, premešta Bluetooth sa UART-a) i povećava memorijski bazen kamere za postavke sa dve kamere. Vaši originalni `config.txt` i `cmdline.txt` se pre toga čuvaju u rezervnoj kopiji.
4. Instalira ZeroTier, Tailscale, mavlink-router i MediaMTX.
5. Instalira i pokreće servise UAVcast-Pro.
6. Proverava da li su ključni alati prisutni i ispisuje adresu veb-interfejsa.

Kada se završi, pojaviće se:

```text
✅ Installation completed successfully!

Please reboot your device to complete the installation.

To access the UAVcast-Pro web interface, open your browser and navigate to:
http://192.168.1.50
```

Ponovo pokrenite uređaj da bi izmene za UART i kameru stupile na snagu:

```bash
sudo reboot
```

> **Sačekajte da spori uređaji završe**
>
> Na Pi Zero 2 W traka napretka može minutima da stoji dok apt radi. Ne pokrećite drugu instalaciju: instalacioni program odbija da se pokrene dva puta, a druga kopija samo usporava prvu. Ceo zapis je u `/opt/uavcast-pro/installer.log`.

### Instalirajte određenu verziju

Izlistajte verzije dostupne za vašu arhitekturu:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l
```

Instalirajte jednu od njih opcijom `-b`:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

Verziju možete kasnije promeniti i iz veb-interfejsa. Pogledajte [Ažuriranje programa UAVcast-Pro](https://docs.uavmatrix.com/sr/get-started/updating/).

## Korak 3: Otvorite veb-interfejs

Na računaru na istoj mreži otvorite pregledač i idite na adresu koju je ispisao instalacioni program, na primer `http://192.168.1.50`. Veb-interfejs radi na portu **80**.

Ako ne znate adresu:

- Probajte ime hosta koje ste podesili u Raspberry Pi Imager-u, na primer `http://raspberrypi.local`. Za to treba mDNS, što radi na većini kućnih mreža i na macOS, Linux i Windows 10 ili novijem.
- Potražite uređaj u listi povezanih klijenata na ruteru.
- Na uređaju pokrenite `hostname -I`.

Prva stranica koju vidite je **Aplikacija**, jer UAVcast-Pro još nema licencu. Bočna traka ostaje zasivljena (*Funkcija zahteva licencu*) dok se uređaj ne licencira.

## Korak 4: Aktivirajte licencu

Na **Aplikacija → Upravljanje licencama** nalepite ključ u polje **Unesite licencni ključ** i izaberite **Potvrdi**. Uređaj za to mora da ima pristup internetu. Ceo postupak, mesta za uređaje i premeštanje licence opisani su na stranici [Licenciranje i aktivacija](https://docs.uavmatrix.com/sr/get-started/license-activation/).

## Korak 5: Napravite administratorskog korisnika

Sveža instalacija **nema korisnike i nema prijavu**: svako ko može da dođe do veb-interfejsa ima pun administratorski pristup. Napravite administratorski nalog pre nego što dron bude na deljenoj mreži ili na internetu.

1. Idite na **Korisnici** u bočnoj traci (pod **Upravljanje**).
2. Izaberite **Dodaj korisnika**.
3. Unesite **Korisničko ime** (najmanje 3 znaka) i **Lozinku** (najmanje 6 znakova). Prvi korisnik je uvek **Administrator**.
4. Izaberite **Kreiraj korisnika**.

Od tog trenutka veb-interfejs traži prijavu. Sesije traju 7 dana. Za naloge samo za čitanje pogledajte [Korisnici i pristup](https://docs.uavmatrix.com/sr/uavcast-pro/users/).

## Šta se instalira

| Stavka | Lokacija |
| --- | --- |
| Aplikacija, binarni fajlovi, baza podataka (`uavcast.db`), zapisi | `/opt/uavcast-pro` |
| Zapis instalacije | `/opt/uavcast-pro/installer.log` |
| systemd servisi | `uavcast-web`, `uavcast-factory`, `mavlink-manager`, `uavcast-camera`, `uavcast-ntrip`, `uavcast-dns`, `mediamtx`, `internet-check` |
| Konfiguracija MAVLink rutera | `/etc/mavlink-router/main.conf` (generiše UAVcast-Pro, nemojte je menjati) |

Proverite da li veb servis radi:

```bash
sudo systemctl status uavcast-web
```

## Deinstalacija

Instalacioni program ima režim za deinstalaciju. Zaustavlja i uklanja sve servise UAVcast-Pro, bazu podešavanja i programske fajlove u `/opt/uavcast-pro`, a ZeroTier, Tailscale i Redis potpuno briše ako ih je instalirao UAVcast-Pro. Opšti paketi, kao što su NetworkManager, ModemManager i GStreamer, ostaju.

```bash
sudo /opt/uavcast-pro/factory/ApplicationInstaller --uninstall
```

Od UAVcast-Pro 6.5.3 snimci letova u `/opt/uavcast-pro/recordings` se zadržavaju. Dodajte `--delete-recordings` da ih obrišete, ili `--purge-deps` da uklonite i ZeroTier, Tailscale i Redis koji su instalirani pre UAVcast-Pro-a. U ranijim verzijama deinstalacija briše celu fasciklu `/opt/uavcast-pro`, zajedno sa snimcima, pa prvo kopirajte snimke koje želite da sačuvate.

> **Prvo poništite registraciju licence**
>
> Deinstalacija ne oslobađa mesto za licencu. Pre brisanja uređaja poništite njegovu registraciju na **Aplikacija → Upravljanje licencama**, inače mesto ne možete osloboditi bez drugog uređaja. Pogledajte [Licenciranje i aktivacija](https://docs.uavmatrix.com/sr/get-started/license-activation/#unregister-a-device).

## Nadogradnja sa UAVcast-Pro 4.x ili 5.x

Verzija 6 je potpuno nova i ne može da uveze podešavanja iz 4.x ili 5.x. Zapišite podešavanja zemaljske stanice, kamere i modema, upišite sveži 64-bitni OS i instalirajte verziju 6.

Ako instalacioni program javi *An older version of UAVcast-Pro has been detected at /opt/UAVcast-Pro*, prvo uklonite staru verziju. Ovo briše stara podešavanja:

```bash
sudo rm -rf /opt/UAVcast-Pro
```

## Ako instalacija ne uspe

| Poruka ili simptom | Rešenje |
| --- | --- |
| *No installation candidate for … found!* | OS je 32-bitni ili arhitektura nije podržana. Proverite `uname -m` i ponovo upišite 64-bitnu sliku. |
| *Not enough free space. … need 500MB* | Oslobodite prostor ili uzmite veću karticu. |
| *Another process is currently using the system package manager* | Radi automatsko ažuriranje. Sačekajte nekoliko minuta i ponovo pokrenite instalacioni program. |
| *Another installer is already running* | Sačekajte da se prvi završi. |
| *Installation completed with errors* sa crvenim ✗ | Ponovo pokrenite instalacioni program. Ako se problem ponovi, pošaljite `/opt/uavcast-pro/installer.log` na [support@uavmatrix.com](mailto:support@uavmatrix.com). |
| Veb-stranica se ne učitava | Proverite `sudo systemctl status uavcast-web`, probajte IP adresu umesto imena hosta i proverite da li neki drugi program koristi port 80. |

Još rešenja: [Instalacija ne uspeva](https://docs.uavmatrix.com/sr/troubleshooting/installation-fails/) i [Veb-interfejs se ne otvara](https://docs.uavmatrix.com/sr/troubleshooting/web-interface-wont-open/).

Source: https://docs.uavmatrix.com/sr/get-started/installation/
