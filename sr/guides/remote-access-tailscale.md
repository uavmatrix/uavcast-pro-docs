# Daljinski pristup preko Tailscale-a

> Dođite do drona preko LTE-a uz Tailscale i UAVcast-Pro, bez prosleđivanja portova: prijavite se preko URL-a ili auth ključa, dodajte laptop kao GCS i zaustavite isticanje ključa.

Tailscale je VPN zasnovan na WireGuard-u. Ako vaš tim već koristi Tailscale, to je najbrži način da dođete do drona preko 4G-a: dron i laptop se pridružuju istom tailnetu i međusobno komuniciraju preko svojih `100.x.y.z` adresa.

Nemate tailnet? VPN Fleet Manager-a, uključen u vašu licencu, radi isto i bez Tailscale naloga: pogledajte [Letenje van vidokruga preko 4G-a](https://docs.uavmatrix.com/sr/guides/bvlos-4g/) i [Uvođenje flote dronova u Fleet Manager](https://docs.uavmatrix.com/sr/guides/fleet-onboarding/).

**Potrebno vam je:** UAVcast-Pro sa internetom na dronu (Wi-Fi ili modem), Tailscale nalog i Tailscale klijent na laptopu.

## 1. Prijavite dron na Tailscale

1. U UAVcast-Pro otvorite **Virtuelna privatna mreža**.

2. Postavite **Uključi VPN** na **Da** i **Servisi** na **Tailscale**.

3. Izaberite kako da se prijavite:

   - **Prijava preko veba**: pritisnite **Napravi URL za prijavu**, zatim **Autentifikuj ovaj uređaj** i prijavite se sa svojim Tailscale nalogom na stranici koja se otvori.
   - **Auth ključ**: napravite auth ključ u Tailscale administrativnoj konzoli, nalepite ga u polje **Auth ključ**, opciono podesite **Ime hosta (neobavezno)** i pritisnite **Poveži se preko auth ključa**. Koristite ovo kad podešavate drone za nekog drugog ili mnogo dronova odjednom.

4. Sačekajte **Povezano**. Zapišite **IPv4 adresu** (100.x.y.z).

![Stranica Virtuelna privatna mreža sa Uključi VPN na Da, Servisi na Tailscale, karticama Fleet Manager, Prijava preko veba i Auth ključ, i VPN informacijama koje pokazuju Nije povezano](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtuelna privatna mreža sa Servisi na Tailscale, pre prijave drona (Nije povezano). Posle prijave, VPN informacije prikazuju detalje veze.*

> **Isključite isticanje ključa za drone**
>
> Tailscale ključevi uređaja ističu, a dron sa isteklim ključem ispada iz tailneta dok ga neko ponovo ne prijavi. Polje **Ističe** pokazuje kad. U Tailscale administrativnoj konzoli isključite isticanje ključa za drone koje postavljate.

## 2. Stavite laptop na isti tailnet

Instalirajte Tailscale na laptop i prijavite se istim nalogom ili tailnetom. Pokrenite `tailscale status`: dron mora da bude na listi. Zatim:

```bash
ping <drone tailscale ip>
```

Otvorite veb-interfejs drona na `http://<drone tailscale ip>/`.

## 3. Pošaljite telemetriju i video na laptop

1. U UAVcast-Pro idite na **Zemaljske stanice** i pritisnite **Dodaj odredište**.
2. U **Odredišna IP adresa ili host** unesite Tailscale IPv4 adresu **laptopa** (na laptopu pokrenite `tailscale ip -4`).
3. Uključite **Uključi telemetriju** i **Uključi video**.
4. Dozvolite dolazni UDP 14550 i 5600 u zaštitnom zidu na laptopu. Windows često Tailscale adapter tretira kao javnu mrežu.

Otvorite QGroundControl ili Mission Planner. Telemetrija stiže na UDP 14550, a video na UDP 5600.

## 4. Proverite kvalitet veze

Polje **Relej** na stranici **Virtuelna privatna mreža** pokazuje da li saobraćaj ide preko Tailscale releja. Put preko releja radi, ali dodaje kašnjenje. Neki mobilni operateri ne dozvoljavaju direktne veze, pa testirajte na operateru sa kojim letite.

## Rešavanje problema

- Ne mogu da pingujem dron: [VPN je povezan, ali ne mogu da dođem do drona](https://docs.uavmatrix.com/sr/troubleshooting/vpn-cant-reach-drone/)
- Ping radi, nema telemetrije: [Nema telemetrije u zemaljskoj stanici](https://docs.uavmatrix.com/sr/troubleshooting/no-telemetry-in-gcs/)
- Ako se dron kasnije upari sa Fleet Manager-om i izaberete **Zameni postojeći VPN mrežom Fleet Manager-a**, dron napušta vaš tailnet i pridružuje se mreži organizacije.

Source: https://docs.uavmatrix.com/sr/guides/remote-access-tailscale/
