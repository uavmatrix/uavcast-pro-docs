# Daljinski pristup uz Tailscale

> Dođite do drona preko LTE-a uz Tailscale i UAVcast-Pro, bez prosljeđivanja portova: prijava URL-om ili auth ključem, prijenosnik kao GCS i isključivanje isteka ključa.

Tailscale je VPN temeljen na WireGuardu. Ako vaš tim već koristi Tailscale, to je najbrži način da dođete do drona preko 4G-a: dron i vaš prijenosnik pridružuju se istom tailnetu i međusobno se čuju na adresama `100.x.y.z`.

Nemate tailnet? Fleet Manager VPN, uključen u vašu licencu, radi isto bez Tailscale računa: pogledajte [Letenje izvan vidnog dometa preko 4G-a](https://docs.uavmatrix.com/hr/guides/bvlos-4g/) i [Uvođenje flote](https://docs.uavmatrix.com/hr/guides/fleet-onboarding/).

**Trebat će vam:** UAVcast-Pro s internetom na dronu (Wi-Fi ili modem), Tailscale račun i Tailscale klijent na prijenosniku.

## 1. Prijava drona u Tailscale

1. U UAVcast-Pro otvorite **Virtualna privatna mreža**.

2. Postavite **Omogući VPN** na **Da** i **Usluge** na **Tailscale**.

3. Odaberite način prijave:

   - **Prijava putem weba**: pritisnite **Generiraj URL za prijavu**, zatim **Ovjeri ovaj uređaj** i prijavite se svojim Tailscale računom na stranici koja se otvori.
   - **Auth ključ**: u Tailscale administratorskoj konzoli stvorite auth ključ, zalijepite ga u **Auth ključ**, po želji postavite **Naziv računala (neobavezno)** i pritisnite **Spoji s auth ključem**. Koristite to kad postavljate dronove za nekoga drugog ili mnoge odjednom.

4. Pričekajte **Povezano**. Zabilježite **IPv4 adresu** (100.x.y.z).

![Stranica Virtualna privatna mreža s Omogući VPN na Da, Usluge na Tailscale, karticama Fleet Manager, Prijava putem weba i Auth ključ te VPN informacijama koje pokazuju Nije spojeno](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtualna privatna mreža s Uslugama postavljenim na Tailscale, prije prijave drona (Nije spojeno). Nakon prijave, VPN informacije prikazuju podatke o vezi.*

> **Isključite istek ključa za dronove**
>
> Tailscale ključevi uređaja istječu, a dron s isteklim ključem ispada iz tailneta dok ga netko ponovno ne prijavi. Polje **Ističe** pokazuje kada. U Tailscale administratorskoj konzoli isključite istek ključa za dronove koje postavljate.

## 2. Stavite prijenosnik na isti tailnet

Instalirajte Tailscale na prijenosnik i prijavite se istim računom ili u isti tailnet. Pokrenite `tailscale status`: dron mora biti na popisu. Zatim:

```bash
ping <drone tailscale ip>
```

Otvorite web sučelje drona na `http://<drone tailscale ip>/`.

## 3. Slanje telemetrije i videa na prijenosnik

1. U UAVcast-Pro idite na **Zemaljske stanice** i pritisnite **Dodaj odredište**.
2. U **Odredišni IP ili host** upišite Tailscale IPv4 adresu **prijenosnika** (na prijenosniku pokrenite `tailscale ip -4`).
3. Uključite **Omogući telemetriju** i **Omogući video**.
4. Dopustite dolazni UDP 14550 i 5600 u vatrozidu prijenosnika. Windows često tretira Tailscale mrežno sučelje kao javnu mrežu.

Otvorite QGroundControl ili Mission Planner. Telemetrija dolazi na UDP 14550, a video na UDP 5600.

## 4. Provjera kvalitete veze

Polje **Relej** na stranici **Virtualna privatna mreža** pokazuje ide li promet preko Tailscale releja. Put preko releja radi, ali dodaje kašnjenje. Neki mobilni operateri ne dopuštaju izravne veze, pa testirajte s operaterom s kojim letite.

## Rješavanje problema

- Ne mogu pingati dron: [VPN je spojen, ali ne mogu doći do drona](https://docs.uavmatrix.com/hr/troubleshooting/vpn-cant-reach-drone/)
- Ping radi, nema telemetrije: [Nema telemetrije u zemaljskoj stanici](https://docs.uavmatrix.com/hr/troubleshooting/no-telemetry-in-gcs/)
- Ako se dron kasnije upari s Fleet Managerom i odaberete **Zamijeni postojeći VPN mrežom Fleet Managera**, on napušta vaš tailnet i pridružuje se mreži organizacije.

Source: https://docs.uavmatrix.com/hr/guides/remote-access-tailscale/
