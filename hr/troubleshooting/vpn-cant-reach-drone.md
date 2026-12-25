# VPN je povezan, ali se do drona ne može doći

> VPN Fleet Managera, Tailscale ili ZeroTier kaže da je povezan, ali ne možete pingati dron? Provjerite autorizaciju, mrežu ili tailnet, internet i IP adresu zemaljske stanice.

I dron i vaše prijenosno računalo kažu da su na VPN-u, ali `ping` na VPN adresu drona istekne, web sučelje se ne otvara preko VPN-a, ili telemetrija i video ne dolaze.

| Što vidite | Vjerojatni uzrok | Počnite kod |
| --- | --- | --- |
| ZeroTier mreža pokazuje ACCESS_DENIED ili nema IP adrese | Dron nije ovlašten na mreži | [Provjera 1](https://docs.uavmatrix.com/hr/troubleshooting/vpn-cant-reach-drone/#check-1) |
| Dron je u redu, a prijenosno računalo ne dobiva adresu ili dobiva krivu | Prijenosno računalo se spojilo na drugu mrežu ili tailnet | [Provjera 2](https://docs.uavmatrix.com/hr/troubleshooting/vpn-cant-reach-drone/#check-2) |
| Tailscale je radio tjednima, pa je stao | Istekao je ključ uređaja | [Provjera 3](https://docs.uavmatrix.com/hr/troubleshooting/vpn-cant-reach-drone/#check-3) |
| VPN na dronu se nikad ne spaja na terenu | Dron nema interneta preko modema | [Provjera 4](https://docs.uavmatrix.com/hr/troubleshooting/vpn-cant-reach-drone/#check-4) |
| Ping radi, ali nema telemetrije ni videa | Odredište zemaljske stanice koristi krivu IP adresu | [Provjera 5](https://docs.uavmatrix.com/hr/troubleshooting/vpn-cant-reach-drone/#check-5) |

## Provjera 1: Autorizirajte dron na mreži

**ZeroTier:**

1. U UAVcast-Pro otvorite **Virtualna privatna mreža**. Provjerite je li **Omogući VPN** na **Da**, je li **Usluge** na **ZeroTier**, a **ID mreže** je onaj s vašeg ZeroTier kontrolera.
2. Pogledajte svoju mrežu pod **Spojene mreže**. Ako njezin status pokazuje **ACCESS_DENIED**, dron se pridružio, ali nije ovlašten.
3. U svom ZeroTier kontroleru otvorite mrežu i autorizirajte člana s ID-om čvora drona.
4. Vratite se u UAVcast-Pro i pričekajte da mreža pokaže status `OK` i IP adresu. To je adresa koju koristite s prijenosnog računala.

Na privatnoj ZeroTier mreži svaki uređaj koji se pridruži (dron, prijenosno računalo, tablet) mora biti jednom autoriziran u kontroleru prije nego dobije adresu. (I UAVnet mreže su privatne; UAVnet se ukida, pa prijeđite na VPN Fleet Managera.)

**Tailscale:** dron pokazuje **Povezano** s **IPv4 adresom** (100.x.y.z) kad je unutra. Ako piše **Nije povezano**, upotrijebite **Prijava putem weba → Generiraj URL za prijavu** ili karticu **Auth ključ** s ključem iz administratorske konzole Tailscalea.

## Provjera 2: Stavite prijenosno računalo na istu mrežu

Oba kraja moraju biti na istoj ZeroTier mreži ili istom tailnetu.

- **ZeroTier**: na prijenosnom računalu pridružite se istom ID-u mreže i autorizirajte prijenosno računalo i u svom kontroleru. Na Windowsu provjerite ikonu ZeroTier u traci; na Linuxu pokrenite `sudo zerotier-cli listnetworks`. Status mora biti `OK`.
- **Tailscale**: Tailscale klijent je u jednom trenutku na jednom tailnetu. Na prijenosnom računalu pokrenite `tailscale status`. Dron mora biti na popisu. Ako nije, prijenosno računalo je prijavljeno na drugi račun ili tailnet.
- **VPN Fleet Managera**: ako je dron uparen s Fleet Managerom i VPN-om, on je na mreži vaše organizacije, a ne na vašem osobnom Tailscaleu. Spojite prijenosno računalo naredbom koju Fleet Manager daje pod **Mreža** (`tailscale up --login-server=… --authkey=…`) i pokrenite je **na prijenosnom računalu, nikad na dronu**. Pogledajte [Spajanje zemaljske stanice](https://docs.uavmatrix.com/hr/fleet-manager/connect-gcs/).

> **Uparivanje može zamijeniti VPN drona**
>
> Kad uparite dron u Fleet Manageru s **Zamijeni postojeći VPN mrežom Fleet Managera**, dron napušta svoju trenutnu Tailscale mrežu i pridružuje se mreži organizacije. Prijenosna računala na starom tailnetu više ne mogu doći do njega.

## Provjera 3: Istekli Tailscale ključ

Ključevi Tailscale uređaja istječu. Kad ključ drona istekne, dron ispada iz tailneta dok se ponovno ne prijavi. Polje **Ističe** na stranici **Virtualna privatna mreža** pokazuje datum. U Tailscale administratorskoj konzoli možete isključiti istek ključa za dron, pa ne ispadne usred projekta.

## Provjera 4: Dron prvo treba internet

VPN radi preko vlastite internetske veze drona. Ako modem nema interneta, VPN pokazuje da je odspojen ili nikad ne dobije adresu. Prvo popravite vezu: [Modem spojen, bez interneta](https://docs.uavmatrix.com/hr/troubleshooting/modem-no-internet/).

## Provjera 5: Dostupan, ali nema podataka

Ako `ping <drone-vpn-ip>` radi:

- **Web sučelje**: otvorite `http://<drone-vpn-ip>/`. Pregled uživo također treba da port 8889 bude dostupan preko VPN-a.
- **Telemetrija i video**: šalju se *iz* drona *na* adresu u **Zemaljske stanice → Odredišni IP ili host**. Mora biti VPN adresa prijenosnog računala, a ne adresa drona, niti Wi-Fi adresa prijenosnog računala. Zatim pogledajte [Nema telemetrije](https://docs.uavmatrix.com/hr/troubleshooting/no-telemetry-in-gcs/) ili [Nema videa](https://docs.uavmatrix.com/hr/troubleshooting/no-video-in-gcs/).
- **Sporo, ali radi**: Tailscale pokazuje **Relej** u upotrebi. Relej radi, ali dodaje kašnjenje. Neke mobilne mreže ne dopuštaju izravne veze, pa relej može biti najbolje što dobijete kod tog operatera.

## Još uvijek nedostupan?

[Preuzmite zapise](https://docs.uavmatrix.com/hr/troubleshooting/collect-logs/) s odabranim **VPN upravitelj** i pošaljite ih na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** zajedno s ispisom naredbi `zerotier-cli listnetworks` ili `tailscale status` s drona i s prijenosnog računala.

Povezano: [Postavke VPN-a](https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/vpn/) · [Mreža Fleet Managera](https://docs.uavmatrix.com/hr/fleet-manager/network/)

Source: https://docs.uavmatrix.com/hr/troubleshooting/vpn-cant-reach-drone/
