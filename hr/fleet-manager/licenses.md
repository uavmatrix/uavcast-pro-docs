# Licence i mjesta

> Kako licence UAVcast-Pro i mjesta za uređaje određuju koje dronove možete upariti u aplikaciji Fleet Manager i kako koristiti licence kupljene s drugom e-poštom.

Fleet Manager je uključen u vašu licencu za UAVcast-Pro. Nema vlastitu pretplatu, mjesta ni pakete. Što možete upariti određuju vaše licence za UAVcast-Pro iz [UAVmatrix trgovine](https://uavmatrix.com/):

- **Dronovi:** svaki upareni dron koristi UAVcast-Pro s aktiviranom licencom. Svaka aktivacija troši jedno od **mjesta za uređaje** licence u trgovini („2 od 5 mjesta za uređaje iskorišteno”). Trebate još dronova? Kupite još licenci ili mjesta. **Flota → Trebate više uređaja? → Prikaži pakete** vodi vas u trgovinu.
- **Članovi tima:** besplatno. Fleet Manager ne ograničava koliko ljudi možete pozvati, a članovi ne trebaju vlastitu licencu.

> Fleet Manager je uključen uz licencu UAVcast-Pro. Svaki dron koji uparite treba jednu licencu.
>
> [Kupi UAVcast-Pro](https://uavmatrix.com/hr/checkout) · [Pogledajte pakete i cijene](https://uavmatrix.com/hr/products)

## Što Fleet Manager provjerava pri uparivanju

Kad unesete kod za uparivanje, Fleet Manager pronalazi licencu aktiviranu na tom dronu i provjerava:

1. licenca postoji i aktivna je, nije istekla i nije vraćena, i
2. njezina **e-pošta vlasnika** (račun u trgovini koji ju je kupio) pripada **članu organizacije** u koju uparujete, u bilo kojoj ulozi.

Ako su oba uvjeta ispunjena, dron je uparen. Fleet Manager provjerava ponovno pri svakom ponovnom uparivanju drona.

| Poruka u čarobnjaku za uparivanje | Značenje |
| --- | --- |
| **Nijedan član ove organizacije nije vlasnik licence** | Licenca pripada računu u trgovini čija e-pošta ovdje nije član. |
| **Licenca je istekla** | Istekao je datum isteka licence. |
| **Za licencu je vraćen novac** | Licenca je vraćena. |
| **Neispravan licencni ključ** | Trgovina ne poznaje licencu na dronu. Provjerite aktivaciju u UAVcast-Pro. |

Licencu se provjerava i korak ranije, kad UAVcast-Pro traži kod za uparivanje. Ako UAVcast-Pro umjesto koda prikaže **Nevažeća ili neaktivna licenca**, licenca je istekla, vraćena ili nije povezana s računom u trgovini.

Za probleme s aktivacijom na samom dronu pogledajte [Aktivirajte licencu](https://docs.uavmatrix.com/hr/get-started/license-activation/) i [Licenca se ne aktivira](https://docs.uavmatrix.com/hr/troubleshooting/license-activation-failed/).

## Tko bi trebao posjedovati licence

Fleet Manager uspoređuje po e-pošti, pa isplanirajte tko kupuje:

- **Najjednostavnije:** vlasnik organizacije kupi sve licence s e-poštom kojom se prijavljuje u Fleet Manager.
- **Više kupaca:** licence bilo kojeg člana se broje, uključujući promatrače. Kolega koji kupuje može biti promatrač.
- **Dronovi u vlasništvu kupca:** ako je kupac kupio licence, pozovite e-poštu kupca iz trgovine u organizaciju (dovoljna je uloga promatrača).

## Licence kupljene s drugom e-poštom

Čest slučaj: licence su kupljene s `purchasing@company.com`, ali pilot se u Fleet Manager prijavljuje kao `anna@company.com`. Uparivanje ne uspijeva s porukom **Nijedan član ove organizacije nije vlasnik licence**.

Postoje dva načina da to riješite:

1. **Pozovite e-poštu kupnje** u organizaciju. Taj račun se mora jednom prijaviti da prihvati pozivnicu.
2. **Zamolite podršku UAVmatrix da doda e-poštu za licencu** na vaš račun. Podrška može dodati jednu ili više dodatnih e-pošta korisniku aplikacije Fleet Manager. Licence u vlasništvu bilo koje od tih e-pošta tada se pri uparivanju računaju kao korisnikove, u svim organizacijama kojima korisnik pripada.

Dobro je znati:

- E-pošta se uspoređuje bez obzira na velika i mala slova.
- Svaka dodatna e-pošta može pripadati samo jednom korisniku aplikacije Fleet Manager.
- Te e-pošte mogu dodavati ili uklanjati samo podrška UAVmatrix. Ne pojavljuju se u vašim postavkama.
- Licence ostaju na izvornom računu u trgovini. Mijenja se samo to koga Fleet Manager računa kao vlasnika pri uparivanju.

Da biste to zatražili, otvorite zahtjev iz oblačića podrške (kategorija **Opći upit**) ili pošaljite e-poštu na [support@uavmatrix.com](mailto:support@uavmatrix.com) s adrese kojom se prijavljujete. U poruci navedite druge e-pošte na koje su licence kupljene. Pogledajte [Podrška](https://docs.uavmatrix.com/hr/fleet-manager/support/).

## Premještanje licenci između dronova

Licenca se aktivira po uređaju u UAVcast-Pro, a ne u aplikaciji Fleet Manager. Da biste je premjestili, oslobodite mjesto za uređaj u UAVcast-Pro ili u trgovini, aktivirajte je na novom dronu, zatim [upari novi dron](https://docs.uavmatrix.com/hr/fleet-manager/pair-uav/). Pogledajte [Zamjena pomoćnog računala](https://docs.uavmatrix.com/hr/fleet-manager/fleet/remove-or-transfer/#replace-the-companion-computer).

Source: https://docs.uavmatrix.com/hr/fleet-manager/licenses/
