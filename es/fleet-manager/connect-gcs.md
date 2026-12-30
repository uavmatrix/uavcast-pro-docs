# Conectar una estación de control en tierra

> Tras emparejar, Fleet Manager muestra tu dron sin VPN y sin nada que configurar. Vuélalo desde MavCraft por el enlace directo del dron, o desde QGroundControl o Mission Planner por la VPN propia del dron.

Una vez que un dron está [emparejado](https://docs.uavmatrix.com/es/fleet-manager/pair-uav/), Fleet Manager ya lo muestra en el mapa en vivo, transmite su telemetría y te permite controlarlo, sin VPN y sin nada que configurar. Esa conexión funciona sobre el enlace cifrado propio del dron, así que para la mayoría de los equipos **no hay nada más que hacer aquí**: Fleet Manager es tu estación de control en tierra, en el navegador.

El resto de esta página solo te interesa si también quieres volar el dron desde un software de control en tierra independiente en tu propia computadora.

> **La VPN de Fleet Manager se ha retirado**
>
> Fleet Manager ya no ejecuta una VPN privada para tu organización. Los drones se conectan a Fleet Manager por su propia conexión cifrada, y una estación de control en tierra se conecta por el enlace directo del dron o por la VPN propia del dron, como se explica a continuación. La red de Tailscale o ZeroTier propia de un dron, configurada en UAVcast-Pro, sigue funcionando.

## Volar desde MavCraft

[MavCraft](https://docs.uavmatrix.com/es/mavcraft/) es la aplicación de control en tierra de UAVmatrix para Windows, macOS y Linux. Se conecta directamente a un dron por su **enlace directo**, sin VPN, sin reenvío de puertos y sin abrir nada en tu router.

1. **Copia el Connect ID del dron.** En Fleet Manager, abre **Connect GCS** en la barra lateral. Cada uno de tus drones muestra un **Connect ID**, el código que identifica su enlace directo. Copia el Connect ID del dron que quieres volar.
2. **Añade la conexión en MavCraft.** En MavCraft, añade una conexión y pega el Connect ID. (Si abres la tarjeta **Open in MavCraft** de un dron en Fleet Manager, el Connect ID se rellena por ti.)
3. **Aprueba la estación de control en el dron.** Abre UAVcast-Pro, ve a **Ground Control Stations** y, en **Direct link**, selecciona **Allow** para la estación de control que está esperando. Confirma el código de 6 dígitos que muestra MavCraft.

MavCraft ahora recibe el video y la telemetría del dron por el enlace directo. Cada estación de control se aprueba por dron, así que una persona nunca llega al dron de otro operador.

## Volar desde QGroundControl o Mission Planner

QGroundControl y Mission Planner llegan a un dron por una red privada, no por el enlace directo. Fleet Manager ya no ofrece esa red, así que usa la **VPN propia** del dron:

1. **Activa una VPN en UAVcast-Pro.** En el dron, abre UAVcast-Pro y activa **Tailscale** o **ZeroTier** en la configuración de VPN. Consulta [Conecta tu dron por 4G con una VPN](https://docs.uavmatrix.com/es/uavcast-pro/connectivity/vpn/).

2. **Pon la estación de control en la misma red.** Une la laptop con QGroundControl o Mission Planner a la misma tailnet de Tailscale o red de ZeroTier, para que comparta una dirección privada con el dron.

3. **Envía los streams a ella.** En UAVcast-Pro, abre **Ground Control Stations** y añade la dirección VPN de la laptop como destino, con sus puertos de telemetría y video. Consulta [Envía telemetría y video a tu estación de control en tierra](https://docs.uavmatrix.com/es/uavcast-pro/ground-stations/).

4. **Conecta el software de control en tierra.**

   - **QGroundControl:** la telemetría por UDP 14550 se conecta automáticamente. Para el video, abre **Application Settings → Video**, configura **Source** como **UDP h.264 Video Stream** y el puerto UDP como el que definiste en UAVcast-Pro.
   - **Mission Planner:** elige **UDP** en la lista desplegable de conexión, selecciona **Connect** e introduce el puerto de telemetría.

Para varios drones hacia una misma laptop y la distribución de puertos, consulta [Transmitir a varias estaciones de control en tierra](https://docs.uavmatrix.com/es/guides/multiple-ground-stations/).

Source: https://docs.uavmatrix.com/es/fleet-manager/connect-gcs/
