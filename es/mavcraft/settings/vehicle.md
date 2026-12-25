# Vehículo, Salidas y Prevuelo

> Arma, despega, cambia el modo de vuelo y revisa el estado del vehículo en MavCraft GCS. Mueve servos y relés, usa las funciones auxiliares de RC y configura la lista de comprobación de prevuelo.

Estas tres pestañas del borde derecho sirven para el vehículo que tienes delante.

## Acciones

![La sección Acciones del cajón Vehículo: Desliza para armar, Armar y despegar a 10 m, Armar e iniciar misión, RTL, Aterrizar, Altitud de despegue de 10 m y Velocidad sobre el suelo con un botón Fijar](https://docs.uavmatrix.com/es/img/mavcraft/settings/vehicle-actions.webp)

- **Desliza para armar:** arrastra el control hasta el otro extremo. Desliza otra vez para desarmar.
- **Armar y despegar:** arma y sube a la **Altitud de despegue** que fijas debajo de los botones.
- **Armar e iniciar misión:** vuela la misión que está en el vehículo.
- **RTL** regresa a casa. **Aterrizar** aterriza donde está el vehículo.
- **Velocidad sobre el suelo:** cambia la velocidad durante el vuelo.

> **peligro**
>
> Los motores pueden arrancar en cuanto el vehículo esté armado. Mantén a las personas lejos de las hélices, y quita las hélices del dron cuando hagas pruebas en el banco.

## Modos de vuelo

![La sección Modos de vuelo con un botón por modo, como Stabilize, Guided, Loiter y RTL](https://docs.uavmatrix.com/es/img/mavcraft/settings/vehicle-modes.webp)

Haz clic en un modo para cambiar a él. La lista muestra los modos que tiene este vehículo. Mientras el vehículo está armado, MavCraft pregunta antes de cambiar a un modo que necesita los mandos del piloto.

## Estado del vehículo

![La sección Estado del vehículo: RC OK, varianza EKF 0.10, vibración, carga de CPU y calidad del enlace, con valores buenos en verde](https://docs.uavmatrix.com/es/img/mavcraft/settings/vehicle-health.webp)

- **Varianza EKF:** lo seguro que está el autopiloto de su posición. Verde es bueno. ArduPilot avisa a partir de 0.8.
- **Vibración:** en los tres ejes, en m/s². Debe quedar por debajo de 30.
- **Carga de CPU** del controlador de vuelo.
- **Enlace:** mensajes por segundo, y cuántos se han perdido.

## Configuración y calibración

![La sección Configuración y calibración con botones para cada página de configuración, y Reiniciar vehículo](https://docs.uavmatrix.com/es/img/mavcraft/settings/vehicle-setup.webp)

Cada botón abre una página de **Configuración**, como la del bastidor, la brújula, el radiocontrol o la prueba de motores. **Reiniciar vehículo** reinicia el controlador de vuelo. Solo funciona cuando el vehículo está desarmado.

## Salidas

La pestaña **Salidas** mueve servos y activa relés a mano, por ejemplo para una pinza, una luz o un disparador de cámara.

> **aviso**
>
> Las salidas que mueven motores o superficies de control pueden mover el vehículo. MavCraft las oculta hasta que haces clic en **+4 salidas de motor**, y pregunta antes de enviarles algo o mientras el vehículo está armado. Quita las hélices antes de probar.

### Salidas de servo

![La sección Salidas de servo: una fila por salida con los botones Bajo, Medio, Alto y Alternar. La salida 9 se llama Pinza y la salida 10 Luces](https://docs.uavmatrix.com/es/img/mavcraft/settings/outputs-servos.webp)

- **Bajo**, **Medio** y **Alto** envían ese valor PWM. **Alternar** va a Bajo o a Alto, el que esté más lejos.
- Haz clic en el lápiz para **dar nombre a una salida** y fijar sus valores Bajo y Alto. Empiezan en 1100 y 1900 µs, y se guardan para este vehículo.
- ArduPilot solo permite mover las salidas que no están asignadas, o que son de paso de RC, pinza o pulverizador. Las demás aparecen marcadas como **en uso**.

### Relés

![La sección Relés con un relé llamado Foco y los botones Apagado, Encendido y Alternar](https://docs.uavmatrix.com/es/img/mavcraft/settings/outputs-relays.webp)

Una fila por cada relé configurado en el vehículo. Haz clic en el lápiz para ponerles nombre.

¿No hay relés en la lista? Configura la función y el pin de un relé en Params, por ejemplo:

```text
RELAY1_FUNCTION  1
RELAY1_PIN       54
```

### Funciones auxiliares

![La sección Funciones auxiliares con filas para Camera Trigger, Gripper, Fence Enable y Relay2 On/Off, cada una con Bajo, Medio y Alto](https://docs.uavmatrix.com/es/img/mavcraft/settings/outputs-aux.webp)

Ejecuta una de las funciones auxiliares RC de ArduPilot sin un interruptor en el transmisor. Elige una función de la lista y haz clic en **Bajo**, **Medio** o **Alto**, como si movieras el interruptor. Haz clic en **+** para añadir una fila. Las filas se guardan para este vehículo.

### Salidas de PX4

![La sección Actuadores Offboard en un vehículo PX4: Actuador 1 en MAIN 5 y Actuador 2 en MAIN 6, con Bajo, Medio y Alto](https://docs.uavmatrix.com/es/img/mavcraft/settings/px4-actuators.webp)

En PX4 puedes mover las salidas que están configuradas como **Offboard Actuator Set 1** hasta **6**. Configura antes esa función en **Setup › Actuators**. **Salidas en vivo** muestra el valor de cada salida en este momento.

## Prevuelo

La pestaña **Prevuelo** muestra tu lista de comprobación, con una lista aparte para multirrotores, aviones, VTOL y rovers. MavCraft elige la lista que corresponde al vehículo conectado. El contador de arriba indica cuántos puntos se han superado.

### Comprobaciones del autopiloto

![La sección Comprobaciones del autopiloto: No se puede armar, con Brújula no calibrada en rojo y un enlace Corregir](https://docs.uavmatrix.com/es/img/mavcraft/settings/preflight-autopilot.webp)

Lo que dice el propio autopiloto sobre el armado. Si no puede armarse, cada motivo aparece aquí, y **Corregir** abre la página donde puedes solucionarlo.

### Comprobaciones automáticas

![La sección Automáticas: fijación GPS, satélites, batería, EKF y otras comprobaciones con un punto verde, amarillo o rojo, el valor actual y el límite](https://docs.uavmatrix.com/es/img/mavcraft/settings/preflight-automatic.webp)

MavCraft lee estos valores del vehículo. Verde significa que pasa, rojo que no pasa, y amarillo que todavía no hay información. El número gris de la derecha es el límite. Haz clic en el lápiz de la parte superior del cajón para cambiar los límites, o para añadir y quitar comprobaciones.

### Comprobaciones manuales

![La sección Manuales: una lista de casillas, como Hélices bien sujetas y sin daños, y Batería sujeta con correa](https://docs.uavmatrix.com/es/img/mavcraft/settings/preflight-manual.webp)

Cosas que solo tú puedes ver. Márcalas mientras das una vuelta alrededor del vehículo. Las marcas se borran después de cada vuelo. Usa el lápiz para escribir tus propios puntos.

### Opciones

![La sección Opciones con Avisar al armar activado](https://docs.uavmatrix.com/es/img/mavcraft/settings/preflight-options.webp)

**Avisar al armar** pregunta primero si deslizas para armar con puntos abiertos. Nunca impide armar.

Source: https://docs.uavmatrix.com/es/mavcraft/settings/vehicle/
