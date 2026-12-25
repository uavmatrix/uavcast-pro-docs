# Uvođenje flote dronova u Fleet Manager

> Isplanirajte licence, pa imenujte, uparite i povežite 20+ dronova sa UAVcast-Pro u UAVmatrix Fleet Manager, uz uloge tima, VPN organizacije i dodele strimova.

Ovaj vodič prolazi kroz to kako odjednom dovesti flotu, recimo, 20 dronova u [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/sr/fleet-manager/): licence, imenovanje, uparivanje, VPN organizacije i povezivanje zemaljskih stanica sa dronovima. Pretpostavlja da svaki dron već radi sa UAVcast-Pro, da mu je kontroler leta povezan i da ima pristup internetu.

## 1. Isplanirajte licence

Dva pravila određuju da li dron može da se upari:

- **Svaki dron treba aktivnu licencu za UAVcast-Pro** na uređaju. Jedna licenca može da pokrije više dronova: broj **Dozvoljeni uređaji** je broj mesta. Za 20 dronova potrebno vam je ukupno 20 mesta, na jednoj ili više licenci.
- **Licenca mora da pripada članu organizacije** u koju uparujete. Fleet Manager upoređuje adresu e-pošte naloga iz prodavnice kojim je licenca kupljena sa adresama e-pošte članova. Ako je kupovina bila na drugom nalogu, pozovite taj nalog u organizaciju ili zamolite podršku da adresu za kupovinu doda vašem korisniku.

Proverite ovo pre dana uparivanja: dron čija licenca pripada nekom ko nije u organizaciji biće odbijen sa porukom **Licenca ne pripada nijednom članu ove organizacije**.

## 2. Podesite organizaciju i tim

