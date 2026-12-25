# Mga user at access

> Protektahan ang web interface ng UAVcast-Pro gamit ang admin login, magdagdag ng read-only na user na makakapanood ng telemetry at video pero hindi makakapagkontrol ng drone, at magpalit o mag-reset ng password.

Walang user at walang login ang bagong install ng UAVcast-Pro. Sinumang makabukas ng web interface ay may buong admin rights. Magdagdag ng admin user para ma-on ang login. Pagkatapos nito, puwede kang magdagdag ng mga **Read Only** na user para sa mga tagamasid, customer o payload operator na dapat makakita ng lahat pero walang mababago. Buksan ang **Pamamahala → Mga user**.

![Pahina ng Users na may bukas na dialog na Magdagdag ng bagong user, na may mga field ng username, password, kumpirmahin ang password at role](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/users.webp)

*Pamamahala → Mga user na may bukas na dialog ng Magdagdag ng user.*

## I-on ang login

1. Pumunta sa **Mga user** at piliin ang **Magdagdag ng user**.
2. Maglagay ng **Username** (hindi bababa sa 3 character), **Password** (hindi bababa sa 6 na character) at **Kumpirmahin ang password**.
3. Piliin ang **Gumawa ng user**. Laging **Admin** ang unang user (*Dapat admin ang unang user*).

Mula ngayon, makakakita na ng login page ang bawat bisita. Tumatagal ang login nang 7 araw sa browser na iyon, o hanggang piliin mo ang **Mag-logout** sa user menu sa ibaba ng sidebar.

> **Plain HTTP ang gamit ng web interface**
>
> Hindi naka-encrypt ang login at mga setting habang dumadaan ang mga ito. Ayos lang ito sa sarili mong LAN o sa loob ng [VPN](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/vpn/), pero huwag na huwag i-forward ang port ng web interface papunta sa internet.

## Mga role

| Puwede… | **Admin** | **Read Only** |
| --- | --- | --- |
| Makita ang mga page na Dashboard, Data Streams, Flight Controller, Flight Map, Ground Control Stations at Camera | Oo | Oo |
| Panoorin ang live video at telemetry, tingnan ang mga dashboard at recording | Oo | Oo |
| Magpalit ng anumang setting | Oo | Hindi |
| I-arm, i-disarm, magpalit ng mode, magsimula o mag-clear ng misyon | Oo | Hindi |
| Magsimula o huminto ng recording | Oo | Hindi |
| Buksan ang Modem, Virtual Private Network, Dynamic DNS, Mga network, Pamamahala ng fleet, Mga user at Application | Oo | Hindi (nakatago) |

Hindi ka makakagawa ng **Read Only** na user bago may admin (*Gumawa muna ng admin user bago magdagdag ng read-only na user*).

Iba ang read-only na web user sa switch na **Read Only** sa destination ng ground station. Ang switch na iyon ay humaharang sa mga command mula sa program ng ground station. Tingnan ang [Ground control stations](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/).

## Palitan ang password

Piliin ang **Palitan ang password**, ilagay ang **Kasalukuyang password** at ang **Bagong password** nang dalawang beses, at piliin ang **I-update ang password**. Naka-store bilang bcrypt hash ang mga password.

## Burahin ang user

Piliin ang **Burahin** sa row ng user at kumpirmahin.

- Hindi mo mabubura ang sarili mong account habang may iba pang user.
- Kapag binura ang **huling** user, mao-off muli ang login: *Pagkatapos ng pagbura, bukas na ang application nang walang authentication hanggang may gagawing bagong user.*

## Nakalimutan ang admin password

Walang reset link dahil walang email ang drone, at hindi puwedeng mag-recover ng password nang mag-isa.

- Kung may ibang admin na makapag-login pa, puwede nilang burahin ang user mo sa ilalim ng **Mga user** at gumawa ulit nito.
- Kung walang admin na makapag-login, makipag-ugnayan sa support sa **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Isama ang license key mo (o ang email na ginamit sa pagbili), ang hostname o pangalan ng device gaya ng nakikita sa **Application → License Manager → Mga na-activate na device**, ang bersyon ng UAVcast-Pro, at kung nakakakonekta ka sa device gamit ang SSH.

Source: https://docs.uavmatrix.com/fil/uavcast-pro/users/
