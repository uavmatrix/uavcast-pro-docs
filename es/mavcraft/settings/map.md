# Mapa

> Elige un proveedor de mapas en MavCraft GCS, activa el terreno 3D y la visión sintética, descarga mapas para volar sin conexión y añade claves de Mapbox, Esri, MapTiler o Google.

La pestaña **Mapa** del borde derecho configura el mapa que ves. Para lo que se dibuja encima, consulta [Superposiciones del mapa](https://docs.uavmatrix.com/es/mavcraft/settings/map-overlays/). Todos los ajustes se aplican a todos los mapas: Volar, Planificar, 3D y los mapas en su propia ventana.

## Proveedor de mapas

![La sección Mapa: proveedor OpenStreetMap, tipo Calle, mapa oscuro desactivado, elevación Terrain Tiles y terreno para el vehículo activado](https://docs.uavmatrix.com/es/img/mavcraft/settings/map-base.webp)

- **Proveedor:** OpenStreetMap funciona de inmediato. Otros necesitan una clave. Consulta [Claves de API](https://docs.uavmatrix.com/es/mavcraft/settings/map/#api-keys).
- **Tipo:** calle, satélite, híbrido o terreno, según el proveedor.
- **Mapa oscuro:** es más cómodo para la vista de noche.
- **Elevación:** de dónde salen las alturas del terreno. Se usan para la altura bajo el cursor, el perfil del terreno en Planificar y la vista 3D.
- **Terreno para el vehículo:** envía las alturas del terreno al vehículo cuando las pide, así el seguimiento del terreno funciona sin archivos de terreno en su tarjeta SD.

| Proveedor | Cobertura | Necesita clave | Descarga sin conexión |
| --- | --- | --- | --- |
| OpenStreetMap, OpenTopoMap | Todo el mundo | No | No |
| Kartverket | Noruega | No | Sí |
| USGS National Map | Estados Unidos | No | Sí |
| Esri, Mapbox, MapTiler | Todo el mundo | Sí | No, pero las teselas que has visto quedan en caché |
| VWorld | Corea del Sur | Sí | No |
| Servidor de teselas propio | A tu elección | Depende del servidor | Sí, si tu servidor lo permite |

## Vista 3D

![La sección Vista 3D: terreno de AWS Terrain Tiles, exageración, edificios en Ninguno, OSM buildings o Google Photorealistic 3D, y campos para un token de Cesium ion y una clave de Google Maps Platform](https://docs.uavmatrix.com/es/img/mavcraft/settings/map-3d.webp)

Cambia entre 2D y 3D con el botón de la barra superior. La vista 3D es gratuita. Tu mapa se coloca sobre el terreno.

- **Terreno:** AWS Terrain Tiles no necesita clave y funciona sin conexión en las zonas que has descargado.
- **Exageración:** eleva las colinas para que el terreno se lea mejor. Los números siguen siendo reales.
- **Edificios y superficie 3D:** los edificios sencillos necesitan un token gratuito de Cesium ion. Google Photorealistic 3D necesita tu propia clave de Google Maps Platform, y Google te cobra por su uso.
- **Mi presupuesto mensual de sesiones de Google:** MavCraft te avisa cuando has usado el 80 % de él.

Las claves se guardan en el llavero de este equipo.

Para obtener un token de Cesium ion, crea una cuenta en [ion.cesium.com](https://ion.cesium.com/), abre **Access Tokens** y copia el token predeterminado.

## Visión sintética

![La sección Visión sintética: Terreno detrás del HUD activado, Mostrar vista de terreno, campo de visión en Igualar al HUD, inclinación de cámara Fija, trayectoria de misión y otros vehículos activados](https://docs.uavmatrix.com/es/img/mavcraft/settings/map-synth.webp)

Muestra el terreno que hay delante, tal como lo vería el vehículo.

- **Terreno detrás del HUD:** se usa cuando no hay vídeo debajo del HUD.
- **Mostrar vista de terreno:** abre el terreno como si fuera una cámara.
- **Campo de visión** e **Inclinación de cámara:** ajústalos como tu cámara real, para que las dos imágenes coincidan.
- **Trayectoria de misión** y **Otros vehículos y tráfico:** los dibuja en la imagen del terreno.

La visión sintética es una ayuda, no un sensor. No muestra árboles, grúas ni tendidos eléctricos.

## Mapas sin conexión

![La sección Mapas sin conexión: caché de navegación, Sombrear zonas sin caché en Sin conexión, y los botones Añadir zona, Importar y Exportar](https://docs.uavmatrix.com/es/img/mavcraft/settings/map-offline.webp)

Descarga una zona en casa y luego vuela sin internet.

1. Elige un proveedor que permita descargas, como Kartverket, USGS o tu propio servidor de teselas.
2. Haz clic en **Añadir zona** y dibuja la zona en el mapa.
3. Ajusta los **Niveles de zoom**. Un número más alto da más detalle y una descarga más grande. Haz clic en **Descargar**.

**Sombrear zonas sin caché** dibuja un patrón sobre las partes del mapa que quedarán en blanco sin internet. **Importar** abre un archivo MBTiles o un paquete de teselas de otro equipo. **Exportar** guarda uno.

## Claves de API

![La sección Claves de API con campos vacíos para Mapbox, Esri, MapTiler y VWorld](https://docs.uavmatrix.com/es/img/mavcraft/settings/map-tokens.webp)

Pega la clave del proveedor que quieras usar, y luego elígelo en **Proveedor**. Las claves se quedan en este equipo.

- **Mapbox:** [account.mapbox.com](https://account.mapbox.com/) › **Tokens**. Usa el token público que empieza por `pk.`
- **Esri:** una clave de API de [ArcGIS Location Platform](https://location.arcgis.com/).
- **MapTiler:** [cloud.maptiler.com](https://cloud.maptiler.com/) › **API keys**.
- **VWorld:** [vworld.kr](https://www.vworld.kr/).

## Estilo de Mapbox

![La sección Estilo de Mapbox con los campos Cuenta y Estilo](https://docs.uavmatrix.com/es/img/mavcraft/settings/map-mapbox.webp)

Usa un mapa que hayas creado en Mapbox Studio. En Studio, abre el menú **Share** del estilo y mira la URL del estilo. Contiene los dos valores:

```text
mapbox://styles/<account>/<style>
```

Después elige Mapbox como proveedor y **Personalizado** como tipo.

## Servidor de teselas propio

![La sección Servidor de teselas propio con un campo de URL, un campo de atribución y un botón Usar teselas personalizadas](https://docs.uavmatrix.com/es/img/mavcraft/settings/map-custom.webp)

Escribe la dirección de tu propio servidor de teselas y haz clic en **Usar teselas personalizadas**.

- `{z}`, `{x}` e `{y}` son el nivel de zoom, la columna y la fila.
- `{-y}` es para servidores que cuentan las filas desde abajo (TMS).
- `{s}` es para servidores con los subdominios a, b y c.

```text
https://tiles.example.com/{z}/{x}/{y}.png
http://192.168.1.10:8080/styles/basic/{z}/{x}/{y}.png
https://{s}.tiles.example.com/{z}/{x}/{-y}.png
```

## Caché de teselas

![La sección Caché de teselas: Caché de disco máxima de 1024 MB y Caché de memoria máxima de 128 MB](https://docs.uavmatrix.com/es/img/mavcraft/settings/map-cache.webp)

Cuánto espacio pueden usar las teselas del mapa mientras navegas. Las zonas sin conexión que has descargado no cuentan, y este límite nunca las borra.

Source: https://docs.uavmatrix.com/es/mavcraft/settings/map/
