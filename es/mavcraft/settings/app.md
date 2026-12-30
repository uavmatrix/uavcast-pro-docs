# App, Registros y Ayuda

> Cambia el tema, el idioma y las unidades de MavCraft GCS, controla los plugins y las actualizaciones, encuentra y reproduce los registros de vuelo, y envía el diagnóstico a soporte.

Estos cajones están en la **barra izquierda**. Tratan sobre MavCraft en sí, no sobre un vehículo concreto.

## Apariencia

![La sección Apariencia: tema Oscuro o Claro, tamaño de la interfaz de 80 a 150, idioma y Pantalla de inicio activada](https://docs.uavmatrix.com/es/img/mavcraft/settings/app-appearance.webp)

- **Tema:** oscuro, o claro para la luz fuerte del día.
- **Tamaño de la interfaz:** hace todo más grande o más pequeño. **Ctrl +**, **Ctrl −** y **Ctrl 0** hacen lo mismo.
- **Idioma:** MavCraft habla 36 idiomas. El cambio se aplica al momento.
- **Pantalla de inicio:** se muestra en Volar mientras no hay ningún dron conectado, con tus drones y lo último en lo que trabajaste.

## Unidades

![La sección Unidades: los sistemas Métrico, Imperial y Aviación, y una opción para distancia, altitud, velocidad, velocidad de ascenso y temperatura](https://docs.uavmatrix.com/es/img/mavcraft/settings/app-units.webp)

Elige un **Sistema**, o fija cada unidad por tu cuenta. **Aviación** usa pies para la altitud, nudos y pies por minuto, y metros para la distancia.

Las unidades solo cambian lo que ves. Los parámetros del vehículo mantienen sus propias unidades.

## Plugins

![La sección Plugins: Todos los plugins desactivados, en Desactivado, y un botón Abrir Plugins](https://docs.uavmatrix.com/es/img/mavcraft/settings/app-plugins.webp)

**Todos los plugins desactivados** detiene todos los plugins a la vez. Úsalo para saber si un plugin causa un problema. **Abrir Plugins** muestra la lista de plugins que puedes instalar. Consulta [Plugins](https://docs.uavmatrix.com/es/mavcraft/plugins/).

### Límites para plugins que vuelan

![La sección Límites para plugins que vuelan: altitud máxima de 120 m, distancia máxima desde casa de 500 m, velocidad máxima de 15 m/s, batería mínima de 25 %, inclinación máxima de 60° y tarea más larga de 30 minutos](https://docs.uavmatrix.com/es/img/mavcraft/settings/app-limits.webp)

Ningún plugin que vuele un dron puede salirse de estos límites, y eso incluye a los agentes de IA. Además, eliges por dron y por plugin si puede volar. Consulta [Control por agentes](https://docs.uavmatrix.com/es/mavcraft/plugins/agent-control/).

## Actualizaciones

- **Buscar actualizaciones** busca una versión nueva al iniciar la app y cada pocas horas. No se descarga ni se instala nada hasta que tú lo elijas.
- **Canal:** **Estable** es para todos. **Beta** recibe las nuevas funciones antes.
- **Buscar ahora** busca de inmediato.

Nunca se instala una actualización mientras un vehículo está armado.

## Abrir archivos

MavCraft abre los registros de telemetría (`.tlog`), los registros de vuelo (`.bin`, `.ulg`) y las misiones (`.plan`, `.waypoints`) cuando haces doble clic en ellos. Para convertirlo en la app predeterminada:

**Windows**

Haz clic derecho en un registro y elige **Abrir con › Elegir otra aplicación**. Elige MavCraft GCS y marca **Siempre**.

**macOS**

Selecciona un registro en el Finder y pulsa **⌘I**. En **Abrir con**, elige MavCraft GCS y haz clic en **Cambiar todos**.

**Linux**

Haz clic derecho en un registro y elige **Abrir con**. Elige MavCraft GCS y ponlo como predeterminado. Esto necesita el paquete `.deb` o `.rpm`.

## Registros

El cajón **Registros** graba cada vuelo y lo reproduce.

### Grabación

![La sección Grabación: registro de telemetría en Siempre, la carpeta, guardar el registro tras cada vuelo activado, borrar registros antiguos en Nunca y guardar registro CSV desactivado](https://docs.uavmatrix.com/es/img/mavcraft/settings/logs-recording.webp)

- **Registro de telemetría:** **Siempre** graba todo desde el momento en que conectas. **Solo armado** conserva solo las sesiones en las que el vehículo estaba armado.
- **Carpeta:** donde se guardan los registros. El icono de carpeta la abre.
- **Guardar el registro tras cada vuelo:** crea un archivo por vuelo.
- **Borrar registros antiguos:** elimina los registros de telemetría más antiguos que este plazo. Los registros descargados del vehículo se conservan.
- **Guardar registro CSV:** escribe además un archivo que puedes abrir en una hoja de cálculo.
- **Añadir marcador:** marca este momento en el registro. Pulsa **B** en vuelo.

### Registro del operador

![La sección Registro del operador, todavía vacía: comandos, cambios de modo, escrituras de parámetros y marcadores aparecen aquí](https://docs.uavmatrix.com/es/img/mavcraft/settings/logs-operator.webp)

Una lista de lo que hiciste: comandos, cambios de modo, parámetros modificados y marcadores, con la hora y la respuesta del vehículo.

### Archivos de registro

![La sección Archivos de registro con el botón Abrir un registro para reproducir](https://docs.uavmatrix.com/es/img/mavcraft/settings/logs-files.webp)

Tus registros, del más reciente al más antiguo. **Reproducir** vuelve a reproducir el vuelo en el mapa y en el HUD. **Exportar** lo guarda como CSV, como KML para Google Earth o como GPX.

## Ayuda

El cajón **Ayuda** tiene el número de versión, enlaces y atajos de teclado, y te ayuda cuando algo no funciona.

### Diagnóstico

![La sección Diagnóstico: Descargar diagnóstico, Copiar diagnóstico, Abrir página de incidencias, registro detallado desactivado, y el registro de la app con un botón Mostrar](https://docs.uavmatrix.com/es/img/mavcraft/settings/help-diagnostics.webp)

Si algo no funciona:

1. Activa **Registro detallado**.
2. Haz que el problema vuelva a ocurrir.
3. Haz clic en **Descargar diagnóstico** y envía el archivo a soporte, o adjúntalo a una incidencia en GitHub.

Las claves, los tokens y las contraseñas se eliminan del archivo. Nada se envía por sí solo. Marca **Incluir el registro de vuelo más reciente** solo si quieres compartir dónde volaste.

Source: https://docs.uavmatrix.com/es/mavcraft/settings/app/
