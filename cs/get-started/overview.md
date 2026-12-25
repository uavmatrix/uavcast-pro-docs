# Co je UAVcast-Pro?

> UAVcast-Pro přemění Raspberry Pi nebo linuxový palubní počítač na 4G/LTE spojení pro telemetrii MAVLink a video H.264. Podívejte se, jak funguje s Fleet Manager.

UAVcast-Pro je software pro palubní počítač na vašem dronu, obvykle Raspberry Pi. Čte MAVLink z libovolné řídicí jednotky s MAVLinkem (ArduPilot nebo PX4), streamuje H.264 video z jedné nebo dvou kamer a obojí posílá do pozemní řídicí stanice přes Wi-Fi, Ethernet nebo 4G/LTE modem. Nastavujete ho a sledujete z webového rozhraní, které běží na dronu.

UAVmatrix Fleet Manager je cloudový přehled, který k němu patří. Když spárujete dron s UAVcast-Pro s Fleet Manager, uvidíte celou flotilu na jedné mapě, otevřete vzdálený terminál, naplánujete mise a směrujete video a telemetrii na pozemní stanice bez přesměrování portů. Fleet Manager je součástí každé licence UAVcast-Pro.

## Jak jsou části propojeny

```text
 Řídicí jednotka ──USB/UART──►  Palubní počítač s UAVcast-Pro
 (ArduPilot, PX4)                  │  MAVLink router, server kamery, modem,
 Kamera(y) ──CSI/USB────────────►  │  VPN, klient NTRIP, záznamník, webové rozhraní
                                   │
                                   ├── UDP 14550 (telemetrie) ─┐
                                   ├── UDP 5600  (video)    ──┼─► Mission Planner / QGroundControl
                                   │                          │   po LAN, VPN nebo 4G
                                   └── MQTT/TLS 8883 ─────────┴─► Fleet Manager (volitelné)
```

- **Na dronu**: UAVcast-Pro spravuje sériový port řídicí jednotky a přeposílá MAVLink na každou pozemní stanici, kterou přidáte. Server kamery kóduje H.264 a posílá RTP přes UDP na stejné pozemní stanice. Bez vašeho zásahu nic nenaslouchá příchozím spojením s telemetrií.
- **Mezi dronem a zemí**: v místní síti stačí vlastní IP adresa pozemní stanice. Přes 4G dron nemá veřejnou adresu, takže obě strany připojíte do VPN. [VPN Fleet Manager](https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/vpn/), která je součástí každé licence, to zařídí za vás. UAVcast-Pro se také může připojit k vaší vlastní síti Tailscale nebo ZeroTier.
- **V cloudu**: po spárování dron udržuje odchozí spojení MQTT s Fleet Manager, ověřené certifikátem. Viz [Spárování dronu s Fleet Manager](https://docs.uavmatrix.com/cs/uavcast-pro/fleet-pairing/).

## Co s ním můžete dělat

| Oblast | Co dělá | Stránka |
| --- | --- | --- |
| Telemetrie | Sám najde port a přenosovou rychlost řídicí jednotky, směruje MAVLink na libovolný počet pozemních stanic, volitelně cíle jen pro čtení | [Řídicí jednotka](https://docs.uavmatrix.com/cs/uavcast-pro/flight-controller/), [Pozemní stanice](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/) |
| Video | Kamery CSI a USB pro Raspberry Pi, dvě kamery s přepínáním RC nebo dvojitým streamem, zvuk, vlastní pipeline GStreamer | [Kamera a video](https://docs.uavmatrix.com/cs/uavcast-pro/camera/) |
| Nahrávání | Ukládá video a telemetrii každého letu na dronu, s přehrávačem pro vyhodnocení letu | [Nahrávky](https://docs.uavmatrix.com/cs/uavcast-pro/camera/recordings/) |
| Letová mapa | Živá mapa, HUD v kokpitu, armování a odarmování, RTL a loiter, plánovač misí, inspektor MAVLinku, analýza logů | [Letová mapa](https://docs.uavmatrix.com/cs/uavcast-pro/flight-map/) |
| Připojení | 4G/LTE modemy s automatickým APN, VPN Fleet Manager nebo vaše vlastní síť Tailscale či ZeroTier, dynamické DNS, priorita Wi-Fi nebo modemu | [Připojení](https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/) |
| RTK | Klient NTRIP, který posílá korekce RTCM3 do řídicí jednotky | [NTRIP / RTK](https://docs.uavmatrix.com/cs/uavcast-pro/flight-controller/ntrip-rtk/) |
| Vlastní data | Propojí senzory a skripty s MAVLinkem a zobrazí je v grafech | [Injektory](https://docs.uavmatrix.com/cs/uavcast-pro/flight-controller/injectors/), [Datové toky](https://docs.uavmatrix.com/cs/uavcast-pro/data-streams/) |

## Co potřebujete

- 64bitový palubní počítač s Linuxem (arm64 nebo amd64). Nejčastěji se používají Raspberry Pi 3, 4, 5 a Zero 2 W. Fungují i mini PC x86 a NVIDIA Jetson, Orange Pi a další desky arm64 od UAVcast-Pro 6.5.3. Viz [Požadavky na hardware](https://docs.uavmatrix.com/cs/get-started/hardware-requirements/).
- Řídicí jednotku s MAVLinkem: ArduPilot nebo PX4. Tlačítka letových režimů používají názvy režimů ArduPilotu.
- Licenci UAVcast-Pro z [obchodu UAVmatrix](https://uavmatrix.com/products/). Viz [Licence a aktivace](https://docs.uavmatrix.com/cs/get-started/license-activation/).
- Pro lety mimo dosah Wi-Fi: 4G/LTE modem a datovou SIM kartu.

## Další kroky

[Rychlý startOd čerstvého Raspberry Pi po telemetrii a video v Mission Planneru nebo QGroundControl.](https://docs.uavmatrix.com/cs/get-started/quick-start/)[Instalace UAVcast-ProJeden příkaz na Raspberry Pi OS, Debianu nebo Ubuntu (arm64 a amd64).](https://docs.uavmatrix.com/cs/get-started/installation/)[Aktivace licenceAktivujte zařízení, zkontrolujte místa pro zařízení a přesuňte licenci na nový hardware.](https://docs.uavmatrix.com/cs/get-started/license-activation/)

Source: https://docs.uavmatrix.com/cs/get-started/overview/
