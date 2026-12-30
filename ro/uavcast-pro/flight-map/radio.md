# Fila Radio

> Vedeți valorile PWM live ale canalelor RC și RSSI de la controlerul de zbor în fila Radio din UAVcast-Pro, ca să verificați comutatoarele emițătorului și comutarea camerelor RC.

Fila Radio arată intrarea RC pe care o primește controlerul de zbor de la emițător: valoarea PWM a fiecărui canal și RSSI (intensitatea semnalului). Folosiți-o ca să verificați atribuirea comutatoarelor, de exemplu canalul pe care îl folosiți pentru [comutarea camerelor RC](https://docs.uavmatrix.com/ro/uavcast-pro/camera/multi-camera/), fără să conectați o stație la sol. Deschideți **Harta de zbor → Radio**.

![Fila Radio cu insigna RSSI, cele patru canale principale și canalele auxiliare, toate la 0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--radio.webp)

*Harta de zbor → Radio pe o unitate de banc fără receptor RC, deci fiecare canal arată 0.*

## Ce vedeți

- **RSSI**: intensitatea semnalului receptorului, de la controlerul de zbor, evaluată ca **Fără semnal**, **Slab**, **acceptabil**, **bun** sau **excelent**. Necesită ca RSSI să fie configurat pe controlerul de zbor (`RSSI_TYPE` pe ArduPilot).
- **Comenzi principale**: **Canalul 1 - Ruliu**, **Canalul 2 - Tangaj**, **Canalul 3 - Gaz** și **Canalul 4 - Girație**, în aranjamentul din Mission Planner.
- **Canale auxiliare**: celelalte canale.

Valorile PWM variază de obicei între 1000 (minim) și 2000 (maxim). Un canal care nu se mișcă niciodată înseamnă că nu este atribuit pe emițător sau că receptorul nu-l trimite.

Valorile vin din mesajul `RC_CHANNELS` al controlerului de zbor, deci se actualizează doar cât timp legătura cu controlerul de zbor este **Conectat**.

Source: https://docs.uavmatrix.com/ro/uavcast-pro/flight-map/radio/
