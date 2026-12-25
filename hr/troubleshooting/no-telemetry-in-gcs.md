# Nema telemetrije u programu QGroundControl ili Mission Planner

> Kontroler leta je spojen u UAVcast-Pro, ali QGroundControl ili Mission Planner stalno čekaju? Provjerite Omogući telemetriju, IP adresu, UDP 14550 i VPN.

UAVcast-Pro prikazuje kontroler leta kao **Povezano**, ali QGroundControl kaže *Waiting for vehicle connection*, a Mission Planner istekne uz *No heartbeat packets received*. Dron čuje kontroler leta; telemetrija jednostavno ne dolazi do vaše zemaljske stanice.

Ako sam UAVcast-Pro prikazuje **Nema heartbeata**, prvo to popravite: [Nema MAVLink heartbeata](https://docs.uavmatrix.com/hr/troubleshooting/no-mavlink-heartbeat/).

| Što vidite | Vjerojatni uzrok | Počnite kod |
| --- | --- | --- |
| Nadzorna ploča: zemaljska stanica pokazuje Nema postavljenih ili Ne šalje se | Nema odredišta ili je Omogući telemetriju isključeno | [Provjera 1](https://docs.uavmatrix.com/hr/troubleshooting/no-telemetry-in-gcs/#check-1) |
| Nadzorna ploča kaže Šalje se, a zemaljska stanica ništa ne vidi | Kriva IP adresa, vatrozid ili zemaljska stanica sluša drugi port | [Provjera 2](https://docs.uavmatrix.com/hr/troubleshooting/no-telemetry-in-gcs/#check-2) |
| Radilo na Wi-Fi-ju, ništa preko 4G-a | Odredište je lokalna IP adresa umjesto VPN adrese | [Provjera 3](https://docs.uavmatrix.com/hr/troubleshooting/no-telemetry-in-gcs/#check-3) |
| Nekad se spajao preko TCP 5760, stao nakon ažuriranja | TCP 5760 je zatvoren u v6.5.0 | [Provjera 4](https://docs.uavmatrix.com/hr/troubleshooting/no-telemetry-in-gcs/#check-4) |
| Telemetrija se prikazuje, ali naredbe i promjene načina ne rade ništa | Za ovo odredište uključeno je Samo čitanje | [Provjera 5](https://docs.uavmatrix.com/hr/troubleshooting/no-telemetry-in-gcs/#check-5) |

## Provjera 1: Šalje li se telemetrija?

1. Otvorite **Nadzorna ploča** i pročitajte redak **Zemaljska stanica** na kartici statusa.

   - **Nema postavljenih**: nema odredišta. Dodajte ga u koraku 2.
   - **Ne šalje se**: odredište postoji, ali ništa ne izlazi.
   - **Šalje se na … · n paketa/s**: telemetrija izlazi iz drona. Idite na provjeru 2.

2. Idite na **Zemaljske stanice**. Pritisnite **Dodaj odredište** ako je popis prazan.

3. Na kartici za vaše računalo uključite **Omogući krajnju točku** i **Omogući telemetriju**. Video i telemetrija su oboje isključeni na novom odredištu.

4. Upišite IPv4 adresu računala u **Odredišni IP ili host** i ostavite **Port za telemetriju** na `14550`.

![Odjeljak telemetrije odredišta s uključenim Omogući telemetriju i isključenim Samo čitanje](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--telemetry-enabled.webp)

*Zemaljske stanice: odredište s uključenim Omogući telemetriju.*

> **Neispravne adrese se preskaču**
>
> UAVcast-Pro prihvaća samo IPv4 adrese, poput `192.168.1.10`. Ako pokušate spremiti naziv hosta, dobit ćete *Enter a valid IPv4 address, for example 192.168.1.10.* Adresa koja nedostaje ili je neispravna ispušta se iz usmjerivača telemetrije, a **Provjera veze** na stranici Kontroler leta to navodi.

## Provjera 2: Provjerite sluša li zemaljska stanica

UAVcast-Pro šalje MAVLink preko UDP-a na adresu i port koje postavite. Zemaljska stanica mora slušati na tom portu.

- **QGroundControl** prema zadanim postavkama sluša UDP 14550. Ako ste promijenili **Port za telemetriju**, dodajte UDP comm link na istom portu pod **Application Settings → Comm Links**.
- **Mission Planner**: u padajućem izborniku u gornjem desnom kutu odaberite **UDP**, pritisnite **Connect** i prihvatite port `14550`.
- Samo jedan program može slušati na portu. Zatvorite MAVProxy, drugi QGroundControl ili drugi alat koji može držati 14550.
- Dopustite dolazni UDP 14550 u vatrozidu. Naredbe su u [Nema videa, provjera 3](https://docs.uavmatrix.com/hr/troubleshooting/no-video-in-gcs/#check-3).

## Provjera 3: Preko mobilne mreže koristite VPN adresu

Preko 4G-a dron ne može doći do lokalne adrese poput `192.168.1.20`. Stavite VPN adresu svog računala (VPN Fleet Managera, Tailscale ili ZeroTier) u **Odredišni IP ili host**.

S računala pingajte VPN adresu drona. Ako ping ne uspije, problem je u VPN-u: pogledajte [VPN je povezan, ali se do drona ne može doći](https://docs.uavmatrix.com/hr/troubleshooting/vpn-cant-reach-drone/).

## Provjera 4: TCP 5760 više ne radi

Od verzije v6.5.0 usmjerivač telemetrije ne prihvaća TCP veze na portu 5760, pa podatke dobivaju samo zemaljske stanice koje dodate i uključite. Ako ste se prije spajali na Mission Planner preko TCP 5760, dodajte svoje računalo kao odredište i spojite se preko UDP-a.

## Provjera 5: Naredbe se ignoriraju

Ako telemetrija radi, ali armiranje, promjene načina ili slanje misija ne rade ništa, provjerite Samo čitanje na tom odredištu. Samo čitanje blokira sve što bi promijenilo letjelicu (naredbe, promjene načina, pisanje parametara i misija), pa zemaljska stanica može samo gledati. Ovo vrijedi od UAVcast-Pro 6.5.3; na ranijim verzijama Samo čitanje ne blokira pisanje parametara. Neke zemaljske stanice u ovom načinu prikazuju upozorenja jer neki njihovi zahtjevi ostaju bez odgovora.

## Još uvijek ništa?

[Preuzmite zapise](https://docs.uavmatrix.com/hr/troubleshooting/collect-logs/) s odabranim **Mavlink upravitelj** i pošaljite ih na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Navedite koju zemaljsku stanicu koristite i njezinu IP adresu.

Povezano: [Zemaljske stanice](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/) · [Portovi i protokoli](https://docs.uavmatrix.com/hr/reference/ports-and-protocols/)

Source: https://docs.uavmatrix.com/hr/troubleshooting/no-telemetry-in-gcs/
