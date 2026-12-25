# Controles de vuelo

> Usa el gadget Controles de vuelo de la vista Volar de MavCraft GCS para pausar o continuar un vehículo, cambiar su altitud o velocidad, abortar un aterrizaje y reanudar una misión detenida.

MavCraft GCS está en fase alfa. Espera errores y prueba los comandos en vuelo con cuidado antes de depender de ellos.

El gadget **Controles de vuelo** es una pequeña fila de botones de vuelo en la vista Volar. Actúa sobre los vehículos que hayas seleccionado en el panel [Flota](https://docs.uavmatrix.com/es/mavcraft/fleet/), o sobre el vehículo activo si no hay ninguno seleccionado.

## El gadget Controles de vuelo

![La fila de Controles de vuelo: un botón Pausar en naranja, un botón de altitud que muestra 42 m con una flecha hacia arriba y hacia abajo, y un botón de velocidad que muestra 6,5 m/s con un indicador. La fila tiene un fondo oscuro y redondeado](https://docs.uavmatrix.com/img/mavcraft/flight-controls-row.webp)

La fila es un gadget de la vista Volar. Está en la esquina superior derecha, justo a la izquierda de **+ Gadget**, y la vista Volar empieza con ella una sola vez. Sus botones muestran valores en vivo: la altitud y la velocidad del vehículo que controlas.

- Quítala como cualquier gadget. Para volver a añadirla, elige **Gadget** y luego **Controles de vuelo**. Hay una fila por vista Volar.
- Muévela, dale estilo o bloquéala como cualquier otro gadget. La fila toma su ancho de sus botones y no se puede redimensionar.
- Haz clic con el botón derecho en la fila y elige **Editar controles de vuelo** para añadir, quitar o arrastrar botones. También puedes añadir tus propios botones de acción, que se confirman igual que en un panel de control.
- Cada tipo de vehículo tiene su propia lista: multirrotores, aviones, aviones VTOL, rovers y barcos, submarinos y otros vehículos. **Restablecer para ...** devuelve una lista a sus valores predeterminados.

La fila muestra los controles integrados de abajo. Un control aparece solo cuando los vehículos seleccionados pueden usarlo.

| Control | Se muestra cuando | Funciona cuando |
| --- | --- | --- |
| Pausar, y luego Continuar | El vehículo tiene un modo Mantener | Pausar: está armado y no pausado. Continuar: está pausado |
| Altitud | El vehículo puede cambiar de altitud | Está armado y volando |
| Velocidad | El vehículo puede cambiar de velocidad | Está armado |
| Radio | El vehículo es un avión | Siempre |
| Abortar aterrizaje | El vehículo activo vuela un aterrizaje de una misión | Siempre |

## Pausar y continuar

![La fila de Controles de vuelo mientras un vehículo está pausado: el botón Pausar se ha cambiado por un botón naranja Continuar con un icono de reproducir, seguido del botón de altitud que muestra 42 m y del botón de velocidad que muestra 6,5 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-paused.webp)

**Pausar** detiene los vehículos seleccionados donde están. En una misión, **Continuar** retoma la misión. Mientras un vehículo está pausado, su botón Pausar se convierte en **Continuar**, y el botón se queda resaltado.

Cuando el modo de vuelo del vehículo puede detenerse en el sitio, Pausar lo mantiene en ese modo. En otros modos, Pausar cambia el vehículo a su modo Mantener. Continuar pide una vista previa y un deslizamiento, como los demás comandos que se envían al vehículo.

Pausar pide un segundo clic de forma predeterminada. Puedes cambiarlo en **Editar controles de vuelo**.

## Cambiar altitud

![El panel Cambiar altitud: una lectura Ahora 42 m, un botón menos, un campo con 42 y la unidad m, un botón más, la línea Sobre casa, y un botón naranja que dice Ir a 42 m](https://docs.uavmatrix.com/img/mavcraft/flight-controls-altitude.webp)

Haz clic en el botón de altitud para abrir **Cambiar altitud**. El panel muestra la altitud actual como **Ahora**, y el objetivo sobre casa en la unidad que usas. Ajústalo con los botones **−** y **+**, o escríbelo, y luego pulsa **Ir a** la nueva altura. Cuando el objetivo es la altitud actual, el panel lo indica y el botón queda desactivado.

Con varios vehículos seleccionados, el panel parte del más alto. La orden pasa por la misma vista previa que los demás comandos de la flota, así que puedes revisar cada vehículo antes de deslizar para enviar.

La altitud también puede avanzar un paso fijo con cada clic, en lugar de abrir el panel. Para ello, elige **Pasos** en **Editar controles de vuelo**.

## Cambiar velocidad

![El panel Velocidad sobre el suelo: una lectura Ahora 6,5 m/s, un botón menos, un campo con 7 y la unidad m/s, un botón más, y un botón naranja que dice Fijar 7 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-speed.webp)

Haz clic en el botón de velocidad para abrir el panel de velocidad. Se titula **Velocidad sobre el suelo** en la mayoría de vehículos, o **Velocidad aerodinámica** en los aviones, y muestra el valor actual como **Ahora**. Fija el objetivo con **−** y **+**, o escríbelo, y luego pulsa **Fijar** con la nueva velocidad.

Un cambio de velocidad solo se aplica en Auto o Guided. En cualquier otro modo, la vista previa avisa de que *No se aplica en ...*, así que cambia primero el modo.

## Radio (aviones)

El botón **Radio** aparece solo en los aviones. Fija el radio del círculo que vuelan los aviones al esperar en círculo, en Loiter, Guided, Regreso y en las esperas de misión. Fíjalo también antes del despegue.

## Orbitar aquí

**Orbitar aquí** no está en la fila. Haz clic con el botón derecho en un punto del mapa y elige **Orbitar aquí…**. Una tarjeta pide el radio, la dirección, la velocidad y la altitud, y un círculo en el mapa muestra la órbita, que puedes arrastrar para cambiar su tamaño.

Solo los vehículos que pueden dar vueltas alrededor de un punto lo ofrecen. En un copter, el stick de gas sigue subiendo y bajando en modo círculo, así que déjalo centrado mientras el vehículo orbita. La vista previa indica cuándo un vehículo vuela primero al centro en Guided y luego sale hacia el círculo.

## Abortar aterrizaje

**Abortar aterrizaje** aparece solo mientras el vehículo activo vuela la parte de aterrizaje de una misión. Es una aproximación fallida: el vehículo sube hasta la altitud de aborto del aterrizaje y vuelve a hacer el aterrizaje. Pide un segundo clic de forma predeterminada.

El botón solo se muestra para los vehículos que pueden hacer una aproximación fallida, como ArduPlane y QuadPlane.

## Reanudar misión

**Reanudar misión** es una tarjeta en la vista Volar. Aparece después de que una misión se haya detenido, por ejemplo tras Regreso, Aterrizar o un desarmado, y sigue dónde se detuvo el vehículo:

- Mientras el vehículo sigue armado, la tarjeta ofrece **Continuar misión en WP** y un número de punto de ruta.
- Cuando el vehículo está desarmado, eliges **Reanudar desde** un punto de ruta con un contador. Entonces la tarjeta puede **Subir misión desde WP** y decir *Arma el vehículo y luego inicia la misión*.
- Cuando el vehículo ha aterrizado tras el último punto de ruta, la tarjeta dice *Aterrizado tras el último punto de ruta* y pregunta si quieres quitar la misión del vehículo. **Mantener** la deja ahí.

Reanudar omite los puntos de ruta ya volados y mantiene los ajustes de despegue, velocidad y cámara del plan.

Source: https://docs.uavmatrix.com/es/mavcraft/flight-controls/
