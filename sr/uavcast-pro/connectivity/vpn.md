# VPN

> Stavite dron i zemaljsku stanicu u istu privatnu mrežu preko Fleet Manager VPN-a ili sopstvene Tailscale ili ZeroTier mreže, da telemetrija i video rade preko 4G/LTE-a.

Preko 4G/LTE-a dron dobija adresu od mobilnog operatera do koje zemaljska stanica ne može da dođe. VPN to rešava: dron i zemaljska stanica ulaze u istu privatnu mrežu i dobijaju fiksne adrese u njoj, gde god da su i kakvu god mrežu koriste. Otvorite **Virtuelna privatna mreža** u bočnoj traci.

Najbrži način je **Fleet Manager VPN**, koji je uključen u vašu UAVcast-Pro licencu. Ako već koristite sopstveni Tailscale tailnet ili ZeroTier mrežu, UAVcast-Pro može da se pridruži njoj.

![Stranica Virtuelna privatna mreža sa uključenim VPN-om, izabranim Tailscale, karticom Fleet Manager i podacima o VPN-u sa stanjem Nije povezano](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtuelna privatna mreža sa izabranim Tailscale na dronu koji još nije upariven niti prijavljen.*

## Koji VPN izabrati?

|  | Fleet Manager VPN | Tailscale | ZeroTier |
| --- | --- | --- | --- |
| Nalog | Vaša organizacija u Fleet Manageru (uključeno u licencu) | Vaš sopstveni Tailscale nalog | Vaša sopstvena ZeroTier mreža (održavate je sami) |
| Podešavanje na dronu | Jedan klik tokom uparivanja ili posle njega | Prijava preko veb-linka ili ključem za autentifikaciju | Nalepite ID mreže |
| Zemaljske stanice | Pridružuju se sa stranice **Mreža** u Fleet Manageru, a tokovi se podešavaju preko povezivanja tokova | Pridružite se svom tailnetu | Pridružite se svojoj mreži |
| Najbolje za | Većinu operatera i svaku flotu | Timove koji već koriste Tailscale | Timove koji već koriste ZeroTier |

Dron preko ove stranice može biti na samo jednom VPN-u u isto vreme.

> **UAVnet se ukida**
>
> UAVnet, UAVmatrix-ov hostovani ZeroTier kontroler na uavnet.uavmatrix.com, ukida se u korist Fleet Managera. Ako vaši dronovi koriste UAVnet mrežu, premestite ih na Fleet Manager VPN. Dugme **Otvori UAVNet kontroler** na ovoj stranici otvara UAVnet.

## Fleet Manager VPN

Fleet Manager VPN je privatna mreža vaše organizacije, koju održava Fleet Manager preko Tailscale klijenta. Nalog na Tailscale-u vam ne treba.

1. U Fleet Manageru otvorite **Mreža** i izaberite **Uključi VPN mrežu** ako još nije uključena. Pogledajte [Mreža i VPN](https://docs.uavmatrix.com/sr/fleet-manager/network/).
2. [Uparite dron](https://docs.uavmatrix.com/sr/uavcast-pro/fleet-pairing/) i ostavite štiklirano **Uključi VPN za ovaj dron** u čarobnjaku za uparivanje. Dron koji je već upariven pridružuje se sa kartice **Fleet Manager** na ovoj stranici (pogledajte niže), ili preko dugmeta **Pošalji na dron** na stranici **Mreža** u Fleet Manageru.
3. Dodajte svaku zemaljsku stanicu na mrežu sa stranice **Mreža** u Fleet Manageru: [Povežite zemaljsku stanicu](https://docs.uavmatrix.com/sr/fleet-manager/connect-gcs/).
4. Tokove šaljite na nju preko [povezivanja tokova](https://docs.uavmatrix.com/sr/fleet-manager/network/stream-bindings/). Fleet Manager sam dodaje odredište na stranicu [Zemaljske stanice](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/) na dronu.

Korak po korak podešavanje leta preko 4G-a opisano je u [Letenje van vizuelnog dometa preko 4G-a](https://docs.uavmatrix.com/sr/guides/bvlos-4g/).

## Tailscale

Koristite ovo za sopstveni tailnet ili za Fleet Manager VPN na dronu koji je već upariven. UAVcast-Pro instalira Tailscale. Način na koji se dron prijavljuje izaberite na jednoj od tri kartice.

**Prijava preko veba**

1. Postavite **Uključi VPN** na **Da**, a u **Servisi** izaberite **Tailscale**.
2. Na kartici **Prijava preko veba** izaberite **Napravi URL za prijavu**, pa **Autentifikuj ovaj uređaj**.
3. Prijavite se na Tailscale u novoj kartici i odobrite uređaj.
4. Kada se vratite u UAVcast-Pro, status se menja u **Povezano** i prikazuje **IPv4 adresu**, **Ime hosta** i **Tailnet**.

**Auth ključ**

1. U [administratorskoj konzoli Tailscale-a](https://login.tailscale.com/admin/settings/keys) napravite auth ključ. Neka bude unapred odobren, a ako podešavate više dronova, neka bude za višekratnu upotrebu.
2. U UAVcast-Pro izaberite **Tailscale**, otvorite **Auth ključ**, nalepite ključ (`tskey-auth-…`) i po želji podesite **Ime hosta (neobavezno)**.
3. Izaberite **Poveži se preko auth ključa**.

Ovo koristite za dronove kod kojih nemate pri ruci pregledač ili kada podešavate više dronova na isti način.

**Fleet Manager**

Ako je dron [upariven sa Fleet Managerom](https://docs.uavmatrix.com/sr/uavcast-pro/fleet-pairing/) i organizacija ima uključen VPN, izaberite **Poveži se na Fleet Manager VPN**. Povezivanje može da potraje do 30 sekundi. Status tada prikazuje **Povezano sa Fleet Managerom**.

Još nije upariven? Kartica kaže **Nije upareno sa Fleet Managerom** i vodi do **Idi na uparivanje sa Fleet Managerom**.

Instalirajte Tailscale na zemaljskoj stanici, prijavite se na isti tailnet i upotrebite njenu Tailscale IP adresu (`100.x.y.z`) kao odredište na stranici Zemaljske stanice.

Kada je povezano, **Isključi interfejs** gasi Tailscale interfejs bez odjavljivanja, **Uključi interfejs** ga vraća, a **Odjavi se** uklanja uređaj iz tailneta.

> **Fleet Manager VPN zamenjuje vašu sopstvenu Tailscale prijavu**
>
> Fleet Manager VPN radi preko Tailscale-a, sa sopstvenim serverom za prijavu Fleet Managera. Povezivanje na njega odjavljuje dron sa vašeg sopstvenog tailneta. Ako vaša SSH sesija ide preko tog tailneta, ona će pasti. Ovo uradite iz lokalne mreže.

## ZeroTier

Koristite ovo ako održavate sopstvenu ZeroTier mrežu, na primer u ZeroTier Central ili na sopstvenom kontroleru.

### Pridruživanje drona

1. U UAVcast-Pro idite na **Virtuelna privatna mreža**.
2. Postavite **Uključi VPN** na **Da**.
3. U **Servisi** izaberite **ZeroTier**.
4. Nalepite ID mreže od 16 znakova u polje **ID mreže** i izaberite **Pridruži se mreži**.
5. Ako je mreža privatna, odobrite dron na svom ZeroTier kontroleru. Panel **ZeroTier mreža** tada prikazuje **Povezano** i **IP adresu uređaja**.

**ACCESS_DENIED** znači da član još nije odobren.

### Pridruživanje zemaljske stanice

1. Instalirajte [ZeroTier One](https://www.zerotier.com/download/) na računar zemaljske stanice.
2. Pridružite se istom ID-ju mreže: na Windows-u i macOS-u iz ikone ZeroTier-a u sistemskoj traci ili na traci menija (**Join New Network**); na Linux-u sa `sudo zerotier-cli join <network-id>`.
3. Odobrite je na svom kontroleru i zapišite IP adresu koju dobije.

Na [Zemaljskim stanicama](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/) postavite **Odredišna IP adresa ili host** na ZeroTier IP adresu zemaljske stanice. Telemetrija i video sada idu kroz VPN.

> **Prelazak između Wi-Fi-ja i 4G-a**
>
> ZeroTier i Tailscale prate najbolju dostupnu mrežu. Možete početi na Wi-Fi-ju na terenu, a veza prelazi na modem kada Wi-Fi ode van dometa, bez promene nijedne adrese.

## Referenca podešavanja

| Podešavanje | Podrazumevano | Vrednosti | Napomene |
| --- | --- | --- | --- |
| **Uključi VPN** | **Ne** | **Da**, **Ne** |  |
| **Servisi** | **ZeroTier** | **ZeroTier**, **Tailscale** | Nedostupno dok VPN nije uključen. |
| **ID mreže** (ZeroTier) | prazno | ZeroTier ID mreže od 16 znakova | Sa vašeg sopstvenog ZeroTier kontrolera. |
| **Auth ključ** (Tailscale) | prazno | `tskey-auth-…` |  |
| **Ime hosta (neobavezno)** (Tailscale) | ime hosta sistema | tekst | Ime koje se prikazuje u administratorskoj konzoli Tailscale-a. |

## Rešavanje problema

| Simptom | Šta proveriti |
| --- | --- |
| ZeroTier prikazuje **ACCESS_DENIED** | Odobrite člana na svom ZeroTier kontroleru. |
| Povezano, ali nema telemetrije na zemaljskoj stanici | Odredište još koristi LAN IP adresu. Upotrebite VPN IP adresu zemaljske stanice i dozvolite UDP 14550 i 5600 u njenom zaštitnom zidu. |
| *No VPN Information Available* | VPN je isključen ili servis ne radi. Proverite **Uključi VPN** i **Zapise akcija**. |
| Tailscale prijava preko veba prikazuje *No Authentication URL* | Umesto toga koristite karticu **Auth ključ**. |

Interfejsi se na stranici [Mreže](https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/networks/) pojavljuju kao `zt…` (ZeroTier) ili `tailscale0`, obeleženi sa **VPN**.

Još uvek ne radi? Pogledajte [VPN povezan, ali dron nije dostupan](https://docs.uavmatrix.com/sr/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/vpn/
