# Licence i mesta

> Kako licence i mesta za uređaje u programu UAVcast-Pro određuju koje dronove možete da uparite u aplikaciji Fleet Manager i kako da koristite licence kupljene sa drugom e-adresom.

Fleet Manager je uključen u vašu licencu za UAVcast-Pro. Nema sopstvenu pretplatu, mesta ni planove. Šta možete da uparite određuju vaše licence za UAVcast-Pro iz [UAVmatrix prodavnice](https://uavmatrix.com/):

- **Dronovi:** svaki upareni dron koristi UAVcast-Pro sa aktiviranom licencom. Svaka aktivacija troši jedno od **mesta za uređaje** licence u prodavnici („2 od 5 mesta za uređaje je iskorišćeno“). Treba vam još dronova? Kupite više licenci ili mesta. **Flota → Treba vam više uređaja? → Prikaži planove** vodi vas u prodavnicu.
- **Članovi tima:** besplatni. Fleet Manager ne ograničava koliko ljudi pozivate, a članovi ne treba da imaju sopstvenu licencu.

> Fleet Manager je uključen u licencu za UAVcast-Pro. Svaki dron koji uparite zahteva svoju licencu.
>
> [Kupi UAVcast-Pro](https://uavmatrix.com/sr-Latn/checkout) · [Pogledajte pakete i cene](https://uavmatrix.com/sr-Latn/products)

## Šta Fleet Manager proverava pri uparivanju

Kada unesete kod za uparivanje, Fleet Manager traži licencu koja je aktivirana na tom dronu i proverava da:

1. licenca postoji i aktivna je, nije istekla i nije vraćena, i
2. njena **e-adresa vlasnika** (nalog u prodavnici koji ju je kupio) pripada **članu organizacije** u koju upari, u bilo kojoj ulozi.

Ako su oba uslova ispunjena, dron je upariren. Fleet Manager proverava ponovo kad god se dron ponovo upari.

| Poruka u čarobnjaku za uparivanje | Značenje |
| --- | --- |
| **Licenca ne pripada nijednom članu ove organizacije** | Licenca pripada nalogu u prodavnici čija e-adresa nije član ove organizacije. |
| **Licenca je istekla** | Istekao je datum isteka licence. |
| **Novac za licencu je vraćen** | Licenca je vraćena. |
| **Neispravan licencni ključ** | Prodavnica ne poznaje licencu na dronu. Proverite aktivaciju u programu UAVcast-Pro. |

Licenca se proverava i korak ranije, kada UAVcast-Pro traži kod za uparivanje. Ako UAVcast-Pro umesto koda prikaže **Nevažeća ili neaktivna licenca**, licenca je istekla, vraćena ili nije povezana sa nalogom u prodavnici.

Za probleme sa aktivacijom na samom dronu pogledajte [Aktivirajte licencu](https://docs.uavmatrix.com/sr/get-started/license-activation/) i [Licenca se ne aktivira](https://docs.uavmatrix.com/sr/troubleshooting/license-activation-failed/).

## Ko treba da poseduje licence

Fleet Manager upoređuje po e-adresi, pa unapred odredite ko kupuje:

- **Najjednostavnije:** vlasnik organizacije kupuje sve licence sa e-adresom kojom se prijavljuje u Fleet Manager.
- **Više kupaca:** licence bilo kog člana se računaju, uključujući posmatrače. Kolega koji kupuje može biti posmatrač.
- **Dronovi u vlasništvu kupca:** ako je kupac kupio licence, pozovite e-adresu kupca iz prodavnice u organizaciju (dovoljna je uloga posmatrača).

## Licence kupljene sa drugom e-adresom

Čest slučaj: licence su kupljene sa `purchasing@company.com`, ali pilot se prijavljuje u Fleet Manager kao `anna@company.com`. Uparivanje ne uspeva uz poruku **Licenca ne pripada nijednom članu ove organizacije**.

Postoje dva načina da to popravite:

1. **Pozovite e-adresu kupovine** u organizaciju. Taj nalog mora da se prijavi jednom da bi prihvatio poziv.
2. **Zamolite UAVmatrix podršku da doda e-adresu za licencu** na vaš nalog. Podrška može da doda jednu ili više dodatnih e-adresa jednom korisniku Fleet Managera. Licence u vlasništvu bilo koje od tih e-adresa se tada računaju kao licence tog korisnika pri uparivanju, u svakoj organizaciji čiji je član.

Da biste to zatražili, otvorite tiket iz balončića podrške (kategorija **Opšti upit**) ili pošaljite e-poruku na [support@uavmatrix.com](mailto:support@uavmatrix.com) sa adrese kojom se prijavljujete, i navedite drugu e-adresu (ili adrese) sa kojima su licence kupljene. Pogledajte [Podrška](https://docs.uavmatrix.com/sr/fleet-manager/support/).

Dobro je znati:

- E-adrese se upoređuju bez obzira na velika i mala slova.
- Svaka dodatna e-adresa može da pripada samo jednom korisniku aplikacije Fleet Manager.
- Samo podrška UAVmatrix-a može da dodaje ili uklanja ove e-adrese. Ne pojavljuju se u vašim podešavanjima.
- Licence ostaju na prvobitnom nalogu u prodavnici. Ovo menja samo to ko Fleet Manager računa kao vlasnika pri uparivanju.

## Premeštanje licenci između dronova

Licenca se aktivira po uređaju u programu UAVcast-Pro, ne u Fleet Manageru. Da je premestite, oslobodite mesto za uređaj u UAVcast-Pro ili u prodavnici, aktivirajte je na novom dronu, pa [upari novi dron](https://docs.uavmatrix.com/sr/fleet-manager/pair-uav/). Pogledajte [Zamena pratećeg računara](https://docs.uavmatrix.com/sr/fleet-manager/fleet/remove-or-transfer/#replace-the-companion-computer).

Source: https://docs.uavmatrix.com/sr/fleet-manager/licenses/
