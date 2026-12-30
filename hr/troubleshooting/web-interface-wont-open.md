# Web sučelje se ne otvara

> Ne možete otvoriti UAVcast-Pro na adresi http://IP-uređaja nakon instalacije? Pronađite ispravnu adresu, provjerite uslugu uavcast-web, port poslužitelja i port 80.

Instalacijski program je završio, ali `http://<device-ip>/` istekne, odbije vezu ili pokaže stranicu nekog drugog programa.

| Što vidite | Vjerojatni uzrok | Počnite kod |
| --- | --- | --- |
| Istek vremena ili se stranica nikad ne učita | Kriva adresa, ili je vaše računalo na drugoj mreži | [Provjera 1](https://docs.uavmatrix.com/hr/troubleshooting/web-interface-wont-open/#check-1) |
| Connection refused | Web usluga nije pokrenuta | [Provjera 2](https://docs.uavmatrix.com/hr/troubleshooting/web-interface-wont-open/#check-2) |
| Druga web stranica, na primjer nginx ili Apache | Nešto drugo koristi port 80 | [Provjera 3](https://docs.uavmatrix.com/hr/troubleshooting/web-interface-wont-open/#check-3) |
| Radilo je ranije, a stalo nakon promjene postavki | Promijenjen je port poslužitelja | [Provjera 4](https://docs.uavmatrix.com/hr/troubleshooting/web-interface-wont-open/#check-4) |
| Učita se, ali svaka stranica vodi na Aplikacija | Licenca još nije aktivna | [Provjera 5](https://docs.uavmatrix.com/hr/troubleshooting/web-interface-wont-open/#check-5) |

## Provjera 1: Koristite ispravnu adresu

Web sučelje radi na **portu 80** prema zadanim postavkama, pa je adresa samo `http://<device-ip>/`.

1. Pronađite IP adresu uređaja. Instalacijski program je ispisuje na kraju. Na uređaju možete pokrenuti i `hostname -I`.
2. Na uređaju Raspberry Pi sa zadanim nazivom hosta probajte `http://raspberrypi.local/`.
3. Koristite `http://`, a ne `https://`. Web sučelje ne poslužuje HTTPS.
4. Provjerite je li vaše računalo na istoj mreži kao uređaj ili na istom VPN-u. Preko 4G-a morate koristiti VPN adresu drona.

## Provjera 2: Radi li web usluga?

Na uređaju pokrenite:

```bash
sudo systemctl status uavcast-web
```

Treba pisati **active (running)**. Ako ne piše, pokrenite je i pročitajte zašto je stala:

```bash
sudo systemctl restart uavcast-web
journalctl -u uavcast-web --since "1 hour ago"
```

Web sučelje treba i pozadinske usluge. Provjerite ih na isti način: `uavcast-factory`, `mavlink-manager`, `uavcast-camera` i `redis-server`. Potpun popis nalazi se u [Usluge i datoteke](https://docs.uavmatrix.com/hr/reference/services-and-files/).

## Provjera 3: Port 80 je već zauzet

Ako je na uređaju instaliran drugi web poslužitelj, on može zauzeti port 80. Saznajte tko sluša:

```bash
sudo ss -ltnp | grep ':80 '
```

Zaustavite i onemogućite drugi poslužitelj (na primjer `sudo systemctl disable --now nginx`), zatim ponovno pokrenite `uavcast-web`.

## Provjera 4: Promijenjen je port poslužitelja

**Aplikacija → Postavke → Port poslužitelja** premješta web sučelje na drugi port, a adresa postaje `http://<device-ip>:<port>/`. Ako ne pamtite port, pročitajte ga na uređaju:

```bash
grep SERVER_PORT /etc/systemd/system/uavcast-web.service
```

## Provjera 5: Svaka stranica vodi na Aplikacija

To je očekivano dok na uređaju nije aktivna licenca. Aktivirajte je pod **Aplikacija → Upravljanje licencama**. Ako to ne uspije, pogledajte [Licenca se ne aktivira](https://docs.uavmatrix.com/hr/troubleshooting/license-activation-failed/).

## Provjera 6: Instalacija nije završila

Ako `uavcast-web` ne postoji (`Unit uavcast-web.service could not be found`), instalacija je stala rano. Pogledajte [Instalacija ne uspijeva](https://docs.uavmatrix.com/hr/troubleshooting/installation-fails/).

## Još uvijek ne ide?

Pošaljite ispis naredbi `systemctl status uavcast-web` i `journalctl -u uavcast-web --since yesterday`, te `/opt/uavcast-pro/installer.log` na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Povezano: [Instalacija UAVcast-Pro](https://docs.uavmatrix.com/hr/get-started/installation/) · [Postavke aplikacije](https://docs.uavmatrix.com/hr/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/hr/troubleshooting/web-interface-wont-open/
