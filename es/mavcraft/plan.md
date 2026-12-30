# Vista Planificar

> Crea una misión en la vista Planificar de MavCraft GCS, escríbela en el vehículo, inicia o reanuda la misión, revisa sus estadísticas, añade patrones de levantamiento y geovallas, y guarda su mapa en caché para volar sin conexión.

La vista Planificar es donde creas una misión: los puntos de ruta, el despegue, el aterrizaje y los elementos de regreso que vuela un vehículo. Ábrela con el botón **Planificar** de la barra izquierda.

> **Software alfa**
>
> MavCraft GCS está en fase alfa. Revisa cada misión en el mapa y en la lista antes de escribirla, y pruébala primero en el simulador.

## Resumen

![La vista Planificar: el mapa en la parte superior con una misión de seis elementos sobre imágenes de satélite de Mestia, Georgia, y la lista de misión en un panel debajo, con el botón Escribir y las pestañas Misión, Geovalla y Rally en la barra de herramientas](https://docs.uavmatrix.com/img/mavcraft/plan-overview.webp)

El mapa ocupa la parte superior de la pantalla. La **lista de misión** recorre la parte inferior: una fila por elemento, con el comando, sus parámetros, la posición, la altitud y el marco, y la distancia, la pendiente, el rumbo y el tiempo estimado desde el elemento anterior. La primera fila, **Casa**, siempre está.

Puedes planificar sin vehículo. Añade, mueve y guarda puntos de ruta sin nada conectado. **Leer** y **Escribir** necesitan un vehículo que MavCraft pueda ver, así que permanecen en gris hasta que se conecte uno. Un plan que has cambiado muestra una marca **Sin guardar**.

## Crear una misión

- **Añade un punto de ruta:** haz clic en el mapa. El punto de ruta va al final de la misión, con la altitud y el marco predeterminados de la barra de herramientas.
- **Añade otros elementos:** usa **+Despegue**, **+Punto de ruta**, **+Aterrizar** o **+RTL** en la barra de herramientas, o usa el botón **+** de una fila para añadir un elemento después de ella.
- **Edita una fila:** cambia su comando desde la lista, o escribe sus valores en la fila.
- **Reordena:** arrastra una fila por su asa a un nuevo lugar de la lista. También puedes seleccionar una fila y usar las flechas **Subir** y **Bajar**.
- **Borra:** selecciona una fila y pulsa **Supr**, o usa el botón de borrar de la fila.

Casa siempre se queda primera. Un punto de ruta en 0° 0° no tiene posición: MavCraft lo marca así, porque ArduPilot lo volaría como "donde está el vehículo ahora". Haz clic en el marcador de esa fila y arrástralo al lugar que quieras.

## Escribir la misión en el vehículo

![Vista de cerca de las filas de la lista de misión, con el chip Escrito en el vehículo 1, los botones Leer y Escribir encima, y las columnas Comando, P1 a P4, Lat, Lon y Alt](https://docs.uavmatrix.com/img/mavcraft/plan-mission-list.webp)

Pulsa **Escribir** en la barra de herramientas para enviar la misión al vehículo conectado. **Leer** hace lo contrario: carga la misión del vehículo en el mapa.

![La barra de herramientas de Planificar con las pestañas Misión, Geovalla y Rally, un chip verde que dice Escrito en el vehículo 1, 6 elementos, 19:16, y los botones Leer y Escribir](https://docs.uavmatrix.com/img/mavcraft/plan-write-chip.webp)

El chip junto a los botones indica lo que tiene el vehículo:

- **Escribiendo en el vehículo, con una barra de progreso:** los elementos se están enviando. El chip los cuenta según se envían.
- **Escrito en el vehículo, con el número de elementos y la hora:** el vehículo tiene este plan.
- **Aún no está en el vehículo:** el plan de la pantalla ha cambiado desde que se escribió o se leyó. Pulsa **Escribir** para enviarlo.
- **Tiene otro plan:** el plan del vehículo se reemplazó desde otra estación de control o desde un script. Léelo, o escribe este.
- **No escrito, con un motivo:** el vehículo rechazó un elemento. El motivo indica qué está mal, por ejemplo "elemento no válido" o "su marco de altitud no está soportado". Haz clic en el mensaje para seleccionar el elemento al que se refiere, cámbialo y vuelve a escribir.

## Iniciar una misión

Inicia la misión escrita desde la sección **Acciones** del panel **Vehículo** en la vista Volar. **Iniciar misión** pide confirmación antes de ejecutarse. **Armar e iniciar misión** arma primero el vehículo si no está armado.

- **Reanudar misión:** si el vehículo se detuvo a mitad, por ejemplo tras RTL o un aterrizaje, la tarjeta **Reanudar misión** de la vista Volar ofrece continuar desde un punto de ruta que elijas. Cambia el punto con las flechas y luego continúa. Si todavía no se alcanzó ningún punto de ruta, la tarjeta indica que la misión empezará desde el principio.
- **Abortar aterrizaje:** mientras el vehículo está armado, en AUTO y volando un elemento de aterrizaje, aparece **Abortar aterrizaje**. Hace que el vehículo suba hasta la altitud de aborto del aterrizaje y vuelva a aterrizar. Es solo para ArduPlane y QuadPlane.
- **Cambiar velocidad:** la vista Volar puede cambiar la velocidad de crucero en vuelo. ArduPlane la acepta en AUTO, GUIDED o AVOID_ADSB. Copter la acepta en AUTO, GUIDED, RTL, FOLLOW o AVOID_ADSB. Un aumento de 5 m/s o más pide confirmación.
- **Orbitar aquí:** haz clic con el botón derecho en un punto del mapa y elige **Orbitar aquí…** para fijar su radio, dirección, velocidad y altitud. Necesita un vehículo en vuelo que pueda orbitar.

## Estadísticas de la misión

El número de elementos al final de la barra de herramientas abre el panel de estadísticas de la misión (su información al pasar el ratón dice "Mostrar estadísticas de la misión"). Calcula lo que necesita la misión antes de volarla.

![El grupo Tiempo de vuelo del panel de estadísticas de la misión: total 12:23, crucero 11:18, subida 0:12, descenso 0:53, esperas y retrasos 0:00 y regreso a casa 0:00](https://docs.uavmatrix.com/img/mavcraft/plan-stats-flight-time.webp)

- **Tiempo de vuelo:** el total, y cuánto de él es crucero, subida, descenso, esperas y retrasos, y el regreso a casa.
- **Ruta:** la distancia, cuánto de ella se vuela de regreso a casa, el punto más alejado de casa, y la altura sobre casa y sobre el suelo.
- **Batería:** la carga usada y lo que queda al aterrizar. Necesita la capacidad de batería fijada en **Configuración › Batería**. La corriente media sale de los vuelos de este vehículo de un minuto o más, o puedes escribir tu propio valor.
- **Otros:** el número de elementos de foto, cómo termina la misión, y las velocidades de subida y descenso.

Las alturas sobre el suelo necesitan la elevación del terreno, fijada en **Ajustes del mapa**. Sin ella, MavCraft cuenta las alturas del terreno como alturas sobre casa.

## Cartografía, geovalla y rally

- **+Levantamiento:** añade un patrón de levantamiento. **Cuadrícula** vuela líneas de ida y vuelta sobre una zona. **Corredor** vuela líneas a lo largo de una carretera, un río o una línea eléctrica. **Estructura** vuela anillos alrededor de un edificio o una torre, capa a capa. Un tipo de vehículo que no puede volar misiones de levantamiento muestra estas opciones como no disponibles.
- **Geovalla:** la pestaña **Geovalla** dibuja áreas y círculos de inclusión y de exclusión. Las áreas de inclusión son donde el vehículo debe quedarse. Las áreas de exclusión son donde no debe entrar. Fija lo que hace el vehículo al llegar a la geovalla en el panel **Seguridad**. Consulta [Paneles de ajustes](https://docs.uavmatrix.com/es/mavcraft/settings/).
- **Rally:** la pestaña **Rally** añade puntos de rally. Haz clic en el mapa para colocar cada uno.

![La pestaña Geovalla de la barra de herramientas de Planificar, con los botones Leer y Escribir, los cuatro botones Área de inclusión, Círculo de inclusión, Área de exclusión y Círculo de exclusión, y el mensaje de que todavía no hay zonas](https://docs.uavmatrix.com/img/mavcraft/plan-fence-tab.webp)

Las pestañas Geovalla y Rally tienen sus propios botones **Leer**, **Escribir**, **Cargar** y **Guardar**.

## Guardar esta misión en caché para uso sin conexión

**Guardar esta misión en caché** (el icono de nube de la barra de herramientas) descarga las teselas del mapa y el terreno alrededor de la misión, para que puedas volarla sin internet. Un punto en el botón indica si la zona está en caché (verde) o parcialmente (ámbar). El elemento de prevuelo sin conexión, en **Planificar › Guardar esta misión en caché**, lista lo que falta.

Source: https://docs.uavmatrix.com/es/mavcraft/plan/
