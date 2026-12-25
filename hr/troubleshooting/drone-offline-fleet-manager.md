# Dron je izvan mreže u Fleet Manageru

> Upareni UAV pokazuje Izvan mreže ili Potrebno ponovno uparivanje u Fleet Manageru? Provjerite internet drona, izlazni port 8883, Upravljanje flotom u UAVcast-Pro i licencu.

UAV je uparen, ali ga Fleet Manager prikazuje kao **Izvan mreže** (sivo na karti flote), njegova telemetrija je zamrznuta ili ima oznaku **Potrebno ponovno uparivanje**.

Fleet Manager označava UAV izvan mreže kad 20 sekundi ne čuje ništa od njega. Dron komunicira s Fleet Managerom preko šifrirane MQTT veze, na vlastitoj internetskoj vezi.

| Što vidite | Vjerojatni uzrok | Počnite kod |
| --- | --- | --- |
| Izvan mreže, a UAVcast-Pro u Upravljanju flotom javlja Odspojeno | Dron nema interneta ili je port 8883 blokiran | [Provjera 1](https://docs.uavmatrix.com/hr/troubleshooting/drone-offline-fleet-manager/#check-1) |
| Oznaka Potrebno ponovno uparivanje ili poruka da UAV treba ponovno upariti | Dron ima stari certifikat | [Provjera 2](https://docs.uavmatrix.com/hr/troubleshooting/drone-offline-fleet-manager/#check-2) |
| Izvan mreže odmah nakon ponovne instalacije ili resetiranja UAVcast-Pro | Uparivanje je uklonjeno na dronu | [Provjera 3](https://docs.uavmatrix.com/hr/troubleshooting/drone-offline-fleet-manager/#check-3) |
| Na mreži, ali nema položaja ni baterije | Kontroler leta nije spojen na UAVcast-Pro | [Provjera 4](https://docs.uavmatrix.com/hr/troubleshooting/drone-offline-fleet-manager/#check-4) |

## Provjera 1: Veza drona s Fleet Managerom

1. Otvorite UAVcast-Pro na dronu i idite na **Upravljanje flotom**. **Veza s flotom** pokazuje **Povezano** ili **Odspojeno**, te **Zadnje povezivanje**.
2. Ako je **Odspojeno**, provjerite ima li dron internet: redak **Mobilna mreža** na nadzornoj ploči ili `curl -I https://fleet-manager.uavmatrix.com` na uređaju. Prvo popravite vezu pomoću [Modem spojen, bez interneta](https://docs.uavmatrix.com/hr/troubleshooting/modem-no-internet/).
3. Dron mora moći otvoriti **izlaznu TCP vezu na portu 8883** (MQTT preko TLS-a). Neke tvrtkine mreže, javni Wi-Fi i neki IoT SIM paketi dopuštaju samo web portove. Probajte drugu mrežu ili zamolite operatera da otvori 8883.
4. Provjerite datum i vrijeme na uređaju naredbom `date`. Veza koristi certifikate, a oni ne uspijevaju na uređaju s pogrešnim satom.
5. Provjerite je li licenca na dronu još aktivna (**Aplikacija → Upravljanje licencama**).

## Provjera 2: Potrebno ponovno uparivanje

Fleet Manager je promijenio način na koji se dronovi povezuju, pa UAV-ovi upareni prije te promjene moraju se još jednom upariti. Ništa se ne gubi: UAV zadržava naziv i povijest, a u Fleet Manageru ga ne morate uklanjati.

1. U UAVcast-Pro na dronu otvorite **Upravljanje flotom** i pritisnite **Prekini vezu s flotom**, pa potvrdite.
2. Pritisnite **Povežite se s Fleet Managerom**. Pojavit će se 8-znamenkasti **Kod za uparivanje** s odbrojavanjem.
3. U Fleet Manageru idite na **Flota → Upari uređaj**, odaberite organizaciju i unesite kod.

## Provjera 3: Dron je izgubio uparivanje

Ponovna instalacija s resetiranjem baze podataka, **Resetiraj bazu podataka** ili **Prekini vezu s flotom** uklanja uparivanje na dronu, pa dron prestaje javljati podatke. Upari ga ponovno kao u provjeri 2. Uparivanje u istu organizaciju koristi postojeći unos UAV-a.

## Provjera 4: Na mreži, ali bez telemetrije

Položaj, baterija i način leta dolaze s kontrolera leta. Ako je UAV na mreži, ali su ta polja prazna, UAVcast-Pro ne čuje kontroler leta: pogledajte [Nema MAVLink heartbeata](https://docs.uavmatrix.com/hr/troubleshooting/no-mavlink-heartbeat/).

## Još uvijek izvan mreže?

[Preuzmite zapise](https://docs.uavmatrix.com/hr/troubleshooting/collect-logs/) s drona s odabranim **Svi zapisi** i pošaljite ih na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** s nazivom UAV-a i organizacijom. Više problema s Fleet Managerom obrađeno je u [Rješavanje problema u Fleet Manageru](https://docs.uavmatrix.com/hr/fleet-manager/troubleshooting/).

Povezano: [Uparivanje Fleet Managera u UAVcast-Pro](https://docs.uavmatrix.com/hr/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/hr/troubleshooting/drone-offline-fleet-manager/
