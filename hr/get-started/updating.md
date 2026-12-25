# Ažuriranje UAVcast-Pro

> Ažurirajte UAVcast-Pro iz web sučelja ili naredbenog retka, instalirajte stariju verziju i saznajte što se događa s postavkama, portom poslužitelja i snimkama.

Ažurirajte UAVcast-Pro iz **Aplikacija → Ažuriraj aplikaciju** u web sučelju ili ponovnim pokretanjem instalatera preko SSH-a. Oba načina čuvaju postavke, korisnike, licencu i snimke. Dron treba pristup internetu, a nakon ažuriranja morate ponovno pokrenuti uređaj.

> **Nikada ne ažurirajte prije leta**
>
> Ažuriranje zaustavlja sve servise UAVcast-Pro, uključujući telemetriju i video, i zahtijeva ponovno pokretanje. Ažurirajte na tlu, dok je letjelica disarmirana.

## Ažuriranje iz web sučelja

1. Idite na **Aplikacija**. Kartica **Ažuriraj aplikaciju** prikazuje **Trenutna verzija** i **Najnovija verzija**. Zeleni banner *Nova verzija … dostupna* pojavljuje se kad postoji novije izdanje.
2. Ostavite **Odaberite verziju za ažuriranje** na najnovijoj ili odaberite drugu.
3. Odaberite **Ažuriraj na …** (ili **Ažuriraj sada**). **Napredak** prikazuje korake preuzimanja i instalacije. To traje nekoliko minuta, a na Pi Zero 2 W ili Pi 3 i duže.
4. Kad se pojavi banner **Ponovno pokretanje na čekanju**, odaberite **Ponovno pokreni sada**. Uređaj se ponovno pokreće.
5. Ponovno otvorite web sučelje i provjerite **Trenutna verzija**.

![Kartica Ažuriraj aplikaciju s trenutnom i najnovijom verzijom, banner Nova verzija dostupna i gumb za ažuriranje](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--update-available.webp)

*Aplikacija → Ažuriraj aplikaciju kad je dostupna novija verzija.*

## Ažuriranje iz naredbenog retka

Ponovno pokrenite instalater. On zamjenjuje programske datoteke i zadržava bazu podataka:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
sudo reboot
```

Za instalaciju određene verzije najprije popišite verzije (root nije potreban), zatim jednu instalirajte opcijom `-b`:

```bash
# Popis verzija dostupnih za ovaj uređaj
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Instalacija određene verzije
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.1
```

## Povratak na stariju verziju

Odaberite stariju verziju u **Odaberite verziju za ažuriranje** i ažurirajte kao i obično, ili upotrijebite `-b` u naredbenom retku. Postavke napravljene u novijoj verziji možda ne postoje u starijoj.

## Što ažuriranje zadržava, a što zamjenjuje

| Zadržano | Zamijenjeno |
| --- | --- |
| Baza postavki (`/opt/uavcast-pro/uavcast.db`): zemaljske stanice, kamera, modem, VPN, korisnici, licenca | Programske datoteke u `/opt/uavcast-pro` (`build`, `dist`, `factory`, `install`) |
| Snimke i zapisi telemetrije | Datoteke systemd servisa |
| Članstvo u ZeroTieru i Tailscaleu | Sustavski paketi o kojima ovisi UAVcast-Pro (ažurira ih apt) |

Od UAVcast-Pro 6.5.3 prilagođeni **Port poslužitelja** postavljen na stranici Aplikacija zadržava se pri ažuriranju. Starije verzije vraćaju ga na 80: nakon ažuriranja iz neke od njih otvorite web sučelje na portu 80 i ponovno spremite svoj port.

## Pregled promjena

Svako izdanje ima popis promjena u [popisu promjena](https://docs.uavmatrix.com/hr/reference/changelog/). Pročitajte ga prije ažuriranja drona koji se koristi za redovite letove.

Source: https://docs.uavmatrix.com/hr/get-started/updating/
