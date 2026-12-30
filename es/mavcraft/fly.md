# Vista Volar

> Usa la vista Volar de MavCraft GCS: el HUD y sus opciones, el editor del diseño del HUD, los menús del clic derecho en el mapa, el HUD y los vehículos, y las líneas de dirección, etiquetas y espacio aéreo del mapa.

La vista Volar es donde miras y controlas un vehículo. El mapa ocupa toda la pantalla. El HUD está en un panel arriba a la izquierda, y la franja de mensajes recorre la parte inferior. La barra superior muestra el nombre del vehículo, el firmware, el estado de armado, el modo de vuelo, la posición GPS, la batería y el enlace.

![La vista Volar con un copter conectado: HUD arriba a la izquierda, mapa, franja de telemetría abajo a la izquierda y las pestañas de los paneles a la derecha](https://docs.uavmatrix.com/img/mavcraft/fly-main.webp)

- **Barra izquierda:** cambia entre Volar, Planificar, Configuración, Params y Herramientas. Registros, App y Ayuda están abajo.
- **Barra derecha:** abre los paneles de ajustes del vehículo. Consulta [Paneles de ajustes](https://docs.uavmatrix.com/es/mavcraft/settings/).
- **Franja de telemetría:** altitud, velocidad sobre el suelo, ascenso, rumbo, distancia a casa, punto de ruta, acelerador y corriente. Desactívala en **Mapa › Franja de telemetría** si quieres un mapa más despejado.
- **Controles de vuelo** y **Gadget** (arriba a la derecha) añaden tus propios instrumentos. Consulta [Gadgets](https://docs.uavmatrix.com/es/mavcraft/gadgets/).
- **Mapa o vídeo en la vista principal:** haz doble clic en el HUD o en el panel de vídeo para intercambiarlo con la vista principal.

## HUD

El HUD es la pantalla de cabina: horizonte artificial, escalera de cabeceo, cinta de rumbo, cintas de velocidad y altitud, y los elementos de estado. Arrástralo para moverlo, y arrastra una esquina para cambiar su tamaño. Haz clic con el botón derecho para abrir su menú.

Fija el HUD a un vehículo con **Mantener el HUD en este vehículo** (en el menú del clic derecho del vehículo), para que elegir otro vehículo no lo mueva.

### Opciones del HUD

Haz clic con el botón derecho en el HUD (o en el vídeo) para abrir su menú:

| Opción | Qué hace |
| --- | --- |
| **Superposición del HUD: Completo, Mínimo, Desactivado** | Cuánto del HUD se dibuja sobre el vídeo. |
| **Vista principal: Mapa o Vídeo** | Qué vista ocupa la pantalla. |
| **Editar diseño del HUD…** | Mueve, redimensiona, oculta o cambia el estilo de cada elemento. Ver abajo. |
| **Elementos de usuario** | Añade valores de telemetría extra al HUD. |
| **Color del cielo y del suelo** | Cambia los dos colores del horizonte, o restablécelos. |
| **Voltaje por celda de batería** | Muestra los voltios por celda: desactivado, automático según el voltaje, o un número de celdas fijado. |
| **Visión sintética** | Muestra el terreno detrás del HUD, con el mapa superpuesto. |
| **Mostrar iconos** | Muestra u oculta las barras de enlace y los marcadores de casa y de punto de ruta. |
| **Cintas de velocidad y altitud** | Velocidad sobre el suelo o aerodinámica, y altitud sobre casa o sobre el nivel del mar. |
| **Elementos del HUD** | Muestra u oculta cada elemento: rumbo, velocidad, altitud, conexión, error de rumbo cruzado, alabeo y cabeceo, GPS, batería, batería 2, EKF, vibración, estado de prearmado, ángulo de ataque, viento, reloj y mensajes del autopiloto. |
| **Intercambiar mapa y vídeo** | Intercambia las vistas (pulsa **V**). |
| **Pantalla completa** | Llena la ventana con el HUD o el vídeo. |

El menú también tiene **Vídeo** (elige una fuente, grábala o ábrela en su propia ventana), **Estadísticas del flujo** y **Toca para apuntar el cardán**. Se explican en la pestaña Vídeo de [Paneles de ajustes](https://docs.uavmatrix.com/es/mavcraft/settings/#video).

### Editor del diseño del HUD

Elige **Editar diseño del HUD…** para cambiar el HUD. Cada tipo de vehículo tiene su propio diseño: multirrotor, helicóptero, avión, avión VTOL, rover, barco, submarino y otro. Tu primer cambio da a ese tipo su propio diseño. Sin vehículo conectado, el editor muestra valores de ejemplo.

- **Mueve** un elemento arrastrándolo. **Redimensiona** desde una esquina. Mantén pulsada **Alt** para colocarlo sin ajustarse a la cuadrícula.
- **Oculta** un elemento con **Supr** o con el icono del ojo en la lista **Elementos**.
- **Deshacer** y **rehacer** con **Ctrl+Z** y **Ctrl+Mayús+Z**.
- Para cada elemento puedes fijar su color, opacidad, fondo, tamaño, grosor de línea, contorno y el tamaño y grosor del texto. La escalera de cabeceo tiene ajustes de separación, rango, arco de alabeo y marcas.
- **Copiar a…** aplica este diseño a otros tipos de vehículo. **Exportar** guarda el diseño en un archivo, e **Importar** carga uno.
- **Restablecer valores predeterminados** devuelve cada elemento a su posición original para ese tipo de vehículo.
- **Añadir valor…** pone cualquier valor de telemetría en el HUD.

Pulsa **Listo** para salir del editor.

![El editor del diseño del HUD para un multirrotor, con la lista Elementos a la derecha](https://docs.uavmatrix.com/es/assets/images/hud-editor-59a3ebfb04838abf185f135ee482b21d.webp)

![El menú del clic derecho del HUD](https://docs.uavmatrix.com/es/assets/images/hud-menu-3b5f5cbbaaa982d950c8984bd23869b6.webp)

## Clic derecho en el mapa

Haz clic con el botón derecho en cualquier punto del mapa. La parte superior del menú muestra las coordenadas, y la altura y el rumbo desde el vehículo. Los elementos que necesitan un vehículo en vuelo aparecen en gris hasta que haya uno conectado.

| Opción | Qué hace |
| --- | --- |
| **Volar hasta aquí** | Envía el vehículo a este punto, manteniendo su altitud. Vista previa primero. |
| **Volar hasta aquí a altitud…** | Lo mismo, a una altitud que tú eliges. |
| **Volar a coordenadas…** | Escribe una posición a la que volar. |
| **Orbitar aquí…** | Da vueltas alrededor de este punto: radio, dirección, velocidad y altitud. Arrastra el tirador del mapa para cambiar el radio. |
| **Despegar…** | Despega y elige la altitud. Vista previa primero. |
| **Apuntar la cámara aquí** | Orienta el vehículo y el cardán hacia este punto. **Apuntar la cámara a coordenadas…** hace lo mismo con una posición escrita. |
| **Tomar foto ahora** y **Cardán** | Dispara la cámara, o mira directamente hacia abajo o hacia delante. **Dejar de apuntar** borra el objetivo. |
| **Huella de la cámara** | Dibuja lo que ve la cámara, y una huella por foto para comprobar el solapamiento. |
| **Fijar casa** | Fija la casa aquí, o fija el origen EKF para volar sin GPS. |
| **Saltar a elemento de misión** | Continúa la misión desde uno de sus elementos. |
| **Puntos de interés** | Añade un punto aquí, borra puntos, o guárdalos y cárgalos como archivo. |
| **Medir distancia desde aquí** | Haz clic para fijar el punto final. Haz clic de nuevo o pulsa **Esc** para borrar. |
| **Copiar coordenadas** | Copia la posición en grados decimales o en grados, minutos y segundos. |
| **Distancia a la geovalla** | Dibuja un anillo a la distancia de la geovalla alrededor de casa. |
| **Simular aquí** | Inicia un simulador de ArduPilot con casa en este punto. |

![El menú del clic derecho en el mapa sin vehículo conectado](https://docs.uavmatrix.com/es/assets/images/map-menu-46186684e4bb565df32594d26fe7e636.webp)

## Clic derecho en un vehículo

Haz clic con el botón derecho en un vehículo de la lista de la flota para abrir su menú. Sus elementos incluyen **Mostrar en el mapa**, **Activar**, **Anclar HUD**, **Configuración**, **Parámetros**, **Vídeo**, **Nombre y color**, el estilo y el tamaño del icono, **Etiquetas de vehículos** y la agrupación.

## Superposiciones del mapa

La pestaña **Mapa** del borde derecho controla lo que se dibuja en el mapa. Consulta [Paneles de ajustes › Mapa](https://docs.uavmatrix.com/es/mavcraft/settings/#map) para la lista completa. Las superposiciones más usadas son:

- **Líneas de dirección:** cada línea tiene su propio color y solo se muestra cuando es útil.

  - **Rumbo** (rojo): hacia dónde apunta la nariz.
  - **Navegación** (verde, mientras está armado): el rumbo que quiere el autopiloto.
  - **Punto de ruta** (naranja, mientras está armado): el rumbo hacia el punto de ruta actual.
  - **Rumbo sobre el suelo** (negro, por encima de 1 m/s): la dirección en la que se mueve realmente el vehículo.
  - **Giro** (cian): el arco que recorre el vehículo a su velocidad y alabeo actuales.

- **Leyenda:** una pequeña clave que nombra el color de cada línea. Puedes ocultarla sin ocultar las líneas.

- **Flecha de viento:** la dirección y la velocidad del viento junto al vehículo, según su propia estimación de viento.

- **Otros vehículos:** dibuja líneas también en otros vehículos de la flota: desactivado, seleccionados o todos.

- **Etiquetas de vehículos:** muestra una etiqueta encima de cada vehículo con su nombre, modo, altitud, velocidad, batería o enlace. Elige **Desactivado**, **Flota** o **Siempre**.

- **Espacio aéreo y aeropuertos:** muestra los aeropuertos y sus anillos, y comprueba las misiones frente a ellos. Los datos del espacio aéreo necesitan una clave de openAIP, y la lista de aeropuertos se descarga al usarla por primera vez.

- **Mapa base:** elige el proveedor, el tipo de calle o satélite, y un estilo oscuro cuando el proveedor lo tenga.

> **Teselas del mapa**
>
> El mapa base carga las teselas del proveedor que elijas. Si no tienes conexión a internet, descarga una zona sin conexión en **Mapa › Mapas sin conexión** antes de salir, o usa un servidor de teselas propio.

Source: https://docs.uavmatrix.com/es/mavcraft/fly/
