# Poruke i upozorenja

> Odaberite koje se poruke pojavljuju u MavCraft GCS-u, koliko ostaju i što se izgovara. Postavite razine upozorenja za bateriju i vezu te napravite vlastita pravila upozorenja.

Kartica **Poruke i upozorenja** na desnom rubu određuje kako saznajete za probleme. Ove postavke vrijede za ovo računalo. Ne mijenjaju što vozilo radi. Za to vidi [Sigurnost](https://docs.uavmatrix.com/hr/mavcraft/settings/safety/).

## Iskakajuće poruke

![Odjeljak Iskakajuće poruke: birač položaja, veličina teksta, najniža razina koja iskače za poruke aplikacije i za tekstove autopilota, koliko koja razina ostaje i gumb Prikaži probnu poruku](https://docs.uavmatrix.com/hr/img/mavcraft/settings/alerts-popups.webp)

- **Položaj** i **Veličina teksta:** gdje se iskakajuće poruke pojavljuju i koliko su velike.
- **Poruke aplikacije iskaču od:** najniža razina koja iskače za MavCraftove vlastite poruke.
- **Tekstovi autopilota iskaču od:** isto za tekstove koje šalje vozilo.
- **Trajanje:** koliko svaka razina ostaje na zaslonu. **Dok se ne zatvori** ostavlja je tamo.
- **Prikaži probnu poruku** pokazuje vam rezultat.

Sve je uvijek navedeno u panelu Poruke, i kad ne iskače. Sigurnosni alarmi s armiranog vozila uvijek iskaču.

## Panel poruka

![Odjeljak Panel poruka: Grupiraj ponavljanja uključeno, pridruži ponavljanje koje dođe unutar 2 minute i stupac Aktivno sada uključen](https://docs.uavmatrix.com/hr/img/mavcraft/settings/alerts-panel.webp)

- **Grupiraj ponavljanja:** isti tekst ponovno dodaje brojač umjesto novog retka.
- **Pridruži ponavljanje koje dođe unutar:** koliko dugo čekati prije nego ponavljanje dobije novi redak.
- **Stupac Aktivno sada:** prikazuje upozorenja i greške koje su još aktivne.

## Privremeno utišano

![Odjeljak Privremeno utišano s jednom porukom, GPS 1: jamming detected, preostalo 15 minuta, i gumbom Ukloni utišavanje](https://docs.uavmatrix.com/hr/img/mavcraft/settings/alerts-silenced.webp)

Desnom tipkom miša kliknite iskakajuću poruku ili redak u Porukama da je utišate na od 1 minute do 1 sata, ili za **ovaj let**. I dalje je navedena u Porukama, ali ne iskače niti se izgovara. Utišane poruke navedene su ovdje, s gumbom za njihovo vraćanje.

Dok je vozilo armirano, sigurnosni alarm može se utišati najviše 5 minuta.

## Utišani tekstovi

![Odjeljak Utišani tekstovi s jednim tekstom, EKF3 IMU0 is using GPS, gumbom Uključi zvuk i gumbom Vrati postavke poruka](https://docs.uavmatrix.com/hr/img/mavcraft/settings/alerts-muted.webp)

Utišani tekst ostaje tih dok ga ne vratite. Utišajte tekst iz njegovog retka u panelu Poruke. **Vrati postavke poruka** vraća zadane vrijednosti.

## Glas

![Odjeljak Glas: Izgovaraj obavijesti uključeno, glas Ava, engleski, glasnoća, brzina govora, tonovi upozorenja i gumb Test](https://docs.uavmatrix.com/hr/img/mavcraft/settings/alerts-voice.webp)

- **Izgovaraj obavijesti:** uključuje ili isključuje glas.
- **Glas:** **Ava** je snimljeni engleski glas. Dolazi kao besplatan dodatak. **Zadani sustavni** koristi glas vašeg računala.
- **Snimi nova imena i tekstove:** prvi put kad Ava treba novo ime ili tekst, te se riječi jednom šalju UAVmatrixu na snimanje, a snimka se čuva na ovom računalu. Tekst se ne sprema. Isključite ovo da se ništa ne šalje.
- **Tonovi upozorenja:** jedan ton za upozorenje, dva za kritično.
- **Test** pušta primjer.

## Najava

![Odjeljak Najava: prekidači za promjene načina, armiranje, putne točke, bateriju, vezu, GPS, poruke autopilota i promet te najave visine](https://docs.uavmatrix.com/hr/img/mavcraft/settings/alerts-announce.webp)

Odaberite što se izgovara.

- **Izgovaraj poruke od:** koliko ozbiljna poruka autopilota mora biti da se pročita naglas.
- **Najave visine:** kaže visinu svakih toliko metara. 0 to isključuje.
- **Očitanje statusa:** kaže visinu, brzinu i bateriju svakih toliko sekundi. 0 to isključuje.

Kritična baterija uvijek se najavljuje.

## Pragovi upozorenja

![Odjeljak Pragovi upozorenja: baterija nisko 30 %, baterija kritično 15 %, naponi, razlika ćelija, signal radija, gubitak paketa, visina i udaljenost od početnog položaja](https://docs.uavmatrix.com/hr/img/mavcraft/settings/alerts-thresholds.webp)

Razine na kojima vas MavCraft upozorava na HUD-u, u gornjoj traci i glasom. 0 isključuje provjeru.

- Koristite dvije razine **napona** kad postotak baterije nije kalibriran. One vrijede za cijeli paket.
- **Upozorenje o razlici ćelija** treba bateriju koja javlja podatke za svaku ćeliju.
- **Visina iznad početnog položaja** i **Udaljenost od početnog položaja** samo vas upozoravaju. Ne zaustavljaju vozilo. Za to koristite [geoogradu](https://docs.uavmatrix.com/hr/mavcraft/settings/safety/#geofence).

## Pravila upozorenja

Napravite vlastita upozorenja za bilo koju vrijednost koju vozilo šalje.

![Otvoreno pravilo upozorenja: vrijednost Struja, kad iznad 45 A, najmanje 3 s, reci Visoka struja, ozbiljnost Upozorenje, zatim izgovori, ton i poruka, za aktivno vozilo, ponavlja svakih 30 s](https://docs.uavmatrix.com/hr/img/mavcraft/settings/alerts-rule-open.webp)

1. Kliknite **Dodaj pravilo**.
2. Odaberite **Vrijednost**, na primjer **Struja**.
3. U **Kada** odaberite iznad ili ispod i upišite granicu. **Sada** pokazuje vrijednost u ovom trenutku.
4. **Najmanje** je koliko dugo mora trajati. Nekoliko sekundi sprječava lažne alarme.
5. U **Reci** upišite što želite čuti i vidjeti.
6. Odaberite **Ozbiljnost** i što treba da se dogodi: **Izgovori**, **Ton** ili **Poruka**.
7. Kliknite **Test** da ga isprobate.

Neka korisna pravila:

| Pravilo | Vrijednost | Kada | Najmanje |
| --- | --- | --- | --- |
| Visoka struja | Struja | iznad 45 A | 3 s |
| Blizu granice visine | Visina | iznad 110 m | 1 s |
| Malo satelita | Sateliti | ispod 8 | 5 s |

Source: https://docs.uavmatrix.com/hr/mavcraft/settings/messages-and-alerts/
