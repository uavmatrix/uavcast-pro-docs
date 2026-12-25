# Nema telemetrije u programu QGroundControl ili Mission Planner

> Kontroler leta je povezan u UAVcast-Pro, ali QGroundControl ili Mission Planner i dalje čeka? Proverite Uključi telemetriju, IP adresu, UDP 14550 i VPN.

UAVcast-Pro prikazuje kontroler leta kao **Povezano**, ali QGroundControl javlja *Waiting for vehicle connection*, a Mission Planner istekne uz *No heartbeat packets received*. Dron čuje kontroler leta. Telemetrija samo ne stiže do zemaljske stanice.

Ako UAVcast-Pro sam prikazuje **Nema heartbeat-a**, prvo to rešite: [Nema MAVLink heartbeat-a](https://docs.uavmatrix.com/sr/troubleshooting/no-mavlink-heartbeat/).

| Šta vidite | Verovatan uzrok | Počnite na |
| --- | --- | --- |
| Kontrolna tabla: Zemaljska stanica Nijedno nije podešeno ili Ne šalje se | Nema odredišta, ili je opcija Uključi telemetriju isključena | [Provera 1](https://docs.uavmatrix.com/sr/troubleshooting/no-telemetry-in-gcs/#check-1) |
| Kontrolna tabla kaže Šalje se, a GCS ništa ne vidi | Pogrešna IP adresa, zaštitni zid ili GCS sluša na drugom portu | [Provera 2](https://docs.uavmatrix.com/sr/troubleshooting/no-telemetry-in-gcs/#check-2) |
| Radilo je na Wi-Fi-ju, a preko 4G-a ništa | Odredište je lokalna IP adresa, a ne VPN adresa | [Provera 3](https://docs.uavmatrix.com/sr/troubleshooting/no-telemetry-in-gcs/#check-3) |
| Ranije se povezivalo preko TCP 5760, a prestalo posle ažuriranja | TCP 5760 je zatvoren u v6.5.0 | [Provera 4](https://docs.uavmatrix.com/sr/troubleshooting/no-telemetry-in-gcs/#check-4) |
| Telemetrija se vidi, ali komande i promene režima ne rade ništa | Samo čitanje je uključeno za to odredište | [Provera 5](https://docs.uavmatrix.com/sr/troubleshooting/no-telemetry-in-gcs/#check-5) |

## Provera 1: Da li se telemetrija šalje?

1. Otvorite stranicu **Kontrolna tabla** i pročitajte red **Zemaljska stanica** na kartici stanja.

   - **Nijedno nije podešeno**: nema odredišta. Dodajte ga u koraku 2.
   - **Ne šalje se**: odredište postoji, ali ništa ne izlazi.
   - **Šalje se ka … · n paketa/s**: telemetrija izlazi iz drona. Pređite na proveru 2.

2. Idite na **Zemaljske stanice**. Pritisnite **Dodaj odredište** ako je lista prazna.

3. Na kartici za svoj računar uključite **Uključi krajnju tačku** i **Uključi telemetriju**. I video i telemetrija su isključeni na novom odredištu.

4. Unesite IPv4 adresu računara u **Odredišna IP adresa ili host** i ostavite **Port telemetrije** na `14550`.

![Odeljak za telemetriju odredišta sa uključenom opcijom Uključi telemetriju i isključenom opcijom Samo čitanje](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--telemetry-enabled.webp)

*Zemaljske stanice: odredište sa uključenom opcijom Uključi telemetriju.*

> **Neispravne adrese se preskaču**
>
> UAVcast-Pro prihvata samo IPv4 adrese, na primer `192.168.1.10`. Ako pokušate da sačuvate ime hosta, dobićete poruku *Unesite ispravnu IPv4 adresu, na primer 192.168.1.10.* Adresa koja nedostaje ili nije ispravna ne ulazi u ruter za telemetriju, a **Provera veze** na stranici Kontroler leta je navodi.

## Provera 2: Uverite se da zemaljska stanica sluša

UAVcast-Pro šalje MAVLink preko UDP-a na adresu i port koje ste podesili. Zemaljska stanica mora da sluša na tom portu.

- **QGroundControl** podrazumevano sluša na UDP 14550. Ako ste promenili **Port telemetrije**, dodajte UDP comm link na istom portu u Application Settings → Comm Links.
- **Mission Planner**: u padajućoj listi za vezu u gornjem desnom uglu izaberite **UDP**, pritisnite **Connect** i prihvatite port `14550`.
- Na portu može da sluša samo jedan program. Zatvorite MAVProxy, drugi QGroundControl ili neki drugi alat koji može da drži 14550.
- Dozvolite dolazni UDP 14550 u zaštitnom zidu. Komande su u [Nema videa, provera 3](https://docs.uavmatrix.com/sr/troubleshooting/no-video-in-gcs/#check-3).

## Provera 3: Preko 4G-a koristite VPN adresu

Preko 4G-a dron ne može da dođe do lokalne adrese kao što je `192.168.1.20`. Upišite VPN adresu svog računara (VPN aplikacije Fleet Manager, Tailscale ili ZeroTier) u **Odredišna IP adresa ili host**.

Sa računara pingujte VPN adresu drona. Ako ping ne uspe, problem je u VPN-u: pogledajte [VPN je povezan, ali dron nije dostupan](https://docs.uavmatrix.com/sr/troubleshooting/vpn-cant-reach-drone/).

## Provera 4: TCP 5760 više ne radi

Od verzije v6.5.0 ruter za telemetriju ne prihvata TCP veze na portu 5760, pa podatke dobijaju samo zemaljske stanice koje dodate i uključite. Ako ste ranije u programu Mission Planner koristili TCP 5760, dodajte svoj računar kao odredište i povežite se preko UDP-a umesto toga.

## Provera 5: Komande se ignorišu

Ako se telemetrija vidi, ali armovanje, promena režima ili slanje misije ne rade ništa, proverite **Samo čitanje** na tom odredištu. Samo čitanje blokira sve što bi promenilo vozilo (komande, promene režima, upis parametara i misija), pa zemaljska stanica može samo da gleda. Ovo važi od UAVcast-Pro 6.5.3. U ranijim verzijama Samo čitanje ne blokira upis parametara. Neke zemaljske stanice u ovom režimu prikazuju upozorenja, jer neki njihovi zahtevi ostaju bez odgovora.

## Još uvek ništa?

[Preuzmite zapise](https://docs.uavmatrix.com/sr/troubleshooting/collect-logs/) sa izabranim **Mavlink menadžer** i pošaljite ih na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Navedite koju zemaljsku stanicu koristite i njenu IP adresu.

Srodno: [Zemaljske stanice](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/) · [Portovi i protokoli](https://docs.uavmatrix.com/sr/reference/ports-and-protocols/)

Source: https://docs.uavmatrix.com/sr/troubleshooting/no-telemetry-in-gcs/
