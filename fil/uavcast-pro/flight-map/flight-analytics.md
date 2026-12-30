# Pagsusuri ng flight

> I-graph ang live MAVLink telemetry o recorded na .tlog file sa UAVcast-Pro Flight Analytics. Pumili ng hanggang 10 parameter, ikumpara ang mga ito sa paglipas ng panahon at suriin ang isang flight sa drone.

Nagpa-plot ang Flight Analytics ng MAVLink values sa paglipas ng panahon, live mula sa flight controller o mula sa recorded na `.tlog` file. Gamitin ito para suriin ang vibration, battery sag, altitude hold o signal values nang hindi kumokopya ng log sa PC. Buksan ang **Flight Map → Pagsusuri ng flight**.

![Pagsusuri ng flight tab na may Walang Log File na Na-load, ang button na Magbukas ng Log File, ang Live switch at ang panel na Mga parameter](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--flight-analytics.webp)

*Pagsusuri ng flight bago mag-load ng log. Ang Magbukas ng Log File ay nag-lo-load ng .tlog.*

## I-plot ang live telemetry

1. Piliin ang **Live**. Mapupuno ang listahan ng parameter habang dumarating ang mga mensahe. Kung nananatili ito sa *Naghihintay ng MAVLink Data*, ikonekta muna ang flight controller.
2. Hanapin sa **Mga parameter** at i-tick ang mga value na ipa-plot. Hanggang **10** ang puwede mong i-plot nang sabay.
3. I-on ang **Ipunin ang Data** para itago ang bawat point (*Itinatabi ang lahat ng data point*). Kapag naka-off, rolling window lang ang itinatago ng chart (*Huling … na point*).

## Suriin ang recorded na log

1. Piliin ang **Magbukas ng Log File**.
2. Sa **Pumili ng Log File**, piliin ang recorded na `.tlog`. Galing ang telemetry log sa [Mga recording](https://docs.uavmatrix.com/fil/uavcast-pro/camera/recordings/) (karaniwang isa bawat armed na flight).
3. I-tick ang mga parameter na ipa-plot. Nasa itaas ang **Tagal** at ang bilang ng **Mga parameter** sa file.

Tinatanggal ng **Burahin Lahat** ang lahat ng naka-plot na parameter.

## Saan galing ang mga log

Itinatala ang telemetry sa drone ayon sa **I-record ang telemetry** sa **Camera → Mga recording → Mga setting**: **Habang naka-arm** (default), **Palaging habang konektado** o **Off**. Kapareho ng mga `.tlog` file na ito ang nagbubukas sa Mission Planner, MAVExplorer at UAV Log Viewer.

Inililista ng side tab na **Mga recording** ng Flight Map ang parehong telemetry log, kasama ang **Mga mensahe**, **Max Alt** at **Layo**, at hinahayaan kang **I-download ang .tlog**, **Burahin** o **I-play** ang isang log. Ini-stream ng playback ang recorded na telemetry sa map na parang lumilipad ang drone.

Source: https://docs.uavmatrix.com/fil/uavcast-pro/flight-map/flight-analytics/
