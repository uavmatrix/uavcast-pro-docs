# Záložka Rádio

> Zobrazte živé hodnoty PWM kanálů RC a RSSI z řídicí jednotky na záložce Rádio v UAVcast-Pro a zkontrolujte spínače vysílače i přepínání kamer RC.

Záložka Rádio ukazuje vstup RC, který řídicí jednotka přijímá z vašeho vysílače: hodnotu PWM každého kanálu a RSSI (sílu signálu). Použijte ji ke kontrole přiřazení spínačů, například kanálu, který používáte pro [přepínání kamer RC](https://docs.uavmatrix.com/cs/uavcast-pro/camera/multi-camera/), a to bez připojení pozemní stanice. Otevřete **Letová mapa → Rádio**.

![Záložka Rádio s odznakem RSSI, čtyřmi hlavními kanály a pomocnými kanály, všechny na 0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--radio.webp)

*Letová mapa → Rádio na zkušební jednotce bez přijímače RC, takže každý kanál ukazuje 0.*

## Co uvidíte

- **RSSI**: síla signálu přijímače z řídicí jednotky, hodnocená jako **Bez signálu**, **Slabý**, **průměrný**, **dobrý** nebo **výborný**. Vyžaduje nastavené RSSI v řídicí jednotce (`RSSI_TYPE` na ArduPilotu).
- **Hlavní ovládání**: **Kanál 1 – náklon**, **Kanál 2 – sklon**, **Kanál 3 – plyn** a **Kanál 4 – zatáčení**, v rozložení Mission Planner.
- **Pomocné kanály**: zbývající kanály.

Hodnoty PWM se obvykle pohybují od 1000 (min) do 2000 (max). Kanál, který se nikdy nehne, není namapovaný na vysílači, nebo ho přijímač neposílá.

Hodnoty pocházejí ze zprávy `RC_CHANNELS` řídicí jednotky, takže se aktualizují jen tehdy, když je spojení s řídicí jednotkou **Připojeno**.

Source: https://docs.uavmatrix.com/cs/uavcast-pro/flight-map/radio/
