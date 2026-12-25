# Ponovno uparivanje, uklanjanje i premještanje drona

> Ponovno uparite dron kad to Fleet Manager zatraži, uklonite ga iz organizacije, premjestite u drugu organizaciju ili zamijenite pomoćno računalo.

Dron pripada jednoj organizaciji u isto vrijeme. Ova stranica obrađuje tri radnje s postojećim dronom: ponovno uparivanje, uklanjanje i premještanje u drugu organizaciju.

## Ponovno uparivanje drona

Ponovno uparivanje obnavlja certifikat veze drona. Dron u aplikaciji Fleet Manager zadržava svoj zapis: naziv, povijest telemetrije, spremljene letove i dodjele streamova ostaju nepromijenjeni.

Treba vam kad:

- Fleet Manager na dronu prikazuje **Potrebno ponovno uparivanje**, ili na stranici drona traku **Ovaj dron treba ponovno upariti**. Fleet Manager je prešao na noviji, stroži certifikat, a ovaj dron još ima stari.
- netko je u aplikaciji UAVcast-Pro odabrao **Prekini vezu s flotom**.

![Stranica drona s trakom Ovaj dron treba ponovno upariti](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--repair-required.webp)

*Stranica drona s trakom Ovaj dron treba ponovno upariti, koja objašnjava korake Prekini vezu s flotom i Poveži s Fleet Managerom.*

1. U sučelju aplikacije UAVcast-Pro otvorite **Upravljanje flotom** i odaberite **Prekini vezu s flotom**. Potvrdite **Prekinuti vezu s flotom?** Ako stranica već prikazuje **Poveži s Fleet Managerom**, ovaj korak preskočite.
2. Odaberite **Poveži s Fleet Managerom** da dobijete novi 8-znamenkasti kod.
3. U aplikaciji Fleet Manager idite na **Flota → Upari uređaj**, odaberite **istu organizaciju** i unesite kod. Slijedite čarobnjaka kao u [Dodavanje prvog drona](https://docs.uavmatrix.com/hr/fleet-manager/pair-uav/).

Nemojte prvo ukloniti dron u aplikaciji Fleet Manager. Uklanjanje briše njegovu povijest, a ponovno uparivanje je čuva.

## Uklanjanje drona

Koristite kad se dron povlači iz uporabe, prodaje ili prelazi u drugu organizaciju. Samo vlasnici i administratori.

1. Otvorite [stranicu drona](https://docs.uavmatrix.com/hr/fleet-manager/fleet/uav-details/) i odaberite **Ukloni**.
2. Potvrdite **Izbriši dron**.

Ako je dron na mreži, Fleet Manager najprije traži od aplikacije UAVcast-Pro da prekine uparivanje i čeka odgovor do 5 sekundi. UAVcast-Pro zatim ponovno prikazuje **Poveži s Fleet Managerom** i napušta VPN organizacije.

Ako je dron izvan mreže ili ne odgovara, dijalog **UAVcast ne odgovara** pita želite li nastaviti. **Ipak izbriši** uklanja dron samo iz aplikacije Fleet Manager. Zatim, kad sljedeći put dođete do drona, u aplikaciji UAVcast-Pro sami odaberite **Prekini vezu s flotom**. Do tada dron i dalje misli da je uparen.

![Potvrda za brisanje drona s upozorenjem da će telemetrija i povijest naredbi biti uklonjeni](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--delete.webp)

*Dijalog Izbriši dron za povučenu letjelicu, s upozorenjem da će sva telemetrija i povijest naredbi biti trajno uklonjeni.*

### Što uklanjanje briše

| Briše se | Ostaje |
| --- | --- |
| Zapis o dronu i njegov naziv | Unosi u **Nedavne aktivnosti** |
| Sva spremljena telemetrija i povijest letova, uključujući spremljene letove | Spremljene misije (pripadaju organizaciji) |
| Povijest naredbi i dodjele streamova | Licenca UAVcast-Pro, koja na dronu ostaje aktivirana |
| VPN uređaj drona |  |

> **Ovo se ne može poništiti**
>
> Povijest letova prije uklanjanja drona nije moguće izvesti. Ako vam trebaju podaci, prvo ih reproducirajte ili zabilježite iz [Povijesti letova](https://docs.uavmatrix.com/hr/fleet-manager/map/flight-history/).

## Premještanje drona u drugu organizaciju

Fleet Manager nema gumb za prijenos pojedinog drona jer povijest ostaje s organizacijom koja ju je zabilježila. Za premještanje drona:

1. U trenutačnoj organizaciji [uklonite dron](https://docs.uavmatrix.com/hr/fleet-manager/fleet/remove-or-transfer/#remove-a-drone). Njegova povijest u njoj se briše.
2. Provjerite je li licenca UAVcast-Pro za dron u vlasništvu člana nove organizacije. Vidi [Licence](https://docs.uavmatrix.com/hr/fleet-manager/licenses/).
3. U novoj organizaciji [uparite dron](https://docs.uavmatrix.com/hr/fleet-manager/pair-uav/).

Ako pokušate upariti dron koji još pripada drugoj organizaciji, Fleet Manager se zaustavlja uz poruku **Ovaj je dron već uparen s organizacijom**. Dron može osloboditi samo vlasnik ili administrator te organizacije.

Ako želite predati **cijelu flotu** s poviješću (na primjer kad se tvrtka proda), zadržite organizaciju i umjesto toga [prenesite vlasništvo](https://docs.uavmatrix.com/hr/fleet-manager/team/#transfer-ownership) novom vlasniku.

## Zamjena pomoćnog računala

Fleet Manager prepoznaje dron po ID-u uređaja koji aplikacija UAVcast-Pro izračunava iz serijskog broja CPU-a pomoćnog računala i diska s kojeg se pokreće (SD kartica ili SSD). Novo pomoćno računalo ili nova SD kartica ili SSD u istom računalu pojavljuje se kao **novi** dron. Ponovna instalacija aplikacije UAVcast-Pro na istoj ploči i disku zadržava isti ID uređaja.

1. Uklonite stari dron u aplikaciji Fleet Manager (ili ga zadržite dok vam ne treba njegova povijest).
2. Instalirajte UAVcast-Pro na novo računalo i aktivirajte licencu. Vidi [Aktivacija licence](https://docs.uavmatrix.com/hr/get-started/license-activation/).
3. Uparite ga kao novi dron i ponovno stvorite njegove dodjele streamova.

Source: https://docs.uavmatrix.com/hr/fleet-manager/fleet/remove-or-transfer/
