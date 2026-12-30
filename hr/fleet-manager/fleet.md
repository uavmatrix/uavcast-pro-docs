# Flota

> Stranica Flota prikazuje svaki dron u vašoj organizaciji s trenutnim statusom, baterijom i zadnjom prijavom. Tu uparujete dronove i otvarate upravljanje.

**Flota** (bočna traka **Upravljanje flotom → Flota**) prikazuje sve dronove u odabranoj organizaciji. Osvježava se uživo pa je možete ostaviti otvorenu na zidnom zaslonu uz [kartu](https://docs.uavmatrix.com/hr/fleet-manager/map/).

![Stranica Flota s mrežom kartica dronova koje prikazuju status na mreži i izvan mreže, bateriju i zadnji put viđen](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet.webp)

*Stranica Flota s dronovima (46): kartice NA MREŽI s razinama baterije i zatamnjene kartice IZVAN MREŽE s vremenom Zadnji put viđen.*

## Kartice dronova

Zaglavlje prikazuje **Dronovi (n)**. Svaka kartica prikazuje:

- **Naziv** i oznaku statusa: **NA MREŽI**, **IZVAN MREŽE** ili **UPARIVANJE**.
- **Baterija** u postotcima. Postaje žuta ispod 50 %, a crvena ispod 20 %.
- **Zadnji put viđen**, kao relativno vrijeme. Kartice izvan mreže su zatamnjene.
- **Potrebno ponovno uparivanje** kad dron treba ponovno upariti (vidi [Ponovno uparivanje drona](https://docs.uavmatrix.com/hr/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone)).

Dron se smatra izvan mreže nakon **20 sekundi** bez poruke iz aplikacije UAVcast-Pro, a ona šalje heartbeat svakih 5 sekundi.

Na svakoj kartici su dva gumba:

- **Operacije** otvara [upravljačku ploču drona](https://docs.uavmatrix.com/hr/fleet-manager/fleet/remote-control/): načine leta, armiranje i disarmiranje te misije.
- **Pojedinosti** otvara [stranicu drona](https://docs.uavmatrix.com/hr/fleet-manager/fleet/uav-details/): telemetriju uživo, terminal, zapise, radnje sustava, preimenovanje i uklanjanje.

## Gumbi na stranici

- **Upari uređaj** pokreće [čarobnjaka za uparivanje](https://docs.uavmatrix.com/hr/fleet-manager/pair-uav/). Samo vlasnici i administratori.
- **Osvježi** ponovno učitava popis.
- **Trebate više uređaja?** → **Prikaži pakete** otvara trgovinu UAVmatrix, u kojoj kupujete dodatne licence za UAVcast-Pro. Vidi [Licence](https://docs.uavmatrix.com/hr/fleet-manager/licenses/).

## Traka za ponovno uparivanje

Ako jedan ili više dronova koristi stariji certifikat veze, na vrhu se pojavljuje traka s porukom **n dron(ova) mora se ponovno upariti**. Ponovno uparite svaki dron s popisa jednom. Zadržat će naziv i povijest. Vidi [Ponovno uparivanje drona](https://docs.uavmatrix.com/hr/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

![Stranica Flota s trakom za ponovno uparivanje i oznakama Potrebno ponovno uparivanje na dvije kartice](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet--repair-required.webp)

*Stranica Flota s trakom 2 dronova mora se ponovno upariti i oznakom Potrebno ponovno uparivanje na dvije pogođene kartice.*

## Savjeti za velike flote

- **Dajte dronovima nazive za kartu.** Nazivi se pojavljuju na oznakama na karti i u popisima dodjela. Registracijska oznaka ili uloga („Inspekcija-07”) bolji je izbor od zadanog naziva hosta. Preimenujete ih na stranici drona.
- **Dajte svakom dronu vlastitu boju.** Fleet Manager automatski dodjeljuje boje iz palete od 24 boje. Za dronove koje tim mora prepoznati na prvi pogled postavite fiksnu boju na upravljačkoj ploči (**Promijeni boju na karti**).
- **Koristite organizacije za odvajanje kupaca.** Dron pripada točno jednoj organizaciji. Ako radite za više kupaca koji smiju vidjeti samo svoje dronove, svakom dodijelite vlastitu organizaciju.

Source: https://docs.uavmatrix.com/hr/fleet-manager/fleet/
