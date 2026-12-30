# Žiniatinklio sąsaja neatsidaro

> Neatsidaro UAVcast-Pro adresu http://device-ip po diegimo? Raskite teisingą adresą, patikrinkite uavcast-web paslaugą, serverio prievadą ir 80 prievadą.

Diegimo programa baigėsi, bet `http://<device-ip>/` užtrunka per ilgai, atmeta ryšį arba rodo kitos programos puslapį.

| Ką matote | Tikėtina priežastis | Pradėkite nuo |
| --- | --- | --- |
| Laiko viršijimas arba puslapis niekada neįsikrauna | Neteisingas adresas arba jūsų kompiuteris kitame tinkle | [Patikra 1](https://docs.uavmatrix.com/lt/troubleshooting/web-interface-wont-open/#check-1) |
| Connection refused | Žiniatinklio paslauga neveikia | [Patikra 2](https://docs.uavmatrix.com/lt/troubleshooting/web-interface-wont-open/#check-2) |
| Kita žiniatinklio svetainė, pavyzdžiui, nginx ar Apache | Kažkas kitas naudoja 80 prievadą | [Patikra 3](https://docs.uavmatrix.com/lt/troubleshooting/web-interface-wont-open/#check-3) |
| Veikė anksčiau, nustojo po nustatymų pakeitimo | Pakeistas serverio prievadas | [Patikra 4](https://docs.uavmatrix.com/lt/troubleshooting/web-interface-wont-open/#check-4) |
| Įsikrauna, bet kiekvienas puslapis peršoka į Programa | Dar nėra aktyvios licencijos | [Patikra 5](https://docs.uavmatrix.com/lt/troubleshooting/web-interface-wont-open/#check-5) |

## 1 patikra: naudokite teisingą adresą

Žiniatinklio sąsaja pagal numatytuosius nustatymus veikia **80 prievade**, todėl adresas tiesiog `http://<device-ip>/`.

1. Raskite įrenginio IP. Diegimo programa jį parodo pabaigoje. Įrenginyje taip pat galite paleisti `hostname -I`.
2. Raspberry Pi su numatytuoju kompiuterio vardu išbandykite `http://raspberrypi.local/`.
3. Naudokite `http://`, o ne `https://`. Žiniatinklio sąsaja HTTPS nenaudoja.
4. Įsitikinkite, kad jūsų kompiuteris yra tame pačiame tinkle kaip ir įrenginys arba tame pačiame VPN. Per 4G turite naudoti drono VPN adresą.

## 2 patikra: ar žiniatinklio paslauga veikia?

Įrenginyje paleiskite:

```bash
sudo systemctl status uavcast-web
```

Turėtų būti rodoma **active (running)**. Jei ne, paleiskite ją iš naujo ir perskaitykite, kodėl ji sustojo:

```bash
sudo systemctl restart uavcast-web
journalctl -u uavcast-web --since "1 hour ago"
```

Žiniatinklio sąsajai reikia ir fono paslaugų. Patikrinkite jas tuo pačiu būdu: `uavcast-factory`, `mavlink-manager`, `uavcast-camera` ir `redis-server`. Visas sąrašas pateiktas [Paslaugos ir failai](https://docs.uavmatrix.com/lt/reference/services-and-files/).

## 3 patikra: 80 prievadas jau užimtas

Jei įrenginyje įdiegtas kitas žiniatinklio serveris, jis gali užimti 80 prievadą. Sužinokite, kas klauso:

```bash
sudo ss -ltnp | grep ':80 '
```

Sustabdykite ir išjunkite kitą serverį (pavyzdžiui, `sudo systemctl disable --now nginx`), tada paleiskite `uavcast-web` iš naujo.

## 4 patikra: pakeistas serverio prievadas

**Programa → Nustatymai → Serverio prievadas** perkelia žiniatinklio sąsają į kitą prievadą, o adresas tampa `http://<device-ip>:<port>/`. Jei neprisimenate prievado, perskaitykite jį įrenginyje:

```bash
grep SERVER_PORT /etc/systemd/system/uavcast-web.service
```

## 5 patikra: visi puslapiai veda į Programa

Taip ir turi būti, kol įrenginyje nėra aktyvios licencijos. Aktyvuokite ją skiltyje **Programa → Licencijų tvarkytuvė**. Jei tai nepavyksta, žr. [Licencija neaktyvuojasi](https://docs.uavmatrix.com/lt/troubleshooting/license-activation-failed/).

## 6 patikra: diegimas nebaigtas

Jei `uavcast-web` neegzistuoja (`Unit uavcast-web.service could not be found`), diegimas sustojo anksti. Žr. [Diegimas nepavyksta](https://docs.uavmatrix.com/lt/troubleshooting/installation-fails/).

## Problema išlieka

Siųskite el. paštu **[support@uavmatrix.com](mailto:support@uavmatrix.com)** šias išvestis: `systemctl status uavcast-web` ir `journalctl -u uavcast-web --since yesterday`, taip pat failą `/opt/uavcast-pro/installer.log`.

Susiję: [Įdiegti UAVcast-Pro](https://docs.uavmatrix.com/lt/get-started/installation/) · [Programos nustatymai](https://docs.uavmatrix.com/lt/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/lt/troubleshooting/web-interface-wont-open/
