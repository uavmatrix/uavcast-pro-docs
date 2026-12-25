# Licenciranje i aktivacija

> Kako kupiti licencu za UAVcast-Pro, aktivirati je na dronu, proveriti mesta za uređaje, obnoviti je i premestiti na novi Raspberry Pi ili SD karticu poništavanjem registracije starog uređaja.

UAVcast-Pro na svakom dronu zahteva aktiviran licencni ključ. Licencu kupujete u prodavnici UAVmatrix, nalepite ključ u **Aplikacija → Upravljanje licencama** na dronu i izaberite **Potvrdi**. Svaka licenca ima određeni broj mesta za uređaje. Aktiviranje drona zauzima jedno mesto; poništavanje registracije oslobađa mesto za drugi dron.

> Za aktivaciju drona potrebna vam je licenca za UAVcast-Pro. Kupite je u UAVmatrix prodavnici.
>
> [Kupi UAVcast-Pro](https://uavmatrix.com/sr-Latn/checkout) · [Pogledajte pakete i cene](https://uavmatrix.com/sr-Latn/products)

## Kupovina licence

Licence se prodaju na [uavmatrix.com/products](https://uavmatrix.com/products/). Svaka licenca uključuje ažuriranja za ceo period važenja i [Fleet Manager](https://docs.uavmatrix.com/sr/fleet-manager/), uključujući njegov VPN za povezivanje sa dronom preko 4G-a.

| Paket | Mesta za uređaje | Važi |
| --- | --- | --- |
| Basic | 1 | 1 godinu |
| Silver | 2 | 1 godinu |
| Gold | 4 | 2 godine |

Stranica prodavnice uvek prikazuje aktuelne pakete i cene. Besplatne probne licence nema.

Posle plaćanja dobijate potvrdu porudžbine na e-pošti sa **licencnim ključem** od pet grupa po četiri znaka.

Ključ se nalazi i u vašem nalogu u prodavnici, pod **Licence**, zajedno sa mestima za uređaje i datumom isteka.

> **Period važenja počinje pri prvoj aktivaciji**
>
> Licenca kupljena danas i aktivirana sledećeg meseca ističe jedan period posle datuma aktivacije, a ne posle datuma kupovine.

## Aktivirajte licencu na dronu

Dron mora da ima pristup internetu dok ga aktivirate (Wi-Fi, Ethernet ili modem).

1. Otvorite veb-interfejs UAVcast-Pro. Uređaj bez licence uvek otvara **Aplikacija**.
2. Na stranici **Upravljanje licencama** nalepite ključ u polje **Unesite licencni ključ**.
3. Izaberite **Potvrdi**. Pojaviće se *Licenca je uspešno aktivirana*, a ostatak bočne trake se otključava.

![Upravljanje licencama u UAVcast-Pro sa aktivnom licencom, registrovanim imenom, dozvoljenim i preostalim uređajima, datumom isteka i tabelom aktiviranih uređaja](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Aplikacija → Upravljanje licencama posle aktivacije. Trenutni uređaj je označen kao Trenutni u tabeli Aktivirani uređaji.*

**Detalji licence** prikazuju:

| Polje | Značenje |
| --- | --- |
| **Registrovano ime** | Nalog u prodavnici kome licenca pripada. |
| **Status licence** | **Aktivan**, **Neaktivan** ili **Istekla**. |
| **Dozvoljeni uređaji** | Ukupan broj mesta za uređaje. |
| **Preostali uređaji** | Slobodna mesta. |
| **Datum aktivacije** / **Datum isteka** | Kada je period licence počeo i kada se završava. |

**Aktivirani uređaji** prikazuju svaki dron na ovoj licenci sa **Naziv uređaja**, **Ime hosta** i **Datum aktivacije**. Dron na kojem ste označen je kao **Trenutni**. Izaberite **Izmeni** da uređaju date naziv koji ćete lako prepoznati.

### Greške pri aktivaciji

| Poruka | Šta da radite |
| --- | --- |
| *Dostignut je maksimalni broj aktivacija. Prvo poništite registraciju drugog uređaja ili nadogradite licencu.* | Sva mesta su zauzeta. [Poništite registraciju uređaja](https://docs.uavmatrix.com/sr/get-started/license-activation/#unregister-a-device) ili dodajte mesta. |
| *Licencni ključ nije ispravan* | Proverite da nema grešaka u kucanju i višku razmaka. Kopirajte ključ iz naloga u prodavnici. |
| *Licenca je već aktivirana na ovom uređaju* | Ništa ne treba raditi. Ovaj uređaj već ima mesto (na primer posle ponovne instalacije na istoj SD kartici). |
| *Greška na mreži! Nije moguće preuzeti podatke o licenci…* | Uređaj nema pristup internetu. Proverite **Mreže** i pokušajte ponovo. |

## Kako se licenca proverava

- Dron proverava licencu na serveru za licence UAVmatrix svaka **4 sata**.
- Ako server nije dostupan, dron zadržava poslednje poznato stanje. Možete leteti i bez ikakve internet veze; ništa se ne zaključava dok ste van mreže.
- Uređaj se identifikuje po serijskom broju procesora i serijskom broju diska za pokretanje (SD kartica ili SSD). Ponovna instalacija na istom Pi-ju i istoj kartici zadržava isti identitet i isto mesto. Nova SD kartica ili SSD računa se kao **novi uređaj**.
- Podaci o licenci na dronu su šifrovani tim identitetom, pa [rezervna kopija baze](https://docs.uavmatrix.com/sr/uavcast-pro/application-settings/#database) vraćena na drugi hardver zahteva ponovnu aktivaciju licence.

## Poništite registraciju uređaja

Poništavanje registracije odmah oslobađa mesto. Možete poništiti registraciju **bilo kog** uređaja na licenci sa **bilo kog** drona na kojem je licenca aktivna, a ne samo drona na kojem se nalazite.

1. Idite na **Aplikacija → Upravljanje licencama → Aktivirani uređaji**.
2. Pronađite uređaj i izaberite **Poništi registraciju**. Pojaviće se *Registracija uređaja je uspešno poništena*.

Ako poništite registraciju drona na kojem radite, on postaje bez licence, a veb-interfejs se zaključava na stranici **Aplikacija** dok ponovo ne aktivirate ključ.

> **Registraciju ne možete poništiti iz prodavnice**
>
> Prodavnica prikazuje registrovane uređaje, ali ih ne može ukloniti. Poništite registraciju iz programa UAVcast-Pro na jednom od uređaja na licenci. Ako su svi uređaji na licenci izgubljeni ili obrisani, pošaljite licencni ključ na [support@uavmatrix.com](mailto:support@uavmatrix.com).

## Premeštanje na novi hardver

Koristite ovo kada zamenite Pi, promenite SD karticu ili prelazite sa probnog stola na letelicu.

1. Na **starom** uređaju idite na **Aplikacija → Upravljanje licencama** i izaberite **Poništi registraciju** pored njega. Uradite to pre nego što obrišete karticu.
2. Instalirajte UAVcast-Pro na novom hardveru. Pogledajte [Instalacija](https://docs.uavmatrix.com/sr/get-started/installation/).
3. Aktivirajte isti ključ na novom uređaju.

Ako je stari uređaj neispravan, poništite mu registraciju sa drugog drona na istoj licenci ili se obratite podršci.

## Obnova ili nadogradnja

U nalogu u prodavnici otvorite licencu i izaberite **Opcije nadogradnje**:

- **Produži pretplatu** dodaje još jedan period. Ako je licenca još važeća, novi period se dodaje na postojeći datum isteka; ako je istekla, počinje na datum obnove. Ključ ostaje isti.
- **Dodaj uređaje** dodaje mesta licenci. Istekla licenca mora prvo da se obnovi.
- **Nadogradi paket** prebacuje licencu na paket sa više mesta.

Dron će preuzeti novi datum isteka i mesta pri sledećoj proveri, u roku od 4 sata. Da biste ih odmah osvežili, na stranici **Upravljanje licencama** izaberite **Promeni**, unesite isti ključ i izaberite **Potvrdi**.

## Kada licenca istekne

> **Istekla licenca zaključava UAVcast-Pro**
>
> Kada licenca istekne, UAVcast-Pro više ne može da se koristi ni na jednom njenom dronu. Ne nastavlja da radi na već instaliranoj verziji.

Kada server licenci javi da je licenca istekla, dron sam sebe označava kao bez licence: veb-interfejs otvara samo **Aplikacija**, a telemetrija, video, NTRIP i dinamički DNS prestaju sa radom pri sledećem ponovnom pokretanju njihovih servisa. Obnovite licencu pre datuma isteka da biste izbegli prekid rada, pa ponovo potvrdite ključ na dronu (ili sačekajte sledeću proveru, u roku od 4 sata) da ga otključate.

## Licence i Fleet Manager

Fleet Manager je uključen u licencu za UAVcast-Pro i koristi istu licencu. Dron može da se upari sa organizacijom samo ako njegova licenca pripada članu te organizacije. Ako ste licencu kupili sa drugom e-adresom od one kojom se prijavljujete u aplikaciju Fleet Manager, dodajte tu e-adresu u aplikaciji Fleet Manager (pogledajte [Licence u aplikaciji Fleet Manager](https://docs.uavmatrix.com/sr/fleet-manager/licenses/)). Pogledajte [Uparivanje drona sa aplikacijom Fleet Manager](https://docs.uavmatrix.com/sr/uavcast-pro/fleet-pairing/).

Problemi sa aktivacijom: pogledajte [Aktivacija licence nije uspela](https://docs.uavmatrix.com/sr/troubleshooting/license-activation-failed/).

Source: https://docs.uavmatrix.com/sr/get-started/license-activation/
