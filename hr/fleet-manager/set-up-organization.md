# Postavljanje organizacije

> Prijavite se u aplikaciju Fleet Manager svojim UAVmatrix računom, stvorite organizaciju kojoj pripadaju vaši dronovi i tim te je prebacite, preimenujte ili obrišite.

Sve u aplikaciji Fleet Manager pripada organizaciji: dronovi, misije, VPN mreža, dodjele streamova i članovi tima. Stvorite je prije uparivanja prvog drona.

## Prijava

Fleet Manager nema zasebnu lozinku. Prijavljuje vas preko vašeg UAVmatrix računa, istog onog koji koristite na [uavmatrix.com](https://uavmatrix.com/) za kupnju i upravljanje licencama za UAVcast-Pro.

1. Idite na [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) i odaberite **Prijava** (ili **Započnite**).
2. Prijavite se na UAVmatrix stranici na koju vas pošalje. Ako nemate račun, tamo ga stvorite.
3. Vraćate se na **Nadzornu ploču** aplikacije Fleet Manager.

> **Prijavite se e-poštom koja posjeduje vaše licence**
>
> Fleet Manager prihvaća dron samo ako njegovu licencu za UAVcast-Pro posjeduje član organizacije, što se provjerava po e-pošti. Ako se prijavite računom kojim ste kupili licence, kasnije ćete si uštedjeti zahtjev za podršku. Pogledajte [Licence i mjesta](https://docs.uavmatrix.com/hr/fleet-manager/licenses/).

Podatke profila (ime, e-pošta, lozinka) upravljate u svom UAVmatrix računu, a ne u aplikaciji Fleet Manager. **Postavke → Profil** vodi do tamo.

## Stvaranje organizacije

1. Otvorite izbornik organizacija na vrhu bočne trake i odaberite **Stvori organizaciju**. Ako još nemate organizaciju, stranice kao što su **Flota** i **Mreža** također prikazuju **Još nema organizacije** s gumbom **Stvori organizaciju**.
2. Upišite **Naziv organizacije** (2 do 50 znakova), na primjer naziv vaše tvrtke ili „Survey Operations North”. Ako želite, dodajte **Opis (neobavezno)**.
3. Odaberite **Stvori**.

![Dijalog Stvori organizaciju s poljima Naziv organizacije i Opis](https://docs.uavmatrix.com/img/screenshots/fleet-manager/onboarding--create-organization.webp)

*Dijalog Stvori organizaciju popunjen nazivom tvrtke, na primjer Nordic Aerial Survey AS.*

Postajete **Vlasnik** organizacije. Fleet Manager u pozadini stvara i privatnu VPN mrežu za organizaciju. Ona je isključena dok ne [uključite VPN](https://docs.uavmatrix.com/hr/fleet-manager/network/).

> **Jedna organizacija po vlasniku**
>
> Svaki korisnik može stvoriti (posjedovati) jednu organizaciju. Ako pokušate stvoriti drugu, Fleet Manager odgovara **Već posjedujete organizaciju**. I dalje možete biti administrator ili promatrač u bilo kojem broju drugih organizacija, na primjer kupčevoj ili partnerskoj.

## Prebacivanje između organizacija

Ako ste član više organizacija, izbornik na vrhu bočne trake navodi ih pod **Organizacije**. Organizacija koju odaberete određuje što prikazuju **Flota**, **Karta flote**, **Misije**, **Mreža** i nadzorna ploča. Fleet Manager pamti vaš izbor u ovom pregledniku.

![Otvoren izbornik organizacija u bočnoj traci s popisom dviju organizacija](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard--organization-switcher.webp)

*Otvoren izbornik organizacija s dvije organizacije: Nordwind Aerial Services i Nordwind R&D Sandbox.*

## Preimenovanje ili brisanje organizacije

Idite na **Postavke → Organizacije**. Kartica navodi organizacije u kojima ste vlasnik ili administrator.

- **Preimenovanje ili promjena opisa:** vlasnik ili administrator. Uredite **Naziv** ili **Opis** i odaberite **Spremi promjene**.
- **Brisanje:** samo vlasnik. Odaberite **Izbriši organizaciju** i potvrdite. Time se uklanjaju svi dronovi, njihova povijest telemetrije, misije, dodjele streamova i članstva u timu, a to se ne može poništiti.

![Kartica Organizacije u postavkama s poljima naziva i opisa te gumbom Izbriši organizaciju](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--organizations.webp)

*Postavke → Organizacije za vlasnika, s gumbima Spremi promjene i Izbriši organizaciju.*

> **Prije brisanja organizacije uklonite dronove**
>
> Brisanje organizacije ne javlja dronovima. Oni i dalje pokušavaju ponovno spajati dok na svakom ne odaberete **Prekini vezu s flotom** u UAVcast-Pro. Zato prvo uklonite dronove s njihove stranice drona (vidi [Uklanjanje ili prijenos drona](https://docs.uavmatrix.com/hr/fleet-manager/fleet/remove-or-transfer/)), da ih aplikacija Fleet Manager sama odvoji.

Da organizaciju predate nekome drugome, umjesto toga [prenesite vlasništvo](https://docs.uavmatrix.com/hr/fleet-manager/team/#transfer-ownership).

## Sljedeći koraci

- [Dodajte prvi dron](https://docs.uavmatrix.com/hr/fleet-manager/pair-uav/)
- [Pozovite tim](https://docs.uavmatrix.com/hr/fleet-manager/team/)

Source: https://docs.uavmatrix.com/hr/fleet-manager/set-up-organization/
