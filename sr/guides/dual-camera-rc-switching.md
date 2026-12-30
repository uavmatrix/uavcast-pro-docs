# Dve kamere: prebacivanje preko RC kanala ili dvostruki prenos

> Povežite dve kamere sa UAVcast-Pro i prebacujte se između njih sa RC predajnika ili šaljite obe uživo u dvostrukom prenosu. Podešavanje, portovi i procesor.

UAVcast-Pro radi sa dve kamere, na primer kamerom napred i kamerom okrenutom nadole ili kamerom sa zumom. Birate između dva režima:

|  | **Prebacivanje** (podrazumevano) | **Dvostruki prenos** |
| --- | --- | --- |
| Šta dobija zemaljska stanica | Jedan video strim, sa kamerom 1 ili kamerom 2 | Dva video strima istovremeno |
| Kako birate | Oznake kamera u veb-interfejsu ili RC kanal | Obe uživo |
| Portovi | **Video port** | Kamera 1 na **Video port**, kamera 2 na **Video port (kamera 2)** (podrazumevano: Video port + 1) |
| Procesor i propusni opseg | Jedno enkodiranje | Dva enkodiranja, otprilike dvostruko veći uplink |

## 1. Dodajte drugu kameru

1. Povežite obe kamere. Dve CSI kamere na Pi 5, CSI i USB kamera ili dve USB kamere, sve to radi.
2. Otvorite **Kamera → Podešavanja kamere**. Mesta za kamere prikazuju **CAM 1** i **CAM 2**.
3. Kliknite **Dodaj kameru** na drugom mestu i izaberite kameru.
4. **Koristiće se rezolucija i FPS kamere 1** u režimu prebacivanja. Ako kamera 2 podržava rezoluciju kamere 1, uključite **Usaglasi sa rezolucijom kamere 1**; inače kamera 2 koristi svoju rezoluciju i skalira se da odgovara.

Ako kamera nije na listi, pogledajte [Kamera nije pronađena](https://docs.uavmatrix.com/sr/troubleshooting/camera-not-detected/).

## 2a. Prebacujte kamere sa predajnika

1. Pod **Prebacivanje kamere preko RC kanala** uključite **Omogući prebacivanje kamere preko RC kanala**.
2. Izaberite slobodan kanal u **RC kanal**. Podrazumevani je kanal 7.
3. Dodelite dvopoložajni prekidač na predajniku tom kanalu.
4. Prebacite prekidač i pratite **Trenutni PWM**: ispod 1500 µs bira kameru 1, iznad 1500 µs bira kameru 2.

![Panel za podešavanje kamere: Uključiti kameru je na Da, mesto CAM 1 je popunjeno, a mesto za dodavanje kamere je prazno](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Panel za podešavanje kamere sa jednom kamerom. Panel Prebacivanje kamere preko RC kanala pojavljuje se ispod njega tek kad se doda CAM 2 i kad je dvostruki prenos isključen.*

Dok je prebacivanje preko RC-a uključeno, oznake kamera u veb-interfejsu ne prebacuju kamere. Isključite prebacivanje preko RC-a da biste ponovo birali kamere ručno.

## 2b. Šaljite obe kamere istovremeno

1. Uključite **Dvostruki prenos**. Oznaka pokazuje **Obe uživo**.
2. Svaka kamera sada ima sopstvenu rezoluciju, FPS i protok pod **Podešavanja po kameri**.
3. Otvorite **Zemaljske stanice**. Svako odredište sada prikazuje **Video port (kamera 2)**. Ostavite prazno da se koristi **Video port** + 1 (5601), ili unesite port.
4. Na zemaljskoj stanici primite drugi tok na tom portu, na primer drugim video izvorom u QGroundControl-u ili GStreamer prozorom: pogledajte [Zemaljske stanice i video](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/#set-up-the-receiving-side) za QGroundControl, Mission Planner i GStreamer na svim operativnim sistemima.

> **Pazite na procesor**
>
> UAVcast-Pro kodira video softverski. Sa dva toka pratite **Opterećenje sistema**. Kad piše **Procesor je blizu granice**, smanjite rezoluciju ili protok jednog toka, ili isključite drugi tok. Za dvostruki prenos preporučuje se Raspberry Pi 4 ili 5.

**Mapa leta** prikazuje jedan prozor videa za svaki aktivni tok. Možete ih sakriti kao kartice na dnu mape.

## Planiranje portova

Kad je dvostruki prenos uključen, svako odredište koristi dva video porta, a zvuk (ako je uključeno **Pošalji zvuk zemaljskim stanicama**) koristi video port + 2. Ako dodajete još odredišta na istom računaru, razmaknite im video portove najmanje za tri, na primer 5600 i 5610.

## Snimanje obe kamere

Pod **Kamera → Snimci → Podešavanja**, **Snimaj kameru 2** radi samo kad je dvostruki prenos uključen. Pogledajte [Snimajte letove i pregledajte ih](https://docs.uavmatrix.com/sr/guides/recording-flight-review/).

Source: https://docs.uavmatrix.com/sr/guides/dual-camera-rc-switching/
