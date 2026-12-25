# Rádió fül

> Nézze meg a repülésvezérlő élő RC-csatorna PWM-értékeit és RSSI-jét az UAVcast-Pro Rádió fülén, hogy ellenőrizze az adó kapcsolóit és az RC-s kameraváltást.

A Rádió fül mutatja, milyen RC-bemenetet kap a repülésvezérlő az adótól: minden csatorna PWM-értékét és az RSSI-t (jelerősség). Kapcsolóhozzárendelések ellenőrzésére használja, például arra a csatornára, amelyet az [RC-kamera váltásához](https://docs.uavmatrix.com/hu/uavcast-pro/camera/multi-camera/) használ, földi állomás csatlakoztatása nélkül. Nyissa meg a **Repülési térkép → Rádió** lapot.

![Rádió fül az RSSI-jelvénnyel, a négy elsődleges csatornával és a kiegészítő csatornákkal, mind 0 értékkel](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--radio.webp)

*Repülési térkép → Rádió egy olyan padi egységen, amelyen nincs RC-vevő, ezért minden csatorna 0-t mutat.*

## Mit lát

- **RSSI**: a vevő jelerőssége a repülésvezérlőtől, minősítése: **Nincs jel**, **gyenge**, **közepes**, **jó** vagy **kiváló**. Ehhez az RSSI-t be kell állítani a repülésvezérlőn (ArduPilot esetén a `RSSI_TYPE` paraméter).
- **Elsődleges vezérlők**: **1. csatorna – Roll**, **2. csatorna – Pitch**, **3. csatorna – Gáz** és **4. csatorna – Yaw**, a Mission Planner elrendezése szerint.
- **Kiegészítő csatornák**: a többi csatorna.

A PWM-értékek jellemzően 1000 (min) és 2000 (max) között mozognak. Ha egy csatorna soha nem mozdul, az azt jelenti, hogy nincs hozzárendelve az adón, vagy a vevő nem küldi.

Az értékek a repülésvezérlő `RC_CHANNELS` üzenetéből származnak, ezért csak akkor frissülnek, ha a repülésvezérlő kapcsolata **Csatlakozva** állapotban van.

Source: https://docs.uavmatrix.com/hu/uavcast-pro/flight-map/radio/
