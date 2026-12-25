# Ryšiai

> Prijunkite MavCraft GCS per USB, UDP arba TCP arba prie UAVcast drono per 4G ar 5G su jo Connect ID. Pridėkite aparatus, išsaugokite parkus ir išbandykite demonstraciją.

Atidarykite skydelį **Ryšiai** spustelėdami ryšio žymę viršutinėje juostoje. Jame matote, prie ko esate prisijungę, ir jame prisijungiate, pridedate aparatus bei išbandote demonstraciją.

![Ryšių skydelis, prijungtas prie UDP ryšio](https://docs.uavmatrix.com/lt/assets/images/drawer-link-01990e5146102dbd78e867cfed374fa8.webp)

## Du būdai prisijungti

Skiltyje **Prisijungti** yra du skirtukai:

- **Vietinis:** netoliese esantis aparatas per USB, telemetrijos radiją, Wi-Fi arba tinklo prievadą šiame kompiuteryje.
- **UAVcast 4G/5G:** dronas, kuriame veikia UAVcast-Pro, bet kur internete, per 4G arba 5G, be prievadų peradresavimo ir be VPN.

## Vietinio ryšio prijungimas

![Prisijungimo skydelis skirtuke Vietinis: mygtukas Rasti aparatą, žymimasis langelis Prisijungti paleidžiant ir rankinio prisijungimo pasirinkimai Nuoseklusis, UDP ir TCP su klausymo prievadu bei mygtuku Prisijungti](https://docs.uavmatrix.com/img/mavcraft/connections-local.webp)

1. Atidarykite **Ryšiai** ir pasilikite skirtuke **Vietinis**.

2. Spustelėkite **Rasti aparatą**. MavCraft ieško aparato UDP prievade 14550, TCP prievade 5760 ir USB autopilotuose arba telemetrijos radijuose. Įjunkite **Prisijungti paleidžiant**, jei norite, kad tai vyktų kiekvieną kartą atidarius programą.

3. Arba pasirinkite ryšį skiltyje **Paskutiniai**, arba atidarykite **Rankinis prisijungimas** ir pasirinkite tipą:

   - **Nuoseklusis:** pasirinkite prievadą ir baud spartą (nuo 9600 iki 921600).
   - **UDP:** klausymo prievadas (dažniausiai 14550).
   - **TCP:** serveris ir prievadas. Simuliatorius klauso TCP prievade 5760.

## Prisijungimas prie UAVcast drono (4G/5G)

Pirmiausia drone:

![UAVcast-Pro puslapis Antžeminės valdymo stotys: jungiklis Tiesioginis ryšys įjungtas, o lauke Connect ID yra mygtukas Kopijuoti](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-direct-link.webp)

1. UAVcast-Pro programoje atidarykite **Antžeminės stotys**.
2. Įjunkite **Tiesioginis ryšys** ir nukopijuokite drono **Connect ID**. Jį sudaro 64 simboliai, naudojant skaitmenis nuo 0 iki 9 ir raides nuo a iki f.

Tada MavCraft programoje:

![Ryšio pasirinkimo skydelis, pasirinktas skirtukas UAVcast 4G/5G: Connect ID laukas, Pavadinimo laukas, neaktyvus mygtukas Pridėti aparatą ir nuoroda Rodyti šio kompiuterio Connect ID](https://docs.uavmatrix.com/img/mavcraft/connections-uavcast.webp)

1. Atidarykite **Ryšiai** ir pasirinkite skirtuką **UAVcast 4G/5G**.
2. Įklijuokite Connect ID. Jei norite, suteikite dronui pavadinimą ir pasirinkite **Prisijungti**.
3. MavCraft parodo **Laukiama patvirtinimo** ir patvirtinimo kodą. UAVcast-Pro programoje, skiltyje **Antžeminės stotys › Tiesioginis ryšys**, įveskite šį kodą prašyme ir leiskite ryšį.

![UAVcast-Pro patvirtinimo langas: MavCraft prašo prisijungti, rodomi šeši kodo langeliai 6 skaitmenų kodui ir mygtukai Atmesti, Leisti tik peržiūrą ir Leisti](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-approve.webp)

Leidus ryšį, telemetrija ir vaizdas prasideda automatiškai. Žymėje matote, ar kelias yra **Tiesioginis**, ar **Relė**. Relė naudojama tik tada, kai tiesioginis kelias užblokuotas, ir ryšys abiem atvejais išlieka šifruotas.

Jei reikia kodo, galite taip pat nukopijuoti šio kompiuterio Connect ID su **Rodyti šio kompiuterio Connect ID**. Leiskite tik tokią užklausą, kurioje rodomas jums žinomas kodas, nes pavadinimus galima suklastoti.

> **pastaba**
>
> Kad drone įjungtumėte Tiesioginis ryšys, UAVcast-Pro programoje reikia administratoriaus paskyros. Be jos ryšys drone lieka išjungtas.

## Aparato pridėjimas

Spustelėkite **Pridėti aparatą**, kad skraidytumėte keliais aparatais vienu metu. Jau prijungti aparatai lieka prijungti. Naujas aparatas prisijungia prie parko pats, per savo ryšį: Connect ID skirtuke UAVcast arba UDP prievadą, TCP adresą ar USB prievadą skirtuke Vietinis.

Kiekvienas aparatas turi turėti savo ryšį. Jei du aparatai turi tą patį sistemos ID, MavCraft siūlo vienam iš jų suteikti naują ID, o tai perkrauna to drono autopilotą. Pirmiausia aparatas turi būti disarmuotas.

## Būsenos kortelė

![Būsenos kortelė prisijungus: žymė Prisijungta su mygtuku Atsijungti, išsaugojimo mygtukas ir Pridėti aparatą, bei viena UDP ryšio eilutė su jos meniu ⋯](https://docs.uavmatrix.com/img/mavcraft/connections-status.webp)

Viršuje esanti būsenos kortelė rodo, kiek ryšių atidaryta ir kiek aparatų yra OK, laukia ar prarasti. Kiekvienas ryšys yra viena eilutė:

- **Filtruoti aparatus** suranda aparatą pagal pavadinimą arba ryšį.
- Eilutės meniu **⋯** turi to ryšio veiksmus, pavyzdžiui, Connect ID kopijavimą arba ryšio uždarymą.
- **Dukart spustelėkite** pavadinimą, kad jį pervadintumėte.
- **Atjungti visus** uždaro visus ryšius.

## Išsaugoti parkai

![Skiltis Išsaugoti parkai su parku, pavadintu Tyrimo komanda, trimis ryšiais ir mygtukais išsaugoti į failą, ištrinti ir atidaryti, bei Atidaryti parko failą](https://docs.uavmatrix.com/lt/img/mavcraft/settings/link-fleets.webp)

**Išsaugoti parkai** laiko ryšių rinkinį vienu pavadinimu, todėl galite vienu metu atidaryti kelis aparatus. Prijunkite savo dronus, tada paspauskite išsaugojimo mygtuką šalia **Pridėti aparatą**. Spustelėkite **Atidaryti**, kad vėl prisijungtumėte prie visų, arba išsaugokite parką į failą ir atidarykite jį kitame kompiuteryje.

## Jūsų padėtis

![Skiltis Jūsų padėtis: šaltinis GPS per nuoseklųjį/USB, nuoseklusis prievadas, baud 9600, Padėties dar nėra, ir Padėtis prarasta po 3 sekundžių](https://docs.uavmatrix.com/lt/img/mavcraft/settings/link-position.webp)

Nurodo MavCraft, kur **jūs** esate. Sekimo režimui ir antenų sekliams to reikia. Pasirinkite **Šaltinis**:

- **GPS per nuoseklųjį/USB:** GPS imtuvas, prijungtas prie šio kompiuterio.
- **NMEA per TCP** arba **UDP:** telefono programa, kuri per Wi-Fi perduoda savo GPS.
- **Šio kompiuterio vieta:** paprasta, bet dažnai tiksli tik iki kelių dešimčių metrų.

**Padėtis prarasta po** nurodo, kiek laiko sekimo režimas laukia naujos padėties, prieš tai, kai aparatas sustoja ir laikosi vietoje.

## Demonstracija

![Skiltis Demonstracija ryšių skydelyje: mygtukas Paleisti demonstracinį režimą ir mygtukas, kuris atidaro daugiau simuliatorių, su trumpu aprašymu](https://docs.uavmatrix.com/img/mavcraft/connections-demo.webp)

**Demonstracija** paleidžia keturis simuliuotus dronus, kurie skrenda misiją patys, su vaizdu, įspėjimais ir simuliuotu oro eismu. Čia nieko nevaldoma realios įrangos. Bet kada galite perimti valdymą: pakeisti režimą, armuoti arba įkelti misiją. Prijungus tikrą aparatą, demonstracija baigiasi.

- **Paleisti demonstracinį režimą** paleidžia keturių dronų demonstraciją.
- Skiltyje **Daugiau simuliatorių** galite paleisti vieną ArduCopter arba PX4 simuliatorių, 2–20 sraigtasparnių spiečių arba balioną ar raketos skrydį.
- Spiečiui pasirinkite sraigtasparnių skaičių, žemės išdėstymą (linija, tinklelis arba apskritimas) ir tarpą tarp jų, nuo 3 iki 50 m.

Demonstracija visur pažymi save, kad būtų aišku, jog tai ne tikras aparatas. Sustabdykite ją iš tos pačios vietos.

## Išplėstiniai

**Išplėstiniai** turi nustatymus, kurių dauguma žmonių niekada nekeičia.

### Antžeminė stotis

![Antžeminės stoties nustatymai: MAVLink sistemos ID 255, Siųsti heartbeat įjungta, Tik peržiūra šiame įrenginyje išjungta](https://docs.uavmatrix.com/lt/img/mavcraft/settings/link-ground-station.webp)

- **MAVLink sistemos ID:** ID, su kuriuo siunčia ši programa, nuo 1 iki 255. 255 yra įprastas antžeminės stoties ID. Naudokite kitą, kai dvi antžeminės stotys valdo tą patį aparatą.
- **Siųsti heartbeat:** praneša aparatui, kad antžeminė stotis yra. [GCS failsafe](https://docs.uavmatrix.com/lt/mavcraft/settings/safety/#gcs-link) reikalauja šio nustatymo.
- **Tik peržiūra šiame įrenginyje:** neleidžia šiai programai siųsti nieko, kas keistų aparatą. Per paprastą UDP arba TCP ryšį tai užtikrina tik MavCraft, o ne pats aparatas.

### MAVLink persiuntimas

![MAVLink persiuntimo nustatymai: Įjungti išjungta ir serveris localhost:14445](https://docs.uavmatrix.com/lt/img/mavcraft/settings/link-forwarding.webp)

Persiunčia viską, ką siunčia aparatas, kitai programai, pavyzdžiui, QGroundControl arba jūsų pačių scenarijui. Lauke **Serverio pavadinimas** įveskite tos programos adresą ir prievadą.

```python
from pymavlink import mavutil

link = mavutil.mavlink_connection("udpin:0.0.0.0:14445")
link.wait_heartbeat()
print("Vehicle", link.target_system)
```

### Cursor-on-Target (TAK)

![Cursor-on-Target nustatymai: Siųsti aparatus išjungta, adresas 239.2.3.1:6969, pozyvinis kodas UAV ir Rodyti kaip draugišką](https://docs.uavmatrix.com/lt/img/mavcraft/settings/link-cot.webp)

Rodo jūsų aparatus žemėlapyje ATAK, WinTAK ir iTAK programose.

1. Įjunkite **Siųsti aparatus**.
2. Jei TAK įrenginiai yra tame pačiame tinkle, palikite adresą `239.2.3.1:6969`. Kitu atveju įveskite vieno TAK įrenginio adresą arba TAK serverio UDP įvesties adresą.
3. Pasirinkite **Pozyvinis kodas**. Prie jo pridedamas aparato ID, pavyzdžiui, UAV-1.

### Telemetrijos dažniai

![Telemetrijos dažnių nustatymai: Dažniai Automatiniai, apie 3,7 kB/s iš aparato](https://docs.uavmatrix.com/lt/img/mavcraft/settings/link-rates.webp)

Kaip dažnai aparatas siunčia savo duomenis. **Automatinis** tinka daugumai ryšių. Lėtam radijui pasirinkite **Pasirinktinis** ir mažinkite dažnius, kol įvertinimas tilps. Radijas 57600 baud perduoda apie 5 kB/s. **Aparatas** palieka dažnius tokius, kokius aparatas juos turi.

### Pranešimų pasirašymas

![Pranešimų pasirašymo nustatymai: slaptafrazės laukas su mygtukais Sukurti raktą ir Atsitiktinis raktas, raktas, Siųsti raktą aparatui, Pašalinti raktą iš aparato, Pasirašyti mano ryšius ir Priimti nepasirašytus pranešimus](https://docs.uavmatrix.com/lt/img/mavcraft/settings/link-signing.webp)

Įjungus pasirašymą, aparatą gali valdyti tik antžeminė stotis su tuo pačiu raktu.

1. Prisijunkite per patikimą ryšį, pavyzdžiui, USB.
2. Įveskite slaptafrazę ir spustelėkite **Sukurti raktą**, arba spustelėkite **Atsitiktinis raktas**.
3. Spustelėkite **Siųsti raktą aparatui**.
4. Įjunkite **Pasirašyti mano ryšius** ir prisijunkite iš naujo.

Ta pati slaptafrazė duoda tą patį raktą ir Mission Planner programoje. Pasidarykite jo kopiją. Jei raktą pamesite, prijunkite ArduPilot aparatą per USB, nes ten jis veikia be rakto, ir pašalinkite raktą ten.

Source: https://docs.uavmatrix.com/lt/mavcraft/connections/
