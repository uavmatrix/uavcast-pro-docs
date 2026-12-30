# Kod za uparivanje nije valjan ili je istekao

> Riješite Neispravan kod za uparivanje, Ovaj je kod za uparivanje istekao i Nijedan član ove organizacije nije vlasnik licence pri uparivanju UAV-a s Fleet Managerom.

Unijeli ste kod iz UAVcast-Pro u čarobnjak **Upari uređaj** u Fleet Manageru, i on je odbijen.

Uparivanje ide u ovom smjeru: **UAVcast-Pro prikazuje kod, a vi ga upisujete u Fleet Manager**. Kod ima 8 znamenki i vrijedi 5 minuta.

![Čarobnjak Connect a drone u Fleet Manageru s porukom o grešci This pairing code has expired](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code-expired.webp)

*Fleet Manager odbija kod: greška se prikazuje kao obavijest na koraku Kod za uparivanje, ovdje This pairing code has expired.*

| Greška u Fleet Manageru | Uzrok | Rješenje |
| --- | --- | --- |
| **Kod za uparivanje mora imati 8 znamenki** / **Unesite ispravan 8-znamenkasti kod** | Premalo znamenki ili slova | [Provjera 1](https://docs.uavmatrix.com/hr/troubleshooting/pairing-code-invalid/#check-1) |
| **Neispravan kod za uparivanje** | Tipkarska greška ili kod koji nikad nije postojao | [Provjera 1](https://docs.uavmatrix.com/hr/troubleshooting/pairing-code-invalid/#check-1) |
| **Ovaj je kod za uparivanje istekao** | Prošlo je više od 5 minuta | [Provjera 2](https://docs.uavmatrix.com/hr/troubleshooting/pairing-code-invalid/#check-2) |
| **Ovaj je kod za uparivanje već iskorišten** | Kod je iskorišten jednom | [Provjera 2](https://docs.uavmatrix.com/hr/troubleshooting/pairing-code-invalid/#check-2) |
| **Nijedan član ove organizacije nije vlasnik licence** | Licenca drona pripada računu izvan organizacije | [Provjera 3](https://docs.uavmatrix.com/hr/troubleshooting/pairing-code-invalid/#check-3) |
| **Neispravan ključ licence** / **Licenca je istekla** / **Za licencu je vraćen novac** | Licenca drona nije valjana u trgovini | [Provjera 4](https://docs.uavmatrix.com/hr/troubleshooting/pairing-code-invalid/#check-4) |
| **Ovaj je dron već uparen s organizacijom** | Uparen s drugom organizacijom | [Provjera 5](https://docs.uavmatrix.com/hr/troubleshooting/pairing-code-invalid/#check-5) |
| **Previše pokušaja. Pričekajte minutu i pokušajte ponovno.** | Ograničenje učestalosti nakon ponovljenih pokušaja | Pričekajte minutu |

## Provjera 1: Upišite trenutačni kod

1. U UAVcast-Pro idite na **Upravljanje flotom** i pritisnite gumb **Povežite se s Fleet Managerom**.
2. Prepišite 8 znamenki prikazanih pod **Kod za uparivanje**.
3. U Fleet Manageru idite na **Flota → Upari uređaj**, odaberite organizaciju i unesite kod pod **Unesite kod za uparivanje**.

## Provjera 2: Zatražite novi kod

Kod vrijedi 5 minuta i radi samo jednom. Kad **Istječe za** dođe do nule, u UAVcast-Pro ponovno pritisnite **Povežite se s Fleet Managerom** za novi kod. Ako UAVcast-Pro uopće ne može dobiti kod, prikazuje *Unable to connect to Fleet Manager. Please check your internet connection.*: prvo popravite internet drona.

## Provjera 3: Licencu posjeduje netko izvan organizacije

Fleet Manager prihvaća samo dron čiju je UAVcast-Pro licencu kupio član organizacije u koju uparujete. Podudaranje se radi prema e-mail adresi računa u trgovini koji posjeduje licencu.

Ispravite to na jedan od ovih načina:

- Pozovite račun koji je kupio licencu u organizaciju (**Tim**), pa ponovno uparite.
- Uparite u organizaciju u kojoj je vlasnik licence član.
- Ako je licenca kupljena drugom vašom e-mail adresom, zamolite **[support@uavmatrix.com](mailto:support@uavmatrix.com)** da tu adresu doda kao licencijsku e-mail adresu na vašem korisniku u Fleet Manageru.

Pogledajte [Licence u Fleet Manageru](https://docs.uavmatrix.com/hr/fleet-manager/licenses/).

## Provjera 4: Licenca nije valjana

Na dronu otvorite **Aplikacija → Upravljanje licencama** i provjerite **Status licence**. Istekla ili vraćena licenca mora se obnoviti na [uavmatrix.com](https://uavmatrix.com/). Ako UAVcast-Pro sam nema aktivnu licencu, ne može zatražiti kod (*No valid license found. Please activate your license first.*): pogledajte [Licenca se ne aktivira](https://docs.uavmatrix.com/hr/troubleshooting/license-activation-failed/).

## Provjera 5: Već uparen drugdje

UAV pripada jednoj organizaciji. Da ga premjestite, prvo ga uklonite iz stare organizacije. Ponovno uparivanje u istu organizaciju dopušteno je i zadržava povijest UAV-a. Pogledajte [Uklanjanje ili prijenos UAV-a](https://docs.uavmatrix.com/hr/fleet-manager/fleet/remove-or-transfer/).

## Još uvijek odbijeno?

Pošaljite točan tekst greške, naziv hosta UAV-a i naziv organizacije na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Povezano: [Uparivanje Fleet Managera u UAVcast-Pro](https://docs.uavmatrix.com/hr/uavcast-pro/fleet-pairing/) · [Upari prvi UAV](https://docs.uavmatrix.com/hr/fleet-manager/pair-uav/)

Source: https://docs.uavmatrix.com/hr/troubleshooting/pairing-code-invalid/
