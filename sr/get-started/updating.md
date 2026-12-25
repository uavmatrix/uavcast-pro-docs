# Ažuriranje UAVcast-Pro

> Ažurirajte UAVcast-Pro iz veb-interfejsa ili iz komandne linije, instalirajte stariju verziju i saznajte šta se čuva posle ažuriranja: podešavanja, port servera i snimci.

Ažurirajte UAVcast-Pro iz **Aplikacija → Ažuriraj aplikaciju** u veb-interfejsu ili tako što ponovo pokrenete instalacioni program preko SSH-a. Oba načina čuvaju podešavanja, korisnike, licencu i snimke. Dron mora da ima pristup internetu, a kada se ažuriranje završi, morate ga ponovo pokrenuti.

> **Nikada ne ažurirajte pre leta**
>
> Ažuriranje zaustavlja sve servise UAVcast-Pro, uključujući telemetriju i video, i zahteva ponovno pokretanje. Ažurirajte na zemlji, dok je letelica disarmovana.

## Ažuriranje iz veb-interfejsa

1. Idite na **Aplikacija**. Kartica **Ažuriraj aplikaciju** prikazuje **Trenutna verzija** i **Najnovija verzija**. Zelena traka *Nova verzija … je dostupna* pojavljuje se kada postoji novije izdanje.
2. Ostavite **Izaberite verziju za ažuriranje** na najnovijoj verziji ili izaberite drugu.
3. Izaberite **Ažuriraj na …** (ili **Ažuriraj sada**). **Napredak** prikazuje korake preuzimanja i instalacije. Ovo traje nekoliko minuta, duže na Pi Zero 2 W ili Pi 3.
4. Kada se pojavi traka **Ponovno pokretanje na čekanju**, izaberite **Ponovo pokreni odmah**. Uređaj se ponovo pokreće.
5. Ponovo otvorite veb-interfejs i proverite **Trenutna verzija**.

![Kartica Ažuriraj aplikaciju sa trenutnom i najnovijom verzijom, trakom Nova verzija je dostupna i dugmetom za ažuriranje](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--update-available.webp)

*Aplikacija → Ažuriraj aplikaciju kada je dostupna novija verzija.*

## Ažuriranje iz komandne linije

Ponovo pokrenite instalacioni program. On zamenjuje programske fajlove i zadržava bazu podataka:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
sudo reboot
```

Da instalirate određenu verziju, prvo izlistajte verzije (nije potreban root), pa instalirajte jednu opcijom `-b`:

```bash
# Izlistajte verzije dostupne za ovaj uređaj
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Instalirajte određenu verziju
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.1
```

## Vraćanje na stariju verziju

Izaberite stariju verziju u **Izaberite verziju za ažuriranje** i ažurirajte kao i obično, ili koristite `-b` u komandnoj liniji. Podešavanja napravljena u novijoj verziji možda ne postoje u starijoj.

## Šta ažuriranje čuva, a šta menja

| Čuva se | Menja se |
| --- | --- |
| Baza podešavanja (`/opt/uavcast-pro/uavcast.db`): zemaljske stanice, kamera, modem, VPN, korisnici, licenca | Programski fajlovi u `/opt/uavcast-pro` (`build`, `dist`, `factory`, `install`) |
| Snimci i zapisi telemetrije | Fajlovi systemd servisa |
| Članstvo u mrežama ZeroTier i Tailscale | Sistemski paketi od kojih zavisi UAVcast-Pro (ažurira ih apt) |

Od UAVcast-Pro 6.5.3, prilagođeni **Port servera** podešen na stranici **Aplikacija** ostaje sačuvan kada ažurirate. Ranije verzije su ga vraćale na 80: posle ažuriranja iz njih otvorite veb-interfejs na portu 80 i ponovo sačuvajte svoj port.

## Pogledajte šta se promenilo

Svako izdanje je navedeno sa svojim promenama u [istoriji izmena](https://docs.uavmatrix.com/sr/reference/changelog/). Pročitajte je pre nego što ažurirate dron koji se koristi u radnim letovima.

Source: https://docs.uavmatrix.com/sr/get-started/updating/
