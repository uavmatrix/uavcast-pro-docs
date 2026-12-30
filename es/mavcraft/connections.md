# Conexiones

> Conecta MavCraft GCS por USB, UDP o TCP, o a un dron UAVcast por 4G o 5G con su Connect ID. Añade vehículos, guarda flotas y prueba la demo.

Abre el panel **Conexiones** haciendo clic en el chip de enlace de la barra superior. Muestra a qué estás conectado, y desde ahí puedes conectar, añadir vehículos y probar la demo.

![El panel Conexiones, conectado a un enlace UDP](https://docs.uavmatrix.com/es/assets/images/drawer-link-01990e5146102dbd78e867cfed374fa8.webp)

## Dos formas de conectar

La sección **Conectar** tiene dos pestañas:

- **Local:** un vehículo cercano, por USB, radio de telemetría, Wi-Fi o un puerto de red de este equipo.
- **UAVcast 4G/5G:** un dron con UAVcast-Pro en cualquier parte de internet, por 4G o 5G, sin redirección de puertos ni VPN.

## Conectar un enlace local

![El panel Conectar en la pestaña Local: un botón Buscar vehículo, la casilla Conectar al iniciar y las opciones de Conexión manual: Serial, UDP y TCP, con un puerto de escucha y un botón Conectar](https://docs.uavmatrix.com/img/mavcraft/connections-local.webp)

1. Abre **Conexiones** y quédate en la pestaña **Local**.

2. Haz clic en **Buscar vehículo**. MavCraft busca un vehículo en UDP 14550, en TCP 5760 y en autopilotos o radios de telemetría por USB. Activa **Conectar al iniciar** si quieres que esto ocurra cada vez que se abre la app.

3. También puedes elegir un enlace en **Recientes**, o abrir **Conexión manual** y elegir el tipo:

   - **Serial:** elige el puerto y la velocidad en baudios (de 9600 a 921600).
   - **UDP:** el puerto de escucha (el habitual es 14550).
   - **TCP:** el host y el puerto. El simulador escucha en TCP 5760.

## Conectar a un dron UAVcast (4G/5G)

Primero, en el dron:

![La página Estaciones de control de UAVcast-Pro: el interruptor Enlace directo está activado y el cuadro del Connect ID tiene un botón Copiar](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-direct-link.webp)

1. En UAVcast-Pro, abre **Estaciones de control**.
2. Activa **Enlace directo** y copia el **Connect ID** del dron. Tiene 64 caracteres, con los dígitos del 0 al 9 y las letras de la a a la f.

Después, en MavCraft:

![El panel Cambiar enlace con la pestaña UAVcast 4G/5G seleccionada: un cuadro para el Connect ID, un campo Nombre, el botón Añadir vehículo desactivado y el enlace Mostrar el Connect ID de este equipo](https://docs.uavmatrix.com/img/mavcraft/connections-uavcast.webp)

1. Abre **Conexiones** y elige la pestaña **UAVcast 4G/5G**.
2. Pega el Connect ID. Pon un nombre al dron si quieres, y elige **Conectar**.
3. MavCraft muestra **Esperando aprobación** y un código de aprobación. En UAVcast-Pro, en **Estaciones de control › Enlace directo**, escribe este código en la solicitud y permítela.

![La solicitud de aprobación de UAVcast-Pro: una petición de MavCraft para conectarse, con seis casillas para el código de 6 dígitos y los botones Rechazar, Permitir solo vista y Permitir](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-approve.webp)

Cuando lo permites, la telemetría y el vídeo empiezan solos. El chip indica si la ruta es **Directo** o **Relay**. Un relay solo se usa cuando una ruta directa está bloqueada, y el enlace va cifrado en los dos casos.

Si necesitas un código, también puedes copiar el Connect ID de este equipo con **Mostrar el Connect ID de este equipo**. Permite solo una solicitud que muestre el código que esperas, porque los nombres se pueden falsificar.

> **nota**
>
> Activar el enlace directo en el dron necesita una cuenta de administrador en UAVcast-Pro. El enlace queda desactivado en un dron que no tenga una.

## Añadir un vehículo

Haz clic en **Añadir vehículo** para volar más de un vehículo a la vez. Los vehículos ya conectados siguen conectados. El nuevo se une a la flota por sí solo, por su propio enlace: un Connect ID en la pestaña UAVcast, o un puerto UDP, una dirección TCP o un puerto USB en la pestaña Local.

Cada vehículo necesita su propio enlace. Si dos vehículos comparten un ID de sistema, MavCraft te ofrece dar a uno de ellos un ID nuevo, lo que reinicia el autopiloto de ese dron. El dron debe estar desarmado antes.

## La tarjeta de estado

![La tarjeta de estado con conexión activa: una etiqueta Conectado con un botón Desconectar, un botón para guardar y Añadir vehículo, y una fila de enlace UDP con su menú ⋯](https://docs.uavmatrix.com/img/mavcraft/connections-status.webp)

La tarjeta de estado de arriba muestra cuántos enlaces están abiertos y cuántos vehículos están OK, esperando o perdidos. Cada enlace es una fila:

- **Filtrar vehículos** busca un vehículo por nombre o por enlace.
- El menú **⋯** de una fila tiene las acciones de ese enlace, como copiar el Connect ID o cerrar el enlace.
- **Haz doble clic** en un nombre para cambiarlo.
- **Desconectar todo** cierra todos los enlaces.

## Flotas guardadas

![La sección Flotas guardadas con una flota llamada Equipo de levantamiento, tres enlaces, y botones para guardarla en un archivo, eliminarla y abrirla, y Abrir archivo de flota](https://docs.uavmatrix.com/es/img/mavcraft/settings/link-fleets.webp)

**Flotas guardadas** guarda un conjunto de enlaces con un solo nombre, para abrir varios vehículos juntos. Conecta tus drones y pulsa el botón de guardar junto a **Añadir vehículo**. Haz clic en **Abrir** para volver a conectarte a todos, o guarda la flota en un archivo y ábrelo en otro equipo.

## Tu posición

![La sección Tu posición: fuente GPS en serie/USB, puerto serie, velocidad 9600, Sin posición aún y Posición perdida tras 3 segundos](https://docs.uavmatrix.com/es/img/mavcraft/settings/link-position.webp)

Indica a MavCraft dónde estás **tú**. La función **Sígueme** y los rastreadores de antena lo necesitan. Elige una **Fuente**:

- **GPS en serie/USB:** un receptor GPS conectado a este equipo.
- **NMEA por TCP** o **UDP:** una app del móvil que comparte su GPS por Wi-Fi.
- **Ubicación de este equipo:** es fácil, pero a menudo solo es precisa a decenas de metros.

**Posición perdida tras** es el tiempo que espera Sígueme a una nueva posición antes de que el vehículo se detenga y mantenga la posición.

## Demo

![La sección Demo del panel Conexiones: un botón Iniciar modo demo y un botón que abre más simuladores, con una breve descripción](https://docs.uavmatrix.com/img/mavcraft/connections-demo.webp)

**Demo** inicia cuatro drones simulados que vuelan una misión por sí solos, con vídeo, avisos y tráfico aéreo simulado. Aquí no se usa hardware real. Puedes tomar el control en cualquier momento: cambiar de modo, armar o subir una misión. Conectar un vehículo real termina la demo.

- **Iniciar modo demo** inicia la demo de cuatro drones.
- En **Más simuladores** puedes iniciar un solo simulador de ArduCopter o de PX4, un enjambre de 2 a 20 multirrotores, o un vuelo de globo o de cohete.
- En un enjambre, elige el número de multirrotores, la disposición en el suelo (línea, cuadrícula o círculo) y la separación entre ellos, de 3 a 50 m.

La demo se identifica en todas partes donde se ejecuta. Deténla desde el mismo lugar.

## Avanzado

**Avanzado** contiene los ajustes que casi nadie cambia.

### Estación de control

![Los ajustes de estación de control: ID de sistema MAVLink 255, Emitir heartbeat activado y Solo visualización en este dispositivo desactivado](https://docs.uavmatrix.com/es/img/mavcraft/settings/link-ground-station.webp)

- **ID de sistema MAVLink:** el ID con el que envía esta app, de 1 a 255. El 255 es el ID habitual de una estación de control. Usa otro cuando dos estaciones de control manden sobre el mismo vehículo.
- **Emitir heartbeat:** avisa al vehículo de que hay una estación de control. La [failsafe de GCS](https://docs.uavmatrix.com/es/mavcraft/settings/safety/#gcs-link) lo necesita.
- **Solo visualización en este dispositivo:** impide que esta app envíe nada que cambie el vehículo. En un enlace UDP o TCP normal, solo MavCraft lo aplica, no el vehículo.

### Reenvío de MAVLink

![Los ajustes de reenvío de MAVLink: Activar desactivado y nombre de host localhost:14445](https://docs.uavmatrix.com/es/img/mavcraft/settings/link-forwarding.webp)

Envía todo lo que manda el vehículo a otro programa, por ejemplo QGroundControl o tu propio script. Escribe la dirección y el puerto del programa en **Nombre del host**.

```python
from pymavlink import mavutil

link = mavutil.mavlink_connection("udpin:0.0.0.0:14445")
link.wait_heartbeat()
print("Vehicle", link.target_system)
```

### Cursor-on-Target (TAK)

![Los ajustes de Cursor-on-Target: Enviar vehículos desactivado, dirección 239.2.3.1:6969, indicativo UAV y Mostrar como amigo](https://docs.uavmatrix.com/es/img/mavcraft/settings/link-cot.webp)

Muestra tus vehículos en el mapa de ATAK, WinTAK e iTAK.

1. Activa **Enviar vehículos**.
2. Deja la dirección `239.2.3.1:6969` si los dispositivos TAK están en la misma red. Si no, escribe la dirección de un dispositivo TAK, o la de la entrada UDP de un servidor TAK.
3. Elige el **Indicativo**. Al indicativo se añade el ID del vehículo, por ejemplo UAV-1.

### Tasas de telemetría

![Los ajustes de tasas de telemetría: tasas Auto, unos 3,7 kB/s desde el vehículo](https://docs.uavmatrix.com/es/img/mavcraft/settings/link-rates.webp)

Con qué frecuencia envía el vehículo sus datos. **Auto** es lo adecuado para la mayoría de enlaces. Elige **Personalizado** para una radio lenta, y baja las tasas hasta que la estimación quepa. Una radio a 57600 baudios transporta unos 5 kB/s. **Vehículo** deja las tasas tal como las tiene el vehículo.

### Firma de mensajes

![Los ajustes de firma de mensajes: un campo de frase de contraseña con Generar clave y Clave aleatoria, la clave, Enviar clave al vehículo, Quitar clave del vehículo, Firmar mis enlaces y Aceptar mensajes sin firmar](https://docs.uavmatrix.com/es/img/mavcraft/settings/link-signing.webp)

Con la firma activada, solo una estación de control con la misma clave puede dar órdenes al vehículo.

1. Conéctate por un enlace de confianza, como USB.
2. Escribe una frase de contraseña y haz clic en **Generar clave**, o haz clic en **Clave aleatoria**.
3. Haz clic en **Enviar clave al vehículo**.
4. Activa **Firmar mis enlaces** y vuelve a conectarte.

La misma frase de contraseña genera la misma clave en Mission Planner. Guarda una copia. Si pierdes la clave, conéctate a un vehículo ArduPilot por USB, que funciona sin ella, y quita la clave allí.

Source: https://docs.uavmatrix.com/es/mavcraft/connections/
