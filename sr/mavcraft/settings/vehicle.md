# Vozilo, izlazi i provera pre leta

> Armujte, poletite, promenite režim leta i proverite stanje vozila u MavCraft GCS-u. Pomerajte servo izlaze i releje, pokrećite RC pomoćne funkcije i podesite kontrolnu listu pre leta.

Ova tri taba na desnoj ivici odnose se na vozilo ispred vas.

## Radnje

![Odeljak Radnje u panelu Vozilo: Prevucite za armovanje, Armuj i poleti 10 m, Armuj i pokreni misiju, RTL, Sleti, Visina poletanja 10 m i Brzina nad tlom sa dugmetom Postavi](https://docs.uavmatrix.com/sr/img/mavcraft/settings/vehicle-actions.webp)

- **Prevucite za armovanje:** prevucite dugme do kraja. Prevucite ponovo da disarmujete.
- **Armuj i poleti:** armuje i penje se na **Visina poletanja** koju postavite ispod dugmadi.
- **Armuj i pokreni misiju:** leti misiju koja je na vozilu.
- **RTL** vraća dron na početni položaj. **Sleti** sleće tamo gde se vozilo nalazi.
- **Brzina nad tlom:** menja brzinu u letu.

> **opasnost**
>
> Motori mogu da se pokrenu čim se vozilo armuje. Držite ljude podalje od propelera, a propelere skinite kad testirate na radnom stolu.

## Režimi leta

![Odeljak Režimi leta sa dugmetom za svaki režim, kao što su Stabilize, Guided, Loiter i RTL](https://docs.uavmatrix.com/sr/img/mavcraft/settings/vehicle-modes.webp)

Kliknite režim da biste prešli na njega. Spisak prikazuje režime koje ovo vozilo ima. Dok je vozilo armovano, MavCraft pita pre nego što pređe u režim koji zahteva pilotove ručice.

## Ispravnost

![Odeljak Ispravnost: RC OK, EKF varijansa 0.10, vibracije, opterećenje CPU-a i kvalitet veze, sa dobrim vrednostima zelenom bojom](https://docs.uavmatrix.com/sr/img/mavcraft/settings/vehicle-health.webp)

- **EKF varijansa:** koliko je autopilot siguran u svoj položaj. Zeleno je dobro. ArduPilot upozorava na 0,8.
- **Vibracije:** na tri ose, u m/s². Držite ispod 30.
- **Opterećenje CPU-a** kontrolera leta.
- **Veza:** poruke u sekundi i koliko ih se izgubilo.

## Podešavanje i kalibracija

![Odeljak Podešavanje i kalibracija sa dugmadima za svaku stranicu podešavanja i Ponovo pokreni vozilo](https://docs.uavmatrix.com/sr/img/mavcraft/settings/vehicle-setup.webp)

Svako dugme otvara stranicu u **Podešavanje**, na primer za okvir, kompas, radio i test motora. **Ponovo pokreni vozilo** restartuje kontroler leta. Radi samo dok je vozilo disarmovano.

## Izlazi

Kartica **Izlazi** ručno pomera servo izlaze i prebacuje releje, za hvatač, svetlo ili okidač kamere.

> **upozorenje**
>
> Izlazi koji pokreću motore ili upravljačke površine mogu da pomere vozilo. MavCraft ih sakriva dok ne kliknete **+4 izlaza za motore**, i pita pre nego što išta pošalje na njih ili dok je vozilo armovano. Skinite propelere pre testa.

### Servo izlazi

![Odeljak Servo izlazi: jedan red za svaki izlaz sa dugmadima Nisko, Sredina, Visoko i Naizmenično. Izlaz 9 se zove Hvatač, a izlaz 10 Svetla](https://docs.uavmatrix.com/sr/img/mavcraft/settings/outputs-servos.webp)

- **Nisko**, **Sredina** i **Visoko** šalju tu PWM vrednost. **Naizmenično** prelazi na Nisko ili Visoko, na onu koja je dalje.
- Kliknite olovku da **imenujete izlaz** i postavite njegove vrednosti Nisko i Visoko. Počinju od 1100 i 1900 µs, i čuvaju se za ovo vozilo.
- ArduPilot dozvoljava da pomerate samo izlaze koji nisu dodeljeni, RC prosleđivanje, hvatač ili prskalicu. Ostali su označeni sa **u upotrebi**.

### Releji

![Odeljak Releji sa jednim relejem pod imenom Reflektor i dugmadima Isključeno, Uključeno i Naizmenično](https://docs.uavmatrix.com/sr/img/mavcraft/settings/outputs-relays.webp)

Jedan red za svaki relej podešen na vozilu. Kliknite olovku da im date imena.

Nema releja na listi? Postavite funkciju i pin releja u Parametrima, na primer:

```text
RELAY1_FUNCTION  1
RELAY1_PIN       54
```

### Pomoćne funkcije

![Odeljak Pomoćne funkcije sa redovima za Camera Trigger, Gripper, Fence Enable i Relay2 On/Off, svaki sa Nisko, Sredina i Visoko](https://docs.uavmatrix.com/sr/img/mavcraft/settings/outputs-aux.webp)

Pokreće jednu od ArduPilot-ovih RC pomoćnih funkcija bez prekidača na predajniku. Izaberite funkciju sa spiska, pa kliknite **Nisko**, **Sredina** ili **Visoko** kao da ste pomerili prekidač. Kliknite **+** da dodate red. Redovi se čuvaju za ovo vozilo.

### PX4 izlazi

![Odeljak Offboard aktuatori na PX4 vozilu: Aktuator 1 na MAIN 5 i Aktuator 2 na MAIN 6, sa Nisko, Sredina i Visoko](https://docs.uavmatrix.com/sr/img/mavcraft/settings/px4-actuators.webp)

Na PX4 možete da pomerate izlaze podešene na **Offboard Actuator Set 1** do **6**. Prvo tu funkciju postavite pod **Podešavanje › Aktuatori**. **Izlazi uživo** prikazuje vrednost na svakom izlazu u ovom trenutku.

## Provera pre leta

Kartica **Provera pre leta** prikazuje vašu kontrolnu listu, sa posebnim spiskom za koptere, avione, VTOL-ove i rovere. MavCraft bira spisak koji odgovara povezanom vozilu. Brojač na vrhu pokazuje koliko je stavki prošlo.

### Provere autopilota

![Odeljak Provere autopilota: Ne može da se armuje, sa Compass not calibrated crvenom bojom i linkom Popravi](https://docs.uavmatrix.com/sr/img/mavcraft/settings/preflight-autopilot.webp)

Šta sam autopilot kaže o armovanju. Ako ne može da se armuje, svaki razlog je naveden ovde, a **Popravi** otvara stranicu na kojoj ga rešavate.

### Automatske provere

![Odeljak Automatske: GPS fiks, sateliti, baterija, EKF i druge provere sa zelenom, žutom ili crvenom tačkom, trenutna vrednost i granica](https://docs.uavmatrix.com/sr/img/mavcraft/settings/preflight-automatic.webp)

MavCraft ih čita sa vozila. Zeleno znači da su prošle, crveno da nisu, a žuto znači da još nema podataka. Siv broj desno je granica. Kliknite olovku na vrhu panela da promenite granice ili dodate i uklonite provere.

### Ručne provere

![Odeljak Ručne: lista polja za štikliranje, kao što su Propeleri pričvršćeni i neoštećeni i Baterija pričvršćena](https://docs.uavmatrix.com/sr/img/mavcraft/settings/preflight-manual.webp)

Stvari koje samo vi možete da vidite. Štiklirajte ih dok obilazite vozilo. Štikliranja se brišu posle svakog leta. Olovkom upišite sopstvene stavke.

### Opcije

![Odeljak Opcije sa uključenim Upozori pri armovanju](https://docs.uavmatrix.com/sr/img/mavcraft/settings/preflight-options.webp)

**Upozori pri armovanju** pita pre nego što klizite za armovanje sa otvorenim stavkama. Nikad ne blokira armovanje.

Source: https://docs.uavmatrix.com/sr/mavcraft/settings/vehicle/
