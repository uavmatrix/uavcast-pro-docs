# Karta Rádio

> Pozrite si živé hodnoty PWM kanálov RC a RSSI z riadiacej jednotky letu na karte Rádio v UAVcast-Pro. Skontrolujte prepínače vysielačky a prepínanie kamier cez RC.

Karta Rádio zobrazuje vstup RC, ktorý riadiaca jednotka letu prijíma z vysielačky: hodnotu PWM každého kanála a RSSI (silu signálu). Použite ju na kontrolu priradenia prepínačov, napríklad kanála, ktorý používate na [prepínanie kamier cez RC](https://docs.uavmatrix.com/sk/uavcast-pro/camera/multi-camera/), bez pripojenia pozemnej stanice. Otvorte **Letová mapa → Rádio**.

![Karta Rádio s odznakom RSSI, štyrmi hlavnými kanálmi a pomocnými kanálmi, všetky na 0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--radio.webp)

*Letová mapa → Rádio na zariadení na lavici bez prijímača RC, takže každý kanál ukazuje 0.*

## Čo vidíte

- **RSSI**: sila signálu prijímača z riadiacej jednotky letu, hodnotená ako **Žiadny signál**, **Slabý**, **Priemerný**, **Dobrý** alebo **Výborný**. Vyžaduje, aby bolo RSSI nastavené na riadiacej jednotke letu (`RSSI_TYPE` na ArduPilote).
- **Hlavné ovládanie**: **Kanál 1 – náklon**, **Kanál 2 – sklon**, **Kanál 3 – plyn** a **Kanál 4 – bočenie** podľa rozloženia v Mission Planner.
- **Pomocné kanály**: zostávajúce kanály.

Hodnoty PWM bežne siahajú od 1000 (minimum) do 2000 (maximum). Kanál, ktorý sa nikdy nepohne, znamená, že nie je namapovaný na vysielačke, alebo ho prijímač neposiela.

Hodnoty pochádzajú zo správy `RC_CHANNELS` z riadiacej jednotky letu, takže sa aktualizujú iba vtedy, keď je spojenie s riadiacou jednotkou letu **Pripojené**.

Source: https://docs.uavmatrix.com/sk/uavcast-pro/flight-map/radio/
