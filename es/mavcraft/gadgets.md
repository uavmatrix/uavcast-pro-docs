# Gadgets

> Añade gadgets a la vista Volar de MavCraft GCS, usa los Valores rápidos, cambia el aspecto de un gadget y crea un panel de control con tus propios botones de acción.

Los gadgets son instrumentos que colocas en la vista Volar: un cuadrante, un número, una barra, una gráfica, un conjunto de Valores rápidos o un panel de control con tus propios botones. Puedes mover, redimensionar, bloquear y sacar en ventana cualquier gadget.

## Añadir un gadget

![El menú Gadget: paneles listos como Panel de control y Batería, Paneles guardados y Cabinas, una lista de Sugeridos con sus tipos de valor, y el formulario Personalizado con los tipos Cuadrante, Número, Barra y Gráfica](https://docs.uavmatrix.com/img/mavcraft/gadget-add.webp)

1. Haz clic en **Gadget** arriba a la derecha de la vista Volar.

2. Elige en el menú:

   - **Panel de control**, **Controles de vuelo**, **Control de carga útil**, **Proximidad** y **Batería** son paneles listos para usar.
   - **Paneles guardados** y **Cabinas** guardan los paneles y tableros que hayas guardado antes.
   - **Sugeridos** muestra valores comunes, como Velocidad aerodinámica, Velocidad sobre el suelo, Altitud, Velocidad de ascenso y Voltaje de batería. Elige uno para añadirlo.
   - **Personalizado** añade cualquier valor. Busca uno, como `servo3` o `ekf vel`, luego elige el tipo: **Cuadrante**, **Número**, **Barra** o **Gráfica**, y elige **Añadir gadget**.

Haz clic con el botón derecho en un gadget para abrir su menú:

- **Editar…** cambia lo que muestra, su rango y sus niveles de aviso.
- **Estilo** y **Apariencia…** cambian su aspecto (ver abajo).
- **Duplicar**, **Bloquear posición**, **Abrir en su propia ventana** y **Quitar**.

Arrastra un gadget para moverlo. Un gadget bloqueado no se puede mover hasta que lo desbloquees.

## Valores rápidos

**Valores rápidos** es una pequeña lista de valores, uno por fila, que eliges tú. Úsala para vigilar los pocos números que más te importan.

- Añade un valor con **Añadir valor…**, o marca uno con una estrella en el panel **Estado**. Si marcas un valor en Estado, aparece aquí.
- Quita un valor con **Quitar valor**, y quita el gadget entero con **Quitar gadget**.
- Un gadget vacío dice *Añade un valor, o marca uno con una estrella en el panel Estado*.

## Apariencia

Haz clic con el botón derecho en un gadget y elige **Apariencia…** para cambiar su aspecto. El panel tiene estos ajustes:

![El panel Apariencia de un gadget de cuadrante, con los ajustes Fondo, Texto, Color y Escala, y los botones Restablecer y Aplicar a todos los gadgets en la parte inferior](https://docs.uavmatrix.com/img/mavcraft/gadget-appearance.webp)

- **Fondo:** opacidad, desenfoque, borde y sombra.
- **Texto:** muestra el nombre, contorno del texto, brillo del nombre, brillo del valor y tamaño del valor.
- **Color:** el color de acento, de los diez colores del panel (el naranja es el color del tema).
- **Escala:** números de escala, brillo y tamaño del texto de los ejes, y la pista.

Haz clic en **Restablecer** para volver al aspecto estándar. Haz clic en **Aplicar a todos los gadgets** para dar este aspecto a todos los gadgets, y a los nuevos.

## Panel de control

![El gadget de panel de control con sus botones predeterminados: Regreso, Aterrizar, Mantener, Iniciar misión, Armar y Desarmar](https://docs.uavmatrix.com/img/mavcraft/gadget-control-panel.webp)

Un panel de control es un grupo de botones que envían órdenes al vehículo. Úsalo para las acciones que repites: regreso, aterrizaje, mantener posición, iniciar una misión, armar, cambiar de modo o fijar una salida.

### Añadir y editar botones

Haz clic con el botón derecho en el panel y elige **Añadir botón**. Haz clic con el botón derecho en un botón para editarlo, duplicarlo, moverlo o quitarlo. Cada botón tiene:

- **Acción:** regreso, aterrizaje, mantener posición, iniciar misión, despegue, armar, desarmar, modo de vuelo, fijar servo, relé, función auxiliar, tomar foto o cambiar velocidad.
- **Etiqueta, icono y color**, y un título para el panel.
- **Confirmación:** cómo pide el botón confirmación antes de enviar. Elige **Inmediata**, **Pulsar dos veces** (haz clic y luego otra vez en un plazo de 3 segundos), **Mantener** (mantén pulsado hasta que el botón se llene) o **Deslizar** (desliza sobre el botón para enviar).

Algunas acciones siempre necesitan confirmación. Mientras el vehículo está armado, un botón puede pedir más.

Cada botón muestra por qué está desactivado cuando no se puede usar, por ejemplo *No hay ningún vehículo conectado*, *El vehículo no está armado* o *Este vehículo no tiene ese comando*.

### Botones y cambios de vehículo

Un botón está configurado para el vehículo para el que se creó. Si eliges otro tipo de vehículo, el botón muestra **Configurado para ..., no para este ...** y espera. Haz clic en él para reasignarlo, revisa los ajustes y pulsa **Listo** para usarlo en este vehículo.

Los paneles que creas se guardan en **Paneles guardados**, para que puedas añadirlos de nuevo después de cerrarlos.

## Controles de vuelo

**Controles de vuelo** es un panel listo para usar con los botones de vuelo habituales: Pausar, Altitud, Velocidad y tus propios botones. Es un buen punto de partida antes de crear tu propio panel de control.

Source: https://docs.uavmatrix.com/es/mavcraft/gadgets/
