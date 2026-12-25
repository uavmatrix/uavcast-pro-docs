# Podrška i FleetBot

> Potražite pomoć u aplikaciji Fleet Manager: pitajte asistenta FleetBot, otvorite tiket za podršku sa snimkom ekrana, pratite njegov status i proverite status sistema.

Pomoć je na dohvat ruke na svakoj stranici aplikacije Fleet Manager: okruglo dugme za podršku u donjem desnom uglu otvara panel sa dve kartice, **FleetBot** i **Tiket**.

## Pitajte FleetBot

**FleetBot** je AI asistent koji poznaje stranice i funkcije aplikacije Fleet Manager. Pitajte ga nešto poput „Kako da povežem drugu zemaljsku stanicu?“ i dobićete odgovor sa vezama ka pravoj stranici.

![Panel podrške na kartici FleetBot sa pitanjem i odgovorom koji vodi na stranicu Mreža](https://docs.uavmatrix.com/img/screenshots/fleet-manager/support-bubble--fleetbot.webp)

*Panel podrške, kartica FleetBot, odgovor na pitanje kako dodati dodelu strima, sa vezom na Mreža → Dodele strimova.*

- Ukucajte pitanje u **Pitajte FleetBot...** i pošaljite ga.
- Jedan razgovor sadrži do 20 poruka, svaka do 2.000 znakova. Ako dođete do ograničenja, počnite novi razgovor.
- FleetBot može da pogreši, naročito u brojevima. Ako se razlikuje od ovih dokumenata, važe dokumenti.

> **Šta FleetBot vidi**
>
> FleetBot prima samo ono što ukucate u ćaskanju, a ne podatke vaših dronova. Poruke se šalju Anthropic-ovom modelu Claude da bi se generisao odgovor. Ne lepite ključeve za autentifikaciju, lozinke ni licencne ključeve.

## Otvorite tiket za podršku

1. Otvorite panel podrške i izaberite karticu **Tiket**.
2. Izaberite **Kategoriju**: **Prijava greške**, **Zahtev za funkciju**, **Opšti upit** ili **Pitanje**.
3. Unesite **Naslov** (od 5 do 200 znakova) i **Poruku** (od 20 do 5.000 znakova). Recite koji dron je u pitanju, šta ste uradili i šta ste očekivali.
4. Opciono: dodajte snimak ekrana. **Snimi** hvata ekran preko pregledača (vi birate prozor), a **Otpremi** dodaje sliku do 5 MB.
5. Izaberite **Pošalji tiket**.

![Panel podrške na kartici Tiket sa poljima za kategoriju, naslov, poruku i snimak ekrana](https://docs.uavmatrix.com/img/screenshots/fleet-manager/support-bubble--ticket.webp)

*Kartica Tiket popunjena kao prijava greške o dronu zaglavljenom na UPARIVANJU, sa dugmadima Snimi i Otpremi za opcioni snimak ekrana.*

Dobićete broj tiketa, na primer `SUP-7KQ2XA`. Fleet Manager beleži i stranicu na kojoj ste bili i vaš pregledač, da bi podrška mogla da ponovi problem.

> **Priložite zapise uz probleme sa dronom**
>
> Za probleme na strani drona najviše pomažu zapisi. Tiket prihvata samo sliku, pa pošaljite arhivu zapisa programa UAVcast-Pro (ZIP fajl, pogledajte [Prikupljanje zapisa](https://docs.uavmatrix.com/sr/troubleshooting/collect-logs/)) ili fajl **Preuzmi zapise** sa kartice **Zapisi** drona na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, sa brojem tiketa (na primer `SUP-7KQ2XA`) u naslovu poruke.

## Pratite tikete

**Podešavanja → Podrška** navodi vaše tikete sa statusom: **Otvoren**, **U obradi**, **Rešeno** ili **Zatvoren**. Otvorite jedan da vidite detalje i priloženi snimak ekrana. Izaberite **Zatvori tiket** kada se vaš problem reši. Tiket možete napraviti i tamo, sa **Napravi tiket za podršku**.

## Sakrijte dugme za podršku

Izaberite ikonu za skrivanje (**Sakrij balončić podrške**) u zaglavlju panela ili isključite **Balončić za ćaskanje sa podrškom** u **Podešavanja → Podrška**. Uključite ga nazad na istom mestu. Tikete uvek možete otvoriti iz **Podešavanja → Podrška**.

## Drugi načini da dobijete pomoć

- **Status sistema:** **Sistem → Status** prikazuje aktivne i prethodne incidente. Ako mnogo dronova odjednom pređe van mreže, prvo ga proverite. Pogledajte [Indikatori statusa i obaveštenja](https://docs.uavmatrix.com/sr/fleet-manager/alerts-and-status/#status-page).
- **E-pošta:** [support@uavmatrix.com](mailto:support@uavmatrix.com).
- **Zajednica:** [UAVmatrix Discord](https://discord.gg/xwqMTXh).

Source: https://docs.uavmatrix.com/sr/fleet-manager/support/
