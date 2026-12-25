# Superposiciones del mapa

> Muestra espacio aéreo, aeropuertos, radar de lluvia, viento y tráfico aéreo en el mapa de MavCraft GCS, consigue tu clave gratuita de openAIP, y elige etiquetas, líneas de dirección y valores de planificación.

Estas secciones de la pestaña **Mapa** eligen lo que se dibuja encima del mapa. Para el mapa en sí, consulta [Mapa](https://docs.uavmatrix.com/es/mavcraft/settings/map/).

## Espacio aéreo y aeropuertos

![La sección Espacio aéreo y aeropuertos: Espacio aéreo activado, los tipos Prohibido, Restringido, Peligro, Controlado y Otro, ocultar por encima de 1500 m, relleno, comprobación de misión y un campo para la clave de openAIP](https://docs.uavmatrix.com/es/img/mavcraft/settings/map-airspace.webp)

El espacio aéreo necesita una clave gratuita de openAIP:

1. Crea una cuenta en [openaip.net](https://www.openaip.net/) e inicia sesión.
2. Abre tu perfil y ve a **API clients**.
3. Crea un cliente y copia su **API key**.
4. Pégala en **Clave de openAIP** y haz clic en **Guardar**.

Después elige qué tipos mostrar, y oculta el espacio aéreo que empieza muy por encima de ti con **Ocultar por encima de**. **Comprobación de misión** avisa en Planificar cuando la ruta cruza el espacio aéreo o pasa cerca de un aeropuerto.

- **Descargar al mover el mapa** carga el espacio aéreo de los países en pantalla, y lo guarda para volar sin conexión.
- **Archivos OpenAir** importa un archivo de tu autoridad o club. No necesita clave.
- **Aeropuertos**, **Helipuertos** y **Anillo alrededor de aeropuertos** no necesitan clave. Haz clic en **Actualizar** una vez para descargar la lista de aeropuertos.

> **aviso**
>
> Esto es solo para planificar. Consulta siempre los mapas oficiales y los NOTAM antes de volar.

## Meteorología

![La primera parte de la sección Meteorología: radar de lluvia con fuente, opacidad y animación, y viento con altura, estilo, densidad, barra del tiempo y previsión](https://docs.uavmatrix.com/es/img/mavcraft/settings/map-weather-radar.webp)

- **Mostrar radar de lluvia:** la lluvia de las últimas dos horas, en movimiento. **Fuente del radar** también puede ser NEXRAD para Estados Unidos, o tu propia dirección.
- **Mostrar viento:** el viento como líneas o flechas en movimiento. **Altura: Auto** sigue a tu vehículo.
- **Barra del tiempo en el mapa:** deslizadores de tiempo y altura, directamente sobre el mapa.
- **Previsión:** viento hasta 12 horas por delante.

![La segunda parte de la sección Meteorología: el sitio para el briefing de despegue, Abrir briefing, Añadir gadget de meteorología, y Mis límites para viento, ráfagas, lluvia, tormenta, temperatura e índice Kp](https://docs.uavmatrix.com/es/img/mavcraft/settings/map-weather-limits.webp)

**Abrir briefing** muestra la meteorología de tu punto de despegue hora a hora, y dice **Go**, **Precaución** o **No-go** comparándola con **Mis límites**. Fija los límites con el manual de tu dron.

Los mapas de viento son gratuitos para uso no comercial. Los usuarios comerciales añaden su propia clave de [Open-Meteo](https://open-meteo.com/en/pricing) al final de la sección.

## Capas del plugin

Los plugins pueden añadir sus propias capas de mapa, como NOTAM o tráfico de barcos. Aparecen aquí, con un interruptor cada una, una vez que has instalado uno. Consulta [Plugins](https://docs.uavmatrix.com/es/mavcraft/plugins/).

## Franja de telemetría

![La sección Franja de telemetría: Mostrar en la vista de Volar activado, tamaño del texto Normal, y una casilla para cada valor](https://docs.uavmatrix.com/es/img/mavcraft/settings/map-tele-strip.webp)

Una pequeña tarjeta en la vista de vuelo con los números más importantes. Elige el tamaño del texto y marca los valores que quieras.

## Líneas de dirección

![La sección Líneas de dirección: interruptores para las líneas de rumbo, navegación, punto de ruta, rumbo sobre el suelo y giro con sus colores, longitud de línea, flecha de viento, detalles al pasar el ratón, icono del vehículo y tamaño del icono](https://docs.uavmatrix.com/es/img/mavcraft/settings/map-lines.webp)

Las líneas de colores muestran hacia dónde apunta el vehículo y adónde va. **Leyenda en el mapa** muestra los nombres de las líneas en el mapa.

Esta sección también incluye la **Flecha de viento**, los obstáculos de los sensores de **proximidad**, los detalles que ves al pasar el ratón sobre un vehículo, y el tamaño y el aspecto del icono del vehículo.

| Línea | Color | Muestra |
| --- | --- | --- |
| Rumbo | Rojo | Hacia dónde apunta el morro |
| Navegación | Verde | El rumbo que quiere el piloto automático |
| Punto de ruta | Naranja | La dirección al punto de ruta actual |
| Rumbo sobre el suelo | Negro | Hacia dónde se mueve el vehículo de verdad |
| Giro | Cian | La curva que está volando ahora |

## Etiquetas de vehículos

![La sección Etiquetas de vehículos: Mostrar en Flota, con Nombre, Modo, Altitud y Batería % elegidos](https://docs.uavmatrix.com/es/img/mavcraft/settings/map-vehicle-label.webp)

Una etiqueta encima de cada vehículo. **Flota** muestra las etiquetas cuando hay más de un vehículo. Haz clic en los valores que quieras en la etiqueta. Los valores de tus propios scripts de Lua también aparecen aquí:

```lua
gcs:send_named_float("TANK", 7.5)
```

## Tráfico ADS-B

![La sección Tráfico ADS-B: Mostrar tráfico activado, Mostrar tráfico de demo, indicativo y altitud, y fuente de tráfico Solo vehículo](https://docs.uavmatrix.com/es/img/mavcraft/settings/map-adsb.webp)

Muestra aeronaves tripuladas cerca de ti. **Fuente de tráfico** indica de dónde vienen:

- **Solo vehículo:** un receptor ADS-B en el dron.
- **Receptor local (SBS):** dump1090, readsb o PiAware en tu red. Escribe su dirección y su puerto, normalmente `30003`.
- **Internet:** gratis, pero con algunos segundos de retraso y huecos. Nunca lo uses para evitar una colisión.

**Mostrar tráfico de demo** muestra aeronaves inventadas, para que veas cómo se ve.

### Planeadores y avisos de proximidad

![Planeadores (OGN) con Mostrar planeadores y parapentes desactivado, y las distancias del aviso de proximidad: aviso dentro de 1000 m y 150 m en vertical, advertencia dentro de 3000 m y 300 m en vertical](https://docs.uavmatrix.com/es/img/mavcraft/settings/map-ogn.webp)

- **Mostrar planeadores y parapentes:** añade los localizadores FLARM, FANET y OGN de Open Glider Network, por internet.
- **Aviso dentro de** y **Advertencia dentro de:** a qué distancia debe estar una aeronave, de lado y en altura, para que te avisen. También recibes un aviso si su rumbo la llevará a esa distancia en 30 segundos.

## Planificación

![La sección Planificación: altitud predeterminada de 30 m, altitud de despegue de 10 m, marco de altitud Relativo, verificar altura desactivado, tipo de punto de ruta Recto, mantener, radio de aceptación y velocidad de crucero](https://docs.uavmatrix.com/es/img/mavcraft/settings/map-planning.webp)

Los valores iniciales de los nuevos puntos de ruta en [Planificar](https://docs.uavmatrix.com/es/mavcraft/plan/). Los puntos de ruta que ya tienes no cambian.

- **Marco de altitud:** desde dónde se mide la altura: casa, el nivel del mar o el suelo debajo.
- **Verificar altura:** mantiene los nuevos puntos de ruta a la misma altura sobre el suelo, también en colinas.
- **Tipo de punto de ruta:** **Recto** va de punto a punto. **Spline** vuela una curva suave (ArduCopter y Rover).
- **Radio de aceptación:** 0 usa el ajuste propio del vehículo.
- **Velocidad de crucero (para tiempos):** solo se usa para calcular el tiempo de vuelo.

## Información del cursor

![La sección Información del cursor: cuadro de información del cursor activado, posición Cursor y coordenadas en Decimal](https://docs.uavmatrix.com/es/img/mavcraft/settings/map-cursor-info.webp)

Un pequeño cuadro en el mapa de Planificar con la posición y la altura del terreno bajo el ratón, y la distancia desde el último punto de ruta y desde casa. Puede seguir al ratón o quedarse en una esquina. **Coordenadas** pueden ser decimales, grados-minutos-segundos o MGRS.

Source: https://docs.uavmatrix.com/es/mavcraft/settings/map-overlays/
