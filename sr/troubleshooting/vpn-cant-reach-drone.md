# VPN je povezan, ali dron nije dostupan

> VPN aplikacije Fleet Manager, Tailscale ili ZeroTier kaže da je povezan, ali ne možete da pingujete dron? Proverite ovlašćenje, mrežu ili tailnet, internet i IP adresu GCS-a.

I dron i vaš laptop javljaju da su na VPN-u, ali `ping` do VPN adrese drona istekne, veb-interfejs se ne otvara preko VPN-a, ili telemetrija i video ne stižu.

| Šta vidite | Verovatan uzrok | Počnite na |
| --- | --- | --- |
| ZeroTier mreža prikazuje ACCESS_DENIED, ili nema IP adrese | Dron nije ovlašćen na mreži | [Provera 1](https://docs.uavmatrix.com/sr/troubleshooting/vpn-cant-reach-drone/#check-1) |
| Dron je u redu, a laptop nema adresu ili dobija pogrešnu | Laptop je prešao na drugu mrežu ili tailnet | [Provera 2](https://docs.uavmatrix.com/sr/troubleshooting/vpn-cant-reach-drone/#check-2) |
| Tailscale je radio nedeljama, pa stao | Ključ uređaja je istekao | [Provera 3](https://docs.uavmatrix.com/sr/troubleshooting/vpn-cant-reach-drone/#check-3) |
| VPN na dronu se nikad ne povezuje na terenu | Dron nema interneta preko modema | [Provera 4](https://docs.uavmatrix.com/sr/troubleshooting/vpn-cant-reach-drone/#check-4) |
| Ping radi, ali nema telemetrije ni videa | Odredište zemaljske stanice koristi pogrešnu IP adresu | [Provera 5](https://docs.uavmatrix.com/sr/troubleshooting/vpn-cant-reach-drone/#check-5) |

## Provera 1: Ovlastite dron na mreži

**ZeroTier:**

1. U UAVcast-Pro otvorite **Virtuelna privatna mreža**. Proverite da je **Uključi VPN** postavljeno na **Da**, da je **Servisi** na **ZeroTier** i da je **ID mreže** onaj iz vašeg ZeroTier kontrolera.
2. Pogledajte svoju mrežu pod **Povezane mreže**. Ako njena oznaka stanja piše **ACCESS_DENIED**, dron se pridružio, ali nije ovlašćen.
3. U svom ZeroTier kontroleru otvorite mrežu i ovlastite člana sa ID-jem čvora drona.
4. Vratite se u UAVcast-Pro i sačekajte dok mreža ne pokaže stanje `OK` i IP adresu. To je adresa koju koristite sa laptopa.

Na privatnoj ZeroTier mreži svaki uređaj koji se pridruži (dron, laptop, tablet) mora jednom da se ovlasti u kontroleru pre nego što dobije adresu. (Mreže UAVnet su takođe privatne. UAVnet se gasi, pa pređite na VPN aplikacije Fleet Manager.)

**Tailscale:** dron prikazuje **Povezano** sa **IPv4 adresom** (100.x.y.z) kad je u mreži. Ako piše **Nije povezano**, koristite **Prijava preko veba → Napravi URL za prijavu**, ili karticu **Auth ključ** sa ključem iz Tailscale admin konzole.

## Provera 2: Postavite laptop na istu mrežu

Obe strane moraju da budu na istoj ZeroTier mreži ili istom tailnet-u.

- **ZeroTier**: na laptopu se pridružite istom ID-ju mreže i ovlastite laptop i u svom kontroleru. Na Windows-u proverite ikonicu ZeroTier u traci; na Linux-u pokrenite `sudo zerotier-cli listnetworks`. Stanje mora biti `OK`.
- **Tailscale**: Tailscale klijent je u jednom tailnet-u u isto vreme. Na laptopu pokrenite `tailscale status`. Dron mora biti na listi. Ako nije, laptop je prijavljen na drugi nalog ili tailnet.
- **VPN aplikacije Fleet Manager**: ako je dron uparen sa Fleet Manager-om i VPN-om, on je u mreži vaše organizacije, a ne u vašem ličnom Tailscale-u. Povežite laptop komandom koju Fleet Manager navodi pod **Mreža** (`tailscale up --login-server=… --authkey=…`) i pokrenite je **na laptopu, nikad na dronu**. Pogledajte [Povezivanje zemaljske stanice](https://docs.uavmatrix.com/sr/fleet-manager/connect-gcs/).

> **Uparivanje može da zameni VPN drona**
>
> Kad uparite dron u aplikaciji Fleet Manager sa opcijom **Zameni postojeći VPN mrežom Fleet Manager-a**, dron napušta svoj trenutni Tailscale tailnet i pridružuje se mreži organizacije. Laptopovi na starom tailnet-u više ne mogu da mu pristupe.

## Provera 3: Istekao Tailscale ključ

Tailscale ključevi uređaja ističu. Kad ključ drona istekne, dron ispadne iz tailnet-a dok se ponovo ne prijavi. Polje **Ističe** na stranici **Virtuelna privatna mreža** prikazuje datum. U Tailscale admin konzoli možete da isključite isticanje ključa za dron, pa ne ispadne usred projekta.

## Provera 4: Dron prvo treba internet

VPN radi preko sopstvene internet veze drona. Ako modem nema interneta, VPN se prikazuje kao nepovezan ili nikad ne dobije adresu. Prvo popravite vezu: [Modem je povezan, nema interneta](https://docs.uavmatrix.com/sr/troubleshooting/modem-no-internet/).

## Provera 5: Dostupan je, ali nema podataka

Ako `ping <drone-vpn-ip>` radi:

- **Veb-interfejs**: otvorite `http://<drone-vpn-ip>/`. Pregled uživo takođe zahteva da port 8889 bude dostupan preko VPN-a.
- **Telemetrija i video**: šalju se *sa* drona *ka* adresi u polju **Odredišna IP adresa ili host** na stranici **Zemaljske stanice**. Mora biti VPN adresa laptopa, a ne drona, i ne Wi-Fi adresa laptopa. Zatim pogledajte [Nema telemetrije u zemaljskoj stanici](https://docs.uavmatrix.com/sr/troubleshooting/no-telemetry-in-gcs/) ili [Nema videa u zemaljskoj stanici](https://docs.uavmatrix.com/sr/troubleshooting/no-video-in-gcs/).
- **Sporo, ali radi**: Tailscale prikazuje **Relej** koji se koristi. Povezivanje preko releja radi, ali dodaje kašnjenje. Neke mobilne mreže ne dozvoljavaju direktne veze, pa relej može biti najbolje što dobijete kod tog operatera.

## Još uvek nedostupan?

[Preuzmite zapise](https://docs.uavmatrix.com/sr/troubleshooting/collect-logs/) sa izabranim **VPN menadžer** i pošaljite ih na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, zajedno sa ispisom komandi `zerotier-cli listnetworks` ili `tailscale status` sa drona i sa laptopa.

Srodno: [VPN podešavanja](https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/vpn/) · [Mreža aplikacije Fleet Manager](https://docs.uavmatrix.com/sr/fleet-manager/network/)

Source: https://docs.uavmatrix.com/sr/troubleshooting/vpn-cant-reach-drone/
