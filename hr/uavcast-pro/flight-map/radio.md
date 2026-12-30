# Kartica Radio

> Pogledajte uživo PWM vrijednosti RC kanala i RSSI s kontrolera leta na kartici Radio u UAVcast-Pro, za provjeru prekidača na odašiljaču i RC preklapanja kamera.

Kartica Radio prikazuje RC ulaz koji kontroler leta prima s vašeg odašiljača: PWM vrijednost svakog kanala i RSSI (jačinu signala). Koristite je za provjeru dodjele prekidača, na primjer kanala za [RC preklapanje kamera](https://docs.uavmatrix.com/hr/uavcast-pro/camera/multi-camera/), bez spajanja zemaljske stanice. Otvorite **Karta leta → Radio**.

![Kartica Radio s oznakom RSSI, četiri glavna kanala i pomoćnim kanalima, svi na 0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--radio.webp)

*Karta leta → Radio na klupnoj jedinici bez RC prijemnika, pa svaki kanal pokazuje 0.*

## Što vidite

- **RSSI**: jačina signala prijemnika s kontrolera leta, ocijenjena kao **nema signala**, **slab**, **umjeren**, **dobar** ili **odličan**. Treba postaviti RSSI na kontroleru leta (`RSSI_TYPE` na ArduPilotu).
- **Glavne kontrole**: **Kanal 1 - Valjanje**, **Kanal 2 - Propinjanje**, **Kanal 3 - Gas** i **Kanal 4 - Skretanje**, prema rasporedu u programu Mission Planner.
- **Pomoćni kanali**: preostali kanali.

PWM vrijednosti obično se kreću od 1000 (min) do 2000 (max). Kanal koji se nikad ne pomakne znači da nije mapiran na odašiljaču ili ga prijemnik ne šalje.

Vrijednosti dolaze iz poruke `RC_CHANNELS` kontrolera leta, pa se ažuriraju samo dok je veza s kontrolerom leta **Povezano**.

Source: https://docs.uavmatrix.com/hr/uavcast-pro/flight-map/radio/
