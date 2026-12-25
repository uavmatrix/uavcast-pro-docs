# Kod za uparivanje nije ispravan ili je istekao

> Rešite Neispravan kod za uparivanje, Ovaj kod za uparivanje je istekao i Licenca ne pripada nijednom članu ove organizacije pri uparivanju drona u aplikaciji Fleet Manager.

Uneli ste kod iz programa UAVcast-Pro u čarobnjaku **Upari uređaj** u aplikaciji Fleet Manager, i kod je odbijen.

Uparivanje ide u ovom smeru: **UAVcast-Pro prikazuje kod, a vi ga unosite u aplikaciju Fleet Manager**. Kod ima 8 cifara i važi 5 minuta.

![Čarobnjak Upari UAV u aplikaciji Fleet Manager sa greškom Ovaj kod za uparivanje je istekao](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code-expired.webp)

*Aplikacija Fleet Manager odbija kod: greška se pojavljuje kao obaveštenje na koraku Kod za uparivanje, ovde Ovaj kod za uparivanje je istekao.*

| Greška u aplikaciji Fleet Manager | Uzrok | Šta uraditi |
| --- | --- | --- |
| **Kod za uparivanje mora imati 8 cifara** / **Unesite ispravan 8-cifreni kod** | Premalo cifara ili slova | [Provera 1](https://docs.uavmatrix.com/sr/troubleshooting/pairing-code-invalid/#check-1) |
| **Neispravan kod za uparivanje** | Greška u kucanju, ili kod koji nikad nije postojao | [Provera 1](https://docs.uavmatrix.com/sr/troubleshooting/pairing-code-invalid/#check-1) |
| **Ovaj kod za uparivanje je istekao** | Prošlo je više od 5 minuta | [Provera 2](https://docs.uavmatrix.com/sr/troubleshooting/pairing-code-invalid/#check-2) |
| **Ovaj kod za uparivanje je već iskorišćen** | Kod je već jednom iskorišćen | [Provera 2](https://docs.uavmatrix.com/sr/troubleshooting/pairing-code-invalid/#check-2) |
| **Licenca ne pripada nijednom članu ove organizacije** | Licenca drona pripada nalogu van organizacije | [Provera 3](https://docs.uavmatrix.com/sr/troubleshooting/pairing-code-invalid/#check-3) |
| **Licencni ključ nije ispravan** / **Licenca je istekla** / **Novac za licencu je vraćen** | Licenca drona nije važeća u prodavnici | [Provera 4](https://docs.uavmatrix.com/sr/troubleshooting/pairing-code-invalid/#check-4) |
| **Ovaj dron je već uparen sa nekom organizacijom** | Uparen je sa drugom organizacijom | [Provera 5](https://docs.uavmatrix.com/sr/troubleshooting/pairing-code-invalid/#check-5) |
| **Previše pokušaja. Sačekajte minut i pokušajte ponovo.** | Ograničenje zbog ponovljenih pokušaja | Sačekajte minut |

## Provera 1: Unesite trenutni kod

1. U programu UAVcast-Pro idite na **Upravljanje flotom** i pritisnite **Poveži se sa Fleet Manager-om**.
2. Prepišite 8 cifara prikazanih pod **Kod za uparivanje**.
3. U aplikaciji Fleet Manager idite na **Flota → Upari uređaj**, izaberite organizaciju i unesite kod pod **Unesite kod za uparivanje**.

## Provera 2: Uzmite novi kod

Kod važi 5 minuta i radi samo jednom. Kad **Ističe za** dođe do nule, ponovo pritisnite **Poveži se sa Fleet Manager-om** u UAVcast-Pro za novi kod. Ako UAVcast-Pro uopšte ne može da dobije kod, prikazuje poruku *Nije moguće povezivanje sa aplikacijom Fleet Manager. Proverite internet vezu.* Zato prvo popravite internet na dronu.

## Provera 3: Licenca je u vlasništvu nekoga van organizacije

Fleet Manager prihvata samo dron čiju je licencu programa UAVcast-Pro kupio član organizacije u koju uparujete. Poklapanje se radi na osnovu e-adrese naloga u prodavnici koji poseduje licencu.

Rešite to na jedan od ovih načina:

- Pozovite nalog koji je kupio licencu u organizaciju (**Tim**), pa ponovo uparite.
- Uparite u organizaciju u kojoj je vlasnik licence član.
- Ako je licenca kupljena sa nekom drugom e-adresom koja je vaša, zamolite **[support@uavmatrix.com](mailto:support@uavmatrix.com)** da tu adresu doda kao e-adresu za licencu vašem korisniku u aplikaciji Fleet Manager.

Pogledajte [Licence u aplikaciji Fleet Manager](https://docs.uavmatrix.com/sr/fleet-manager/licenses/).

## Provera 4: Licenca nije važeća

Na dronu otvorite **Aplikacija → Upravljanje licencama** i proverite **Status licence**. Istekla licenca ili licenca čiji je novac vraćen mora da se obnovi na [uavmatrix.com](https://uavmatrix.com/). Ako UAVcast-Pro sam nema aktivnu licencu, ne može da zatraži kod (*Nije pronađena važeća licenca. Prvo aktivirajte licencu.*). Pogledajte [Licenca se ne aktivira](https://docs.uavmatrix.com/sr/troubleshooting/license-activation-failed/).

## Provera 5: Već uparen drugde

Dron pripada jednoj organizaciji. Da ga premestite, prvo ga uklonite iz stare organizacije. Ponovno uparivanje u istu organizaciju je dozvoljeno i čuva istoriju drona. Pogledajte [Uklanjanje ili prenos drona](https://docs.uavmatrix.com/sr/fleet-manager/fleet/remove-or-transfer/).

## Još uvek odbijeno?

Pošaljite tačan tekst greške, ime hosta drona i naziv organizacije na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Srodno: [Uparivanje u programu UAVcast-Pro](https://docs.uavmatrix.com/sr/uavcast-pro/fleet-pairing/) · [Uparivanje prvog drona](https://docs.uavmatrix.com/sr/fleet-manager/pair-uav/)

Source: https://docs.uavmatrix.com/sr/troubleshooting/pairing-code-invalid/
