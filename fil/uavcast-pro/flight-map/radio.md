# Tab na Radyo

> Tingnan ang live na RC channel PWM value at RSSI mula sa flight controller sa UAVcast-Pro Radio tab, para i-check ang transmitter switch at RC camera switching.

Ipinapakita ng Radio tab ang RC input na natatanggap ng flight controller mula sa transmitter mo: ang PWM value ng bawat channel at ang RSSI (lakas ng signal). Gamitin ito para suriin ang switch assignment, halimbawa ang channel na ginagamit mo para sa [RC camera switching](https://docs.uavmatrix.com/fil/uavcast-pro/camera/multi-camera/), nang hindi kumokonekta sa ground station. Buksan ang **Flight Map → Radyo**.

![Tab na Radyo na may RSSI badge, ang apat na primary channel, at ang mga auxiliary channel, na lahat ay nasa 0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--radio.webp)

*Flight Map → Radyo sa bench unit na walang RC receiver, kaya nagbabasa ng 0 ang bawat channel.*

## Ang makikita mo

- **RSSI**: ang lakas ng signal ng receiver mula sa flight controller, na may rating na **Walang signal**, **Mahina**, **Katamtaman**, **Mahusay** o **Napakahusay**. Kailangang naka-set up ang RSSI sa flight controller (`RSSI_TYPE` sa ArduPilot).
- **Pangunahing Kontrol**: **Channel 1 - Roll**, **Channel 2 - Pitch**, **Channel 3 - Throttle** at **Channel 4 - Yaw**, sa layout ng Mission Planner.
- **Karagdagang Channel**: ang natitirang channel.

Karaniwang nasa 1000 (min) hanggang 2000 (max) ang PWM value. Ang channel na hindi kailanman gumagalaw ay ibig sabihin hindi ito naka-map sa transmitter, o hindi ito pinapadala ng receiver.

Galing ang mga value sa `RC_CHANNELS` message ng flight controller, kaya nag-a-update lang ang mga ito habang nasa **Konektado** ang flight controller link.

Source: https://docs.uavmatrix.com/fil/uavcast-pro/flight-map/radio/
