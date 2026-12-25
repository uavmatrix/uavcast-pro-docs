# Podrška i FleetBot

> Potražite pomoć u aplikaciji Fleet Manager: pitajte asistenta FleetBot, otvorite zahtjev za podršku sa snimkom zaslona, pratite njegov status i provjerite status sustava.

Pomoć je uvijek pri ruci na svakoj stranici aplikacije Fleet Manager: okrugli gumb podrške u donjem desnom kutu otvara panel s dvije kartice, **FleetBot** i **Zahtjev**.

## Pitajte FleetBot

**FleetBot** je AI asistent koji poznaje stranice i značajke aplikacije Fleet Manager. Pitajte ga nešto poput „Kako spojiti drugu zemaljsku stanicu?”, a on će odgovoriti poveznicama na pravu stranicu.

![Panel podrške na kartici FleetBot s pitanjem i odgovorom koji vodi na stranicu Mreža](https://docs.uavmatrix.com/img/screenshots/fleet-manager/support-bubble--fleetbot.webp)

*Panel podrške, kartica FleetBot, s odgovorom o dodavanju dodjele streama i poveznicom na Mreža → Dodjele streamova.*

- Upišite pitanje u **Pitajte FleetBot...** i pošaljite ga.
- Razgovor može imati do 20 poruka, svaka do 2 000 znakova. Dosegnete li granicu, započnite novi razgovor.
- FleetBot može pogriješiti, osobito u brojkama. Ako se ne slaže s ovim dokumentima, vrijede dokumenti.

> **Što FleetBot vidi**
>
> FleetBot prima samo ono što upišete u chatu, ne podatke vaših dronova. Poruke se šalju Anthropicovom Claude AI modelu da bi se generirao odgovor. Ne lijepite ključeve za autentikaciju, lozinke ni licencne ključeve.

## Otvaranje zahtjeva za podršku

1. Otvorite panel podrške i odaberite karticu **Zahtjev**.
2. Odaberite **Kategoriju**: **Prijava greške**, **Prijedlog značajke**, **Opći upit** ili **Pitanje**.
3. Upišite **Predmet** (5 do 200 znakova) i **Poruku** (20 do 5 000 znakova). Recite koji dron, što ste napravili i što ste očekivali.
4. Ako želite, dodajte snimku zaslona. **Snimi** hvata zaslon kroz preglednik (vi birate prozor), a **Pošalji** priloži sliku do 5 MB.
5. Odaberite **Pošalji zahtjev**.

![Panel podrške na kartici Zahtjev s poljima za kategoriju, predmet, poruku i snimku zaslona](https://docs.uavmatrix.com/img/screenshots/fleet-manager/support-bubble--ticket.webp)

*Kartica Zahtjev popunjena kao prijava greške o dronu zaglavljenom na UPARIVANJU, s gumbima Snimi i Pošalji za neobaveznu snimku zaslona.*

Dobit ćete broj zahtjeva, na primjer `SUP-7KQ2XA`. Aplikacija Fleet Manager također bilježi stranicu na kojoj ste bili i vaš preglednik, kako bi podrška mogla ponoviti problem.

> **Priložite zapise za probleme s dronom**
>
> Za probleme na strani drona najviše pomažu zapisi. Zahtjev prihvaća samo sliku, pa pošaljite paket zapisa UAVcast-Pro (ZIP datoteku, vidi [Prikupljanje zapisa](https://docs.uavmatrix.com/hr/troubleshooting/collect-logs/)) ili datoteku **Preuzmi zapise** s kartice **Zapisi** drona na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. U predmetu navedite broj zahtjeva (na primjer `SUP-7KQ2XA`).

## Praćenje zahtjeva

**Postavke → Podrška** navodi vaše zahtjeve sa statusom: **Otvoren**, **U obradi**, **Riješeno** ili **Zatvoren**. Otvorite jedan da vidite pojedinosti i priloženu snimku zaslona. Odaberite **Zatvori zahtjev** kad je problem riješen. Zahtjev možete stvoriti i tamo, pomoću **Stvori zahtjev za podršku**.

## Skrivanje gumba podrške

Odaberite ikonu skrivanja (**Sakrij oblačić podrške**) u zaglavlju panela ili isključite prekidač **Oblačić za chat s podrškom** u **Postavke → Podrška**. Vratite ga na istom mjestu. Zahtjeve uvijek možete otvoriti iz **Postavke → Podrška**.

## Ostali načini pomoći

- **Status sustava:** **Sustav → Status** prikazuje aktivne i prošle incidente. Kad mnogo dronova istovremeno izađe izvan mreže, prvo provjerite to. Pogledajte [Statusni pokazatelji i obavijesti](https://docs.uavmatrix.com/hr/fleet-manager/alerts-and-status/#status-page).
- **E-pošta:** [support@uavmatrix.com](mailto:support@uavmatrix.com).
- **Zajednica:** [UAVmatrix Discord](https://discord.gg/xwqMTXh).

Source: https://docs.uavmatrix.com/hr/fleet-manager/support/
