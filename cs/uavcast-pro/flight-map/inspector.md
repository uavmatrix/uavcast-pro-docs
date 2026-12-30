# MAVLink Inspector

> Použijte MAVLink Inspector v UAVcast-Pro a sledujte každou zprávu z řídicí jednotky s její frekvencí, ID systému a ID komponenty, a laděte telemetrii a injektory.

Inspektor vypisuje každou zprávu MAVLink, kterou UAVcast-Pro přijme, seskupenou podle vozidla, s její frekvencí a poslední hodnotou polí. Použijte ho ke kontrole, zda řídicí jednotka posílá to, co čekáte, k nalezení přesných názvů polí zprávy, nebo k ověření, že [injektor](https://docs.uavmatrix.com/cs/uavcast-pro/flight-controller/injectors/) vytváří zprávy `NAMED_VALUE_FLOAT`. Otevřete **Letová mapa → Inspektor**.

![MAVLink Inspector se stavem spojení a seznamem zpráv pro systém 1 s názvy zpráv, frekvencemi v Hz a počty](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--inspector.webp)

*Letová mapa → Inspektor se zprávami z řídicí jednotky (systém 1) a rozbalenou zprávou ATTITUDE.*

## Co uvidíte

Nahoře **Stav spojení MAVLink** s položkami **Připojení**, **Vozidlo**, **Satelity GPS**, **Zpráv celkem** a **System ID**.

Níže **Inspektor zpráv**: jedna skupina na vozidlo (*Vozidlo (System ID: 1)*) a v ní jeden řádek na zprávu, s těmito údaji:

- název zprávy,
- **COMP**: ID komponenty, která ji poslala (1 = autopilot, 194 = výchozí pro injektory),
- frekvence v **Hz** a počet přijatých zpráv.

Zprávu otevřete a uvidíte její pole a aktuální hodnoty.

## Typické kontroly

| Otázka | Co hledat |
| --- | --- |
| Posílá GPS data? | `GPS_RAW_INT` na 2 až 10 Hz a `GPS_RTK`, pokud používáte [RTK](https://docs.uavmatrix.com/cs/uavcast-pro/flight-controller/ntrip-rtk/). |
| Proč je telemetrie v pozemní stanici pomalá? | Nízké frekvence u `ATTITUDE`, `VFR_HUD` nebo `GLOBAL_POSITION_INT`. Zvyšte frekvence streamů `SRx_` na MAVLink portu řídicí jednotky. |
| Funguje můj injektor? | `NAMED_VALUE_FLOAT` pod COMP 194 (nebo pod compid, který jste nastavili). |

Pokud seznam ukazuje *Čeká se na zprávy...*, spojení s řídicí jednotkou není připojeno. Viz [Řídicí jednotka](https://docs.uavmatrix.com/cs/uavcast-pro/flight-controller/).

Source: https://docs.uavmatrix.com/cs/uavcast-pro/flight-map/inspector/
