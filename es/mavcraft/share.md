# Enlace para compartir y privacidad

> Cómo funciona un enlace para compartir de MavCraft GCS: cifrado en tu equipo, el relay de UAVmatrix en view.uavmatrix.com que no puede leer tus datos, espectadores solo de vista, caducidad del enlace, y qué se guarda exactamente y qué no (RGPD).

El panel **Compartir** crea un enlace web privado a tu mapa y a los vehículos que elijas. Cualquiera a quien envíes el enlace puede ver en directo desde un navegador, en un móvil o en un ordenador, sin instalar nada. Nadie que mire puede controlar nada.

Esta página explica cómo funciona el enlace, quién gestiona el servidor por el que pasa, y qué se guarda exactamente y qué no.

## Crear un enlace

Abre la pestaña **Compartir** en el borde derecho de la vista Volar y elige:

- **Título:** se muestra arriba de la página.
- **Vehículos:** todos los vehículos, incluidos los que se conecten más tarde, o solo los que elijas.
- **Qué compartir:** posición y trayectoria, altitud y velocidad, estado, misión y geovalla, vídeo y posición de casa. Casa está desactivada por defecto. Lo que dejes sin marcar nunca se envía.
- **Calidad de vídeo:** Auto, Baja, Media o Alta.
- **El enlace termina tras:** 1, 4, 8 o 24 horas. Puedes añadir una hora mientras compartes, hasta 24 horas en total.
- **Personas mirando a la vez:** 25 por defecto, como máximo 100.
- **Seguir compartiendo tras reiniciar MavCraft:** el enlace se guarda en el llavero de tu equipo y vuelve cuando MavCraft se inicia de nuevo. Sin esta opción, el enlace termina unos 10 minutos después de cerrar MavCraft. Con ella, unos 60 minutos.

Pulsa **Iniciar la compartición** y luego copia el enlace o muestra su código QR. **Dejar de compartir** termina el enlace al momento para todos.

## Cómo funciona

