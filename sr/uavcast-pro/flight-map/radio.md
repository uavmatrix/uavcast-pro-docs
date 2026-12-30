# Kartica Radio

> Pogledajte žive PWM vrednosti RC kanala i RSSI sa kontrolera leta na kartici Radio u UAVcast-Pro, da proverite prekidače na daljinskom i RC prebacivanje kamera.

Kartica Radio prikazuje RC ulaz koji kontroler leta prima sa vašeg daljinskog upravljača: PWM vrednost svakog kanala i RSSI (jačinu signala). Koristite je da proverite dodeljene prekidače, na primer kanal koji koristite za [RC prebacivanje kamera](https://docs.uavmatrix.com/sr/uavcast-pro/camera/multi-camera/), bez povezivanja zemaljske stanice. Otvorite **Mapa leta → Radio**.

![Kartica Radio sa značkom RSSI, četiri glavna kanala i pomoćnim kanalima, svi na 0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--radio.webp)

*Mapa leta → Radio na test jedinici bez RC prijemnika, pa svaki kanal pokazuje 0.*

## Šta vidite

- **RSSI**: jačina signala prijemnika sa kontrolera leta, ocenjena kao **Nema signala**, **Slab**, **Osrednji**, **Dobar** ili **Odličan**. Potrebno je da RSSI bude podešen na kontroleru leta (`RSSI_TYPE` na ArduPilot-u).
- **Glavne komande**: **Kanal 1 - Valjanje**, **Kanal 2 - Propinjanje**, **Kanal 3 - Gas** i **Kanal 4 - Skretanje**, u rasporedu kao u Mission Planner-u.
- **Pomoćni kanali**: ostali kanali.

PWM vrednosti se obično kreću od 1000 (min) do 2000 (maks). Kanal koji se nikada ne pomera znači da nije mapiran na daljinskom upravljaču ili da ga prijemnik ne šalje.

Vrednosti dolaze iz poruke `RC_CHANNELS` kontrolera leta, zato se osvežavaju samo dok je veza sa kontrolerom leta **Povezano**.

Source: https://docs.uavmatrix.com/sr/uavcast-pro/flight-map/radio/
