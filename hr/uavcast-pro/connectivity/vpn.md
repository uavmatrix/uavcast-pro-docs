# VPN

> Stavite dron i zemaljsku stanicu u istu privatnu mrežu s Fleet Manager VPN-om ili vlastitom Tailscale ili ZeroTier mrežom, da telemetrija i video rade preko 4G/LTE-a.

Preko 4G/LTE-a dron dobiva adresu od mobilnog operatera, a na nju zemaljska stanica ne može doći. VPN to rješava: dron i zemaljska stanica pridruže se istoj privatnoj mreži i dobiju fiksne adrese u njoj, gdje god bili i koju god mrežu koristili. Otvorite **Virtualna privatna mreža** u bočnoj traci.

Najbrži način je **Fleet Manager VPN**, koji je uključen u vašu UAVcast-Pro licencu. Ako već koristite vlastiti Tailscale tailnet ili ZeroTier mrežu, UAVcast-Pro se može pridružiti njoj.

![Stranica Virtualna privatna mreža s uključenim VPN-om, odabranim Tailscaleom, karticom Fleet Manager i podacima o VPN-u s oznakom Nije povezano](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtualna privatna mreža s odabranim Tailscaleom na dronu koji još nije upareno niti prijavljeno.*

## Koji da koristim?

|  | Fleet Manager VPN | Tailscale | ZeroTier |
| --- | --- | --- | --- |
| Račun | Vaša organizacija u Fleet Manageru (uključeno u licencu) | Vlastiti Tailscale račun | Vlastita ZeroTier mreža (sami je upravljate) |
| Postavljanje na dronu | Jedan klik tijekom ili nakon uparivanja | Prijava putem web poveznice ili auth ključa | Zalijepite ID mreže |
| Zemaljske stanice | Pridružuju se sa stranice **Mreža** u Fleet Manageru, a streamovi se postavljaju vezama streamova | Pridružite se svom tailnetu | Pridružite se svojoj mreži |
| Najbolje za | Većinu operatera i svaku flotu | Timove koji već koriste Tailscale | Timove koji već koriste ZeroTier |

Dron na ovoj stranici može biti u jednom VPN-u u isto vrijeme.

> **UAVnet se ukida**
>
> UAVnet, UAVmatrixov hostani ZeroTier kontroler na uavnet.uavmatrix.com, ukida se u korist Fleet Managera. Ako vaši dronovi koriste UAVnet mrežu, prebacite ih na Fleet Manager VPN. Gumb **Otvori UAVNet kontroler** na ovoj stranici otvara UAVnet.

## Fleet Manager VPN

Fleet Manager VPN je privatna mreža vaše organizacije koju vodi Fleet Manager na Tailscale klijentu. Ne trebate Tailscale račun.

1. U Fleet Manageru otvorite **Mreža** i odaberite **Uključite VPN mrežu** ako još nije uključena. Pogledajte [Mreža i VPN](https://docs.uavmatrix.com/hr/fleet-manager/network/).
2. [Uparite dron](https://docs.uavmatrix.com/hr/uavcast-pro/fleet-pairing/) i ostavite označeno **Uključi VPN za ovaj dron** u čarobnjaku za uparivanje. Dron koji je već uparen pridružuje se s kartice **Fleet Manager** na ovoj stranici (vidi dolje) ili gumbom **Pošalji na dron** na stranici **Mreža** u Fleet Manageru.
3. Stavite svaku zemaljsku stanicu u mrežu sa stranice **Mreža** u Fleet Manageru: [Povežite zemaljsku stanicu](https://docs.uavmatrix.com/hr/fleet-manager/connect-gcs/).
4. Pošaljite streamove na nju pomoću [veze streama](https://docs.uavmatrix.com/hr/fleet-manager/network/stream-bindings/). Fleet Manager na stranici [Zemaljske stanice](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/) drona sam dodaje odredište.

Postupak postavljanja leta preko 4G-a korak po korak nalazi se u [Let izvan vidnog dosega preko 4G-a](https://docs.uavmatrix.com/hr/guides/bvlos-4g/).

## Tailscale

Koristite ovo za vlastiti tailnet ili za Fleet Manager VPN na dronu koji je već uparen. UAVcast-Pro instalira Tailscale. Način prijave drona odaberite na jednoj od tri kartice.

**Prijava putem weba**

1. Postavite **Omogući VPN** na **Da** i u polju **Usluge** odaberite **Tailscale**.
2. Na kartici **Prijava putem weba** odaberite **Generiraj URL za prijavu**, a zatim **Ovjeri ovaj uređaj**.
3. Prijavite se u Tailscale u novoj kartici i odobrite uređaj.
4. Vratite se u UAVcast-Pro. Status se mijenja u **Povezano** i prikazuje **IPv4 adresu**, **Naziv računala** i **Tailnet**.

**Auth ključ**

1. U [Tailscale admin konzoli](https://login.tailscale.com/admin/settings/keys) generirajte auth ključ. Neka bude unaprijed odobren; označite ga kao višekratnog ako postavljate nekoliko dronova.
2. U UAVcast-Pro odaberite **Tailscale**, otvorite **Auth ključ**, zalijepite ključ (`tskey-auth-…`) i po želji postavite **Naziv računala (neobavezno)**.
3. Odaberite **Spoji s auth ključem**.

Ovo koristite za drone kod kojih nemate web preglednik pri ruci ili za jednako postavljanje većeg broja dronova.

**Fleet Manager**

Ako je dron [uparen s Fleet Managerom](https://docs.uavmatrix.com/hr/uavcast-pro/fleet-pairing/) i vaša organizacija ima uključen VPN, odaberite **Spoji se na Fleet Manager VPN**. Spajanje može potrajati do 30 sekundi. Status tada prikazuje **Povezano s Fleet Managerom**.

Još nije upareno? Kartica prikazuje **Nije upareno s Fleet Managerom** i vodi na **Idi na uparivanje s Fleet Managerom**.

Instalirajte Tailscale na zemaljskoj stanici, prijavite se u isti tailnet i upotrijebite njezinu Tailscale IP adresu (`100.x.y.z`) kao odredište na stranici Zemaljske stanice.

Kad je veza uspostavljena, **Isključi sučelje** gasi Tailscale sučelje bez odjave, **Uključi sučelje** ga ponovno pali, a **Odjava** uklanja uređaj iz tailneta.

> **Fleet Manager VPN zamjenjuje vašu vlastitu Tailscale prijavu**
>
> Fleet Manager VPN radi na Tailscaleu s vlastitim poslužiteljem za prijavu Fleet Managera. Spajanje na njega odjavljuje dron iz vašeg vlastitog tailneta. Ako SSH sesija ide preko tog tailneta, ona će prekinuti. Učinite to iz lokalne mreže.

## ZeroTier

Koristite ovo ako vodite vlastitu ZeroTier mrežu, na primjer u ZeroTier Centralu ili na vlastitom kontroleru.

### Pridruživanje dronu

1. U UAVcast-Pro idite na **Virtualna privatna mreža**.
2. Postavite **Omogući VPN** na **Da**.
3. U polju **Usluge** odaberite **ZeroTier**.
4. Zalijepite 16-znamenkasti ID mreže u polje **ID mreže** i odaberite **Pridruži se mreži**.
5. Odobrite dron u ZeroTier kontroleru ako je mreža privatna. Panel **ZeroTier mreža** tada prikazuje **Povezano** i **IP uređaja**.

**ACCESS_DENIED** znači da član još nije ovlašten.

### Pridruživanje zemaljske stanice

1. Instalirajte [ZeroTier One](https://www.zerotier.com/download/) na računalu zemaljske stanice.
2. Pridružite se istom ID-u mreže: na Windowsu i macOS-u iz ZeroTier ikone u traci (**Join New Network**); na Linuxu naredbom `sudo zerotier-cli join <network-id>`.
3. Odobrite je u kontroleru i zabilježite IP adresu koju dobije.

Na stranici [Zemaljske stanice](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/) postavite **Odredišni IP ili host** na **ZeroTier** IP adresu zemaljske stanice. Telemetrija i video sada idu preko VPN-a.

> **Prebacivanje između Wi-Fi-ja i 4G-a**
>
> ZeroTier i Tailscale prate najbolju dostupnu mrežu. Na terenu možete krenuti s Wi-Fi-jem, a veza prelazi na modem kad Wi-Fi izađe iz dosega, bez promjene bilo koje adrese.

## Referenca postavki

| Postavka | Zadano | Vrijednosti | Napomene |
| --- | --- | --- | --- |
| **Omogući VPN** | **Ne** | **Da**, **Ne** |  |
| **Usluge** | **ZeroTier** | **ZeroTier**, **Tailscale** | Onemogućeno dok VPN nije uključen. |
| **ID mreže** (ZeroTier) | prazno | 16-znamenkasti ID ZeroTier mreže | Iz vašeg vlastitog ZeroTier kontrolera. |
| **Auth ključ** (Tailscale) | prazno | `tskey-auth-…` |  |
| **Naziv računala (neobavezno)** (Tailscale) | naziv sustava | tekst | Naziv prikazan u Tailscale admin konzoli. |

## Rješavanje problema

| Simptom | Provjerite |
| --- | --- |
| ZeroTier prikazuje **ACCESS_DENIED** | Ovlastite člana u ZeroTier kontroleru. |
| Spojeno, ali nema telemetrije na zemaljskoj stanici | Odredište još koristi LAN IP. Upišite VPN IP zemaljske stanice i dopustite UDP 14550 i 5600 u njezinom vatrozidu. |
| *Podaci o VPN-u nisu dostupni* | VPN je isključen ili usluga ne radi. Provjerite **Omogući VPN** i **Zapisi radnji**. |
| Tailscale prijava putem weba prikazuje *Nema URL-a za autentikaciju* | Upotrijebite karticu **Auth ključ**. |

Sučelja se pojavljuju na stranici [Mreže](https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/networks/) kao `zt…` (ZeroTier) ili `tailscale0`, označena oznakom **VPN**.

Još uvijek ne radi? Pogledajte [VPN spojen, ali dron nije dostupan](https://docs.uavmatrix.com/hr/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/vpn/
