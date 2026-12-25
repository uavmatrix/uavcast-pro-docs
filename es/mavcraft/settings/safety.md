# Seguridad

> Configura qué hace tu vehículo ArduPilot o PX4 con batería baja, radiocontrol perdido o estación terrestre perdida, además de la altitud de regreso, la velocidad de aterrizaje y la geovalla, en MavCraft GCS.

La pestaña **Seguridad** del borde derecho configura lo que hace el vehículo por sí solo cuando algo sale mal. Estos ajustes son parámetros del vehículo, así que siguen funcionando cuando MavCraft está cerrado.

Un valor se envía al vehículo en cuanto lo cambias. Solo ves las secciones y los ajustes que tiene tu vehículo. Las imágenes muestran un multirrotor con ArduPilot. **Mostrar todos los parámetros** abre la lista completa en Params.

> **Pruébalo antes de confiar en ello**
>
> Después de un cambio, compruébalo en tierra con las hélices quitadas del dron, o vuela primero en el [simulador](https://docs.uavmatrix.com/es/mavcraft/simulator/).

## Batería

![La sección Batería: voltaje bajo de 14 V con acción RTL, voltaje crítico de 13.2 V con acción Aterrizar, capacidad baja desactivada y capacidad de 5200 mAh](https://docs.uavmatrix.com/es/img/mavcraft/settings/safety-battery.webp)

Hay dos niveles. **Bajo** debe dejar energía suficiente para volver a casa. **Crítico** es la última oportunidad para aterrizar.

- **Voltaje bajo** y **Acción de nivel bajo:** normalmente **RTL**.
- **Voltaje crítico** y **Acción crítica:** normalmente **Aterrizar**.
- **Capacidad baja:** también cuenta como nivel bajo cuando quedan menos mAh que este valor. 0 lo desactiva.
- **Capacidad:** el tamaño de la batería en mAh.

Un punto de partida habitual para LiPo es 3,5 V por celda para bajo y 3,3 V para crítico. Con 4 celdas, eso son 14,0 V y 13,2 V. Consulta la hoja de datos de tu batería.

En PX4, los niveles se expresan en porcentaje: **Bajo**, **Crítico** y **Umbral de emergencia**.

## Radiocontrol

![La sección Radiocontrol: Acción de radiocontrol RTL y Radio PWM de 975 µs](https://docs.uavmatrix.com/es/img/mavcraft/settings/safety-radio.webp)

Lo que hace el vehículo cuando se pierde la señal de la emisora.

- **Acción de radiocontrol:** normalmente **RTL**.
- **Radio PWM:** la señal cuenta como perdida cuando el acelerador está por debajo de este valor. Ponlo al menos 10 µs por debajo de tu acelerador más bajo, y por encima de lo que envía el receptor cuando ha perdido la emisora.

En PX4, **Tiempo de pérdida de radiocontrol** es el tiempo que debe faltar la señal.

## Enlace GCS

![La sección Enlace GCS: Acción GCS RTL y Tiempo límite GCS de 5 segundos](https://docs.uavmatrix.com/es/img/mavcraft/settings/safety-gcs.webp)

Lo que hace el vehículo cuando ya no recibe MavCraft.

- **Acción GCS:** qué hacer. Actívala cuando vueles sin emisora, por ejemplo por 4G.
- **Tiempo límite GCS:** cuántos segundos esperar. Una red móvil puede tener cortes breves, así que 5 segundos o más evita falsas alarmas.

> **nota**
>
> Con esto activado, cerrar MavCraft o su enlace en vuelo también activa la acción.

## EKF

![La sección EKF: Acción EKF Aterrizar y Umbral EKF 0.8](https://docs.uavmatrix.com/es/img/mavcraft/settings/safety-ekf.webp)

El EKF calcula dónde está el vehículo. Cuando deja de estar seguro, por ejemplo con un GPS malo o una brújula alterada, se activa esta acción. Mantén el umbral en 0.8, salvo que sepas por qué lo cambias.

## Regreso

![La sección Regreso: altitud de regreso de 30 m, velocidad de regreso 0, mantener posición en casa 5 segundos y velocidad de aterrizaje de 0.5 m/s](https://docs.uavmatrix.com/es/img/mavcraft/settings/safety-return.webp)

- **Altitud de regreso:** el vehículo sube a esta altura antes de volar a casa. Ponla más alta que todos los árboles, mástiles y edificios que te rodean.
- **Velocidad de regreso:** 0 usa la velocidad normal del vehículo.
- **Mantener posición en casa:** cuánto tiempo espera sobre casa antes de aterrizar.
- **Velocidad de aterrizaje:** la velocidad de la última parte del aterrizaje.

## Geovalla

![La sección Geovalla: Geovalla activada, altitud máxima de 100 m, radio de 300 m y acción de geovalla RTL o Aterrizar](https://docs.uavmatrix.com/es/img/mavcraft/settings/safety-fence.webp)

Un límite en el que el vehículo da media vuelta.

- **Geovalla:** activada o desactivada.
- **Altitud máxima** y **Radio:** medidos desde casa.
- **Acción de geovalla:** lo que ocurre cuando llega a ese límite.

Para dibujar zonas de permanencia y zonas de exclusión en el mapa, usa la pestaña **Geovalla** en [Planificar](https://docs.uavmatrix.com/es/mavcraft/plan/).

## Offboard (PX4)

![La sección Offboard en un vehículo PX4: Acción por pérdida de Offboard en modo Position](https://docs.uavmatrix.com/es/img/mavcraft/settings/px4-offboard.webp)

Lo que hace un vehículo PX4 cuando el ordenador acompañante que lo pilota en modo Offboard deja de responder.

## Otros autopilotos

Algunos controladores de vuelo se presentan como ArduPilot o PX4, pero usan sus propios nombres de parámetros. Entonces MavCraft muestra los parámetros que parecen relacionados con la seguridad. Lee el manual del controlador de vuelo antes de cambiarlos.

Source: https://docs.uavmatrix.com/es/mavcraft/settings/safety/
