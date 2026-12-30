# Simulador

> Arranca el autopiloto real ArduPilot o PX4 con un copter, avión, VTOL, rover o sub simulado en tu propio equipo desde MavCraft GCS, y prueba las misiones antes de volar.

El panel **Simulador** ejecuta el código real de ArduPilot o PX4 en tu equipo, con un vehículo simulado. Úsalo para aprender y para probar una misión o un ajuste de seguridad antes de volarlos.

Haz clic en **Simulador** en la barra superior mientras no haya ningún vehículo conectado, o haz clic con el botón derecho en el mapa de Volar y elige **Simular aquí**.

## Iniciar un vehículo simulado

![El panel Simulador: la posición de inicio, ArduPilot o PX4, los tipos de vehículo, el modelo, el firmware, el rumbo, la velocidad de simulación, el número de vehículos y el botón Iniciar y conectar](https://docs.uavmatrix.com/es/img/mavcraft/settings/sim-drawer.webp)

1. **Casa:** arrastra el pin naranja del mapa hasta el punto donde debe empezar el vehículo.
2. Elige **ArduPilot** o **PX4**, el tipo de vehículo y el **Modelo**.
3. Elige la versión de **Firmware**. **Estable** es la habitual.
4. Haz clic en **Iniciar y conectar**.

El simulador se descarga la primera vez, unos pocos MB. Después funciona sin conexión. El vehículo se comporta como uno real: lo armas, cambias de modo y subes una misión.

- **Velocidad de simulación** hace que el tiempo pase más rápido, por ejemplo para probar una misión larga.
- **Vehículos** inicia un enjambre. Cada vehículo recibe su propio ID, a 5 m de distancia.
- **Borrar parámetros** arranca con los ajustes predeterminados en lugar de los de la última vez.
- **En ejecución** muestra la lista de vehículos, con **Reiniciar** y **Detener**.

Para probar un plan, abre [Planificar](https://docs.uavmatrix.com/es/mavcraft/plan/) y elige **Volar en el simulador**. El plan se sube por ti.

> **Windows y PX4**
>
> En Windows, PX4 se ejecuta en WSL. Si no lo tienes, ejecuta esto una vez en PowerShell como administrador y reinicia Windows:
>
> ```powershell
> wsl --install
> ```

## Avanzado

![La sección Avanzado: un campo para una línea de comandos adicional con --rate 400 como ejemplo, y Usar mi propia compilación de SITL](https://docs.uavmatrix.com/es/img/mavcraft/settings/sim-advanced.webp)

- **Línea de comandos adicional:** opciones que se pasan al simulador. Para PX4, escribe los parámetros como `NAME=VALUE`.
- **Usar mi propia compilación de SITL:** ejecuta un programa que tú mismo has compilado. Lo necesitas en macOS, o para un firmware que hayas modificado.

```bash
git clone --recurse-submodules https://github.com/ArduPilot/ardupilot
cd ardupilot
./waf configure --board sitl
./waf copter
# después elige build/sitl/bin/arducopter
```

Para una prueba rápida, sin ninguna configuración, usa la [demo](https://docs.uavmatrix.com/es/mavcraft/connections/#demo).

Source: https://docs.uavmatrix.com/es/mavcraft/simulator/
