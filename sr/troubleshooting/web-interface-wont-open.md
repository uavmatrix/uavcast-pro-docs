# Veb-interfejs se ne otvara

> Ne možete da otvorite UAVcast-Pro na adresi uređaja posle instalacije? Pronađite pravu adresu, proverite servis uavcast-web, port servera i port 80.

Instalater je završio, ali `http://<device-ip>/` istekne, odbija vezu ili prikazuje stranicu drugog programa.

| Šta vidite | Verovatan uzrok | Počnite na |
| --- | --- | --- |
| Istek vremena, ili se stranica nikad ne učita | Pogrešna adresa, ili je računar na drugoj mreži | [Provera 1](https://docs.uavmatrix.com/sr/troubleshooting/web-interface-wont-open/#check-1) |
| Veza je odbijena | Veb servis nije pokrenut | [Provera 2](https://docs.uavmatrix.com/sr/troubleshooting/web-interface-wont-open/#check-2) |
| Druga veb stranica, na primer nginx ili Apache | Nešto drugo koristi port 80 | [Provera 3](https://docs.uavmatrix.com/sr/troubleshooting/web-interface-wont-open/#check-3) |
| Radilo je ranije, a stalo posle promene podešavanja | Promenjen je port servera | [Provera 4](https://docs.uavmatrix.com/sr/troubleshooting/web-interface-wont-open/#check-4) |
| Učitava se, ali svaka stranica skače na Aplikacija | Još nema aktivne licence | [Provera 5](https://docs.uavmatrix.com/sr/troubleshooting/web-interface-wont-open/#check-5) |

## Provera 1: Koristite pravu adresu

Veb-interfejs podrazumevano radi na **portu 80**, pa je adresa samo `http://<device-ip>/`.

1. Pronađite IP adresu uređaja. Instalater je ispisuje na kraju. Na uređaju možete i da pokrenete `hostname -I`.
2. Na Raspberry Pi-ju sa podrazumevanim imenom hosta probajte `http://raspberrypi.local/`.
3. Koristite `http://`, a ne `https://`. Veb-interfejs ne radi preko HTTPS-a.
4. Proverite da je vaš računar na istoj mreži kao uređaj, ili na istom VPN-u. Preko 4G-a morate da koristite VPN adresu drona.

## Provera 2: Da li veb servis radi?

Na uređaju pokrenite:

```bash
sudo systemctl status uavcast-web
```

Treba da piše **active (running)**. Ako ne piše, pokrenite ga i pročitajte zašto je stao:

```bash
sudo systemctl restart uavcast-web
journalctl -u uavcast-web --since "1 hour ago"
```

Veb-interfejsu trebaju i pozadinski servisi. Proverite ih na isti način: `uavcast-factory`, `mavlink-manager`, `uavcast-camera` i `redis-server`. Potpuna lista je u [Servisi i fajlovi](https://docs.uavmatrix.com/sr/reference/services-and-files/).

## Provera 3: Port 80 je već zauzet

Ako je na uređaju instalisan drugi veb server, on možda drži port 80. Saznajte ko sluša:

```bash
sudo ss -ltnp | grep ':80 '
```

Zaustavite i isključite drugi server (na primer `sudo systemctl disable --now nginx`), pa ponovo pokrenite `uavcast-web`.

## Provera 4: Promenjen je port servera

**Aplikacija → Podešavanja → Port servera** premešta veb-interfejs na drugi port, a adresa postaje `http://<device-ip>:<port>/`. Ako ne pamtite port, pročitajte ga na uređaju:

```bash
grep SERVER_PORT /etc/systemd/system/uavcast-web.service
```

## Provera 5: Svaka stranica vodi na Aplikacija

To je očekivano dok na uređaju nije aktivna licenca. Aktivirajte je pod **Aplikacija → Upravljanje licencama**. Ako to ne uspe, pogledajte [Licenca se ne aktivira](https://docs.uavmatrix.com/sr/troubleshooting/license-activation-failed/).

## Provera 6: Instalacija nije završena

Ako `uavcast-web` ne postoji (`Unit uavcast-web.service could not be found`), instalacija je stala rano. Pogledajte [Instalacija ne uspeva](https://docs.uavmatrix.com/sr/troubleshooting/installation-fails/).

## Još uvek ne radi?

Pošaljite ispis komandi `systemctl status uavcast-web` i `journalctl -u uavcast-web --since yesterday`, kao i `/opt/uavcast-pro/installer.log`, na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Srodno: [Instalacija UAVcast-Pro](https://docs.uavmatrix.com/sr/get-started/installation/) · [Podešavanja aplikacije](https://docs.uavmatrix.com/sr/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/sr/troubleshooting/web-interface-wont-open/
