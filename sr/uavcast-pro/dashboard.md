# Kontrolna tabla

> Pročitajte kontrolnu tablu UAVcast-Pro da proverite kontroler leta, GPS, bateriju, vezu sa zemaljskom stanicom, mobilnu mrežu, VPN, RTK, video, napajanje, temperaturu i usporavanje Raspberry Pi-ja.

Kontrolna tabla je lista provera pre leta za prateći računar. Jedna kartica sa stanjem pokazuje da li su kontroler leta, GPS, baterija, veza sa zemaljskom stanicom, modem, VPN, RTK, video i napajanje ispravni, uz sažetak kao *Svi sistemi rade normalno* ili *2 problema*. Ispod nje su informacije o sistemu, saobraćaj na mreži, memorija i skladište. Otvorite **Kontrolna tabla** u bočnoj traci.

![Kontrolna tabla UAVcast-Pro sa karticom stanja koja prikazuje 2 problema, informacijama o sistemu sa temperaturom i grafikonom saobraćaja na mreži](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Kontrolna tabla na test uređaju: dva problema (nema GPS fiksa, VPN nije povezan), informacije o sistemu i saobraćaj na mreži.*

## Kartica stanja

Kartica ima tri grupe. Svaki red ima obojenu tačku: zelena je u redu, žuta je upozorenje, crvena je problem.

| Red | Primeri vrednosti | Šta raditi ako nije zeleno |
| --- | --- | --- |
| **Kontroler leta** | *Armovano*, *Disarmovano*, *Veza zaustavljena*, *Povezivanje…* | Pogledajte [Kontroler leta](https://docs.uavmatrix.com/sr/uavcast-pro/flight-controller/). |
| **GPS** | *3D fiks · 14 satelita*, *RTK fiksirano*, *Nema fiksiranja*, *Nema GPS-a* | Sačekajte fiksiranje na otvorenom ili proverite ožičenje GPS-a. |
| **Baterija** | napon i procenat | Napunite bateriju ili proverite podešavanje praćenja baterije na kontroleru leta. |
| **Zemaljska stanica** | *Šalje se 2 · 16 paketa/s*, *Ne šalje se*, *1 podešen · čeka se kontroler leta*, *Nijedno nije podešeno* | Pogledajte [Zemaljske stanice](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/). |
| **Mobilna mreža** | operater i signal, *Modem nije pronađen* | Pogledajte [Mobilni modem](https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/cellular-modem/). |
| **VPN** | *Povezano*, *Nije povezano*, *Isključeno* | Pogledajte [VPN](https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/vpn/). |
| **RTK korekcije** | *Povezivanje…*, *Greška - proverite podešavanja*, *Isključeno* | Pogledajte [NTRIP / RTK](https://docs.uavmatrix.com/sr/uavcast-pro/flight-controller/ntrip-rtk/). |
| **Video** | *Radi*, *Zaustavljeno*, *Isključeno* | Pogledajte [Podešavanja kamere](https://docs.uavmatrix.com/sr/uavcast-pro/camera/). |
| **Dinamički DNS** | *Radi*, *Isključeno* | Pogledajte [Dinamički DNS](https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/dynamic-dns/). |
| **Napajanje** | *Stabilno*, *Napon je prenizak - koristite jače napajanje*, *Usporeno (zbog toplote ili napajanja)*, *Napon je pao od pokretanja* | Pogledajte [Napajanje](https://docs.uavmatrix.com/sr/uavcast-pro/dashboard/#power-and-temperature). |

*Servis nije uspeo - ponovo se pokreće* na bilo kom redu znači da se servis srušio i automatski se ponovo pokreće. Ako se to stalno vidi, preuzmite zapise iz **Aplikacija → Beleženje**.

## Napajanje i temperatura

Na Raspberry Pi-ju **Informacije o sistemu** prikazuju **Napajanje**, **Usporavanje procesora** i **Temperatura**:

- **Napon je prenizak - koristite jače napajanje**: Pi trenutno ima podnapon. To izaziva USB resetovanja, pa modem ili kontroler leta mogu da ispadnu. Popravite napajanje pre leta.
- **Napon je pao od pokretanja**: desilo se u nekom trenutku od pokretanja. Često to izazivaju skokovi predaje modema.
- **Usporeno (zbog toplote ili napajanja)**: procesor je usporen. Kodiranje videa najviše pati. Dodajte hladnjak ili protok vazduha, ili popravite napajanje.

Traka temperature postaje crvena kako se Pi približava tački usporavanja.

## Ostale kartice

| Kartica | Prikazuje |
| --- | --- |
| **Informacije o sistemu** | **Operativni sistem**, **Hardver** (procesor i jezgra), **Vreme rada**, napajanje i **Temperatura**. |
| **Saobraćaj na mreži** | Ukupne vrednosti i brzine primljenog i poslatog saobraćaja po interfejsu. Izaberite od **Poslednjih 50** do **Poslednjih 1000** uzoraka. Korisno za proveru koliko video troši na modemu. |
| **Zauzeće memorije** | **Ukupno**, **Potrošeno** i **Slobodno**. Podaci se prikupljaju svakih 10 sekundi. |
| **Skladište** | **Ukupno**, **Potrošeno** i **Slobodno** po particiji. |

Grafikonima treba nekoliko minuta podataka posle pokretanja da bi nešto prikazali.

## Vođeni obilazak

Kad prvi put otvorite veb-interfejs, obilazak nudi da vas provede kroz glavne stranice. Možete izabrati **Preskoči uputstvo** ili **Nikad ne prikazuj ponovo**. Ponovo ga pokrenite iz **Aplikacija → Podešavanja → Pogledajte uputstvo**.

Problemi sa napajanjem detaljno: [Podnapon i throttling](https://docs.uavmatrix.com/sr/troubleshooting/undervoltage-and-throttling/).

Source: https://docs.uavmatrix.com/sr/uavcast-pro/dashboard/
