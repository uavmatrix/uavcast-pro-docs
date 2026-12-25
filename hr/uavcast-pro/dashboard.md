# Nadzorna ploča

> Pročitajte nadzornu ploču UAVcast-Pro za provjeru kontrolera leta, GPS-a, baterije, veze sa zemaljskom stanicom, mobilne mreže, VPN-a, RTK-a, videa te napajanja, temperature i usporavanja Raspberry Pi-ja.

Nadzorna ploča je kontrolni popis prije leta za pomoćno računalo. Jedna kartica stanja pokazuje jesu li kontroler leta, GPS, baterija, veza sa zemaljskom stanicom, modem, VPN, RTK, video i napajanje u redu, sa sažetkom poput *Svi sustavi rade normalno* ili *2 problema*. Ispod nje nalaze se podaci o sustavu, mrežni promet, memorija i pohrana. Otvorite **Nadzorna ploča** u bočnoj traci.

![Nadzorna ploča UAVcast-Pro s karticom stanja koja pokazuje 2 problema, podacima o sustavu s temperaturom i grafikonom mrežnog prometa](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Nadzorna ploča na uređaju na radnom stolu: dva problema (nema GPS fiksa, VPN nije povezan), podaci o sustavu i mrežni promet.*

## Kartica stanja

Kartica ima tri skupine. Svaki redak ima obojenu točku: zelena je u redu, žuta je upozorenje, crvena je problem.

| Redak | Primjeri vrijednosti | Što učiniti ako nije zeleno |
| --- | --- | --- |
| **Kontroler leta** | *Armirano*, *Disarmirano*, *Veza zaustavljena*, *Povezivanje...* | Vidi [Kontroler leta](https://docs.uavmatrix.com/hr/uavcast-pro/flight-controller/). |
| **GPS** | *3D fiks · 14 satelita*, *RTK fiksirano*, *Nema fiksa*, *Nema GPS-a* | Pričekajte fiks na otvorenom ili provjerite ožičenje GPS-a. |
| **Baterija** | napon i postotak | Napunite bateriju ili provjerite postavke monitora baterije na kontroleru leta. |
| **Zemaljska stanica** | *Šalje na 2 · 16 paketa/s*, *Ne šalje se*, *1 postavljeno · čeka se kontroler leta*, *Nema postavljenih* | Vidi [Zemaljske stanice](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/). |
| **Mobilna mreža** | mobilni operater i signal, *Nije pronađen modem* | Vidi [Mobilni modem](https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/cellular-modem/). |
| **VPN** | *Povezano*, *Nije povezano*, *Isključeno* | Vidi [VPN](https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/vpn/). |
| **RTK korekcije** | *Povezivanje...*, *Greška - provjerite postavke*, *Isključeno* | Vidi [NTRIP / RTK](https://docs.uavmatrix.com/hr/uavcast-pro/flight-controller/ntrip-rtk/). |
| **Video** | *Radi*, *Zaustavljeno*, *Isključeno* | Vidi [Postavke kamere](https://docs.uavmatrix.com/hr/uavcast-pro/camera/). |
| **Dinamički DNS** | *Radi*, *Isključeno* | Vidi [Dinamički DNS](https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/dynamic-dns/). |
| **Napajanje** | *Stabilno*, *Prenizak napon - upotrijebite jače napajanje*, *Usporeno (toplina ili napajanje)*, *Napon je pao od pokretanja* | Vidi [Napajanje](https://docs.uavmatrix.com/hr/uavcast-pro/dashboard/#power-and-temperature). |

*Usluga nije uspjela - ponovno se pokreće* u bilo kojem retku znači da se servis srušio i automatski se ponovno pokreće. Ako se to i dalje prikazuje, preuzmite zapise iz **Aplikacija → Zapisivanje**.

## Napajanje i temperatura

Na Raspberry Pi-ju kartica **Informacije o sustavu** prikazuje **Napajanje**, **Usporavanje CPU-a** i **Temperatura**:

- **Prenizak napon - upotrijebite jače napajanje**: Pi trenutno ima prenizak napon. To uzrokuje resetiranja USB-a, pa modem ili kontroler leta mogu ispasti iz rada. Popravite napajanje prije leta.
- **Napon je pao od pokretanja**: dogodilo se u nekom trenutku od pokretanja. Često to uzrokuju skokovi snage modema pri slanju.
- **Usporeno (toplina ili napajanje)**: CPU je usporen. Prvo strada kodiranje videa. Dodajte hladnjak ili bolje provjetravanje, ili popravite napajanje.

Traka temperature postaje crvena kako se Pi približava točki na kojoj počinje usporavanje.

## Ostale kartice

| Kartica | Prikazuje |
| --- | --- |
| **Informacije o sustavu** | **Operativni sustav**, **Hardver** (CPU i jezgre), **Vrijeme rada**, napajanje i **Temperatura**. |
| **Mrežni promet** | Primljeni i poslani ukupni iznosi te brzine po mrežnom sučelju. Odaberite od **Zadnjih 50** do **Zadnjih 1000** uzoraka. Korisno za provjeru koliko video troši na modemu. |
| **Zauzeće memorije** | **Ukupno**, **Iskorišteno** i **Slobodno**. Podaci se prikupljaju svakih 10 sekundi. |
| **Pohrana** | **Ukupno**, **Iskorišteno** i **Slobodno** po particiji. |

Grafikoni trebaju nekoliko minuta podataka nakon pokretanja prije nego što nešto prikažu.

## Vođeni obilazak

Pri prvom otvaranju web sučelja obilazak vam nudi da vas provede kroz glavne stranice. Možete odabrati **Preskoči obilazak** ili **Više ne prikazuj**. Ponovno ga pokrenite iz **Aplikacija → Postavke → Krenite u obilazak**.

Detaljnije o problemima s napajanjem: [Podnapon i usporavanje](https://docs.uavmatrix.com/hr/troubleshooting/undervoltage-and-throttling/).

Source: https://docs.uavmatrix.com/hr/uavcast-pro/dashboard/