![MavCraft cifra la vista en tu equipo y envía los datos bloqueados al relay de UAVmatrix en view.uavmatrix.com. El relay los pasa a los navegadores que abren el enlace. La clave viaja solo dentro del enlace que tú envías.](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **MavCraft crea un secreto** en tu equipo: 22 caracteres aleatorios. A partir de él, MavCraft deriva dos cosas: un **ID de canal**, que indica al relay a qué enlace pertenece, y una **clave AES-256-GCM**, que bloquea los datos.
2. **MavCraft cifra todo en tu equipo**, los vehículos, la misión, las geovallas y el vídeo, antes de que salga de él.
3. **Los datos bloqueados se envían al relay de UAVmatrix** en `view.uavmatrix.com`, que los pasa a todos los que miran ese enlace. El relay solo tiene el ID de canal. Nunca tiene la clave, así que no puede leer posiciones, nombres, vídeo ni nada más de lo que compartas.
4. **Tú envías el enlace** por chat, correo o código QR. Tiene este aspecto: `https://view.uavmatrix.com/#…`. La clave está en la parte que va después de `#`. Los navegadores nunca envían esa parte a un servidor, así que la clave nunca llega al relay, a Cloudflare ni a nadie que esté en medio.
5. **El navegador desbloquea los datos** con la clave del enlace y muestra el mapa, los vehículos y el vídeo.

### Solo vista

El navegador de un espectador solo puede enviar una cosa de vuelta: un ping para mantener la conexión. No hay forma de enviar órdenes, cambiar ajustes ni llegar al vehículo a través de un enlace para compartir. MavCraft solo sabe cuántas personas están mirando y cuándo termina el enlace.

### Fin de los enlaces

Un enlace termina cuando pulsas **Dejar de compartir**, cuando se acaba su tiempo (24 horas como máximo), o cuando MavCraft lleva 10 minutos cerrado (60 minutos con **Seguir compartiendo tras reiniciar MavCraft**). Después, la página dice que el enlace ha terminado. Un enlace terminado no se puede volver a abrir ni recuperar, así que crea uno nuevo si quieres compartir otra vez.

### Quién gestiona el relay

El relay lo gestiona **UAVmatrix**, que opera **Kodea Solutions Egeland ENK** (Noruega, org. nr. 911 782 162). Funciona en un servidor alquilado a **Hetzner Online GmbH**, con **Cloudflare** delante para protegerlo de ataques. Cloudflare y Hetzner solo ven datos de compartir cifrados, igual que el relay.

El relay forma parte del servicio de UAVmatrix. MavCraft en sí es gratuito y de código abierto, y el código de cifrado está en el [repositorio público de MavCraft](https://github.com/uavmatrix/mavcraft) (`crates/mavcraft-share`).

## Privacidad y RGPD

Diseñamos el enlace para que **no podamos ver lo que compartes**. No guardamos ningún dato personal sobre quien comparte ni sobre quienes miran. Para hacer funcionar el servicio y protegerlo contra abusos, el relay sí maneja una pequeña cantidad de datos técnicos, que aparecen aquí completos.

### Lo que el relay no puede ver

- Posiciones de vehículos, trayectorias, altitudes, nombres, misiones, geovallas, posición de casa o vídeo. Están cifrados con una clave que nosotros nunca tenemos.
- La clave del enlace ni el enlace completo.
- El título del enlace para compartir.

### Lo que el relay guarda mientras un enlace está abierto

- **El ID de canal** de cada enlace abierto, un hash del token secreto que MavCraft usa para gestionarlo, cuándo se creó, cuándo termina y el límite de espectadores. Se guarda en el disco del servidor (`shares.json`) solo para que los enlaces abiertos sigan funcionando si el relay se reinicia. No contiene ninguna clave ni nada sobre ti. Se borra cuando el enlace termina.
- **El ID de un enlace terminado** durante hasta 25 horas después de terminar, para que nadie pueda crear un enlace nuevo con el mismo ID. Después se borra.
- **El fotograma cifrado más reciente** de cada tipo (vehículos, misión, trayectorias), solo en memoria, para que quien abra el enlace vea el mapa al instante. Sigue cifrado, y desaparece cuando el enlace termina.
- **Direcciones IP, solo en memoria,** para limitar cuántos enlaces puede crear una dirección por hora y cuántas vistas puede tener abiertas. Nunca se escriben en disco ni en registros, y se olvidan al cerrar la vista o al pasar la hora.

### Recuentos anónimos de uso

El relay guarda **contadores por día**, sin nada que identifique a una persona, a un enlace o a una dirección IP. Sirven para saber si la función se usa y funciona bien:

- Enlaces creados, enlaces vistos, veces que se abrió un enlace, el máximo de personas mirando a la vez y cuánto duraron los enlaces.
- Cómo terminaron los enlaces (detenidos, caducados o MavCraft cerrado).
- La versión de MavCraft del emisor y su sistema operativo (por ejemplo `0.2.30`, `windows`).
- El **país** del emisor y de cada espectador, en dos letras (por ejemplo `NO`). Viene de la cabecera de país de Cloudflare. La dirección IP en sí no se guarda.
- El **tipo de dispositivo** del espectador (móvil, tableta o escritorio) y el **navegador** (Chrome, Edge, Safari, Firefox u otro), leídos del User-Agent del navegador. El User-Agent en sí no se guarda.
- Si se compartió y se vio el vídeo, y cuántos datos cifrados se transmitieron.

Estos contadores se conservan durante **400 días** y luego se borran. Como son solo totales por día, no se pueden rastrear hasta ti ni hasta un enlace.

### Lo que no se guarda

- **Sin registros de acceso.** El registro de accesos del servidor web está desactivado para `view.uavmatrix.com`.
- **Sin cookies ni scripts de seguimiento** en la página del espectador. Solo recuerda tu elección de mapa claro u oscuro en tu propio navegador (almacenamiento local).
- **Sin cuenta.** No inicias sesión para compartir ni para mirar.

### Otros servicios implicados

- **Cloudflare** gestiona la conexión con `view.uavmatrix.com` y ve la dirección IP del visitante, como con cualquier sitio web detrás de Cloudflare. Solo ve datos de compartir cifrados. Consulta la [política de privacidad de Cloudflare](https://www.cloudflare.com/privacypolicy/).
- **Las teselas del mapa** de la página del espectador se cargan desde [OpenFreeMap](https://openfreemap.org/), directamente desde el navegador del espectador. Como cualquier servicio de mapas, ve la dirección IP del espectador y la zona del mapa que se muestra.

### Tus derechos

La base legal de los datos técnicos anteriores es nuestro interés legítimo en mantener un servicio que funcione y sea seguro (artículo 6, apartado 1, letra f, del RGPD). Como no guardamos datos personales de quienes comparten ni de quienes miran, normalmente no hay nada que podamos consultar, corregir o borrar sobre ti. Si tienes preguntas, escríbenos a [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com) o lee la [política de privacidad de UAVmatrix](https://uavmatrix.com/privacy-policy).

### Mantén tu enlace privado

Cualquiera que tenga el enlace puede mirar hasta que termine, así que compártelo solo con personas de confianza. Si un enlace llega a la persona equivocada, pulsa **Dejar de compartir** y crea uno nuevo.

Source: https://docs.uavmatrix.com/es/mavcraft/share/
