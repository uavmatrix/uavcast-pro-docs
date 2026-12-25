# Indikatori statusa i obaveštenja

> Šta znače indikatori za van mreže, bez MAVLink-a, GPS, failsafe i bateriju u aplikaciji Fleet Manager, plus sistemska obaveštenja, stranica statusa i upozorenja.

Fleet Manager prikazuje probleme tamo gde već gledate: na mapi, na listi flote i na stranici svakog drona. Ova stranica navodi svaki indikator i šta da uradite.

## Indikatori drona

| Indikator | Gde | Značenje | Prvo proverite |
| --- | --- | --- | --- |
| **VAN MREŽE**, siva oznaka sa satom | Flota, mapa, stranica drona | Nema podataka od programa UAVcast-Pro već 20 sekundi | Internet vezu drona i port 8883. Pogledajte [Dron je van mreže u aplikaciji Fleet Manager](https://docs.uavmatrix.com/sr/troubleshooting/drone-offline-fleet-manager/). |
| **NEMA MAVLINK-A**, narandžasti prsten sa **!** | Mapa | UAVcast-Pro je na mreži, ali već 10 sekundi nema podataka od kontrolera leta | Napajanje kontrolera leta i kabl. Pogledajte [Nema MAVLink heartbeat-a](https://docs.uavmatrix.com/sr/troubleshooting/no-mavlink-heartbeat/). |
| Crveni isprekidani prsten, **NEMA GPS-A** | Mapa | Nema satelita ili nema fiksa | Vidljivost neba sa antene, GPS kabl. |
| Žuti isprekidani prsten, **SLAB GPS** | Mapa | Manje od 6 satelita ili samo 2D fiks | Sačekajte više satelita pre leta. |
| Baterija u žutoj / crvenoj boji | Kartice flote | Ispod 50 % / ispod 20 % | Isplanirajte sletanje. |
| **ARMOVANO** | Stranica drona, kontrolni panel, iskačući prozor na mapi | Motori su armovani | Ponašajte se prema letelici kao da je pod naponom. |
| **FAILSAFE** | Stranica drona, kontrolni panel | Kontroler leta je u failsafe-u | Poruke kontrolera leta, prikazane u iskačućem prozoru na mapi i u **Zapisi**. |
| **GCS failsafe** / **GCS failsafe nije uključen** | Stranica drona, kontrolni panel | Okidač failsafe-a zemaljske stanice, ili failsafe nije podešen | Podesite `FS_GCS_ENABLE` pre BVLOS letova. |
| **Potrebno ponovno uparivanje** | Flota, stranica drona | Dron koristi stari sertifikat za vezu | [Ponovo upariti dron](https://docs.uavmatrix.com/sr/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone). |
| **Signal** slab | Iskačući prozor na mapi | Vreme odziva do drona iznad 600 ms, ili tri propuštena ping-a | Pokrivenost mobilnom mrežom ili zagušena veza. |

Indikatori se osvežavaju uživo dok je stranica otvorena. Fleet Manager proverava da li su dronovi van mreže svakih 5 sekundi.

![Približan prikaz mape sa oznakama za VAN MREŽE, NEMA MAVLINK-A i slab GPS](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--indicators.webp)

*Približan prikaz četiri oznake: zdrav dron, jedan VAN MREŽE sa oznakom sata, jedan NEMA MAVLINK-A sa narandžastim prstenom i jedan SLAB GPS sa žutim isprekidanim prstenom.*

## Dnevnik aktivnosti

Promene koje tim pravi (uparivanje, uklanjanje dronova, dodele strimova, pozivnice, promene uloga i VPN) beleže se pod **Nedavne aktivnosti** na [kontrolnoj tabli](https://docs.uavmatrix.com/sr/fleet-manager/dashboard/), zajedno sa osobom koja ih je napravila.

## Sistemska obaveštenja

Kada UAVmatrix ima planirano održavanje ili incident, na vrhu svake stranice pojavljuje se traka: plava za informaciju, žuta za upozorenje, crvena za kritično. Kada je zatvorite, traka ostaje sakrivena dok ne otvorite Fleet Manager u novoj sesiji pregledača.

## Stranica statusa

**Sistem → Status** (stranica **Status sistema**) pokazuje da li Fleet Manager radi normalno: **Svi sistemi rade** ili **Imamo određene poteškoće** uz **Aktivni incidenti**. **Prethodni incidenti** navodi poslednje rešene, sa njihovom **Rezolucijom**. Proverite ovu stranicu prvo kada mnogo dronova odjednom pređe van mreže.

![Stranica Status sistema sa porukom Svi sistemi rade i listom prethodnih incidenata](https://docs.uavmatrix.com/img/screenshots/fleet-manager/status.webp)

*Status sistema sa porukom Svi sistemi rade i dva prethodna incidenta označena kao Rešeno.*

## Obaveštenja e-poštom i preko webhook-a

Fleet Manager još ne šalje e-poštu, SMS ili webhook upozorenja za događaje na dronovima (na primer za nisku bateriju ili kada dron pređe van mreže). Držite mapu ili listu flote otvorenu u kontrolnoj sobi i oslonite se na failsafe-ove samog kontrolera leta za bateriju i gubitak veze.

Source: https://docs.uavmatrix.com/sr/fleet-manager/alerts-and-status/
