# Poruke i upozorenja

> Izaberite koje se poruke iskaču u MavCraft GCS-u, koliko dugo ostaju i šta se izgovara. Podesite nivoe upozorenja za bateriju i vezu i napravite sopstvena pravila upozorenja.

Kartica **Poruke i upozorenja** na desnoj ivici određuje kako saznajete za probleme. Ova podešavanja važe za ovaj računar. Ne menjaju šta vozilo radi. Za to pogledajte [Bezbednost](https://docs.uavmatrix.com/sr/mavcraft/settings/safety/).

## Iskačuće poruke

![Odeljak Iskačuće poruke: birač položaja, veličina teksta, najniži nivo koji iskače za poruke aplikacije i za tekstove autopilota, koliko dugo svaki nivo ostaje, i dugme Prikaži probnu poruku](https://docs.uavmatrix.com/sr/img/mavcraft/settings/alerts-popups.webp)

- **Položaj** i **Veličina teksta:** gde se iskačuće poruke pojavljuju i koliko su velike.
- **Poruke aplikacije iskaču iz:** najniži nivo koji iskače za MavCraft-ove sopstvene poruke.
- **Tekst autopilota iskače iz:** isto, za tekstove koje šalje vozilo.
- **Ostaje:** koliko dugo svaki nivo ostaje na ekranu. **Dok se ne zatvore** ga zadržava.
- **Prikaži probnu poruku** pokazuje rezultat.

Sve je uvek navedeno na panelu Poruke, i kad ne iskače. Bezbednosni alarmi sa armovanog vozila uvek iskaču.

## Panel poruka

![Odeljak Panel poruka: Grupiši ponavljanja uključeno, pridruži ponavljanje koje dođe unutar 2 minuta, i kolona Aktivno sada uključena](https://docs.uavmatrix.com/sr/img/mavcraft/settings/alerts-panel.webp)

- **Grupiši ponavljanja:** isti tekst ponovo dodaje brojač umesto novog reda.
- **Pridruži ponavljanje koje dođe unutar:** koliko treba čekati pre nego što ponavljanje dobije novi red.
- **Kolona Aktivno sada:** prikazuje upozorenja i greške koji su još aktivni.

## Privremeno utišano

![Odeljak Privremeno utišano sa jednom porukom, GPS 1: jamming detected, još 15 minuta, i dugmetom Ukloni utišavanje](https://docs.uavmatrix.com/sr/img/mavcraft/settings/alerts-silenced.webp)

Desnim klikom na iskačuću poruku ili red u Porukama utišajte je na 1 minut do 1 sat, ili za **ovaj let**. I dalje je navedena u Porukama, ali ne iskače niti se izgovara. Utišane poruke su ovde navedene, sa dugmetom da ih vratite.

Dok je vozilo armovano, bezbednosni alarm može da se utiša najviše 5 minuta.

## Utišani tekstovi

![Odeljak Utišani tekstovi sa jednim tekstom, EKF3 IMU0 is using GPS, dugmetom Uključi zvuk i dugmetom Vrati podešavanja poruka](https://docs.uavmatrix.com/sr/img/mavcraft/settings/alerts-muted.webp)

Utišani tekst ostaje tih dok ga ne uključite. Utišajte tekst iz njegovog reda u panelu Poruke. **Vrati podešavanja poruka** vraća podrazumevana.

## Glas

![Odeljak Glas: Izgovaraj upozorenja uključeno, Glas Ava (engleski), jačina, brzina govora, tonovi upozorenja i dugme Test](https://docs.uavmatrix.com/sr/img/mavcraft/settings/alerts-voice.webp)

- **Izgovaraj upozorenja:** uključuje ili isključuje glas.
- **Glas:** **Ava** je snimljen engleski glas. Dolazi kao besplatan dodatak. **Sistemski podrazumevani** koristi glas vašeg računara.
- **Snimi nova imena i tekstove:** prvi put kad Ava treba novo ime ili tekst, te reči se jednom šalju UAVmatrix-u da se snime, a snimak se čuva na ovom računaru. Tekst se ne čuva. Isključite ovo da se ništa ne šalje.
- **Tonovi upozorenja:** jedan ton za upozorenje, dva za kritično.
- **Test** pušta primer.

## Najava

![Odeljak Najava: prekidači, uključeno ili isključeno, za promene režima, armovanje, putne tačke, bateriju, vezu, GPS, poruke autopilota i saobraćaj, i najave visine](https://docs.uavmatrix.com/sr/img/mavcraft/settings/alerts-announce.webp)

Izaberite šta se izgovara.

- **Izgovaraj poruke nivoa:** koliko ozbiljna poruka autopilota mora da bude da bi se pročitala naglas.
- **Najave visine:** kaže visinu na svakih toliko metara. 0 je isključuje.
- **Očitavanje stanja:** kaže visinu, brzinu i bateriju na svakih toliko sekundi. 0 ga isključuje.

Kritični nivo baterije se uvek najavljuje.

## Pragovi upozorenja

![Odeljak Pragovi upozorenja: baterija nisko 30 %, baterija kritično 15 %, naponi, razlika između ćelija, signal radija, gubitak paketa, visina i rastojanje od početnog položaja](https://docs.uavmatrix.com/sr/img/mavcraft/settings/alerts-thresholds.webp)

Nivoi na kojima MavCraft upozorava na HUD-u, u gornjoj traci i glasom. 0 isključuje proveru.

- Koristite dva nivoa **napona** kad procenat baterije nije kalibrisan. Važe za ceo paket.
- **Upozorenje o razlici ćelija** zahteva bateriju koja javlja podatke za svaku ćeliju.
- **Visina iznad početnog položaja** i **Rastojanje od početnog položaja** samo upozoravaju. Ne zaustavljaju vozilo. Za to koristite [geoogradu](https://docs.uavmatrix.com/sr/mavcraft/settings/safety/#geofence).

## Pravila upozorenja

Napravite sopstvena upozorenja za bilo koju vrednost koju vozilo šalje.

![Otvoreno pravilo upozorenja: vrednost Struja, kada je iznad 45 A, najmanje 3 s, izgovori Visoka struja, ozbiljnost Warning, zatim izgovaranje, ton i poruka, za aktivno vozilo, ponavljanje na svakih 30 s](https://docs.uavmatrix.com/sr/img/mavcraft/settings/alerts-rule-open.webp)

1. Kliknite **Dodaj pravilo**.
2. Izaberite **Vrednost**, na primer **Struja**.
3. U **Kada** izaberite iznad ili ispod i upišite granicu. **Sada** prikazuje vrednost u ovom trenutku.
4. **Najmanje** je koliko mora da traje. Nekoliko sekundi sprečava lažne uzbune.
5. U **Izgovori** upišite šta želite da čujete i vidite.
6. Izaberite **Ozbiljnost** i šta treba da se desi: **Izgovori**, **Ton** ili **Poruka**.
7. Kliknite **Test** da ga isprobate.

Neka korisna pravila:

| Pravilo | Vrednost | Kada | Najmanje |
| --- | --- | --- | --- |
| Visoka struja | Struja | iznad 45 A | 3 s |
| Blizu granice visine | Visina | iznad 110 m | 1 s |
| Malo satelita | Sateliti | ispod 8 | 5 s |

Source: https://docs.uavmatrix.com/sr/mavcraft/settings/messages-and-alerts/
