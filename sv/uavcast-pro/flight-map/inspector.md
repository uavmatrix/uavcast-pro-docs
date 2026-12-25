# MAVLink-inspektör

> Använd UAVcast-Pro MAVLink-inspektör för att se varje meddelande från flygkontrollen med dess hastighet, system-ID och komponent-ID, och felsöka telemetri och injektorer.

Inspektören listar varje MAVLink-meddelande som UAVcast-Pro tar emot, grupperat per farkost, med dess hastighet och senaste fältvärden. Använd den för att kontrollera att flygkontrollen skickar det du förväntar dig, för att ta reda på exakta fältnamn för ett meddelande, eller för att bekräfta att en [injektor](https://docs.uavmatrix.com/sv/uavcast-pro/flight-controller/injectors/) ger `NAMED_VALUE_FLOAT`-meddelanden. Öppna **Flygkarta → Inspektör**.

![MAVLink-inspektör med anslutningsstatus och meddelandelistan för system 1, med meddelandenamn, hastigheter i Hz och antal](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--inspector.webp)

*Flygkarta → Inspektör med meddelandena från flygkontrollen (system 1) och ATTITUDE utfällt.*

## Vad du ser

**MAVLink-anslutningsstatus** överst: **Anslutning**, **Farkost**, **GPS-satelliter**, **Totalt antal meddelanden** och **Systemidentifiering**.

**Meddelandeinspektör** nedanför: en grupp per farkost (*Farkost (Systemidentifiering: 1)*), och i den en rad per meddelande med:

- meddelandenamnet,
- **KOMP**: komponent-ID:t som skickade det (1 = autopilot, 194 = standard för injektorer),
- hastigheten i **Hz** och antalet mottagna meddelanden.

Öppna ett meddelande för att se dess fält och aktuella värden.

## Vanliga kontroller

| Fråga | Titta efter |
| --- | --- |
| Skickar GPS:en data? | `GPS_RAW_INT` på 2 till 10 Hz, och `GPS_RTK` om du använder [RTK](https://docs.uavmatrix.com/sv/uavcast-pro/flight-controller/ntrip-rtk/). |
| Varför går telemetrin långsamt i markstationen? | Låga hastigheter på `ATTITUDE`, `VFR_HUD` eller `GLOBAL_POSITION_INT`. Höj hastigheterna för `SRx_`-strömmarna på flygkontrollens MAVLink-port. |
| Fungerar min injektor? | `NAMED_VALUE_FLOAT` under KOMP 194 (eller den compid du angav). |

Om listan säger *Väntar på meddelanden...* är flygkontrollanslutningen inte uppkopplad. Se [Flygkontroller](https://docs.uavmatrix.com/sv/uavcast-pro/flight-controller/).

Source: https://docs.uavmatrix.com/sv/uavcast-pro/flight-map/inspector/
