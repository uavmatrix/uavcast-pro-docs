# VPN

> Stavite dron i zemaljsku stanicu u istu privatnu mrežu s vlastitim Tailscale ili ZeroTier mrežom, da telemetrija i video rade preko 4G/LTE-a.

Preko 4G/LTE-a dron dobiva adresu od mobilnog operatera, a na nju zemaljska stanica ne može doći. VPN to rješava: dron i zemaljska stanica pridruže se istoj privatnoj mreži i dobiju fiksne adrese u njoj, gdje god bili i koju god mrežu koristili. Otvorite **Virtualna privatna mreža** u bočnoj traci.

UAVcast-Pro pridružuje dron vašem vlastitom **Tailscale** tailnetu ili **ZeroTier** mreži. Odaberite onu koju već koristite ili onu koju vaš tim najlakše postavi.

![Stranica Virtualna privatna mreža s uključenim VPN-om, odabranim Tailscaleom i podacima o VPN-u s oznakom Nije povezano](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtualna privatna mreža s odabranim Tailscaleom na dronu koji još nije prijavljen.*

> **Fleet Manager više ne vodi vlastiti VPN**
>
> Fleet Manager prikazuje vaše dronove na živoj karti i upravlja njima preko šifrirane veze svakog drona, bez ikakvog VPN-a za postavljanje. VPN na ovoj stranici služi samo za slanje telemetrije i videa izravno na zemaljsku stanicu poput QGroundControla ili Mission Plannera. Za letenje uparenim dronom iz zemaljske stanice pogledajte [Spajanje zemaljske stanice na Fleet Manager](https://docs.uavmatrix.com/hr/fleet-manager/connect-gcs/).

## Koji da koristim?

|  | Tailscale | ZeroTier |
| --- | --- | --- |
| Račun | Vlastiti Tailscale račun | Vlastita ZeroTier mreža (sami je upravljate) |
| Postavljanje na dronu | Prijava putem web poveznice ili auth ključa | Zalijepite ID mreže |
| Zemaljske stanice | Pridruže se vašem tailnetu | Pridruže se vašoj mreži |
| Najbolje za | Timove koji već koriste Tailscale | Timove koji već koriste ZeroTier |

Dron na ovoj stranici može biti u jednom VPN-u u isto vrijeme.

> **UAVnet se ukida**
>
> UAVnet, UAVmatrixov hostani ZeroTier kontroler na uavnet.uavmatrix.com, ukida se. Ako vaši dronovi koriste UAVnet mrežu, prebacite ih na vlastitu Tailscale ili ZeroTier mrežu. Gumb **Otvori UAVNet kontroler** na ovoj stranici otvara UAVnet.

## Tailscale

UAVcast-Pro instalira Tailscale. Način prijave drona odaberite na jednoj od dviju kartica.

**Prijava putem weba**

1. Postavite **Omogući VPN** na **Da** i u **Usluge** odaberite **Tailscale**.
2. Na kartici **Prijava putem weba** odaberite **Generiraj URL za prijavu**, a zatim **Ovjeri ovaj uređaj**.
3. Prijavite se u Tailscale u novoj kartici i odobrite uređaj.
4. Vratite se u UAVcast-Pro. Status se mijenja u **Povezano** i prikazuje **IPv4 adresu**, **Naziv računala** i **Tailnet**.

**Auth ključ**

1. U [Tailscale admin konzoli](https://login.tailscale.com/admin/settings/keys) generirajte auth ključ. Neka bude unaprijed odobren; označite ga kao višekratnog ako postavljate nekoliko dronova.
2. U UAVcast-Pro odaberite **Tailscale**, otvorite **Auth ključ**, zalijepite ključ (`tskey-auth-…`) i po želji postavite **Naziv računala (neobavezno)**.
3. Odaberite **Spoji s auth ključem**.

Ovo koristite za drone kod kojih nemate web preglednik pri ruci ili za jednako postavljanje većeg broja dronova.

Instalirajte Tailscale na zemaljskoj stanici, prijavite se u isti tailnet i upotrijebite njezinu Tailscale IP adresu (`100.x.y.z`) kao odredište na stranici Ground Control Stations.

Kad je veza uspostavljena, **Isključi sučelje** gasi Tailscale sučelje bez odjave, **Uključi sučelje** ga ponovno pali, a **Odjava** uklanja uređaj iz tailneta.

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

Na stranici [Ground Control Stations](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/) postavite **Odredišni IP ili host** na **ZeroTier** IP adresu zemaljske stanice. Telemetrija i video sada idu preko VPN-a.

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
