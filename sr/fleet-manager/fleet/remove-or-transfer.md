# Ponovno uparivanje, uklanjanje ili prenos drona

> Ponovo upari dron kada to Fleet Manager zatraži, uklonite ga iz organizacije, prebacite u drugu organizaciju ili zamenite njegov prateći računar.

Dron pripada jednoj organizaciji u jednom trenutku. Ova stranica obuhvata tri radnje sa postojećim dronom: ponovo ga upariti, ukloniti ili prebaciti u drugu organizaciju.

## Ponovno uparivanje drona

Ponovno uparivanje obnavlja sertifikat veze drona. Dron u aplikaciji Fleet Manager zadržava svoj zapis: ime, istoriju telemetrije, sačuvane letove i dodele strimova ostaju kakvi su bili.

Potrebno vam je kada:

- Fleet Manager na dronu prikazuje **Potrebno ponovno uparivanje**, ili baner **Ovaj dron mora ponovo da se upari** na njegovoj stranici. Fleet Manager je prešao na noviji, strožiji sertifikat, a ovaj dron i dalje ima stari.
- Neko je u UAVcast-Pro izabrao **Prekini vezu sa flotom**.

![Stranica drona sa banerom Ovaj dron mora ponovo da se upari](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--repair-required.webp)

*Stranica drona sa banerom Ovaj dron mora ponovo da se upari, koji objašnjava korake Prekini vezu i Poveži se sa Fleet Manager-om.*

1. U interfejsu UAVcast-Pro na dronu otvorite **Upravljanje flotom** i izaberite **Prekini vezu sa flotom**. Potvrdite **Prekinuti vezu sa flotom?** Ako stranica već prikazuje **Poveži se sa Fleet Manager-om**, preskočite ovaj korak.
2. Izaberite **Poveži se sa Fleet Manager-om** da biste dobili novi osmocifreni kod.
3. U aplikaciji Fleet Manager idite na **Flota → Upari uređaj**, izaberite **istu organizaciju** i unesite kod. Pratite čarobnjak kao u [Dodavanje prvog drona](https://docs.uavmatrix.com/sr/fleet-manager/pair-uav/).

Nemojte prvo ukloniti dron u aplikaciji Fleet Manager. Uklanjanjem se briše njegova istorija, a ponovnim uparivanjem se ona zadržava.

## Uklanjanje drona

Koristite ovo kada je dron povučen iz upotrebe, prodat ili prelazi u drugu organizaciju. Samo vlasnici i administratori.

1. Otvorite [stranicu drona](https://docs.uavmatrix.com/sr/fleet-manager/fleet/uav-details/) i izaberite **Ukloni**.
2. Potvrdite **Izbriši dron**.

Ako je dron na mreži, Fleet Manager prvo traži od UAVcast-Pro da poništi uparivanje i čeka do 5 sekundi na odgovor. Zatim UAVcast-Pro ponovo prikazuje **Poveži se sa Fleet Manager-om** i napušta VPN organizacije.

Ako je dron van mreže ili ne odgovara, **UAVcast ne odgovara** pita da li želite da nastavite. **Ipak izbriši** uklanja dron samo iz aplikacije Fleet Manager. Zatim, sledeći put kada možete da dođete do drona, sami izaberite **Prekini vezu sa flotom** u UAVcast-Pro. Do tada dron i dalje misli da je uparen.

![Dijalog Izbriši dron sa upozorenjem da će telemetrija i istorija komandi biti uklonjene](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--delete.webp)

*Dijalog Izbriši dron za povučenu letelicu, sa upozorenjem da će svi podaci telemetrije i istorija komandi biti trajno uklonjeni.*

### Šta uklanjanje briše

| Obrisano | Zadržano |
| --- | --- |
| Zapis drona i njegovo ime | Stavke u **Nedavne aktivnosti** |
| Sva sačuvana telemetrija i istorija letova, uključujući sačuvane letove | Sačuvane misije (pripadaju organizaciji) |
| Istorija komandi i dodele strimova | Licenca UAVcast-Pro, koja ostaje aktivirana na dronu |
| VPN uređaj drona |  |

> **Ovo se ne može poništiti**
>
> Pre uklanjanja drona ne postoji izvoz istorije letova. Ako su vam podaci potrebni, prvo reprodukujte ili snimite ono što vam treba sa stranice [Istorija letova](https://docs.uavmatrix.com/sr/fleet-manager/map/flight-history/).

## Prebacivanje drona u drugu organizaciju

Fleet Manager nema dugme za prenos jednog drona, jer istorija ostaje kod organizacije koja ju je zabeležila. Da biste premestili dron:

1. U trenutnoj organizaciji [uklonite dron](https://docs.uavmatrix.com/sr/fleet-manager/fleet/remove-or-transfer/#remove-a-drone). Njegova istorija u njoj se briše.
2. Proverite da licencu UAVcast-Pro za dron poseduje član nove organizacije. Pogledajte [Licence](https://docs.uavmatrix.com/sr/fleet-manager/licenses/).
3. U novoj organizaciji [uparite dron](https://docs.uavmatrix.com/sr/fleet-manager/pair-uav/).

Ako pokušate da uparite dron koji još pripada drugoj organizaciji, Fleet Manager se zaustavlja uz poruku **Ovaj dron je već uparen sa nekom organizacijom**. Samo vlasnik ili administrator te organizacije može da ga oslobodi.

Ako treba da predate **celu flotu** sa istorijom (na primer kada se firma proda), umesto toga zadržite organizaciju i [prenesite vlasništvo](https://docs.uavmatrix.com/sr/fleet-manager/team/#transfer-ownership) novom vlasniku.

## Zamena pratećeg računara

Fleet Manager prepoznaje dron po ID-ju uređaja koji UAVcast-Pro računa iz serijskog broja CPU-a na pratećem računaru i njegovog diska za pokretanje (SD kartica ili SSD). Novi prateći računar, ili nova SD kartica ili SSD u istom računaru, pojavljuje se kao **nov** dron. Ponovna instalacija UAVcast-Pro na istoj ploči i istom disku zadržava isti ID uređaja.

1. Uklonite stari dron u aplikaciji Fleet Manager (ili ga zadržite dok vam ne bude potrebna njegova istorija).
2. Instalirajte UAVcast-Pro na novi računar i aktivirajte licencu. Pogledajte [Aktivacija licence](https://docs.uavmatrix.com/sr/get-started/license-activation/).
3. Uparite ga kao nov dron i ponovo napravite dodele strimova.

Source: https://docs.uavmatrix.com/sr/fleet-manager/fleet/remove-or-transfer/
