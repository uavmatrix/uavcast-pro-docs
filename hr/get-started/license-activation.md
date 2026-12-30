# Licenciranje i aktivacija

> Kako kupiti licencu za UAVcast-Pro, aktivirati je na dronu, provjeriti mjesta za uređaje, obnoviti je i prenijeti na novi Raspberry Pi ili SD karticu odjavom starog uređaja.

UAVcast-Pro treba aktivirani ključ licence na svakom dronu. Licencu kupujete u UAVmatrix trgovini, ključ zalijepite u **Aplikacija → Upravljanje licencama** na dronu i odaberete **Provjeri**. Svaka licenca ima određeni broj mjesta za uređaje. Aktivacija jednog drona zauzima jedno mjesto; odjava registracije oslobađa mjesto za drugi dron.

> Za aktivaciju drona treba vam licenca UAVcast-Pro. Kupite je u trgovini UAVmatrix.
>
> [Kupi UAVcast-Pro](https://uavmatrix.com/hr/checkout) · [Pogledajte pakete i cijene](https://uavmatrix.com/hr/products)

## Kupnja licence

Licence se prodaju na [uavmatrix.com/products](https://uavmatrix.com/products/). Svaka licenca uključuje ažuriranja za cijelo razdoblje i [Fleet Manager](https://docs.uavmatrix.com/hr/fleet-manager/), uključujući njegov VPN za pristup dronu preko 4G-a.

| Paket | Mjesta za uređaje | Vrijedi |
| --- | --- | --- |
| Basic | 1 | 1 godinu |
| Silver | 2 | 1 godinu |
| Gold | 4 | 2 godine |

Stranica trgovine uvijek prikazuje aktualne pakete i cijene. Nema besplatne probne licence.

Nakon plaćanja dobit ćete e-poruku s potvrdom narudžbe i **ključem licence**, pet skupina od po četiri znaka.

Ključ je i u vašem računu u trgovini, pod **Licence**, zajedno s mjestima za uređaje i datumom isteka.

> **Razdoblje licence počinje pri prvoj aktivaciji**
>
> Licenca kupljena danas, a aktivirana idući mjesec, istječe jedno razdoblje nakon datuma aktivacije, a ne datuma kupnje.

## Aktivacija licence na dronu

Dron treba pristup internetu dok ga aktivirate (Wi-Fi, Ethernet ili modem).

1. Otvorite web sučelje UAVcast-Pro. Uređaj bez licence uvijek se otvara na **Aplikacija**.
2. U **Upravljanje licencama** zalijepite ključ u polje **Unesite licencni ključ**.
3. Odaberite **Provjeri**. Vidite poruku *Licenca je uspješno aktivirana*, a ostatak bočne trake se otključava.

![Upravljanje licencama u UAVcast-Pro s aktivnom licencom: registrirani naziv, dopušteni i preostali uređaji, datum isteka i tablica aktiviranih uređaja](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Aplikacija → Upravljanje licencama nakon aktivacije. Trenutni uređaj označen je oznakom Trenutni u Aktiviranim uređajima.*

**Detalji licence** prikazuju:

| Polje | Značenje |
| --- | --- |
| **Registrirani naziv** | Račun u trgovini kojem licenca pripada. |
| **Status licence** | **Aktivno**, **Neaktivno** ili **Istekla**. |
| **Dopušteni uređaji** | Ukupan broj mjesta za uređaje. |
| **Preostali uređaji** | Slobodna mjesta. |
| **Datum aktivacije** / **Datum isteka** | Kada je razdoblje licence počelo i kada završava. |

**Aktivirani uređaji** popisuje svaki dron s ovom licencom, s **Naziv uređaja**, **Naziv računala** i **Datum aktivacije**. Dron na kojem se nalazite označen je kao **Trenutni**. Odaberite **Uredi** i dajte mu naziv po kojem ćete ga lako prepoznati.

### Greške pri aktivaciji

| Poruka | Što učiniti |
| --- | --- |
| *Dosegnut je najveći broj aktivacija. Prvo odjavite drugi uređaj ili nadogradite licencu.* | Sva mjesta su zauzeta. [Odjavite registraciju uređaja](https://docs.uavmatrix.com/hr/get-started/license-activation/#unregister-a-device) ili dodajte mjesta. |
| *Neispravan ključ licence* | Provjerite tipfelere ili višak razmaka. Ključ kopirajte iz računa u trgovini. |
| *Licenca je već aktivirana na ovom uređaju* | Ništa ne trebate činiti. Ovaj uređaj već ima mjesto (na primjer nakon ponovne instalacije na istoj SD kartici). |
| *Greška mreže! Ne mogu dohvatiti podatke o licenci…* | Uređaj nema internet. Provjerite **Mreže** i pokušajte ponovno. |

## Kako se licenca provjerava

- Dron provjerava licencu na UAVmatrix poslužitelju licenci svaka **4 sata**.
- Ako poslužitelj nije dostupan, dron zadržava posljednji poznati status. Letite i bez ikakve internetske veze; ništa se ne zaključava dok ste izvan mreže.
- Uređaj se prepoznaje po serijskom broju procesora i serijskom broju diska s kojeg se pokreće (SD kartica ili SSD). Ponovna instalacija na istom Pi-ju i istoj kartici zadržava isti identitet i mjesto. Nova SD kartica ili SSD broji se kao **novi uređaj**.
- Podaci o licenci na dronu šifrirani su tim identitetom, pa sigurnosna kopija [baze podataka](https://docs.uavmatrix.com/hr/uavcast-pro/application-settings/#database) vraćena na drugi hardver traži ponovnu aktivaciju licence.

## Odjava uređaja

Odjava odmah oslobađa mjesto. Možete odjaviti **bilo koji** uređaj s licence s **bilo kojeg** drona na kojem je licenca aktivna, a ne samo s drona na kojem se nalazite.

1. Idite na **Aplikacija → Upravljanje licencama → Aktivirani uređaji**.
2. Pronađite uređaj i odaberite **Odjavi registraciju**. Vidite poruku *Uređaj je uspješno odjavljen*.

Ako odjavite dron na kojem radite, on postaje bez licence i web sučelje se zaključava na stranici **Aplikacija** dok ne aktivirate ključ.

> **Odjavu ne možete napraviti u trgovini**
>
> Trgovina prikazuje registrirane uređaje, ali ih ne može ukloniti. Odjavite ih iz UAVcast-Pro na jednom od uređaja s licence. Ako su svi uređaji s licence izgubljeni ili obrisani, pošaljite e-poruku na [support@uavmatrix.com](mailto:support@uavmatrix.com) s ključem licence.

## Prijenos na novi hardver

Koristite ovo kad zamijenite Pi, promijenite SD karticu ili prijeđete s ispitnog stola na letjelicu.

1. Na **starom** uređaju idite na **Aplikacija → Upravljanje licencama** i odaberite **Odjavi registraciju** pored njega. Učinite to prije brisanja kartice.
2. Instalirajte UAVcast-Pro na novom hardveru. Vidi [Instalacija](https://docs.uavmatrix.com/hr/get-started/installation/).
3. Aktivirajte isti ključ na novom uređaju.

Ako je stari uređaj neispravan, odjavite ga s drugog drona s iste licence ili se obratite podršci.

## Obnova ili nadogradnja

U računu u trgovini otvorite licencu i odaberite **Opcije nadogradnje**:

- **Produlji pretplatu** dodaje još jedno razdoblje. Ako je licenca još važeća, novo razdoblje dodaje se na trenutni datum isteka; ako je istekla, počinje na datum obnove. Ključ ostaje isti.
- **Dodaj uređaje** dodaje mjesta na licencu. Istekla licenca mora se prvo obnoviti.
- **Nadogradi paket** prebacuje licencu na paket s više mjesta.

Dron preuzima novi datum isteka i mjesta pri sljedećoj provjeri, unutar 4 sata. Za trenutno osvježavanje odaberite **Promijeni** u **Upravljanje licencama**, unesite isti ključ i odaberite **Provjeri**.

## Kad licenca istekne

> **Istekla licenca zaključava UAVcast-Pro**
>
> Kad licenca istekne, UAVcast-Pro se više ne može koristiti ni na jednom njezinom dronu. Ne nastavlja raditi na instaliranoj verziji.

Kad poslužitelj licenci javi da je licenca istekla, dron se označava kao bez licence: web sučelje otvara samo **Aplikacija**, a telemetrija, video, NTRIP i dinamički DNS prestaju pri sljedećem ponovnom pokretanju njihovih servisa. Obnovite licencu prije datuma isteka kako biste izbjegli prekid rada, a zatim ponovno provjerite ključ na dronu (ili pričekajte sljedeću provjeru, unutar 4 sata) da ga otključate.

## Licenca i Fleet Manager

Fleet Manager je uključen u vašu licencu za UAVcast-Pro i koristi istu licencu. Dron se može upariti s organizacijom samo ako njegova licenca pripada članu te organizacije. Ako ste licencu kupili s drugom e-adresom od one kojom se prijavljujete u Fleet Manager, dodajte tu e-adresu u Fleet Manageru (vidi [Licence u Fleet Manageru](https://docs.uavmatrix.com/hr/fleet-manager/licenses/)). Vidi [Uparivanje drona s Fleet Managerom](https://docs.uavmatrix.com/hr/uavcast-pro/fleet-pairing/).

Problemi s aktivacijom: vidi [Aktivacija licence nije uspjela](https://docs.uavmatrix.com/hr/troubleshooting/license-activation-failed/).

Source: https://docs.uavmatrix.com/hr/get-started/license-activation/
