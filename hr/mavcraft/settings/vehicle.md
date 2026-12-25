# Vozilo, Izlazi i Provjera prije leta

> Armirajte, poletite, promijenite način leta i provjerite stanje vozila u MavCraft GCS-u. Pomaknite servo motore i releje, pokrenite RC aux funkcije i postavite popis provjere prije leta.

Ove tri kartice na desnom rubu odnose se na vozilo pred vama.

## Radnje

![Odjeljak Radnje u bočnoj ploči Vozilo: Pomakni za armiranje, Armiraj i poleti 10 m, Armiraj i pokreni misiju, RTL, Sleti, Visina polijetanja 10 m i Brzina nad tlom s gumbom Postavi](https://docs.uavmatrix.com/hr/img/mavcraft/settings/vehicle-actions.webp)

- **Pomakni za armiranje:** povucite ručicu do kraja. Pomaknite ponovno da disarmirate.
- **Armiraj i poleti:** armira i penje se na **Visina polijetanja** koju postavite ispod gumba.
- **Armiraj i pokreni misiju:** leti misiju koja je na vozilu.
- **RTL** vraća na početni položaj. **Sleti** slijeće tamo gdje je vozilo.
- **Brzina nad tlom:** mijenja brzinu u letu.

> **opasnost**
>
> Motori se mogu pokrenuti čim je vozilo armirano. Držite ljude podalje od propelera i skinite propelere kad testirate na radnom stolu.

## Načini leta

![Odjeljak Načini leta s gumbom za svaki način, kao što su Stabilize, Guided, Loiter i RTL](https://docs.uavmatrix.com/hr/img/mavcraft/settings/vehicle-modes.webp)

Kliknite način da se prebacite na njega. Popis prikazuje načine koje ovo vozilo ima. Dok je vozilo armirano, MavCraft pita prije nego se prebaci na način koji treba pilotove palice.

## Stanje vozila

![Odjeljak Stanje vozila: RC u redu, varijanca EKF-a 0,10, vibracije, opterećenje CPU-a i kvaliteta veze, s dobrim vrijednostima u zelenoj boji](https://docs.uavmatrix.com/hr/img/mavcraft/settings/vehicle-health.webp)

- **Varijanca EKF-a:** koliko je autopilot siguran u svoj položaj. Zeleno je dobro. ArduPilot upozorava na 0,8.
- **Vibracije:** na tri osi, u m/s². Ostanite ispod 30.
- **Opterećenje CPU-a** kontrolera leta.
- **Veza:** poruka u sekundi i koliko ih je izgubljeno.

## Konfiguracija i kalibracija

![Odjeljak Konfiguracija i kalibracija s gumbima za svaku stranicu konfiguracije i gumbom Ponovno pokreni vozilo](https://docs.uavmatrix.com/hr/img/mavcraft/settings/vehicle-setup.webp)

Svaki gumb otvara stranicu u odjeljku **Konfiguracija**, kao što su okvir, kompas, radio i test motora. **Ponovno pokreni vozilo** ponovno pokreće kontroler leta. Radi samo dok je vozilo disarmirano.

## Izlazi

Kartica **Izlazi** ručno pomiče servo motore i uključuje releje, za hvatalo, svjetlo ili okidač kamere.

> **upozorenje**
>
> Izlazi koji pokreću motore ili upravljačke površine mogu pomaknuti vozilo. MavCraft ih skriva dok ne kliknete **+4 izlaza za motore**, i pita prije nego im išta pošalje ili dok je vozilo armirano. Prije testiranja uklonite propelere.

### Servo izlazi

![Odjeljak Servo izlazi: jedan redak po izlazu s gumbima Nisko, Sredina, Visoko i Preklopi. Izlaz 9 se zove Hvatalo, a izlaz 10 Svjetla](https://docs.uavmatrix.com/hr/img/mavcraft/settings/outputs-servos.webp)

- **Nisko**, **Sredina** i **Visoko** šalju tu PWM vrijednost. **Preklopi** ide na Nisko ili Visoko, ovisno o tome koja je dalja.
- Kliknite olovku da **imenujete izlaz** i postavite njegove Nisko i Visoko vrijednosti. Počinju od 1100 i 1900 µs, a spremaju se za ovo vozilo.
- ArduPilot dopušta pomicanje samo onih izlaza koji su nedodijeljeni, RC prolaz, hvatalo ili prskalica. Ostali su označeni kao **u upotrebi**.

### Releji

![Odjeljak Releji s jednim relejom Reflektor i gumbima Isključi, Uključi i Preklopi](https://docs.uavmatrix.com/hr/img/mavcraft/settings/outputs-relays.webp)

Jedan redak za svaki relej postavljen na vozilu. Kliknite olovku da ih imenujete.

Nema releja u popisu? Postavite funkciju i pin releja u Parametrima, na primjer:

```text
RELAY1_FUNCTION  1
RELAY1_PIN       54
```

### Aux funkcije

![Odjeljak Aux funkcije s redcima za Okidač kamere, Hvatalo, Omogući geoogradu i Relej2 uključeno/isključeno, svaki s Nisko, Sredina i Visoko](https://docs.uavmatrix.com/hr/img/mavcraft/settings/outputs-aux.webp)

Pokreće jednu od RC aux funkcija za ArduPilot bez prekidača na predajniku. Odaberite funkciju s popisa, zatim kliknite **Nisko**, **Sredina** ili **Visoko** kao da ste pomaknuli prekidač. Kliknite **+** da dodate redak. Redci se spremaju za ovo vozilo.

### PX4 izlazi

![Odjeljak Offboard aktuatori na PX4 vozilu: Aktuator 1 na MAIN 5 i Aktuator 2 na MAIN 6, s Nisko, Sredina i Visoko](https://docs.uavmatrix.com/hr/img/mavcraft/settings/px4-actuators.webp)

Na PX4 možete pomicati izlaze postavljene na **Offboard Actuator Set 1** do **6**. Prvo tu funkciju postavite pod **Konfiguracija** › **Aktuatori**. **Izlazi uživo** pokazuje vrijednost na svakom izlazu u ovom trenutku.

## Provjera prije leta

Kartica **Provjera prije leta** prikazuje vaš popis, sa zasebnim popisom za multikoptere, avione, VTOL-ove i rovere. MavCraft bira popis koji odgovara spojenom vozilu. Brojač na vrhu pokazuje koliko je stavki prošlo.

### Provjere autopilota

![Odjeljak Provjere autopilota: Ne može se armirati, s porukom Compass not calibrated crvenom bojom i poveznicom Popravi](https://docs.uavmatrix.com/hr/img/mavcraft/settings/preflight-autopilot.webp)

Što sam autopilot kaže o armiranju. Ako se ne može armirati, svaki razlog je naveden ovdje, a **Popravi** otvara stranicu na kojoj to možete riješiti.

### Automatske provjere

![Odjeljak Automatske provjere: GPS fiks, sateliti, baterija, EKF i druge provjere sa zelenom, žutom ili crvenom točkom, trenutna vrijednost i granica](https://docs.uavmatrix.com/hr/img/mavcraft/settings/preflight-automatic.webp)

MavCraft ih čita s vozila. Zeleno je prošlo, crveno nije, a žuto znači da još nema podataka. Sivi broj s desne strane je granica. Kliknite olovku na vrhu bočne ploče da promijenite granice ili dodate i uklonite provjere.

### Ručne provjere

![Odjeljak Ručne provjere: popis potvrdnih okvira, kao što su Propeleri učvršćeni i neoštećeni te Baterija pričvršćena](https://docs.uavmatrix.com/hr/img/mavcraft/settings/preflight-manual.webp)

Stvari koje samo vi možete vidjeti. Označite ih dok hodate oko vozila. Oznake se brišu nakon svakog leta. Olovkom napišite vlastite stavke.

### Mogućnosti

![Odjeljak Mogućnosti s uključenim Upozori pri armiranju](https://docs.uavmatrix.com/hr/img/mavcraft/settings/preflight-options.webp)

**Upozori pri armiranju** pita prvo ako pomaknete za armiranje s otvorenim stavkama. Nikad ne blokira armiranje.

Source: https://docs.uavmatrix.com/hr/mavcraft/settings/vehicle/