1. Prijavite se na [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) sa svojim uavmatrix.com nalogom i napravite organizaciju. Pogledajte [Podesite organizaciju](https://docs.uavmatrix.com/sr/fleet-manager/set-up-organization/).
2. Pod **Tim** pozovite svoje ljude. Vlasnici i Administratori mogu da uparuju, upravljaju i uklanjaju dronove; Posmatrači samo gledaju. Pogledajte [Uloge i dozvole](https://docs.uavmatrix.com/sr/fleet-manager/team/roles-and-permissions/).
3. Ako imate mnogo dronova, podelite posao uparivanja između dva ili tri Administratora. Svaki korisnik može da uradi 5 uparivanja u minuti; to ograničenje sprečava pogađanje grubom silom, i usporava jednu osobu koja upari 20 dronova jedan za drugim.

## 3. Imenujte svaki dron pre uparivanja

Ime koje dron ima u UAVcast-Pro postaje mu ime u Fleet Manager-u. Dogovorite obrazac, na primer `SURVEY-01` … `SURVEY-20`, i označite letelice tako da se poklapaju.

Na svakom dronu otvorite UAVcast-Pro → **Upravljanje flotom** i popunite **Naziv uređaja**. Bez imena dron se pojavljuje sa svojim imenom hosta. Ime možete kasnije promeniti u Fleet Manager-u.

## 4. Uparite svaki dron

Ponovite za svaki dron. Sa dva prozora pregledača jedan pored drugog (UAVcast-Pro na dronu i Fleet Manager), svako uparivanje traje oko minut.

1. U UAVcast-Pro otvorite **Upravljanje flotom** i pritisnite **Poveži se sa Fleet Manager-om**. Pojavljuje se 8-cifreni **Kod za uparivanje**. Ističe posle 5 minuta.
2. U Fleet Manager-u idite na **Flota → Upari uređaj**.
3. **Izaberite organizaciju**, zatim **Unesite kod za uparivanje**.
4. **Potvrdite uređaj**: proverite ime, ime hosta, arhitekturu i verziju UAVcast-a, da biste uparili upravo onaj dron koji mislite.
5. **VPN veza**: štiklirajte **Uključi VPN za ovaj dron** ako zemaljske stanice treba da dođu do drona preko VPN-a organizacije. Ako dron već koristi Tailscale, opcija **Zameni postojeći VPN mrežom Fleet Manager-a** prebacuje ga na mrežu organizacije.
6. **Završite uparivanje**. U UAVcast-Pro **Veza sa flotom** prelazi na **Povezano**.

![Čarobnjak za uparivanje u Fleet Manager-u na koraku Potvrdite uređaj, sa imenom UAV-a, imenom hosta, arhitekturom i verzijom UAVcast-a](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

*Flota → Upari uređaj, korak Potvrdite uređaj.*

Greške i šta znače: [Kod za uparivanje nije važeći ili je istekao](https://docs.uavmatrix.com/sr/troubleshooting/pairing-code-invalid/). Ceo čarobnjak opisan je u [Uparite prvi UAV](https://docs.uavmatrix.com/sr/fleet-manager/pair-uav/).

## 5. Proverite flotu

Otvorite **Flota**. Svaki dron treba da bude na listi kao Na mreži. Na **Mapa flote** svaki dron se pojavljuje na svojoj GPS poziciji kad kontroler leta dobije fiks. Dron koji prikazuje **Van mreže** nije javio status 20 sekundi: pogledajte [Dron je Van mreže u Fleet Manager-u](https://docs.uavmatrix.com/sr/troubleshooting/drone-offline-fleet-manager/).

## 6. Povežite zemaljske stanice

1. Idite na **Mreža** i pritisnite **Uključi VPN mrežu** ako VPN organizacije još nije uključen.
2. Pritisnite **Poveži uređaj**, izaberite **Zemaljska kontrolna stanica (GCS)** i kopirajte **Komanda za povezivanje GCS-a**. Pokrenite je u terminalu **na laptopu zemaljske stanice**, sa instaliranim Tailscale-om. Nemojte je lepiti u UAVcast-Pro.
3. Laptop se pojavljuje pod **Zemaljske stanice** kad se poveže.
4. Pod **Dodele strimova** pritisnite **Dodaj dodelu strima** i povežite svaki dron sa zemaljskom stanicom koja treba da ga primi. Dron mora biti na mreži, jer Fleet Manager šalje odredište na njega.
5. Svaka dodela dobija sopstveni blok portova na toj zemaljskoj stanici: prvi dron koristi podrazumevane, 5600 (video) i 14550 (telemetrija), a svaki sledeći dobija sledeći slobodan blok. Podesite softver zemaljske stanice sa portovima prikazanim na svakoj dodeli.

![Stranica Mreža u Fleet Manager-u sa dodelama strimova koje povezuju više dronova sa jednom zemaljskom stanicom i portovima koje sistem sam dodeljuje](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Mreža → Dodele strimova: svaka dodela prikazuje zemaljsku stanicu i njene video i telemetrijske portove.*

Detalji: [Povežite zemaljsku stanicu](https://docs.uavmatrix.com/sr/fleet-manager/connect-gcs/) i [Dodele strimova](https://docs.uavmatrix.com/sr/fleet-manager/network/stream-bindings/).

> **Dvostruki prenos i zvuk**
>
> Svaka dodela dobija sopstveni blok portova na zemaljskoj stanici, sa prostorom za drugu kameru drona i zvuk posle njegovog video porta, tako da više dronova može da deli jednu zemaljsku stanicu.

## 7. Svakodnevni rad

- **Potrebno ponovno uparivanje**: kad Fleet Manager prikaže ovu oznaku, jednom ponovo uparite dron iz UAVcast-Pro. Zadržava ime i istoriju. Pogledajte [Uklonite ili prenesite UAV](https://docs.uavmatrix.com/sr/fleet-manager/fleet/remove-or-transfer/).
- **Zamena SD kartice ili ploče drona** sama po sebi ništa ne oslobađa: poništite registraciju starog uređaja pod **Aplikacija → Upravljanje licencama → Aktivirani uređaji** na bilo kom dronu koji koristi istu licencu, pa uparite novi.
- **Rad na dronu na daljinu**: stranica sa detaljima UAV-a u Fleet Manager-u ima terminal, zapise i radnje kao što je ponovno pokretanje. Pogledajte [Detalji o UAV-u](https://docs.uavmatrix.com/sr/fleet-manager/fleet/uav-details/).

Source: https://docs.uavmatrix.com/sr/guides/fleet-onboarding/
