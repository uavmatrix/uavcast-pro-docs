# Flota

> Stranica Flota prikazuje svaki dron u vašoj organizaciji sa statusom uživo, baterijom i poslednjim javljanjem. Na njoj uparujete dronove i otvarate njihove komande.

**Flota** (u bočnoj traci **Upravljanje flotom → Flota**) prikazuje svaki dron u izabranoj organizaciji. Ažurira se uživo, pa je možete ostaviti otvorenu na zidnom ekranu pored [mape](https://docs.uavmatrix.com/sr/fleet-manager/map/).

![Stranica Flota sa mrežom kartica dronova, statusom na mreži i van mreže, baterijom i poslednjim viđenjem](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet.webp)

*Stranica Flota sa dronovima (46): kartice NA MREŽI sa nivoom baterije i zatamnjene kartice VAN MREŽE sa vremenom Poslednji put viđen.*

## Kartice dronova

Zaglavlje prikazuje **Dronovi (n)**. Svaka kartica sadrži:

- **Ime** i oznaku statusa: **NA MREŽI**, **VAN MREŽE** ili **UPARIVANJE**.
- **Baterija** u procentima. Postaje žuta ispod 50 %, a crvena ispod 20 %.
- **Poslednji put viđen**, kao relativno vreme. Kartice dronova van mreže su zatamnjene.
- **Potrebno ponovno uparivanje**, kada dron mora još jednom da se upari (pogledajte [Ponovno uparivanje drona](https://docs.uavmatrix.com/sr/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone)).

Dron se smatra van mreže posle **20 sekundi** bez poruke od UAVcast-Pro, koji šalje heartbeat na svakih 5 sekundi.

Na svakoj kartici su dva dugmeta:

- **Operacije** otvara [kontrolni panel](https://docs.uavmatrix.com/sr/fleet-manager/fleet/remote-control/): režime leta, armovanje i disarmovanje, misije.
- **Detalji** otvara [stranicu drona](https://docs.uavmatrix.com/sr/fleet-manager/fleet/uav-details/): telemetriju uživo, terminal, zapise, sistemske radnje, preimenovanje i uklanjanje.

## Dugmad na stranici

- **Upari uređaj** pokreće [čarobnjak za uparivanje](https://docs.uavmatrix.com/sr/fleet-manager/pair-uav/). Samo vlasnici i administratori.
- **Osveži** ponovo učitava listu.
- **Treba vam više uređaja?** → **Prikaži planove** otvara prodavnicu UAVmatrix, u kojoj kupujete dodatne UAVcast-Pro licence. Pogledajte [Licence](https://docs.uavmatrix.com/sr/fleet-manager/licenses/).

## Baner za ponovno uparivanje

Kada jedan ili više dronova koristi stariji sertifikat za vezu, baner na vrhu piše **n dron(ova) mora ponovo da se upari**. Ponovo uparite svaki navedeni dron jednom; on zadržava ime i istoriju. Pogledajte [Ponovno uparivanje drona](https://docs.uavmatrix.com/sr/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

![Stranica Flota sa banerom za ponovno uparivanje i oznakama Potrebno ponovno uparivanje na dve kartice](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet--repair-required.webp)

*Stranica Flota sa banerom „2 drona mora ponovo da se upari“ i oznakom Potrebno ponovno uparivanje na dve pogođene kartice.*

## Saveti za velike flote

- **Dajte dronovima imena za mapu.** Imena se prikazuju na oznakama na mapi i u spiskovima dodela. Registarska oznaka ili uloga („Inspekcija-07“) bolji su od podrazumevanog imena hosta. Preimenujte ih sa stranice drona.
- **Dajte svakom dronu sopstvenu boju.** Fleet Manager sam dodeljuje boje iz palete od 24 boje. Za dronove koje tim treba da prepoznaje na prvi pogled, postavite fiksnu boju u kontrolnom panelu (**Promeni boju na mapi**).
- **Koristite organizacije da odvojite klijente.** Dron pripada tačno jednoj organizaciji. Ako letite za više klijenata, a svaki treba da vidi samo svoje dronove, dodelite svakom posebnu organizaciju.

Source: https://docs.uavmatrix.com/sr/fleet-manager/fleet/
