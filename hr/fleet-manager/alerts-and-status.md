# Statusni pokazatelji i obavijesti

> Što znače pokazatelji aplikacije Fleet Manager za izvan mreže, nedostatak MAVLinka, GPS, failsafe i bateriju te obavijesti sustava, stranica statusa i upozorenja.

Fleet Manager prikazuje probleme tamo gdje već gledate: na karti, na popisu flote i na stranici svakog drona. Ova stranica navodi svaki pokazatelj i što učiniti.

## Pokazatelji drona

| Pokazatelj | Gdje | Značenje | Prvo provjerite |
| --- | --- | --- | --- |
| **IZVAN MREŽE**, siva oznaka sa znakom sata | Flota, karta, stranica drona | Ništa nije primljeno od UAVcast-Pro 20 sekundi | Internetsku vezu drona i port 8883. Pogledajte [Dron izvan mreže u aplikaciji Fleet Manager](https://docs.uavmatrix.com/hr/troubleshooting/drone-offline-fleet-manager/). |
| **NEMA MAVLINKA**, narančasti prsten s **!** | Karta | UAVcast-Pro je na mreži, ali od kontrolera leta 10 sekundi nema podataka | Napajanje i kabel kontrolera leta. Pogledajte [Nema MAVLink heartbeata](https://docs.uavmatrix.com/hr/troubleshooting/no-mavlink-heartbeat/). |
| Crveni isprekidani prsten, **Nema GPS-a** | Karta | Nema satelita ili nema pozicije | Pogled antene na nebo, GPS kabel. |
| Žuti isprekidani prsten, **SLAB GPS** | Karta | Manje od 6 satelita ili samo 2D pozicija | Pričekajte više satelita prije leta. |
| Baterija žuta / crvena | Kartice flote | Ispod 50 % / ispod 20 % | Isplanirajte slijetanje. |
| **ARMIRANO** | Stranica drona, upravljačka ploča, skočni prozor na karti | Motori su armirani | Ponašajte se prema letjelici kao da je aktivna. |
| **FAILSAFE** | Stranica drona, upravljačka ploča | Kontroler leta je u failsafeu | Poruke kontrolera leta, prikazane u skočnom prozoru na karti i na kartici **Zapisi**. |
| **GCS FAILSAFE** / **GCS failsafe nije uključen** | Stranica drona, upravljačka ploča | Failsafe zemaljske stanice je aktiviran ili nije konfiguriran | Prije BVLOS letova postavite `FS_GCS_ENABLE`. |
| **Potrebno ponovno uparivanje** | Flota, stranica drona | Dron koristi stari certifikat za vezu | [Ponovno uparivanje drona](https://docs.uavmatrix.com/hr/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone). |
| **Signal** loš | Skočni prozor na karti | Vrijeme odziva prema dronu veće od 600 ms ili tri izgubljena ping-a | Pokrivenost mobilne mreže ili preopterećena veza. |

Pokazatelji se osvježavaju uživo dok je stranica otvorena. Fleet Manager svakih 5 sekundi provjerava jesu li dronovi izvan mreže.

![Karta izbliza s oznakama za izvan mreže, nema MAVLinka i slab GPS](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--indicators.webp)

*Izbliza četiri oznake: zdrav dron, jedan IZVAN MREŽE sa znakom sata, jedan NEMA MAVLINKA s narančastim prstenom i jedan SLAB GPS sa žutim isprekidanim prstenom.*

## Zapis aktivnosti

Promjene koje tim napravi (uparivanje, uklanjanje dronova, dodjele streamova, pozivnice, promjene uloga i VPN) bilježe se pod **Nedavne aktivnosti** na [nadzornoj ploči](https://docs.uavmatrix.com/hr/fleet-manager/dashboard/), uz to tko ih je napravio.

## Obavijesti sustava

Kad UAVmatrix ima planirano održavanje ili incident, na vrhu svake stranice pojavljuje se traka: plava za informacije, žuta za upozorenje, crvena za kritično. Zatvorite li je, traka se skriva do sljedećeg otvaranja aplikacije Fleet Manager u novoj sesiji preglednika.

## Stranica statusa

**Sustav → Status** (stranica **Status sustava**) pokazuje radi li aplikacija Fleet Manager normalno: **Svi sustavi rade** ili **Imamo određenih poteškoća** uz **Aktivne incidente**. **Prošli incidenti** navode posljednje riješene i njihovo **Rješenje**. Kad mnogo dronova istovremeno izađe izvan mreže, prvo provjerite ovu stranicu.

![Stranica statusa sustava s porukom Svi sustavi rade i popisom prošlih incidenata](https://docs.uavmatrix.com/img/screenshots/fleet-manager/status.webp)

*Status sustava s porukom Svi sustavi rade i dva prošla incidenta označena kao Riješeno.*

## E-pošta i webhook upozorenja

Fleet Manager još ne šalje upozorenja o događajima s dronovima (na primjer niska baterija ili dron izvan mreže) e-poštom, SMS-om ili webhookom. Držite kartu ili popis flote otvorenima u kontrolnoj sobi i oslonite se na vlastite failsafe funkcije kontrolera leta za bateriju i gubitak veze.

Source: https://docs.uavmatrix.com/hr/fleet-manager/alerts-and-status/
